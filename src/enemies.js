import { Gait } from './gait.js';
import * as THREE from 'three';
import { findCover, clearPosition, clearRoute } from './tactics.js';
import { poseArm } from './character-rig.js';
import { enemyPeekOffset, sweepFraction } from './peek.js';
import { createKit, invisibleHitMaterial } from './guards/kit.js';
import { DistantCast } from './guards/distance.js';
import { pickGuardStyle } from './guards/index.js';
import { buildSidearm } from './weapon-model.js';
import { fitWeapon, sidearmVolumes } from './weapon-collision.js';
import { Ribbon, ribbonMaterial, softDotTexture } from './effects.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const laserOrigin = new THREE.Vector3();
const laserTarget = new THREE.Vector3();
const laserDelta = new THREE.Vector3();

function angleDelta(from, to) {
  let d = to - from;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function dampAngle(current, target, lambda, dt) {
  return current + angleDelta(current, target) * (1 - Math.exp(-lambda * dt));
}

function yawToFace(dx, dz) {
  return Math.atan2(-dx, -dz);
}

// One soft blob texture for every guard's contact shadow.
let blobTexture = null;
function getBlobTexture() {
  if (blobTexture) return blobTexture;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0.8)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  blobTexture = new THREE.CanvasTexture(canvas);
  blobTexture.colorSpace = THREE.SRGBColorSpace;
  return blobTexture;
}

const SHADOW_SIZE = 1.1;
const SHADOW_OPACITY = 0.72;

// One star-shaped flash texture shared by every muzzle flash and headshot burst.
let starTexture = null;
function getStarTexture() {
  if (starTexture) return starTexture;
  const size = 96;
  const spikes = 6;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x + 0.5) / size * 2 - 1;
      const v = (y + 0.5) / size * 2 - 1;
      const r = Math.hypot(u, v);
      const angle = Math.atan2(v, u);
      const core = Math.exp(-((r / 0.27) ** 2));
      const halo = 0.26 * Math.exp(-((r / 0.56) ** 2));
      let flare = 0;
      for (let k = 0; k < spikes; k++) {
        let across = Math.abs(angle - (k * Math.PI * 2 / spikes + 0.3));
        if (across > Math.PI) across = Math.PI * 2 - across;
        const reach = k % 2 ? 0.6 : 0.97;
        const off = Math.sin(across) * r;
        flare += Math.exp(-((off / 0.05) ** 2)) * Math.pow(Math.max(0, 1 - r / reach), 1.5);
      }
      const value = Math.min(1, core + halo + flare * 0.85) * Math.max(0, Math.min(1, (1 - r) / 0.1));
      const heat = Math.min(1, core * 1.25 + flare * 0.45);
      const i = (y * size + x) * 4;
      data[i] = 255;
      data[i + 1] = Math.round(255 * (0.52 + 0.45 * heat));
      data[i + 2] = Math.round(255 * (0.2 + 0.72 * heat));
      data[i + 3] = Math.round(255 * value);
    }
  }
  starTexture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  starTexture.colorSpace = THREE.SRGBColorSpace;
  starTexture.magFilter = THREE.LinearFilter;
  starTexture.minFilter = THREE.LinearMipmapLinearFilter;
  starTexture.generateMipmaps = true;
  starTexture.needsUpdate = true;
  return starTexture;
}

const BURST_LIFE = 0.15;
const BURST_DROPS = 8;

// Headshot feedback: a short red burst where the head was. Sprites only, pooled
// and shared by every guard; the head itself still disappears.
class HeadBurstPool {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.name = 'headshot-bursts';
    this.slots = [];
    this.next = 0;
    for (let i = 0; i < 4; i++) {
      const core = new THREE.Sprite(new THREE.SpriteMaterial({
        map: getStarTexture(), color: 0xff3048, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
      }));
      const dropMaterial = new THREE.SpriteMaterial({
        map: softDotTexture(), color: 0xff243d, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
      });
      const group = new THREE.Group();
      group.visible = false;
      group.add(core);
      const drops = [];
      for (let k = 0; k < BURST_DROPS; k++) {
        const drop = new THREE.Sprite(dropMaterial);
        group.add(drop);
        drops.push({ sprite: drop, velocity: new THREE.Vector3() });
      }
      this.group.add(group);
      this.slots.push({ group, core, drops, dropMaterial, active: false, age: 0 });
    }
    this.scene.add(this.group);
  }

  spawn(position) {
    const slot = this.slots[this.next];
    this.next = (this.next + 1) % this.slots.length;
    slot.active = true;
    slot.age = 0;
    slot.group.visible = true;
    slot.core.position.copy(position);
    slot.core.material.rotation = Math.random() * Math.PI;
    for (const drop of slot.drops) {
      drop.sprite.position.copy(position);
      drop.velocity.set(Math.random() - 0.5, Math.random() * 0.9 - 0.2, Math.random() - 0.5)
        .normalize().multiplyScalar(1.4 + Math.random() * 2.2);
    }
    this.update(0);
  }

  update(dt) {
    for (const slot of this.slots) {
      if (!slot.active) continue;
      slot.age += dt;
      const t = slot.age / BURST_LIFE;
      if (t >= 1) {
        slot.active = false;
        slot.group.visible = false;
        continue;
      }
      const fade = 1 - t;
      slot.core.scale.setScalar(0.16 + 0.4 * Math.sqrt(t));
      slot.core.material.opacity = fade;
      slot.dropMaterial.opacity = fade;
      for (const drop of slot.drops) {
        drop.velocity.y -= 7 * dt;
        drop.sprite.position.addScaledVector(drop.velocity, dt);
        drop.sprite.scale.setScalar(0.06 * (1 - 0.5 * t));
      }
    }
  }

  clear() {
    for (const slot of this.slots) {
      slot.active = false;
      slot.group.visible = false;
    }
  }

  dispose() {
    this.scene.remove(this.group);
    for (const slot of this.slots) {
      slot.core.material.dispose();
      slot.dropMaterial.dispose();
    }
    this.slots = [];
  }
}

const ENEMY_SPECS = [
  {
    id: 'H-01', x: -12, z: 7, floor: 0,
    heading: -Math.PI * 0.5, accuracy: 0.7, zone: [-18, -7, 1, 11],
    reaction: 0.95, name: 'ARCHIVE',
  },
  {
    id: 'H-02', x: 15, z: 6, floor: 0,
    heading: Math.PI * 0.5, accuracy: 0.6, zone: [7, 18, 2, 11],
    reaction: 0.85, name: 'SERVICE',
  },
  {
    id: 'H-03', x: -16, z: -9, floor: 0,
    heading: Math.PI, accuracy: 0.72, zone: [-18, -7, -14, -4],
    reaction: 1.1, name: 'BACK OFFICE',
  },
  {
    id: 'H-04', x: 1, z: -6, floor: 0,
    heading: Math.PI, accuracy: 0.66, zone: [-3, 3, -7, -2],
    reaction: 0.9, name: 'STAIR MOUTH',
  },
  {
    id: 'H-05', x: -12, z: -20, floor: 3,
    heading: -Math.PI * 0.5, accuracy: 0.74, zone: [-18, -6, -22, -18],
    reaction: 1.0, name: 'NORTH GALLERY', elevated: true,
  },
  {
    id: 'H-06', x: 16, z: -10, floor: 3,
    heading: Math.PI, accuracy: 0.78, zone: [13, 18.7, -15.2, -7],
    reaction: 1.05, name: 'EAST GALLERY', elevated: true,
  },
  {
    id: 'H-07', x: 17, z: -21, floor: 6,
    heading: Math.PI * 0.5, accuracy: 0.84, zone: [13, 18.7, -23.3, -17],
    reaction: 1.2, name: 'CATWALK', elevated: true, elite: true,
  },
];

