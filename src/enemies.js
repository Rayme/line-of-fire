import * as THREE from 'three';
import { findCover } from './tactics.js';
import { peekOffset, sweepFraction } from './peek.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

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

const invisibleHitMaterial = new THREE.MeshBasicMaterial({
  transparent: true,
  opacity: 0,
  depthWrite: false,
  colorWrite: false,
});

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
    this.baseHeading = spec.heading;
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
    this.walkCycle = 0;
    this.pursuitPath = [];
    this.pursuitGoal = null;
    this.pursuitTimer = 0;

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
    this.buildModel();
    this.buildLaser();
    this.root.updateMatrixWorld(true);
  }

  buildModel() {
    const suit = new THREE.MeshStandardMaterial({ color: 0x2b3643, roughness: 0.82, metalness: 0.12, flatShading: true });
    const suitLight = new THREE.MeshStandardMaterial({ color: 0x414d5b, roughness: 0.74, metalness: 0.16, flatShading: true });
    const skin = new THREE.MeshStandardMaterial({ color: 0xd3cebd, roughness: 0.66, metalness: 0.03, flatShading: true });
    const glove = new THREE.MeshStandardMaterial({ color: 0x0c0f13, roughness: 0.9, metalness: 0.02 });
    const gunMetal = new THREE.MeshStandardMaterial({ color: 0x252b33, roughness: 0.36, metalness: 0.75 });
    const red = new THREE.MeshBasicMaterial({ color: 0xff3048, toneMapped: false });
    const edge = new THREE.LineBasicMaterial({ color: 0xb2bec7, transparent: true, opacity: 0.5, depthWrite: false });
    const edgeDim = new THREE.LineBasicMaterial({ color: 0x64727e, transparent: true, opacity: 0.34, depthWrite: false });
    this.materials = { suit, suitLight, skin, edge, edgeDim, red };

    const addMesh = (geo, mat, x, y, z, edgeMat = edge, parent = this.upperBody) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      if (edgeMat) {
        const lines = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
        lines.renderOrder = 2;
        m.add(lines);
      }
      return m;
    };

    // feet / legs
    this.legs = [-1, 1].map(side => {
      const hip = new THREE.Group(); hip.position.set(side * 0.13, 0.86, 0); this.visual.add(hip);
      addMesh(new THREE.BoxGeometry(0.17, 0.42, 0.22), suit, 0, -0.21, 0, edge, hip);
      const knee = new THREE.Group(); knee.position.y = -0.42; hip.add(knee);
      addMesh(new THREE.BoxGeometry(0.16, 0.4, 0.21), suit, 0, -0.2, 0, edge, knee);
      const shoe = addMesh(new THREE.BoxGeometry(0.18, 0.1, 0.32), suitLight, 0, -0.4, 0, edgeDim, knee);
      return { hip, knee, shoe, side };
    });

    // torso
    this.torso = addMesh(new THREE.CapsuleGeometry(0.225, 0.32, 3, 8), suitLight, 0, 1.17, 0, edge);
    // coat tails
    this.coatTail = addMesh(new THREE.BoxGeometry(0.42, 0.42, 0.05), suit, 0, 0.85, 0.12, edgeDim);
    addMesh(new THREE.BoxGeometry(0.25, 0.13, 0.28), suit, 0, 0.87, 0, edgeDim);

    // shoulders and arms
    addMesh(new THREE.BoxGeometry(0.16, 0.15, 0.24), suitLight, -0.3, 1.4, 0, edge);
    addMesh(new THREE.BoxGeometry(0.16, 0.15, 0.24), suitLight, 0.3, 1.4, 0, edge);
    this.arms = [-1, 1].map(side => ({
      side,
      upper: addMesh(new THREE.BoxGeometry(0.13, 1, 0.14), suit, 0, 0, 0, edge),
      fore: addMesh(new THREE.BoxGeometry(0.12, 1, 0.13), suit, 0, 0, 0, edge),
      hand: addMesh(new THREE.BoxGeometry(0.1, 0.11, 0.12), glove, 0, 0, 0, edgeDim),
    }));

    // head and red collar
    this.headVisual = addMesh(new THREE.IcosahedronGeometry(0.145, 2), skin, 0, 1.66, -0.005, edge);
    addMesh(new THREE.CylinderGeometry(0.075, 0.09, 0.13, 6), skin, 0, 1.53, 0, edgeDim);
    const collar = addMesh(new THREE.BoxGeometry(0.3, 0.07, 0.26), red, 0, 1.48, 0, null);
    collar.material = red;
    // tie accent
    addMesh(new THREE.BoxGeometry(0.035, 0.3, 0.015), red, 0, 1.24, -0.235, null);

    // right hand / sidearm
    const gun = new THREE.Group();
    gun.position.set(0.25, 1.22, -0.25);
    this.upperBody.add(gun);
    this.gun = gun;

    const gunPart = (w, h, d, x, y, z, edgeMat = edge) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), gunMetal);
      m.position.set(x, y, z);
      m.castShadow = true;
      const lines = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), edgeMat);
      m.add(lines);
      gun.add(m);
      return m;
    };
    gunPart(0.055, 0.065, 0.29, 0, 0.02, -0.14);
    gunPart(0.05, 0.045, 0.21, 0, -0.02, -0.1);
    gunPart(0.055, 0.14, 0.08, 0, -0.085, 0.015, edgeDim);
    gunPart(0.07, 0.06, 0.11, 0.012, -0.02, -0.28, edgeDim);

    // muzzle flash
    const flashCanvas = document.createElement('canvas');
    flashCanvas.width = 64;
    flashCanvas.height = 64;
    const fctx = flashCanvas.getContext('2d');
    const grad = fctx.createRadialGradient(32, 32, 1, 32, 32, 31);
    grad.addColorStop(0, 'rgba(255,255,230,1)');
    grad.addColorStop(0.2, 'rgba(255,220,150,0.9)');
    grad.addColorStop(0.55, 'rgba(255,120,50,0.35)');
    grad.addColorStop(1, 'rgba(255,70,20,0)');
    fctx.fillStyle = grad;
    fctx.fillRect(0, 0, 64, 64);
    const flashTex = new THREE.CanvasTexture(flashCanvas);
    flashTex.colorSpace = THREE.SRGBColorSpace;
    const flashMat = new THREE.SpriteMaterial({
      map: flashTex,
      color: 0xffd7a0,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    this.muzzleFlash = new THREE.Sprite(flashMat);
    this.muzzleFlash.position.set(0, 0.015, -0.37);
    this.muzzleFlash.scale.setScalar(0.28);
    gun.add(this.muzzleFlash);
    this.muzzleLight = new THREE.PointLight(0xffc47d, 0, 6, 2);
    this.muzzleLight.position.set(0, 0.02, -0.4);
    gun.add(this.muzzleLight);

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
    addHit(new THREE.SphereGeometry(0.19, 10, 8), 'head', 0, 1.66, 0);
    addHit(new THREE.BoxGeometry(0.58, 0.8, 0.36), 'body', 0, 1.15, 0);
    for (const leg of this.legs) {
      addHit(new THREE.BoxGeometry(0.18, 0.42, 0.25), 'limb', 0, -0.21, 0, leg.hip);
      addHit(new THREE.BoxGeometry(0.18, 0.4, 0.25), 'limb', 0, -0.2, 0, leg.knee);
    }
    for (const arm of this.arms) {
      arm.upperHit = addHit(new THREE.BoxGeometry(0.15, 1, 0.16), 'limb', 0, 0, 0);
      arm.foreHit = addHit(new THREE.BoxGeometry(0.14, 1, 0.15), 'limb', 0, 0, 0);
    }

    this.headHitbox = this.hitMeshes[0];
    this.chestHitbox = this.hitMeshes[1];
    this.animateIdle(0);
    this.aimGun(this.getSceneForwardPoint(2.4, 0.25));
    this.updateArms();
  }

  buildLaser() {
    const geo = new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, 0, -1)]);
    const mat = new THREE.LineBasicMaterial({
      color: 0xff2b43,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.laser = new THREE.Line(geo, mat);
    this.laser.frustumCulled = false;
    this.laser.renderOrder = 5;
    this.scene.add(this.laser);
    this.laserMat = mat;
    this.laserGeo = geo;
  }

  get hitMeshesActive() {
    return !this.neutralized;
  }

  update(dt, context) {
    this.time += dt;
    this.flinch = Math.max(0, this.flinch - dt * 3.2);
    this.recoilKick = Math.max(0, this.recoilKick - dt * 5.5);
    this.flashTimer = Math.max(0, this.flashTimer - dt);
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
      this.yaw = dampAngle(this.yaw, this.baseHeading + Math.sin(this.time * 0.35) * 0.22, 1.4, dt);
      this.root.rotation.y = this.yaw;
      this.moveSpeed = 0;
      this.animateIdle(dt);
      this.aimGun(this.getSceneForwardPoint(2.4, 0.25));
      this.updateArms();
      this.root.updateMatrixWorld(true);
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
    const targetYaw = yawToFace(dx, dz);
    this.updateMovement(dt);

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
            this.state = 'burst';
            this.shotTimer = 0;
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
            this.fireCurrentShot();
            if (this.burstQueue.length === 0) {
              this.state = 'recover';
              this.recoverTimer = 1.35 + Math.random() * 1.15;
            } else {
              this.shotTimer = this.burstQueue[0] === 'head' ? 0.42 : 0.3 + Math.random() * 0.14;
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

    // Face the player / last known position.
    this.yaw = dampAngle(this.yaw, targetYaw, this.state === 'aim' || this.state === 'burst' ? 8.5 : 3.2, dt);
    this.root.rotation.y = this.yaw;

    // Aim pose and laser.
    this.aimTargetPart = this.burstQueue[0] || (this.state === 'recover' ? 'body' : 'body');
    const aimPoint = this.getAimPoint(this.aimTargetPart);
    this.animateIdle(dt);
    this.aimGun(this.weaponRaise > 0.3 ? aimPoint : this.getSceneForwardPoint(2.4, 0.25));
    this.updateArms();
    this.root.updateMatrixWorld(true);

    let laserStrength = 0;
    if (!this.coverBlocksFire() && (this.visiblePlayer || this.canSuppress())) {
      if (this.state === 'aim') laserStrength = Math.max(0, Math.min(1, (1 - this.aimTimer / 0.6)));
      else if (this.state === 'burst') laserStrength = 1;
    }
    this.updateLaser(laserStrength, aimPoint);

    if (this.flashTimer > 0) {
      const t = this.flashTimer / 0.06;
      this.muzzleFlash.material.opacity = Math.min(1, t);
      this.muzzleFlash.visible = true;
      this.muzzleLight.intensity = 10 * t;
      this.muzzleFlash.scale.setScalar(0.22 + Math.random() * 0.12);
    } else {
      this.muzzleFlash.material.opacity = 0;
      this.muzzleFlash.visible = false;
      this.muzzleLight.intensity = 0;
    }
  }

  updateNeutralized(dt) {
    this.laserMat.opacity = 0;
    this.muzzleFlash.visible = false;
    this.muzzleLight.intensity = 0;
    this.fallT = Math.min(1, this.fallT + dt * (this.dead ? 2.7 : 1.6));
    const ease = 1 - Math.pow(1 - this.fallT, 3);
    this.visual.rotation.x = this.fallDirection * 1.42 * ease;
    this.visual.rotation.z = this.fallDirection * 0.08 * ease;
    this.visual.position.y = -0.06 * ease;
    this.visual.position.z = 0.24 * ease * this.fallDirection;
    this.root.updateMatrixWorld(true);
  }

  animateIdle(dt) {
    const breathing = Math.sin(this.time * 1.8) * 0.006;
    this.visual.position.y = breathing + this.flinch * 0.02;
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
    const offset=peekOffset(this.world,base,right,this.lean);
    const amount=offset.dot(right)/0.52, angle=-amount*0.16;
    // The head, arms, gun and invisible hitboxes inherit the same waist lean.
    this.leanPivot.rotation.z=angle;
    this.leanPivot.position.set(amount*0.52+0.66*Math.sin(angle),
      1-this.crouchT*0.78+offset.y+0.66*(1-Math.cos(angle)),0);
    this.coatTail.scale.y = 1 - this.crouchT * 0.75;
    this.coatTail.position.y = 0.85 + this.crouchT * 0.16;
    this.chestHitbox.scale.y = 1 - this.crouchT * 0.1;
    const raised = this.alerted && !this.player.dead && !this.coverBlocksFire() &&
      (this.state === 'aim' || this.state === 'burst') ? 1 : 0;
    this.weaponRaise += (raised - this.weaponRaise) * (1 - Math.exp(-10 * dt));
    this.gun.position.lerpVectors(V(0.23, 0.91, -0.17), V(0.16, 1.38, -0.43), this.weaponRaise);
    this.walkCycle += dt * this.moveSpeed * 5;
    for (const leg of this.legs) {
      const phase = this.walkCycle + (leg.side < 0 ? 0 : Math.PI);
      const stride = Math.min(1, this.moveSpeed) * (1 - this.crouchT);
      const footZ = Math.sin(phase) * 0.18 * stride;
      const footY = 0.05 + Math.max(0, Math.cos(phase)) * 0.08 * stride;
      leg.hip.position.y = 0.86 - this.crouchT * 0.62;
      const vertical = leg.hip.position.y - footY;
      const distance = Math.min(0.819, Math.hypot(vertical, footZ));
      const safeAcos = value => Math.acos(Math.max(-1, Math.min(1, value)));
      leg.hip.rotation.x = Math.atan2(-footZ, vertical) + safeAcos((0.42 ** 2 + distance ** 2 - 0.4 ** 2) / (2 * 0.42 * distance));
      leg.knee.rotation.x = -safeAcos((distance ** 2 - 0.42 ** 2 - 0.4 ** 2) / (2 * 0.42 * 0.4));
      leg.shoe.rotation.x = -(leg.hip.rotation.x + leg.knee.rotation.x);
    }
  }

  updateArms() {
    this.root.updateMatrixWorld(true);
    const up = V(0, 1, 0);
    const segment = (mesh, hit, from, to) => {
      const direction = to.clone().sub(from);
      mesh.position.copy(from).add(to).multiplyScalar(0.5);
      mesh.scale.y = direction.length();
      mesh.quaternion.setFromUnitVectors(up, direction.normalize());
      hit.position.copy(mesh.position); hit.quaternion.copy(mesh.quaternion); hit.scale.copy(mesh.scale);
    };
    for (const arm of this.arms) {
      const shoulder = V(arm.side * 0.3, 1.4, 0);
      const grip = this.upperBody.worldToLocal(this.gun.localToWorld(V(arm.side < 0 ? -0.065 : 0.006, -0.075, arm.side < 0 ? -0.05 : 0.015)));
      const axis = grip.clone().sub(shoulder).normalize();
      const bend = V(arm.side * 0.6, -1, 0.1);
      bend.addScaledVector(axis, -bend.dot(axis)).normalize();
      const offset = Math.sqrt(Math.max(0.004, 0.3 ** 2 - shoulder.distanceToSquared(grip) / 4));
      const elbow = shoulder.clone().add(grip).multiplyScalar(0.5).addScaledVector(bend, offset);
      segment(arm.upper, arm.upperHit, shoulder, elbow);
      segment(arm.fore, arm.foreHit, elbow, grip);
      arm.hand.position.copy(grip); arm.hand.quaternion.copy(this.gun.quaternion);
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
    if (dist > 52) {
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
    return this.hasVisualMemory && this.sinceSeen <= 1.15;
  }

  getAimPoint(part) {
    return part === 'head' ? this.lastKnownHead : this.lastKnownChest;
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

  pursue(dt) {
    this.pursuitTimer -= dt;
    if (this.pursuitTimer <= 0 || !this.pursuitGoal || this.pursuitGoal.distanceTo(this.lastKnown) > 1.2) {
      this.pursuitGoal = this.lastKnown.clone();
      this.pursuitPath = this.world.findRoute(this.position,this.lastKnown,this.zone);
      this.pursuitTimer = 0.8;
    }
    const point = this.pursuitPath[0];
    if (point && this.moveToward(point,this.elite?2.7:2.3,dt)) this.pursuitPath.shift();
  }

  updateMovement(dt) {
    this.moveSpeed = 0;
    this.coverDecisionTimer -= dt;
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
      this.cover = null; this.coverPhase = 'none'; this.coverPath = [];
      this.coverDecisionTimer = 1.3; this.blockedTimer = 0;
      this.state = 'search'; this.searchTimer = 2.4;
    }
    if (!this.cover && this.coverDecisionTimer <= 0 && this.state !== 'burst' && this.hasVisualMemory) {
      this.coverDecisionTimer = 1.5 + Math.random() * 0.5;
      this.cover = findCover(this.world, this.position, this.lastKnownHead, this.zone, this.radius);
      if (this.cover) {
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
      if (this.position.distanceTo(this.lastKnown) > 1.3) this.moveToward(this.lastKnown, 1.15, dt);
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
    this.root.updateMatrixWorld(true);
    this.headHitbox.getWorldPosition(target.center);
    target.radius = 0.19;
    return target;
  }

  getChestPoint(target = new THREE.Vector3()) {
    this.root.updateMatrixWorld(true);
    return this.chestHitbox.getWorldPosition(target);
  }

  aimGun(targetWorld) {
    if (!this.gun || !this.gun.parent) return;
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
    this.gun.rotation.z = this.recoilKick * 0.06;
  }

  updateLaser(strength, aimPoint) {
    if (!aimPoint || strength <= 0.01) {
      this.laserMat.opacity += (0 - this.laserMat.opacity) * 0.22;
      if (this.laserMat.opacity < 0.01) this.laser.visible = false;
      return;
    }
    this.laser.visible = true;
    const origin = this.getMuzzleWorld();
    const target = aimPoint.clone();
    const delta = new THREE.Vector3().subVectors(target, origin);
    const dist = delta.length();
    const hit = this.world.raycastWorld(origin, delta.clone().normalize(), dist);
    if (hit) target.copy(hit.point);
    const arr = this.laserGeo.attributes.position.array;
    arr[0] = origin.x;
    arr[1] = origin.y;
    arr[2] = origin.z;
    arr[3] = target.x;
    arr[4] = target.y;
    arr[5] = target.z;
    this.laserGeo.attributes.position.needsUpdate = true;
    this.laserMat.opacity += (strength * 0.27 - this.laserMat.opacity) * 0.24;
  }

  getMuzzleWorld() {
    this.root.updateMatrixWorld(true);
    return this.gun.localToWorld(V(0, 0.015, -0.4));
  }

  fireCurrentShot() {
    if (this.coverBlocksFire() || (!this.visiblePlayer && !this.canSuppress()) || this.player.dead) return;
    const target = this.getAimPoint(this.burstQueue[0] || 'body').clone();
    this.aimGun(target);
    const muzzle = this.getMuzzleWorld();
    const eye=this.getHeadSphere().center;
    if (sweepFraction(this.world,eye,muzzle.clone().sub(eye),0.015,true)<0.99) {
      if(this.cover) this.retreatToCover();
      else { this.state='recover'; this.recoverTimer=0.5; }
      return;
    }
    const part = this.burstQueue.shift() || 'body';
    this.aimTargetPart = part;
    this.shotsFired++;
    this.lastShotAt = this.time;
    this.flashTimer = 0.06;
    this.recoilKick = 0.22;
    this.staggerTimer = 0.02;
    const spread = this.computeSpread(part);
    this.callbacks.onEnemyFire(this, { muzzle, targetPart: part, target, spread });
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
    this.laserGeo.dispose();
    this.laserMat.dispose();
    this.root.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material && obj.material !== invisibleHitMaterial) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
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
    this.build();
  }

  build() {
    for (const spec of this.world.enemySpecs || ENEMY_SPECS) {
      this.enemies.push(new Enemy(spec, {
        scene: this.scene,
        world: this.world,
        player: this.player,
        callbacks: this.callbacks,
        manager: this,
      }));
    }
  }

  reset() {
    for (const e of this.enemies) e.dispose();
    this.enemies = [];
    this.neutralizedCount = 0;
    this.globalAlerted = false;
    this.grace = 2.2;
    this.build();
  }

  update(dt) {
    if (this.grace > 0) this.grace -= dt;
    for (const e of this.enemies) e.update(dt, this);
  }

  updateCorpses(dt) {
    for (const e of this.enemies) if (e.neutralized) e.updateNeutralized(dt);
  }

  alertAll(position, source = 'gunshot', radius = 55) {
    if (this.grace > 0 && source === 'gunshot') this.grace = 0;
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
    for (const e of this.enemies) e.dispose();
    this.enemies = [];
  }
}