export class Enemy {
  constructor(spec, context) {
    this.spec = spec;
    this.scene = context.scene;
    this.world = context.world;
    this.player = context.player;
    this.callbacks = context.callbacks;
    this.manager = context.manager;

    this.id = spec.id;
    this.name = spec.name;
    this.accuracy = spec.accuracy;
    this.elite = !!spec.elite;
    this.zone = spec.zone;
    this.elevated = !!spec.elevated;
    this.floor = spec.floor;
    this.aggression = spec.aggression || 0;

    this.position = V(spec.x, spec.floor, spec.z);
    this.radius = 0.3;
    this.height = 1.8;
    this.yaw = spec.heading;
    this.baseHeading = this.searchHeading = spec.heading;
    this.time = Math.random() * 10;

    this.alerted = false;
    this.visiblePlayer = false;
    this.sinceSeen = 99;
    this.lastKnown = V(spec.x, spec.floor, spec.z);
    this.lastKnownHead = this.lastKnown.clone().add(V(0, 1.66, 0));
    this.lastKnownChest = this.lastKnown.clone().add(V(0, 1.15, 0));
    this.hasVisualMemory = false;
    this.knownMobility = 0;
    this.knownCrouching = false;
    this.knownGrounded = true;
    this.visionTimer = Math.random() * 0.15;
    this.state = 'guard';
    this.aimTimer = 0;
    this.reaction = spec.reaction || 1;
    this.burstQueue = [];
    this.shotTimer = 0;
    this.recoverTimer = 0;
    this.searchTimer = 0;
    this.strafeDir = Math.random() < 0.5 ? -1 : 1;
    this.strafeTimer = 1 + Math.random() * 2;
    this.staggerTimer = 0;
    this.flinch = 0;
    this.recoilKick = 0;
    this.flashTimer = 0;
    this.bodyHits = 0;
    this.limbHits = 0;
    this.neutralized = false;
    this.dead = false;
    this.downed = false;
    this.fallT = 0;
    this.fallDirection = 1;
    this.aimTargetPart = 'body';
    this.laserOpacity = 0;
    this.alertedAt = 0;
    this.shotsFired = 0;
    this.lastShotAt = -10;
    this.cover = null;
    this.coverPhase = 'none';
    this.coverPath = [];
    this.coverTimer = 0;
    this.coverDecisionTimer = 0;
    this.blockedTimer = 0;
    this.crouchT = 0;
    this.weaponRaise = 0;
    this.lean = 0;
    this.moveSpeed = 0;
    this.gait = new Gait(this.position);
    this.patrol=spec.patrol?.map(([x,z])=>V(x,spec.floor,z));
    this.patrolIndex=1;
    this.patrolWait=.8;
    this.pursuitPath = [];
    this.pursuitGoal = null;
    this.pursuitTimer = 0;
    this.rejectedCover = new Map();
    this.peekAdjustments = 0;
    this.coverStallTime = 0;
    this.fireBlockedSince = null;

    this.root = new THREE.Group();
    this.root.position.copy(this.position);
    this.root.rotation.y = this.yaw;
    this.root.name = `enemy-${this.id}`;
    this.visual = new THREE.Group();
    this.root.add(this.visual);
    this.upperBody = new THREE.Group();
    this.leanPivot = new THREE.Group();
    this.leanPivot.position.y=1;
    this.visual.add(this.leanPivot);
    this.upperBody.position.y=-1;
    this.leanPivot.add(this.upperBody);
    this.scene.add(this.root);

    this.hitMeshes = [];
    this.materials = {};
    this.buildShadow();
    this.buildModel();
    this.buildLaser();
    this.root.updateMatrixWorld(true);
  }

  buildModel() {
    // The visible guard comes from a style module (src/guards). Joints, gun,
    // lights and the invisible hitboxes below are shared, so every style plays
    // identically and only the look changes.
    pickGuardStyle()(createKit(this));

    // right hand / sidearm
    const gun = buildSidearm();
    gun.scale.setScalar(0.52);
    gun.position.set(0.25, 1.22, -0.25);
    this.upperBody.add(gun);
    this.gun = gun;

    // muzzle flash: a star with a short horizontal flare, both unlit and
    // additive, on the guard's existing point light (intensity only)
    const flashMat = new THREE.SpriteMaterial({
      map: getStarTexture(),
      color: 0xffe2b8,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    this.muzzleFlash = new THREE.Sprite(flashMat);
    this.muzzleFlash.position.copy(gun.userData.muzzle);
    this.muzzleFlash.scale.setScalar(0.3);
    gun.add(this.muzzleFlash);
    this.muzzleFlare = new THREE.Sprite(new THREE.SpriteMaterial({
      map: softDotTexture(),
      color: 0xffc98a,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }));
    this.muzzleFlare.position.copy(gun.userData.muzzle);
    this.muzzleFlare.scale.set(0.6, 0.075, 1);
    gun.add(this.muzzleFlare);
    this.flashShown = false;
    this.muzzleLight = new THREE.PointLight(0xffc47d, 0, 6, 2);
    this.muzzleLight.position.copy(gun.userData.muzzle);
    // A local marker drives the manager's shared light. No per-actor light
    // enters the scene shader, even when several flashes overlap.
    this.muzzleLight.visible = false;
    gun.add(this.muzzleLight);
    this.updateMuzzleFlash();

    // ---- invisible hitboxes ----
    const addHit = (geo, part, x, y, z, parent = this.upperBody) => {
      const m = new THREE.Mesh(geo, invisibleHitMaterial);
      m.position.set(x, y, z);
      m.userData.enemy = this;
      m.userData.part = part;
      m.castShadow = false;
      m.receiveShadow = false;
      parent.add(m);
      this.hitMeshes.push(m);
      return m;
    };
    const headTop = this.headTop || 0;
    const headGeo = new THREE.BoxGeometry(0.26, 0.26 + headTop, 0.28);
    if (headTop) headGeo.translate(0, headTop / 2, 0);
    addHit(headGeo, 'head', 0, 1.66, -0.005);
    addHit(new THREE.BoxGeometry(0.43,0.47,0.32), 'body', 0, 1.24, 0);
    addHit(new THREE.BoxGeometry(0.32,0.24,0.28), 'body', 0, 0.96, 0);
    addHit(new THREE.BoxGeometry(0.37,0.16,0.30), 'body', 0,0.87,0,this.pelvis);
    for (const leg of this.legs) {
      addHit(new THREE.BoxGeometry(0.18, 0.42, 0.25), 'limb', 0, -0.21, 0, leg.hip);
      addHit(new THREE.BoxGeometry(0.18, 0.4, 0.25), 'limb', 0, -0.2, 0, leg.knee);
    }
    for (const arm of this.arms) {
      arm.upperHit = addHit(new THREE.BoxGeometry(0.12,.32,0.135), 'limb', 0,-.16,0,arm.shoulder);
      arm.foreHit = addHit(new THREE.BoxGeometry(0.108,.30,0.122), 'limb', 0,-.15,0,arm.elbow);
    }

    this.headHitbox = this.hitMeshes[0];
    this.chestHitbox = this.hitMeshes[1];
    this.animateIdle(0);
    this.aimGun(this.getSceneForwardPoint(2.4, 0.25));
    this.updateArms();
  }

  // Unlit contact shadow: a soft dark quad on the floor that travels with the
  // guard. It adds no light and costs one draw call.
  buildShadow() {
    const geometry = new THREE.PlaneGeometry(1, 1);
    geometry.rotateX(-Math.PI / 2);
    const material = new THREE.MeshBasicMaterial({
      map: getBlobTexture(),
      color: 0x000000,
      transparent: true,
      opacity: SHADOW_OPACITY,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    this.shadow = new THREE.Mesh(geometry, material);
    this.shadow.name = 'enemy-shadow';
    this.shadow.position.y = 0.02;
    this.shadow.renderOrder = 1;
    this.shadow.scale.set(SHADOW_SIZE, 1, SHADOW_SIZE);
    this.root.add(this.shadow);
  }

  buildLaser() {
    // Same colour, peak alpha and timing as the old 1 px line; only the shape
    // changes, into a camera-facing ribbon that stays visible at range.
    this.laserMat = ribbonMaterial(0xff2b43, 0);
    this.laserRibbon = new Ribbon({ material: this.laserMat, minPixels: 1.7, width: 0.009, core: 0.5 });
    this.laser = this.laserRibbon.mesh;
    this.laser.renderOrder = 5;
    this.scene.add(this.laser);
  }

  get hitMeshesActive() {
    return !this.neutralized;
  }

  update(dt, context) {
    this.time += dt;
    this.flinch = Math.max(0, this.flinch - dt * 3.2);
    this.recoilKick = Math.max(0, this.recoilKick - dt * 5.5);
    this.flashTimer = Math.max(0, this.flashTimer - dt);
    this.updateMuzzleFlash();
    this.sinceSeen += dt;
    this.staggerTimer = Math.max(0, this.staggerTimer - dt);

    if (this.neutralized) {
      this.updateNeutralized(dt);
      return;
    }

    // Vision is staggered to keep raycasts cheap.
    this.visionTimer -= dt;
    if (this.visionTimer <= 0 || this.visiblePlayer) {
      this.visionTimer = 0.14 + Math.random() * 0.12;
      if (context.grace <= 0 || this.alerted) this.updateVision();
    }

    if (!this.alerted) {
      this.state = 'guard';
      this.moveSpeed = 0;
      if(this.patrol && context.grace<=0 && !this.player.dead){
        this.patrolWait-=dt;
        if(this.patrolWait<=0){
          const goal=this.patrol[this.patrolIndex];
          this.baseHeading=yawToFace(goal.x-this.position.x,goal.z-this.position.z);
          if(this.moveToward(goal,1.18,dt)||this.blockedTimer>.42){
            this.patrolIndex=(this.patrolIndex+1)%this.patrol.length;
            this.patrolWait=1.6;
          }
        }
      }
      this.yaw = dampAngle(this.yaw, this.baseHeading + Math.sin(this.time * 0.35) * 0.22, this.patrol?4:1.4, dt);
      this.root.rotation.y = this.yaw;
      this.animateIdle(dt);
      this.aimGun(this.getSceneForwardPoint(2.4, 0.25));
      this.updateArms();
      this.updateLaser(0);
      return;
    }

    const playerAlive = !this.player.dead;
    if (!playerAlive) {
      this.moveSpeed = 0;
      this.animateIdle(dt);
      this.updateLaser(0);
      this.aimGun(this.getSceneForwardPoint(2.4, 1.2));
      this.updateArms();
      this.root.updateMatrixWorld(true);
      return;
    }

    if (this.visiblePlayer) {
      this.sinceSeen = 0;
      this.rememberPlayer();
    }

    const dx = this.lastKnown.x - this.position.x;
    const dz = this.lastKnown.z - this.position.z;
    const scanning=this.state==='search' && !this.visiblePlayer && Math.hypot(dx,dz)<1.5;
    const targetYaw = scanning ? this.searchHeading + Math.sin(this.time*2.2)*.82 : yawToFace(dx,dz);
    if(!scanning) this.searchHeading=this.yaw;
    this.updateMovement(dt);
    // Evaluate fire permission using this frame's facing, crouch and raised
    // weapon, not the previous frame's lowered/hidden pose.
    this.yaw=dampAngle(this.yaw,targetYaw,this.state==='aim'||this.state==='burst'?8.5:3.2,dt);
    this.root.rotation.y=this.yaw;
    this.animateIdle(dt);
    this.aimGun(this.weaponRaise>0.3?this.getAimPoint(this.burstQueue[0]||'body'):this.getSceneForwardPoint(2.4,0.25));
    this.updateArms();

    // Combat state machine.
    if (this.state === 'guard') {
      this.state = 'aim';
      this.aimTimer = this.reaction * (0.8 + Math.random() * 0.55);
      this.burstQueue = ['body', 'body', 'head'];
    }

    if (this.staggerTimer <= 0 && !this.coverBlocksFire()) {
      if (this.state === 'aim') {
        this.aimTimer -= dt;
        if (this.aimTimer <= 0) {
          if (this.visiblePlayer || this.canSuppress()) {
            const pit=this.player.game?.endless;
            if(pit && !pit.tryBurst()) this.aimTimer=.32;
            else {
              this.state = 'burst';
              this.shotTimer = 0;
            }
          } else {
            this.state = 'search';
            this.searchTimer = 1.5;
          }
        }
      } else if (this.state === 'burst') {
        this.shotTimer -= dt;
        if (this.shotTimer <= 0) {
          if (!this.visiblePlayer && !this.canSuppress()) {
            this.state = 'recover';
            this.recoverTimer = 0.9 + Math.random() * 0.7;
          } else {
            const fired=this.fireCurrentShot();
            if (this.state !== 'burst') {
              this.shotTimer=0;
            } else if (!fired) {
              this.shotTimer=0.06;
            } else if (this.burstQueue.length === 0) {
              this.state = 'recover';
              this.recoverTimer = 1.35 + Math.random() * 1.15;
            } else {
              const high=this.burstQueue[0]==='head';
              const pit=this.player.game?.endless;
              // Commit the last shot to the lit point. A lateral dodge after
              // the laser rises now works even against a close-range attacker.
              if(high && pit) this.committedHead=this.lastKnownHead.clone();
              this.shotTimer = high ? (pit ? .78 : .42) : (pit ? .46 : .3)+Math.random()*.14;
            }
          }
        }
      } else if (this.state === 'recover') {
        this.recoverTimer -= dt;
        if (this.visiblePlayer && this.recoverTimer <= 0) {
          this.state = 'aim';
          this.aimTimer = 0.55 + Math.random() * 0.55;
          this.burstQueue = ['body', 'body', 'head'];
        } else if (!this.visiblePlayer && this.recoverTimer <= 0) {
          this.state = 'search';
          this.searchTimer = 2.4;
        }
      } else if (this.state === 'search') {
        this.searchTimer -= dt;
        if (this.visiblePlayer) {
          this.state = 'aim';
          this.aimTimer = 0.55 + Math.random() * 0.45;
          this.burstQueue = ['body', 'body', 'head'];
        } else if (this.searchTimer <= 0) {
          this.state = 'aim';
          this.aimTimer = 0.65;
          this.burstQueue = ['body', 'body', 'head'];
        }
      }
    }

    this.aimTargetPart=this.burstQueue[0]||'body';
    if(this.state!=='burst' || this.aimTargetPart!=='head') this.committedHead=null;
    const aimPoint=this.getAimPoint(this.aimTargetPart);

    let laserStrength = 0;
    if (!this.coverBlocksFire() && (this.visiblePlayer || this.canSuppress())) {
      if (this.state === 'aim') laserStrength = THREE.MathUtils.clamp(1-this.aimTimer/.88,0,1);
      else if (this.state === 'burst') laserStrength = this.aimTargetPart==='head' ? 1.85 : 1;
    }
    this.updateLaser(laserStrength, aimPoint);
  }

  updateMuzzleFlash() {
    if (this.flashTimer > 0) {
      const t = Math.min(1, this.flashTimer / 0.06);
      if (!this.flashShown) {
        this.flashShown = true;
        this.muzzleFlash.material.rotation = Math.random() * Math.PI;
        this.muzzleFlare.scale.x = 0.55 + Math.random() * 0.2;
      }
      this.muzzleFlash.material.opacity = t;
      this.muzzleFlash.visible = true;
      this.muzzleFlare.material.opacity = 0.8 * t;
      this.muzzleFlare.visible = true;
      this.muzzleLight.intensity = 10 * t;
      this.muzzleFlash.scale.setScalar(0.36 + Math.random() * 0.14);
    } else {
      this.flashShown = false;
      this.muzzleFlash.material.opacity = 0;
      this.muzzleFlash.visible = false;
      this.muzzleFlare.material.opacity = 0;
      this.muzzleFlare.visible = false;
      this.muzzleLight.intensity = 0;
    }
  }

  updateNeutralized(dt) {
    this.laserMat.opacity = 0;
    this.muzzleFlash.visible = false;
    this.muzzleFlare.visible = false;
    this.muzzleLight.intensity = 0;
    this.fallT = Math.min(1, this.fallT + dt * (this.dead ? 2.7 : 1.6));
    const ease = 1 - Math.pow(1 - this.fallT, 3);
    this.visual.rotation.x = this.fallDirection * 1.42 * ease;
    this.visual.rotation.z = this.fallDirection * 0.08 * ease;
    this.visual.position.y = -0.06 * ease;
    this.visual.position.z = 0.24 * ease * this.fallDirection;
    // The contact shadow stretches under the fallen body and thins out.
    const size = SHADOW_SIZE * (1 - 0.2 * this.crouchT);
    this.shadow.scale.set(size * (1 + 0.25 * ease), 1, size * (1 + 1.5 * ease));
    this.shadow.position.z = 0.78 * ease * this.fallDirection;
    this.shadow.material.opacity = SHADOW_OPACITY * (1 - 0.45 * ease);
    this.root.updateMatrixWorld(true);
  }

  animateIdle(dt) {
    const breathing = Math.sin(this.time * 1.8) * 0.006;
    this.visual.position.y = this.flinch * 0.02;
    this.visual.rotation.z = this.flinch * 0.08 + Math.sin(this.time * 0.8) * 0.004;
    if (this.flinch > 0.01) {
      this.visual.rotation.x = -this.flinch * 0.12;
    } else if (!this.neutralized) {
      this.visual.rotation.x *= 0.8;
    }
    const hidden = this.cover && this.coverPhase === 'hidden';
    const duck = hidden && this.cover.crouch ? 1 : 0;
    this.crouchT += (duck - this.crouchT) * (1 - Math.exp(-12 * dt));
    this.height = 1.8 - this.crouchT * 0.78;
    const wantsLean=this.cover && ['peeking','exposed'].includes(this.coverPhase) ? (this.cover.lean || 0) : 0;
    this.lean+=(wantsLean-this.lean)*(1-Math.exp(-12*dt));
    const base=this.position.clone().add(V(0,1.66-this.crouchT*0.78,0));
    const right=V(Math.cos(this.yaw),0,-Math.sin(this.yaw));
    const offset=enemyPeekOffset(this.world,base,right,this.lean);
    const amount=offset.dot(right)/0.52, angle=-amount*0.55;
    this.poseLean=amount;
    // Bend from the waist instead of translating a nearly upright torso off
    // the legs. Keep the same lateral head reach used by cover selection.
    this.leanPivot.rotation.z=angle;
    this.leanPivot.position.set(amount*0.52+0.66*Math.sin(angle),
      1-this.crouchT*0.78-Math.abs(amount)*0.03,0);
    this.pelvis.position.set(this.leanPivot.position.x,-this.crouchT*0.78-Math.abs(amount)*0.03,0);
    this.coatTail.scale.y = 1 - this.crouchT * 0.75;
    this.coatTail.position.y = 0.85 + this.crouchT * 0.16;
    this.chestHitbox.scale.y = 1 - this.crouchT * 0.1;
    const shadowSize = SHADOW_SIZE * (1 - 0.2 * this.crouchT);
    this.shadow.scale.set(shadowSize, 1, shadowSize);
    const raised = this.alerted && !this.player.dead && !this.coverBlocksFire() &&
      (this.state === 'aim' || this.state === 'burst') ? 1 : 0;
    this.weaponRaise += (raised - this.weaponRaise) * (1 - Math.exp(-16 * dt));
    const low=this.alerted?V(.16,1.085,-.30):V(.304,.827,-.149);
    this.gun.position.lerpVectors(low,V(.07,1.37,-.35),this.weaponRaise);
    this.gun.position.x=THREE.MathUtils.lerp(low.x,.07,THREE.MathUtils.smoothstep(this.weaponRaise,.15,.65));
    this.gun.position.y=THREE.MathUtils.lerp(low.y,1.37,THREE.MathUtils.smoothstep(this.weaponRaise,0,.8));
    this.gun.position.z=THREE.MathUtils.lerp(low.z,-.35,THREE.MathUtils.smoothstep(this.weaponRaise,0,.6));
    const peek=amount;
    this.gun.position.x+=peek*0.015;
    this.gun.position.z-=Math.abs(peek)*0.01;
    this.gait.update(this,dt,amount);
    this.leanPivot.position.y+=breathing;
    const carry=1-this.weaponRaise;
    this.gun.position.z+=this.gait.arm*(this.alerted?.066:.142)*carry;
    this.gun.position.y+=(this.gait.heave*.34+Math.abs(this.gait.arm)*.036)*carry;
    this.gunReadyPosition=this.gun.position.clone();
    // A style may add its own pose adjustments (coat panels, hat tilt, ...).
    if (this.stylePose) this.stylePose(this);
  }

  updateArms() {
    const support=THREE.MathUtils.smoothstep(this.weaponRaise,0.12,0.75);
    for (const arm of this.arms) {
      const grip=this.upperBody.worldToLocal(this.gun.localToWorld(this.gun.userData.grips[arm.side<0?0:1].clone()));
      const {arm:swing,weight,run}=this.gait;
      const relaxed=V(arm.side*(.297+.018*weight),
        .795+.088*Math.abs(swing)+.104*run,.014-.099*(1-weight)-swing*(.215+.073*run));
      const target=grip.clone();
      if(arm.side<0) {
        // Bring the support hand forward before it crosses the waist.
        target.set(
          THREE.MathUtils.lerp(relaxed.x,grip.x,THREE.MathUtils.smoothstep(support,.3,1)),
          THREE.MathUtils.lerp(relaxed.y,grip.y,THREE.MathUtils.smoothstep(support,0,.65)),
          THREE.MathUtils.lerp(relaxed.z,grip.z,THREE.MathUtils.smoothstep(support,0,.6)));
      }
      const freeRotation=new THREE.Quaternion().setFromEuler(new THREE.Euler(-.06,0,arm.side*.08));
      const rotation=arm.side>0?this.gun.quaternion:freeRotation.slerp(this.gun.quaternion,support);
      poseArm(arm,target,rotation,support);
    }
    this.root.updateMatrixWorld(true);
  }

  updateVision() {
    if (this.player.dead) {
      this.visiblePlayer = false;
      return;
    }
    const px = this.player.position.x;
    const pz = this.player.position.z;
    const dx = px - this.position.x;
    const dz = pz - this.position.z;
    const dist = Math.hypot(dx, dz);
    const tuning=this.world.encounter;
    const range=tuning ? (this.visiblePlayer ? tuning.track : tuning.acquire) : 52;
    if (dist > range) {
      this.visiblePlayer = false;
      return;
    }
    const fx = -Math.sin(this.yaw);
    const fz = -Math.cos(this.yaw);
    const dot = (dx * fx + dz * fz) / Math.max(0.001, dist);
    const fovLimit = dist < 7 ? -0.8 : 0.28;
    if (!this.alerted && dot < fovLimit) {
      this.visiblePlayer = false;
      return;
    }

    const eye = this.getHeadSphere().center.add(V(0, -0.08, 0));
    const head = this.player.getHeadSphere().center;
    const chest = this.player.getChestPoint();
    const canSeeHead = this.world.lineOfSight(eye, head);
    const canSeeChest = this.world.lineOfSight(eye, chest);
    this.visiblePlayer = canSeeHead || canSeeChest;

    if (this.visiblePlayer) {
      // A sound alert may have already run down the timer before first sight.
      if(tuning && this.state==='aim' && this.sinceSeen>1.15) {
        this.aimTimer=Math.max(this.aimTimer,.75);
      }
      this.rememberPlayer();
      if (!this.alerted) this.alert(this.player.position, 'visual');
    }
  }

  rememberPlayer() {
    this.hasVisualMemory = true;
    this.sinceSeen = 0;
    this.lastKnown.copy(this.player.position);
    this.lastKnownHead.copy(this.player.getHeadSphere().center);
    this.lastKnownChest.copy(this.player.getChestPoint());
    this.knownMobility = Math.min(1, this.player.horizontalSpeed / 6.5);
    this.knownCrouching = this.player.crouching;
    this.knownGrounded = this.player.grounded;
  }

  canSuppress() {
    // Finish a short burst at the observed position, then search. Noise alone
    // cannot grant a visual memory or start endless fire through a partition.
    if (!this.hasVisualMemory || this.sinceSeen > 1.15) return false;
    const tuning=this.world.encounter;
    return !tuning || this.position.distanceToSquared(this.player.position)<=tuning.track**2;
  }

  getAimPoint(part) {
    return part === 'head' ? (this.committedHead ?? this.lastKnownHead) : this.lastKnownChest;
  }

  alert(pos, source = 'noise', delay = 0) {
    const wasAlerted = this.alerted;
    this.alerted = true;
    // A real gunshot gives a sound location. Other enemies firing only wake
    // guards; they must never broadcast the hidden player's current position.
    if (pos && source !== 'visual' && (source === 'gunshot' || !wasAlerted)) {
      this.lastKnown.copy(pos);
      if (source === 'gunshot' || !this.hasVisualMemory) {
        this.lastKnownHead.copy(pos).y += 1.66;
        this.lastKnownChest.copy(pos).y += 1.15;
      }
    }
    if (!wasAlerted) {
      this.coverDecisionTimer = 0.25 + Math.random() * 0.3;
      const reactionScale = source === 'gunshot' ? 0.7 : 1;
      this.aimTimer = this.reaction * reactionScale * (0.8 + Math.random() * 0.5);
      this.state = 'aim';
      this.burstQueue = ['body', 'body', 'head'];
      this.aimTargetPart = 'body';
      if (source === 'visual') this.sinceSeen = 0;
      this.callbacks.onAlert(this, source);
    }
    if (delay > 0) this.staggerTimer = Math.max(this.staggerTimer, delay);
  }

  coverBlocksFire() {
    return this.coverPhase === 'moving' || this.coverPhase === 'hidden' || this.coverPhase === 'peeking';
  }

  moveToward(point, speed, dt) {
    const destination = point.clone();
    destination.x = Math.max(this.zone[0], Math.min(this.zone[1], destination.x));
    destination.z = Math.max(this.zone[2], Math.min(this.zone[3], destination.z));
    const delta = destination.sub(this.position); delta.y = 0;
    if (delta.length() < 0.045) return true;
    const before = this.position.clone();
    delta.setLength(Math.min(delta.length(), speed * dt));
    this.world.moveHorizontal(this.position, delta.x, delta.z, this.radius, this.height, this.floor, 0.03);
    // Do not walk off a platform or get clamped back inside a solid at a zone edge.
    if (Math.abs(this.world.walkableTop(this.position.x, this.position.z, this.radius, this.floor + 0.02) - this.floor) > 0.03) this.position.copy(before);
    this.moveSpeed = this.position.distanceTo(before) / Math.max(dt, 0.0001);
    this.blockedTimer = this.moveSpeed < 0.08 ? this.blockedTimer + dt : 0;
    this.root.position.copy(this.position);
    return Math.hypot(point.x - this.position.x, point.z - this.position.z) < 0.07;
  }

  retreatToCover() {
    this.coverPhase = 'moving';
    this.coverPath = [this.cover.hide.clone()];
    this.state = 'recover';
    this.recoverTimer = 0.5;
    this.blockedTimer = 0;
  }

  abandonCover() {
    if(this.cover?.box) this.rejectedCover.set(this.cover.box,this.time+15);
    this.cover=null; this.coverPath=[]; this.coverPhase='none';
    this.coverDecisionTimer=1.5; this.blockedTimer=0; this.coverStallTime=0;
    this.fireBlockedSince=null;
    this.state=this.visiblePlayer?'aim':'search';
    this.aimTimer=.45; this.searchTimer=2.4;
    this.burstQueue=['body','body','head'];
  }

  recoverBlockedFire() {
    if(this.fireBlockedSince===null) this.fireBlockedSince=this.time;
    // Allow the draw / crouch / lean transition to settle before changing plan.
    if(this.time-this.fireBlockedSince<.65) return;
    if(this.cover) {
      if(this.peekAdjustments<2 && this.coverPhase==='exposed') {
        const right=V(Math.cos(this.yaw),0,-Math.sin(this.yaw));
        const point=this.cover.peek.clone().addScaledVector(right,(this.cover.lean||1)*.26);
        this.peekAdjustments++;
        if(point.x>=this.zone[0] && point.x<=this.zone[1] && point.z>=this.zone[2] && point.z<=this.zone[3] &&
          clearPosition(this.world,point,this.radius) && clearRoute(this.world,this.position,point,this.radius)) {
          this.cover.peek.copy(point); this.coverPath=[point.clone()]; this.coverPhase='peeking';
          this.state='aim'; this.aimTimer=.45; this.fireBlockedSince=null;
          return;
        }
      }
      // Preserve the outgoing direction through the first stride. Picking
      // a random side here could immediately send the actor back into the
      // same corner, outside the navigation graph.
      if(this.cover.lean) {
        this.strafeDir=Math.sign(this.cover.lean);
        this.strafeTimer=1.36;
      }
      this.abandonCover();
    } else {
      // Local movement resumes in recover, so a blocked pistol cannot freeze
      // an enemy in a burst indefinitely even away from a chosen cover.
      this.state='recover'; this.recoverTimer=.35; this.fireBlockedSince=null;
    }
  }

  pursue(dt,speed=this.elite?2.7:2.3) {
    this.pursuitTimer -= dt;
    if (this.pursuitTimer <= 0 || !this.pursuitGoal || this.pursuitGoal.distanceTo(this.lastKnown) > 1.2) {
      this.pursuitGoal = this.lastKnown.clone();
      this.pursuitPath = this.world.findRoute(this.position,this.lastKnown,this.zone);
      this.pursuitTimer = 0.8;
    }
    const point = this.pursuitPath[0];
    if (point && this.moveToward(point,speed,dt)) this.pursuitPath.shift();
  }

  updateMovement(dt) {
    this.moveSpeed = 0;
    this.coverDecisionTimer -= dt;
    if(this.cover && this.coverPhase==='exposed') {
      this.coverStallTime+=dt;
      if(this.coverStallTime>7) this.abandonCover();
    }
    if (this.staggerTimer > 0.2) return;
    const distance = Math.hypot(this.lastKnown.x-this.position.x,this.lastKnown.z-this.position.z);
    if (this.aggression && this.state !== 'burst' &&
      ((!this.visiblePlayer && this.sinceSeen > 1.2 && distance > 1.3) ||
       (this.visiblePlayer && distance > 8 && this.bodyHits === 0))) {
      this.cover = null; this.coverPhase = 'none'; this.coverPath = [];
      if (!this.visiblePlayer) { this.state = 'search'; this.searchTimer = 1.5; }
      this.pursue(dt); return;
    }
    if (this.cover && ((!this.visiblePlayer && this.sinceSeen > 6 && this.coverPhase === 'exposed' && this.coverTimer > 0.5) || this.blockedTimer > 0.65)) {
      this.abandonCover();
    }
    if (!this.cover && this.coverDecisionTimer <= 0 && this.state !== 'burst' && this.hasVisualMemory) {
      this.coverDecisionTimer = 1.5 + Math.random() * 0.5;
      for(const [box,until] of this.rejectedCover) if(until<=this.time) this.rejectedCover.delete(box);
      // Reserve occupied hiding places, releasing them as soon as a guard
      // moves on. Reservations never share a player's hidden location.
      const excluded=new Set(this.rejectedCover.keys());
      for(const ally of this.manager?.enemies||[]) {
        if(ally!==this && !ally.neutralized && ally.cover?.box) excluded.add(ally.cover.box);
      }
      this.cover = findCover(this.world, this.position, this.lastKnownHead, this.zone, this.radius,excluded);
      if (this.cover) {
        this.peekAdjustments=0; this.coverStallTime=0; this.fireBlockedSince=null;
        this.coverPhase = 'moving'; this.coverPath = this.cover.path.map(p => p.clone());
        this.state = 'recover'; this.recoverTimer = 0.5;
      }
    }
    if (this.cover) {
      if (this.coverPhase === 'moving' || this.coverPhase === 'peeking') {
        const point = this.coverPath[0];
        if (!point || this.moveToward(point, this.elite ? 2.6 : 2.2, dt)) this.coverPath.shift();
        if (!this.coverPath.length) {
          if (this.coverPhase === 'moving') {
            this.coverPhase = 'hidden'; this.coverTimer = this.aggression ? 0.4 + Math.random()*0.3 : 0.65 + Math.random() * 0.6;
          } else {
            this.coverPhase = 'exposed'; this.coverTimer = 0;
            this.visionTimer = 0;
            this.state = 'aim'; this.aimTimer = 0.6 + Math.random() * 0.25;
            this.burstQueue = ['body', 'body', 'head'];
          }
        }
      } else if (this.coverPhase === 'hidden') {
        this.coverTimer -= dt;
        if (this.coverTimer <= 0) {
          this.coverPhase = 'peeking'; this.coverPath = [this.cover.peek.clone()];
        }
      } else if (this.coverPhase === 'exposed') {
        this.coverTimer += dt;
        if (this.state === 'recover' || this.coverTimer > 3.5 && this.state !== 'burst') {
          if (this.aggression && this.bodyHits===0 && this.visiblePlayer && distance>5) {
            this.cover=null; this.coverPhase='none'; this.coverDecisionTimer=2;
            this.state='aim'; this.aimTimer=0.65; this.burstQueue=['body','body','head']; return;
          }
          // Recheck protection against a newly observed angle before reusing it.
          if (this.visiblePlayer && this.cover.threat.distanceTo(this.lastKnownHead) > 3) {
            this.cover = null; this.coverPhase = 'none'; this.coverDecisionTimer = 0;
          } else this.retreatToCover();
        }
      }
      return;
    }
    if (!this.visiblePlayer && this.state === 'search') {
      if(distance>1.3){
        if(this.world.navigationNodes?.length) this.pursue(dt,1.15);
        else this.moveToward(this.lastKnown,1.15,dt);
      }
      return;
    }
    if(this.aggression && this.visiblePlayer && distance>5 && this.state!=='burst' && this.bodyHits===0) {
      this.pursue(dt); return;
    }
    // No safe cover in this pocket: sidestep locally instead of rushing into a wall.
    if (this.state === 'burst') return;
    this.strafeTimer -= dt;
    if (this.strafeTimer <= 0) { this.strafeTimer = 1.4; this.strafeDir *= -1; }
    const offset = this.lastKnown.clone().sub(this.position); offset.y = 0; offset.normalize();
    const side = V(-offset.z, 0, offset.x).multiplyScalar(this.strafeDir * 0.6);
    this.moveToward(this.position.clone().add(side), 0.7, dt);
  }
  getSceneForwardPoint(distance, y) {
    return V(
      this.position.x - Math.sin(this.yaw) * distance,
      this.position.y + y,
      this.position.z - Math.cos(this.yaw) * distance,
    );
  }

  getHeadSphere(target = new THREE.Sphere()) {
    this.headHitbox.getWorldPosition(target.center);
    target.radius = 0.23;
    return target;
  }

  getChestPoint(target = new THREE.Vector3()) {
    return this.chestHitbox.getWorldPosition(target);
  }

  aimGun(targetWorld) {
    if (!this.gun || !this.gun.parent) return;
    if(this.gunReadyPosition) this.gun.position.copy(this.gunReadyPosition);
    const parent = this.gun.parent;
    parent.updateWorldMatrix(true, false);
    const localTarget = parent.worldToLocal(targetWorld.clone());
    const dx = localTarget.x - this.gun.position.x;
    const dy = localTarget.y - this.gun.position.y;
    const dz = localTarget.z - this.gun.position.z;
    const yaw = Math.atan2(-dx, -dz);
    const pitch = Math.atan2(dy, Math.max(0.001, Math.hypot(dx, dz)));
    this.gun.rotation.order = 'YXZ';
    this.gun.rotation.x = pitch + this.recoilKick * 0.25;
    this.gun.rotation.y = yaw;
    // Counter-roll the wrists so the pistol stays steadier than the torso.
    this.gun.rotation.z = this.recoilKick * 0.06 + (this.poseLean || 0)*0.36;
    const result=fitWeapon(this.world,this.gun,sidearmVolumes,this.getHeadSphere().center,
      this.gun.position.clone(),this.gun.rotation.clone(),
      V(0.14,1.11,-0.19),new THREE.Euler(1.15,0,0,'YXZ'));
    this.weaponObstructed=result.hidden || result.amount>0.025;
    this.gun.visible=!result.hidden;
  }

  updateLaser(strength, aimPoint) {
    if (this.weaponObstructed || !aimPoint || strength <= 0.01) {
      this.laserMat.opacity += (0 - this.laserMat.opacity) * 0.22;
      if (this.laserMat.opacity < 0.01) this.laser.visible = false;
      return;
    }
    this.laser.visible = true;
    const origin = this.getMuzzleWorld(laserOrigin);
    const target = laserTarget.copy(aimPoint);
    const delta = laserDelta.subVectors(target, origin);
    const dist = delta.length();
    const hit = this.world.raycastWorld(origin, delta.normalize(), dist);
    if (hit) target.copy(hit.point);
    this.laserRibbon.setEnds(origin.x, origin.y, origin.z, target.x, target.y, target.z);
    this.laserMat.opacity += (strength * 0.27 - this.laserMat.opacity) * 0.24;
  }

  getMuzzleWorld(target = new THREE.Vector3()) {
    this.root.updateMatrixWorld(true);
    return this.gun.localToWorld(target.copy(this.gun.userData.muzzle));
  }

  fireCurrentShot() {
    if (this.coverBlocksFire() || (!this.visiblePlayer && !this.canSuppress()) || this.player.dead) return false;
    const target = this.getAimPoint(this.burstQueue[0] || 'body').clone();
    this.aimGun(target);
    const muzzle = this.getMuzzleWorld();
    const eye=this.getHeadSphere().center;
    if (this.weaponObstructed || sweepFraction(this.world,eye,muzzle.clone().sub(eye),0.015,true)<0.99) {
      this.recoverBlockedFire();
      return false;
    }
    if(this.weaponRaise<0.9 || this.crouchT>0.15) return false;
    const path=target.clone().sub(muzzle);
    const nearCover=this.world.raycastWorld(muzzle,path.clone().normalize(),Math.min(0.7,path.length()));
    if(nearCover) { this.recoverBlockedFire(); return false; }
    this.fireBlockedSince=null;
    this.coverStallTime=0;
    const part = this.burstQueue.shift() || 'body';
    this.aimTargetPart = part;
    this.shotsFired++;
    this.lastShotAt = this.time;
    this.flashTimer = 0.06;
    this.recoilKick = 0.22;
    this.staggerTimer = 0.02;
    const spread = this.computeSpread(part);
    this.callbacks.onEnemyFire(this, { muzzle, targetPart: part, target, spread });
    return true;
  }

  computeSpread(part) {
    const dist = this.position.distanceTo(this.lastKnown);
    const base = part === 'head' ? 0.0058 : 0.0088;
    let spread = base * (0.9 + dist * 0.015);
    const mobility = this.knownMobility;
    spread *= 1 + mobility * 0.75;
    if (this.knownCrouching) spread *= 0.82;
    if (!this.knownGrounded) spread *= 1.2;
    if (!this.visiblePlayer) spread *= 1.45;
    spread *= 1.05 + (1 - this.accuracy) * 0.65;
    if (this.bodyHits > 0) spread *= 1.12;
    if (this.limbHits > 0) spread *= 1.1;
    if (this.elite) spread *= 0.86;
    const tuning=this.world.encounter;
    if(tuning) {
      const fade=THREE.MathUtils.smoothstep(dist,tuning.falloffStart,tuning.track);
      spread *= 1+(tuning.maxSpreadFactor-1)*fade;
    }
    return spread;
  }

  takeBullet(part, direction, point) {
    if (this.neutralized) return false;
    this.flinch = 1;
    this.staggerTimer = 0.28;
    this.laserMat.opacity = 0;
    this.coverDecisionTimer = 0;
    if (this.cover && this.coverPhase === 'exposed') this.retreatToCover();

    if (part === 'head') {
      this.neutralize('head', direction);
      return true;
    }
    if (part === 'body') {
      this.bodyHits++;
      if (this.bodyHits >= 3) {
        this.neutralize('body', direction);
      }
      return true;
    }
    this.limbHits++;
    if (this.limbHits >= 3) {
      this.neutralize('limb', direction);
      return true;
    }
    return true;
  }

  neutralize(cause, direction = null) {
    if (this.neutralized) return;
    this.neutralized = true;
    this.dead = cause === 'head';
    this.downed = !this.dead;
    this.state = 'downed';
    this.laser.visible = false;
    this.laserMat.opacity = 0;
    this.muzzleFlash.visible = false;
    this.muzzleFlare.visible = false;
    this.muzzleLight.intensity = 0;
    this.fallT = 0;
    if (direction) {
      const right = new THREE.Vector3().crossVectors(direction, V(0, 1, 0));
      this.fallDirection = right.y > 0 ? -1 : 1;
      if (Math.random() < 0.3) this.fallDirection *= -1;
    } else {
      this.fallDirection = Math.random() < 0.5 ? -1 : 1;
    }
    if (cause === 'head') {
      if (this.manager) this.manager.spawnHeadBurst(this.getHeadSphere().center);
      this.headVisual.visible = false;
      this.headHitbox.visible = false;
      this.visual.position.y = 0.02;
    }
    if (this.manager) this.manager.neutralizedCount++;
    this.callbacks.onNeutralized(this, { cause });
  }

  getDebugState() {
    return {
      id: this.id,
      x: +this.position.x.toFixed(2),
      y: +this.position.y.toFixed(2),
      z: +this.position.z.toFixed(2),
      alerted: this.alerted,
      visiblePlayer: this.visiblePlayer,
      state: this.state,
      bodyHits: this.bodyHits,
      neutralized: this.neutralized,
      dead: this.dead,
      downed: this.downed,
      aimTargetPart: this.aimTargetPart,
      burstQueue: [...this.burstQueue],
      shotsFired: this.shotsFired,
      lastKnown: this.lastKnown.toArray(),
      lastKnownHead: this.lastKnownHead.toArray(),
      sinceSeen: this.sinceSeen,
      pose: this.crouchT > 0.5 ? 'crouched' : this.weaponRaise > 0.5 ? 'aiming' : 'low-ready',
      crouch: this.crouchT,
      peek: this.lean,
      coverPhase: this.coverPhase,
      peekAdjustments: this.peekAdjustments,
      rejectedCover: this.rejectedCover.size,
      weaponObstructed: !!this.weaponObstructed,
      coverName: this.cover?.box.name || null,
      coverHide: this.cover?.hide.toArray() || null,
      coverPeek: this.cover?.peek.toArray() || null,
      pursuing: this.aggression>0 && this.pursuitPath.length>0 && this.moveSpeed>0.1,
      pursuitGoal: this.pursuitGoal?.toArray() || null,
    };
  }

  dispose() {
    this.scene.remove(this.root);
    this.scene.remove(this.laser);
    this.laserRibbon.dispose();
    this.laserMat.dispose();
    this.root.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      const materials = obj.material
        ? (Array.isArray(obj.material) ? obj.material : [obj.material])
        : [];
      for (const material of materials) {
        if (material === invisibleHitMaterial) continue;
        // Material.dispose() does not release its texture maps. Each enemy owns
        // its muzzle-flash canvas, so release the map with the material.
        for (const value of Object.values(material)) {
          if (value?.isTexture) value.dispose();
        }
        material.dispose();
      }
    });
  }
}

export class EnemyManager {
  constructor({ scene, world, player, callbacks }) {
    this.scene = scene;
    this.world = world;
    this.player = player;
    this.callbacks = callbacks;
    this.enemies = [];
    this.neutralizedCount = 0;
    this.globalAlerted = false;
    this.grace = 2.2;
    this.bursts = null;
    this.flash = new THREE.PointLight(0xffc47d, 0, 6, 2);
    this.scene.add(this.flash);
    // Fixed-cast chapters size the instanced far cast to their roster. The
    // endless arena reserves a taller roster because it spawns guards live.
    this.capacity = world.maxGuards || (world.enemySpecs || ENEMY_SPECS).length;
    this.distant = new DistantCast(scene, this.capacity);
    this.build();
  }

  prepareRender(camera) {
    let brightest = null;
    this.distant.mesh.count = 0;
    const threshold = 18 * (78 / camera.fov);
    for (const e of this.enemies) {
      e.root.visible = !this.world.occluded(camera.position, e.position, e.neutralized ? 2.6 : 1.55);
      const distance = camera.position.distanceToSquared(e.position);
      e.lowDetail = distance > (threshold + (e.lowDetail ? -1 : 1)) ** 2;
      e.visual.visible = !e.lowDetail || e.flashTimer > 0;
      if (e.root.visible && !e.visual.visible) this.distant.add(e);
      if (e.muzzleLight.intensity > (brightest?.intensity || 0)) brightest = e.muzzleLight;
    }
    this.distant.commit();
    this.flash.intensity = brightest?.intensity || 0;
    if (brightest) brightest.getWorldPosition(this.flash.position);
  }

  spawnHeadBurst(position) {
    if (!this.bursts) this.bursts = new HeadBurstPool(this.scene);
    this.bursts.spawn(position);
  }

  create(spec) {
    return new Enemy(spec, {
      scene: this.scene,
      world: this.world,
      player: this.player,
      callbacks: this.callbacks,
      manager: this,
    });
  }

  build(cleared) {
    for (const spec of this.world.enemySpecs || ENEMY_SPECS) {
      if (cleared?.includes(spec.id)) continue;
      this.enemies.push(this.create(spec));
    }
  }

  // Live reinforcement used by the endless arena. Fixed-cast maps never call
  // this; they keep their original build-once lifecycle.
  spawn(spec) {
    if (!spec || this.enemies.length >= this.capacity) return null;
    const enemy = this.create(spec);
    this.enemies.push(enemy);
    return enemy;
  }

  remove(enemy) {
    const index = this.enemies.indexOf(enemy);
    if (index < 0) return false;
    this.enemies.splice(index, 1);
    enemy.dispose();
    return true;
  }

  reset(cleared = []) {
    for (const e of this.enemies) e.dispose();
    this.enemies = [];
    this.globalAlerted = false;
    this.grace = 2.2;
    if (this.bursts) this.bursts.clear();
    this.neutralizedCount = cleared.length;
    this.build(cleared);
  }

  update(dt) {
    if (this.grace > 0) this.grace -= dt;
    for (const [index,e] of this.enemies.entries()) {
      // Sleeping sentries still poll vision. An alert or close approach
      // immediately restores the normal simulation frequency.
      if (!e.alerted && !e.neutralized && e.position.distanceToSquared(this.player.position) > 18 ** 2) {
        e.idleTime = (e.idleTime ?? (index % 6) / 60) + dt;
        if (e.idleTime < .1) continue;
      } else e.idleTime = (e.idleTime || 0) + dt;
      e.update(e.idleTime, this);
      e.idleTime = 0;
    }
    if (this.bursts) this.bursts.update(dt);
  }

  updateCorpses(dt) {
    for (const e of this.enemies) if (e.neutralized) e.updateNeutralized(dt);
    if (this.bursts) this.bursts.update(dt);
  }

  alertAll(position, source = 'gunshot', radius = 55) {
    if (this.grace > 0 && source === 'gunshot') this.grace = 0;
    const limit=this.world.encounter?.hearing[source];
    if (limit!=null) radius=Math.min(radius,limit);
    let woke = false;
    for (const e of this.enemies) {
      if (e.neutralized) continue;
      const d = Math.hypot(e.position.x - position.x, e.position.z - position.z);
      if (d <= radius) {
        e.alert(position, source, source === 'gunshot' ? Math.random() * 0.35 : 0);
        woke = true;
      }
    }
    if (woke && !this.globalAlerted) {
      this.globalAlerted = true;
      this.callbacks.onGlobalAlert(source);
    }
  }

  getHitMeshes() {
    const meshes = [];
    for (const e of this.enemies) {
      if (!e.neutralized) meshes.push(...e.hitMeshes);
    }
    return meshes;
  }

  get remaining() {
    return this.enemies.filter((e) => !e.neutralized).length;
  }

  get total() {
    return this.enemies.length;
  }

  getDebugState() {
    return {
      remaining: this.remaining,
      neutralized: this.neutralizedCount,
      globalAlerted: this.globalAlerted,
      enemies: this.enemies.map((e) => e.getDebugState()),
    };
  }

  dispose() {
    this.scene.remove(this.flash);
    this.flash.dispose();
    this.distant.dispose();
    for (const e of this.enemies) e.dispose();
    this.enemies = [];
    if (this.bursts) {
      this.bursts.dispose();
      this.bursts = null;
    }
  }
}
