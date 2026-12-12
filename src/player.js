import * as THREE from 'three';
import { peekOffset, sweepFraction } from './peek.js';
import { buildSidearm } from './weapon-model.js';
import { fitWeapon, fitReadyWeapon, viewmodelVolumes } from './weapon-collision.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

function damp(current, target, lambda, dt) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

function makeFlashTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,255,245,1)');
  g.addColorStop(0.16, 'rgba(255,236,190,0.95)');
  g.addColorStop(0.42, 'rgba(255,146,72,0.42)');
  g.addColorStop(1, 'rgba(255,80,30,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Gloved hands and sleeve, built from small rounded boxes in the sidearm's
// local frame (before the 0.66 viewmodel scale) and merged into one mesh and
// one edge object per hand. Every piece stays inside the three hand volumes
// of weapon-collision.js, so the retraction fit still encloses what is drawn.
// [w,h,d, x,y,z, rx,ry,rz, tone] — tone 0 glove, 1 sleeve, 2 cuff.
const HAND_TONES = [0x12161c, 0x1a2029, 0x2b333e];
const GRIP_SLANT = -0.22;
const RIGHT_HAND = [
  // palm behind the back strap, three fingers around the front strap
  [0.1, 0.128, 0.05, 0.014, -0.153, 0.111, GRIP_SLANT, 0, 0, 0],
  [0.109, 0.023, 0.03, 0.0115, -0.15, -0.0035, GRIP_SLANT, 0, 0, 0],
  [0.109, 0.023, 0.03, 0.0115, -0.176, 0.0025, GRIP_SLANT, 0, 0, 0],
  [0.109, 0.023, 0.03, 0.0115, -0.201, 0.008, GRIP_SLANT, 0, 0, 0],
  // index finger: along the frame, then the pad on the trigger
  [0.013, 0.022, 0.085, 0.0405, -0.078, 0.01, -0.05, 0, 0, 0],
  [0.05, 0.022, 0.024, 0.018, -0.086, -0.064, 0, 0, 0, 0],
  // thumb and its base along the left side of the frame
  [0.014, 0.022, 0.085, -0.044, -0.066, 0.055, 0.05, 0, 0, 0],
  [0.024, 0.04, 0.04, -0.036, -0.078, 0.095, 0, 0, 0, 0],
  // wrist, cuff and forearm
  [0.078, 0.04, 0.07, 0.018, -0.215, 0.122, -0.3, 0, 0, 0],
  [0.094, 0.034, 0.094, 0.02, -0.236, 0.126, -0.34, 0, 0, 2],
  [0.085, 0.19, 0.085, 0.02, -0.31, 0.15, -0.34, 0, 0, 1],
];
const LEFT_HAND = [
  // back of the hand against the left side of the frame
  [0.04, 0.097, 0.056, -0.062, -0.0935, 0.028, 0, 0, 0, 0],
  // four fingers pointing forward along the trigger guard, tips turned in
  [0.028, 0.0195, 0.076, -0.054, -0.0705, -0.039, 0, -0.1, 0, 0],
  [0.028, 0.0195, 0.094, -0.054, -0.091, -0.048, 0, -0.1, 0, 0],
  [0.028, 0.0195, 0.088, -0.054, -0.1115, -0.045, 0, -0.1, 0, 0],
  [0.028, 0.0195, 0.07, -0.054, -0.132, -0.036, 0, -0.1, 0, 0],
  // thumb forward along the frame
  [0.016, 0.021, 0.1, -0.048, -0.049, -0.015, 0, 0, 0, 0],
  // glove cuff closing the wrist end
  [0.046, 0.09, 0.022, -0.064, -0.094, 0.046, 0, 0, 0, 2],
];

function buildHand(name, pieces, glove, edgeMat) {
  const solids = [];
  const lines = [];
  const matrix = new THREE.Matrix4();
  const rotation = new THREE.Quaternion();
  const euler = new THREE.Euler();
  for (const [w, h, d, x, y, z, rx, ry, rz, tone] of pieces) {
    const geometry = new RoundedBoxGeometry(w, h, d, 1, Math.min(w, h, d) * 0.2);
    const edges = new THREE.EdgesGeometry(geometry, 32);
    matrix.compose(V(x, y, z), rotation.setFromEuler(euler.set(rx, ry, rz)), V(1, 1, 1));
    geometry.applyMatrix4(matrix);
    edges.applyMatrix4(matrix);
    const color = new THREE.Color(HAND_TONES[tone]);
    const colors = new Float32Array(geometry.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) color.toArray(colors, i);
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    solids.push(geometry);
    lines.push(edges);
  }
  const mesh = new THREE.Mesh(mergeGeometries(solids), glove);
  mesh.name = `${name}-hand`;
  mesh.userData.pieces = pieces.length;
  mesh.renderOrder = 20;
  const line = new THREE.LineSegments(mergeGeometries(lines), edgeMat);
  line.renderOrder = 21;
  mesh.add(line);
  solids.concat(lines).forEach(geometry => geometry.dispose());
  return mesh;
}

// The first-person sidearm: pistol, both hands and the muzzle flash. Kept
// free of Player state so the pose rig can be previewed in isolation.
export function buildViewmodel() {
  const group = new THREE.Group();
  group.name = 'sidearm-viewmodel';

  const glove = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.9, metalness: 0.02 });
  const edgeDim = new THREE.LineBasicMaterial({ color: 0x7f8b96, transparent: true, opacity: 0.36 });

  const pistol = buildSidearm({ closeUp: true });
  group.add(pistol);
  const slide = pistol.userData.slide;
  // The viewmodel is drawn in the world, so it must not throw a shadow of a
  // gun with no body attached to it.
  pistol.traverse(mesh => {
    if (mesh.isMesh) mesh.castShadow = false;
    if (mesh.isMesh || mesh.isLineSegments) mesh.renderOrder = mesh.isLineSegments ? 21 : 20;
  });
  group.add(buildHand('right', RIGHT_HAND, glove, edgeDim));
  group.add(buildHand('left', LEFT_HAND, glove, edgeDim));

  // muzzle flash
  const flashMat = new THREE.SpriteMaterial({
    map: makeFlashTexture(),
    color: 0xffe6ba,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    toneMapped: false,
  });
  const flash = new THREE.Sprite(flashMat);
  flash.position.copy(pistol.userData.muzzle);
  flash.scale.setScalar(0.44);
  flash.renderOrder = 30;
  flash.visible = false;
  group.add(flash);

  const flashLight = new THREE.PointLight(0xffcf92, 0, 5, 2);
  flashLight.position.copy(pistol.userData.muzzle);
  group.add(flashLight);

  group.userData = { slide, flash, flashMat, flashLight, slideBaseZ: slide.position.z,
    muzzle: pistol.userData.muzzle, ejection: pistol.userData.ejection };
  return group;
}

export class Player {
  constructor({ camera, scene, world, input, audio, effects, ui, callbacks }) {
    this.camera = camera;
    this.scene = scene;
    this.world = world;
    this.input = input;
    this.audio = audio;
    this.effects = effects;
    this.ui = ui;
    this.callbacks = callbacks;
    this.game = null;

    this.position = this.world.spawn.clone();
    this.velocity = new THREE.Vector3();
    this.radius = 0.34;
    this.standHeight = 1.8;
    this.crouchHeight = 1.24;
    this.height = this.standHeight;
    this.eyeStand = 1.66;
    this.eyeCrouch = 1.02;
    this.eyeHeight = this.eyeStand;
    this.stepHeight = 0.44;
    this.gravity = 23;

    this.yaw = 0;
    this.pitch = 0;
    this.roll = 0;
    this.lean = 0;
    this.leanOffset = new THREE.Vector3();
    this.peekAmount = 0;
    this.grounded = true;
    this.crouching = false;
    this.sprinting = false;
    this.aiming = false;
    this.adsT = 0;
    this.dead = false;
    this.deathTimer = 0;
    this.deathCause = '';

    this.strafe = 0;
    this.deathRoll = 0;
    this.horizontalSpeed = 0;
    this.bodyHits = 0;
    this.woundLevel = 0;
    this.wounded = false;
    this.shake = 0;
    this.landingDip = 0;
    this.bobTime = 0;
    this.stepTimer = 0;
    this.time = 0;

    this.ammo = 12;
    this.magSize = 12;
    this.reloading = false;
    this.reloadTimer = 0;
    this.reloadDuration = 1.28;
    this.fireCooldown = 0;
    this.fireRate = 0.17;
    this.recoil = 0;
    this.recoilYaw = 0;
    this.flashTimer = 0;
    this.weaponKick = 0;

    this.lookSwayX = 0;
    this.lookSwayY = 0;
    this.aimPart = null;
    this.aimCheck = 0;
    this.crosshairSpread = 0.008;
    this.shotsFired = 0;
    this.lastDamageSource = null;

    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 130;
    this.aimRaycaster = new THREE.Raycaster();
    this.aimRaycaster.far = 130;

    this.weapon = this.buildWeapon();
    this.weapon.scale.setScalar(0.66);
    this.camera.add(this.weapon);
    this.camera.rotation.order = 'YXZ';
    this.weapon.visible = false;

    this.weaponHome = V(0.235, -0.205, -0.58);
    this.weaponAds = V(0, -0.098, -0.455);
    this.weapon.position.copy(this.weaponHome);
    this.weaponReadyPosition=this.weapon.position.clone();
    this.weaponReadyRotation=this.weapon.rotation.clone();
    this.weaponRetraction=0;
    this.weaponCompression=0;
    this.weaponObstructed=false;
    this.weaponEnabled=false;

    this.updateCamera(0);
  }

  // ---------------------------------------------------------------- weapon mesh

  buildWeapon() {
    return buildViewmodel();
  }

  setWeaponVisible(visible) {
    this.weaponEnabled = visible;
    this.weapon.visible = visible;
  }

  // ---------------------------------------------------------------- lifecycle

  reset(spawn, yaw = 0) {
    this.position.copy(spawn);
    this.position.y = spawn.y || 0;
    this.velocity.set(0, 0, 0);
    this.yaw = yaw;
    this.pitch = 0;
    this.roll = 0;
    this.lean = this.peekAmount = 0;
    this.leanOffset.set(0,0,0);
    this.grounded = true;
    this.crouching = false;
    this.sprinting = false;
    this.aiming = false;
    this.adsT = 0;
    this.dead = false;
    this.deathTimer = 0;
    this.deathCause = '';
    this.strafe = 0;
    this.deathRoll = 0;
    this.horizontalSpeed = 0;
    this.bodyHits = 0;
    this.woundLevel = 0;
    this.wounded = false;
    this.shake = 0;
    this.landingDip = 0;
    this.bobTime = 0;
    this.ammo = this.magSize;
    this.reloading = false;
    this.reloadTimer = 0;
    this.fireCooldown = 0;
    this.recoil = 0;
    this.recoilYaw = 0;
    this.flashTimer = 0;
    this.weaponKick = 0;
    this.lookSwayX = 0;
    this.lookSwayY = 0;
    this.aimPart = null;
    this.aimCheck = 0;
    this.crosshairSpread = 0.008;
    this.shotsFired = 0;
    this.height = this.standHeight;
    this.eyeHeight = this.eyeStand;
    this.camera.fov = 78;
    this.camera.updateProjectionMatrix();
    this.camera.rotation.set(0, yaw, 0);
    this.weapon.position.copy(this.weaponHome);
    this.weapon.rotation.set(0.012, 0.18, 0.006);
    this.weapon.scale.setScalar(0.66);
    this.weapon.visible = this.weaponEnabled = true;
    this.weaponRetraction=0;
    this.weaponCompression=0;
    this.weaponObstructed=false;
    this.weaponReadyPosition.copy(this.weapon.position);
    this.weaponReadyRotation.copy(this.weapon.rotation);
    this.weapon.userData.slide.position.z = this.weapon.userData.slideBaseZ;
    this.weapon.userData.flashMat.opacity = 0;
    this.weapon.userData.flash.visible = false;
    this.weapon.userData.flashLight.intensity = 0;
    this.updateCamera(0);
    this.ui.setAmmo(this.ammo);
    this.ui.setCondition(0);
    this.ui.setWeaponBlocked(false);
  }

  start() {
    this.setWeaponVisible(true);
    this.updateCamera(0);
  }

  // ---------------------------------------------------------------- camera

  getEyePosition(target = new THREE.Vector3()) {
    return target.copy(this.position).add(V(0,this.eyeHeight,0)).add(this.leanOffset);
  }

  getChestPoint(target = new THREE.Vector3()) {
    return target.copy(this.position).add(V(0,this.height*0.64,0)).addScaledVector(this.leanOffset,0.45);
  }

  getHeadSphere(target = new THREE.Sphere()) {
    this.getEyePosition(target.center);
    target.radius = 0.17;
    return target;
  }

  getBodySphere(target = new THREE.Sphere()) {
    target.center.set(this.position.x, this.position.y + this.height * 0.57, this.position.z);
    target.center.addScaledVector(this.leanOffset,0.4);
    target.radius = 0.36;
    return target;
  }

  getAimRay() {
    const origin = new THREE.Vector3();
    const dir = new THREE.Vector3();
    this.camera.getWorldPosition(origin);
    this.camera.getWorldDirection(dir);
    return { origin, dir };
  }

  updateCamera(dt) {
    const bobStrength = this.dead ? 0 : (this.grounded ? Math.min(1, this.horizontalSpeed / 5.5) : 0) * (this.aiming ? 0.22 : 1);
    const bobY = Math.sin(this.bobTime * 2.0) * 0.025 * bobStrength;
    const bobX = Math.cos(this.bobTime) * 0.014 * bobStrength;
    const wobble = this.woundLevel >= 2 ? Math.sin(this.time * 2.3) * 0.012 : this.woundLevel >= 1 ? Math.sin(this.time * 1.7) * 0.005 : 0;

    const shakeX = this.shake * (Math.random() - 0.5) * 0.03;
    const shakeY = this.shake * (Math.random() - 0.5) * 0.03;
    const shakeRoll = this.shake * (Math.random() - 0.5) * 0.035;

    this.getEyePosition(this.camera.position);
    // Cosmetic bob/shake is swept as well so a leaning camera cannot clip a corner.
    const cosmetic=V(bobX+shakeX,bobY+this.landingDip+shakeY,0);
    this.camera.position.addScaledVector(cosmetic,sweepFraction(this.world,this.camera.position,cosmetic,0.17));
    this.roll = -this.peekAmount*0.16 + (this.sprinting ? -this.strafe * 0.012 : 0) + wobble + shakeRoll + this.deathRoll;
    this.camera.rotation.set(this.pitch + wobble * 0.7, this.yaw, this.roll);
    this.camera.updateMatrixWorld(true);
  }

  // ---------------------------------------------------------------- main update

  updatePeek(dt) {
    const requested=this.dead || this.sprinting ? 0 : Number(this.input.isDown('KeyE'))-Number(this.input.isDown('KeyQ'));
    this.lean=damp(this.lean,requested,12,dt);
    const origin=this.position.clone().add(V(0,this.eyeHeight,0));
    const right=V(Math.cos(this.yaw),0,-Math.sin(this.yaw));
    this.leanOffset.copy(peekOffset(this.world,origin,right,this.lean));
    this.peekAmount=this.leanOffset.dot(right)/0.52;
  }

  update(dt) {
    this.time += dt;
    if (this.dead) {
      this.updateDeath(dt);
      return;
    }

    this.fireCooldown = Math.max(0, this.fireCooldown - dt);
    this.flashTimer = Math.max(0, this.flashTimer - dt);
    this.recoil = damp(this.recoil, 0, 17, dt);
    this.recoilYaw = damp(this.recoilYaw, 0, 15, dt);
    this.weaponKick = damp(this.weaponKick, 0, 14, dt);
    this.shake = Math.max(0, this.shake - dt * 3.8);
    this.landingDip = damp(this.landingDip, 0, 8, dt);

    // ---- look ----
    const look = this.input.consumeMouseDelta();
    const sens = (this.aiming ? 0.00155 : 0.00225) * (this.woundLevel >= 2 ? 0.86 : 1);
    this.yaw -= Math.max(-120, Math.min(120, look.x)) * sens;
    this.pitch -= Math.max(-120, Math.min(120, look.y)) * sens;
    this.pitch = Math.max(-1.42, Math.min(1.42, this.pitch));
    this.lookSwayX = damp(this.lookSwayX, Math.max(-1, Math.min(1, look.x / 25)), 10, dt);
    this.lookSwayY = damp(this.lookSwayY, Math.max(-1, Math.min(1, look.y / 25)), 10, dt);

    // ---- input axes ----
    let forward = (this.input.isDown('KeyW') ? 1 : 0) - (this.input.isDown('KeyS') ? 1 : 0);
    let strafe = (this.input.isDown('KeyD') ? 1 : 0) - (this.input.isDown('KeyA') ? 1 : 0);
    this.strafe = strafe;
    const moving = forward !== 0 || strafe !== 0;

    this.crouching = this.input.isDown('KeyC') || this.input.isDown('ControlLeft') || this.input.isDown('ControlRight');
    const adsHeld = this.input.mouse[2] && !this.reloading && !this.sprinting;
    this.adsT = damp(this.adsT, adsHeld ? 1 : 0, 13, dt);
    this.aiming = this.adsT > 0.5;

    const wantSprint = this.input.isDown('ShiftLeft') && forward > 0 && !this.crouching && !this.input.mouse[2];
    this.sprinting = wantSprint && !this.reloading && !this.input.mouse[0];
    if (this.sprinting) this.adsT = damp(this.adsT, 0, 16, dt);

    const heightTarget = this.crouching ? this.crouchHeight : this.standHeight;
    this.height = damp(this.height, heightTarget, 13, dt);
    const eyeTarget = this.crouching ? this.eyeCrouch : this.eyeStand;
    this.eyeHeight = damp(this.eyeHeight, eyeTarget, 13, dt);

    const speedFactor = this.woundLevel >= 2 ? 0.48 : this.woundLevel >= 1 ? 0.78 : 1;
    let speed = 6.1;
    if (this.sprinting) speed = 9.1;
    if (this.crouching) speed = 3.0;
    if (this.aiming) speed = Math.min(speed, 3.5);
    if (this.input.isDown('KeyQ') || this.input.isDown('KeyE')) speed=Math.min(speed,3.2);
    speed *= speedFactor;

    let wishX = 0;
    let wishZ = 0;
    if (moving) {
      const fwd = V(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
      const right = V(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      const dir = fwd.multiplyScalar(forward).add(right.multiplyScalar(strafe));
      if (dir.lengthSq() > 0) dir.normalize();
      wishX = dir.x * speed;
      wishZ = dir.z * speed;
    }

    const accel = this.grounded ? (moving ? 42 : 18) : 10;
    this.velocity.x = damp(this.velocity.x, wishX, accel, dt);
    this.velocity.z = damp(this.velocity.z, wishZ, accel, dt);
    if (Math.abs(this.velocity.x) < 0.003) this.velocity.x = 0;
    if (Math.abs(this.velocity.z) < 0.003) this.velocity.z = 0;

    // jump
    if (this.grounded && this.input.consume('Space')) {
      this.velocity.y = 6.3;
      this.grounded = false;
      this.audio.jump();
    }

    const prevX = this.position.x;
    const prevZ = this.position.z;
    this.world.moveHorizontal(
      this.position,
      this.velocity.x * dt,
      this.velocity.z * dt,
      this.radius,
      this.height,
      this.position.y,
      this.grounded ? this.stepHeight : 0.02,
    );
    this.horizontalSpeed = Math.hypot(this.position.x - prevX, this.position.z - prevZ) / Math.max(dt, 0.0001);

    // vertical support / gravity
    if (this.grounded) {
      const support = this.world.walkableTop(this.position.x, this.position.z, this.radius, this.position.y + this.stepHeight);
      if (Number.isFinite(support)) {
        if (support > this.position.y - 0.02) {
          this.position.y = support;
          this.velocity.y = 0;
        } else {
          const drop = this.position.y - support;
          if (drop <= 0.52) {
            this.position.y = support;
            this.velocity.y = 0;
          } else {
            this.grounded = false;
            this.velocity.y = 0;
          }
        }
      }
    }

    if (!this.grounded) {
      const prevY = this.position.y;
      this.velocity.y -= this.gravity * dt;
      let nextY = prevY + this.velocity.y * dt;
      if (this.velocity.y > 0) {
        const ceil = this.world.ceilingHeight(this.position.x, this.position.z, this.radius, prevY, this.height);
        if (Number.isFinite(ceil) && nextY + this.height > ceil) {
          nextY = ceil - this.height;
          this.velocity.y = 0;
        }
      }
      if (this.velocity.y < 0) {
        const land = this.world.landingTop(this.position.x, this.position.z, this.radius, prevY + 0.12);
        if (Number.isFinite(land) && nextY <= land) {
          nextY = land;
          this.grounded = true;
          const impact = Math.min(1, Math.abs(this.velocity.y) / 9);
          this.landingDip = -0.035 * impact;
          if (Math.abs(this.velocity.y) > 3.2) this.audio.land(impact > 0.65);
          this.velocity.y = 0;
        }
      }
      this.position.y = nextY;
    }

    // footsteps
    if (this.grounded && this.horizontalSpeed > 1.2) {
      this.stepTimer -= dt * (this.sprinting ? 1.5 : this.crouching ? 0.65 : 1);
      if (this.stepTimer <= 0) {
        this.audio.footstep(this.sprinting ? 1.8 : 1, 0);
        this.stepTimer = this.sprinting ? 0.28 : this.crouching ? 0.62 : 0.42;
      }
    } else {
      this.stepTimer = Math.max(0, this.stepTimer - dt);
    }

    // ---- weapon state ----
    if (this.reloading) {
      this.reloadTimer += dt;
      if (this.reloadTimer >= this.reloadDuration) {
        this.reloading = false;
        this.reloadTimer = 0;
        this.ammo = this.magSize;
        this.callbacks.onAmmo(this.ammo, { reloading: false, progress: 0 });
        this.ui.setAmmo(this.ammo, { reloading: false, progress: 0 });
      }
    }

    if (this.input.consume('KeyR')) this.startReload();

    // ---- bob, camera and weapon ----
    if (this.grounded && this.horizontalSpeed > 0.2) {
      this.bobTime += dt * (this.sprinting ? 12.5 : this.crouching ? 5.5 : 8.5) * Math.min(1, this.horizontalSpeed / 5.5);
    } else {
      this.bobTime += dt * 1.2;
    }

    this.updateADS(dt);
    this.updatePeek(dt);
    this.updateCamera(dt);
    this.updateWeapon(dt);

    // Fire after the camera is current, so the shot goes exactly where the
    // crosshair points on this frame.
    if (this.input.consumeMouse(0) && !this.reloading && this.fireCooldown <= 0 && !this.sprinting) {
      this.tryFire();
    }

    // aim info after camera is stable
    this.aimCheck -= dt;
    if (this.aimCheck <= 0) {
      this.aimCheck = 0.055;
      this.updateAimTarget();
    }

    // weapon flash decay
    const fu = this.weapon.userData;
    if (this.flashTimer > 0) {
      const t = this.flashTimer / 0.07;
      fu.flashMat.opacity = Math.min(1, t) * 0.95;
      fu.flash.visible = true;
      fu.flash.scale.setScalar(0.34 + Math.random() * 0.18);
      fu.flash.material.rotation = Math.random() * Math.PI;
      fu.flashLight.intensity = 20 * t;
    } else {
      fu.flashMat.opacity = 0;
      fu.flash.visible = false;
      fu.flashLight.intensity = 0;
    }

    // crosshair spread (radians -> UI px)
    const spread = this.computeSpread();
    this.crosshairSpread = spread;
    const px = Math.max(7, Math.min(28, 6 + spread * 700));
    this.ui.setSpread(px);
    this.ui.setAmmo(this.ammo, {
      reloading: this.reloading,
      progress: this.reloading ? this.reloadTimer / this.reloadDuration : 0,
    });
    this.ui.setAimTarget(this.aimPart);

    this.audio.updateHeartbeat(dt, this.woundLevel);
  }

  updateADS(dt) {
    const baseFov = this.sprinting ? 81 : 78;
    const targetFov = this.adsT > 0.02 ? 78 + (55 - 78) * this.adsT : baseFov;
    if (Math.abs(this.camera.fov - targetFov) > 0.01) {
      this.camera.fov = damp(this.camera.fov, targetFov, 14, dt);
      this.camera.updateProjectionMatrix();
    }
  }

  updateWeapon(dt) {
    if (!this.weaponEnabled) return;
    this.weapon.position.copy(this.weaponReadyPosition);
    this.weapon.rotation.copy(this.weaponReadyRotation);
    const ads = this.adsT;
    const base = new THREE.Vector3().lerpVectors(this.weaponHome, this.weaponAds, ads);
    const bobAmp = (1 - ads * 0.72) * Math.min(1, this.horizontalSpeed / 5.5);
    const bobX = Math.cos(this.bobTime) * 0.012 * bobAmp;
    const bobY = Math.abs(Math.sin(this.bobTime)) * 0.012 * bobAmp;
    const swayX = -this.lookSwayX * 0.022 * (1 - ads * 0.7);
    const swayY = this.lookSwayY * 0.018 * (1 - ads * 0.7);
    const sprintTilt = this.sprinting ? 1 : 0;
    const reloadT = this.reloading ? Math.sin(Math.min(1, this.reloadTimer / this.reloadDuration) * Math.PI) : 0;

    const target = base.clone();
    // Hands extend with the pistol and the wrists cant around the corner.
    const peek=this.peekAmount;
    target.x += bobX + swayX + peek*0.055*(1-ads);
    target.y -= Math.abs(peek)*0.018*(1-ads);
    target.z -= Math.abs(peek)*0.045;
    target.y += bobY + swayY - sprintTilt * 0.06 - reloadT * 0.15;
    target.z += this.recoil * 0.085 + sprintTilt * 0.035;

    this.weapon.position.lerp(target, 1 - Math.exp(-18 * dt));
    this.weapon.rotation.x = damp(this.weapon.rotation.x, 0.012 + this.recoil * 0.1 - sprintTilt * 0.22 + reloadT * 0.42, 16, dt);
    this.weapon.rotation.y = damp(this.weapon.rotation.y, 0.18 * (1 - ads) + this.lookSwayX * 0.028 + (this.sprinting ? 0.24 : 0), 13, dt);
    this.weapon.rotation.z = damp(this.weapon.rotation.z, 0.006 - sprintTilt * 0.18 + reloadT * 0.32 + this.lookSwayX * 0.015 - peek*0.14*(1-ads*0.4), 11, dt);
    // Keep the red dot on the camera's aim axis while the wrists cant in ADS.
    const dot=V(0,0.148,0.064).multiplyScalar(0.66).applyEuler(this.weapon.rotation);
    this.weapon.position.x=THREE.MathUtils.lerp(this.weapon.position.x,-dot.x,ads);
    this.weapon.position.y=THREE.MathUtils.lerp(this.weapon.position.y,-dot.y,ads);

    const slideBase = this.weapon.userData.slideBaseZ;
    this.weapon.userData.slide.position.z = slideBase + this.recoil * 0.045;
    this.weaponReadyPosition.copy(this.weapon.position);
    this.weaponReadyRotation.copy(this.weapon.rotation);
    this.fitWeaponPose(dt);
  }

  fitWeaponPose(dt=0) {
    const compact=this.weaponReadyPosition.clone();
    compact.x*=1-.55*(1-this.adsT);
    compact.y+=.13*(1-this.adsT);
    compact.z+=.15;
    const ready=fitReadyWeapon(this.world,this.weapon,viewmodelVolumes,this.getEyePosition(),
      this.weaponReadyPosition,this.weaponReadyRotation,compact,this.weaponCompression,dt);
    this.weaponCompression=ready.amount;
    if(ready.clear) {
      this.weaponRetraction=0;
      this.weaponObstructed=false;
      this.weapon.visible=this.weaponEnabled;
      this.ui.setWeaponBlocked(false);
      return;
    }
    const result=fitWeapon(this.world,this.weapon,viewmodelVolumes,this.getEyePosition(),
      this.weaponReadyPosition,this.weaponReadyRotation,
      V(0,-0.14,-0.08),new THREE.Euler(-1.12,0,this.peekAmount*-0.08),this.weaponRetraction,dt);
    this.weaponRetraction=result.amount;
    this.weaponObstructed=result.hidden || result.amount>0.025;
    this.weapon.visible=this.weaponEnabled && !result.hidden;
    this.ui.setWeaponBlocked(this.weaponObstructed);
  }

  computeSpread() {
    let spread = this.adsT > 0.62 ? 0.0015 : 0.0055;
    const mobility = Math.min(1, this.horizontalSpeed / 7.0);
    spread += mobility * (this.adsT > 0.62 ? 0.004 : 0.0125);
    if (!this.grounded) spread += 0.022;
    if (this.sprinting) spread += 0.016;
    if (this.crouching) spread *= 0.72;
    spread += this.woundLevel * 0.0055;
    if (this.input.mouse[0]) spread += 0.0015;
    return spread;
  }

  updateAimTarget() {
    if(this.weaponObstructed) { this.aimPart=null; return; }
    const { origin, dir } = this.getAimRay();
    const enemies = this.callbacks.getEnemyHitMeshes();
    const targets = this.world.bulletMeshes.concat(enemies);
    this.aimRaycaster.set(origin, dir);
    this.aimRaycaster.far = 130;
    const hits = this.aimRaycaster.intersectObjects(targets, false);
    if (hits.length && hits[0].object.userData.enemy && hits[0].object.userData.part) {
      this.aimPart = hits[0].object.userData.part;
    } else {
      this.aimPart = null;
    }
  }

  tryFire() {
    if (this.reloading || this.dead || this.fireCooldown > 0) return;
    this.fitWeaponPose();
    if(this.weaponObstructed) return;
    if (this.ammo <= 0) {
      this.audio.emptyClick();
      this.fireCooldown = 0.25;
      this.startReload();
      return;
    }

    this.ammo--;
    this.shotsFired++;
    this.fireCooldown = this.fireRate;
    this.recoil = Math.min(1.35, this.recoil + 0.72);
    this.recoilYaw += (Math.random() - 0.5) * 0.4;
    this.flashTimer = 0.07;
    this.shake = Math.min(1, this.shake + 0.17);
    this.pitch += (this.adsT > 0.62 ? 0.0045 : 0.0105) + Math.random() * 0.0035;
    this.yaw += (Math.random() - 0.5) * 0.003;
    this.pitch = Math.min(1.42, this.pitch);

    this.audio.gunshot(true);
    this.callbacks.onAmmo(this.ammo, { reloading: false, progress: 0 });
    this.ui.setAmmo(this.ammo);

    const spread = this.computeSpread();
    const { origin, dir } = this.getAimRay();
    const right = new THREE.Vector3().crossVectors(dir, V(0, 1, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(right, dir).normalize();
    const shotDir = dir.clone()
      .addScaledVector(right, (Math.random() - 0.5) * spread * 2)
      .addScaledVector(up, (Math.random() - 0.5) * spread * 2)
      .normalize();

    const enemyMeshes = this.callbacks.getEnemyHitMeshes();
    const targets = this.world.bulletMeshes.concat(enemyMeshes);
    this.raycaster.set(origin, shotDir);
    this.raycaster.far = 130;
    const hits = this.raycaster.intersectObjects(targets, false);
    let hit = hits.length ? hits[0] : null;

    this.camera.updateMatrixWorld(true);
    const muzzle = this.weapon.localToWorld(this.weapon.userData.muzzle.clone());
    let endpoint;
    if (hit) endpoint = hit.point.clone();
    else endpoint = origin.clone().addScaledVector(shotDir, 90);

    // Camera aims, but a solid between the physical muzzle and target wins.
    const muzzlePath=endpoint.clone().sub(muzzle);
    const obstruction=this.world.raycastWorld(muzzle,muzzlePath.clone().normalize(),muzzlePath.length()-0.015);
    if(obstruction) { hit=obstruction; endpoint=obstruction.point.clone(); }

    this.effects.tracer(muzzle, endpoint, 0xfff0d0, 0.07, 0.65);
    this.effects.casing(this.weapon.localToWorld(this.weapon.userData.ejection.clone()), shotDir);

    if (hit) {
      if (hit.object.userData.enemy) {
        const enemy = hit.object.userData.enemy;
        const part = hit.object.userData.part || 'body';
        this.effects.blood(hit.point, shotDir, part === 'head');
        enemy.takeBullet(part, shotDir, hit.point);
        this.audio.hitmarker(part === 'head');
        this.ui.hitmarker(part === 'head', enemy.downed || enemy.dead);
        if (part === 'head') this.shake = Math.min(1, this.shake + 0.18);
        this.callbacks.onEnemyHit(enemy, part, hit);
      } else {
        this.effects.impact(hit.point,hit);
        if (Math.random() < 0.55) this.audio.bodyImpact();
        this.callbacks.onWorldHit(hit);
      }
    }

    this.callbacks.onShot({
      origin,
      dir: shotDir,
      hit,
      ammo: this.ammo,
    });
    this.callbacks.alertEnemies(this.position.clone(), 26, 'gunshot');
  }

  startReload() {
    if (this.reloading || this.dead || this.ammo >= this.magSize) return;
    this.reloading = true;
    this.reloadTimer = 0;
    this.audio.reload();
    this.callbacks.onReloadStart();
    this.ui.setAmmo(this.ammo, { reloading: true, progress: 0 });
  }

  // ---------------------------------------------------------------- damage

  takeDamage(part, source = null) {
    if (this.dead) return false;
    this.lastDamageSource = source;
    if (part === 'head') {
      this.bodyHits = 3;
      this.woundLevel = 2;
      this.die('head');
      return true;
    }
    if (part === 'limb') {
      this.woundLevel = Math.max(this.woundLevel, 1);
      this.bodyHits = Math.max(this.bodyHits, 1);
      this.wounded = true;
      this.shake = Math.min(1.3, this.shake + 0.7);
      this.pitch += (Math.random() - 0.5) * 0.03;
      this.yaw += (Math.random() - 0.5) * 0.04;
      this.audio.hurt(1);
      this.ui.damage(1);
      this.ui.setCondition(1);
      this.callbacks.onPlayerDamaged(1, 'limb', source);
      return true;
    }

    this.bodyHits++;
    const level = this.bodyHits >= 3 ? 3 : this.bodyHits === 2 ? 2 : 1;
    this.woundLevel = Math.min(2, level);
    this.wounded = true;
    this.shake = Math.min(1.4, this.shake + (level >= 2 ? 1.25 : 0.75));
    this.pitch += (Math.random() - 0.5) * (level >= 2 ? 0.08 : 0.035);
    this.yaw += (Math.random() - 0.5) * (level >= 2 ? 0.09 : 0.04);
    this.audio.hurt(level);
    this.ui.damage(level);
    this.ui.setCondition(level);
    this.callbacks.onPlayerDamaged(level, part, source);

    if (level >= 3) this.die('body');
    return true;
  }

  die(cause) {
    if (this.dead) return;
    this.dead = true;
    this.ui.setWeaponBlocked(false);
    this.lean=this.peekAmount=0;
    this.leanOffset.set(0,0,0);
    this.deathCause = cause;
    this.deathTimer = 0;
    this.reloading = false;
    this.aiming = false;
    this.audio.death();
    this.callbacks.onDeath(cause);
  }

  updateDeath(dt) {
    this.deathTimer += dt;
    const t = Math.min(1, this.deathTimer / 1.15);
    const ease = 1 - Math.pow(1 - t, 3);
    this.deathRoll = ease * (this.deathCause === 'head' ? 0.65 : 0.92);
    this.pitch = damp(this.pitch, -0.28, 3.3, dt);
    this.eyeHeight = damp(this.eyeHeight, 0.34, 3.2, dt);
    this.camera.position.set(this.position.x, this.position.y + this.eyeHeight, this.position.z);
    this.camera.rotation.set(this.pitch, this.yaw, this.deathRoll);
    this.camera.rotation.order = 'YXZ';
    this.camera.updateMatrixWorld(true);
    if (this.deathTimer > 0.18) this.weapon.visible = false;
    this.ui.setAimTarget(null);
    this.ui.setAmmo(this.ammo, { reloading: false, progress: 0 });
  }

  // ---------------------------------------------------------------- helpers

  getDebugState() {
    return {
      peek: +this.peekAmount.toFixed(3),
      weaponRetraction: +this.weaponRetraction.toFixed(3),
      weaponCompression: +this.weaponCompression.toFixed(3),
      weaponObstructed: this.weaponObstructed,
      head: this.getHeadSphere().center.toArray(),
      x: +this.position.x.toFixed(2),
      y: +this.position.y.toFixed(2),
      z: +this.position.z.toFixed(2),
      yaw: +this.yaw.toFixed(3),
      pitch: +this.pitch.toFixed(3),
      grounded: this.grounded,
      crouching: this.crouching,
      sprinting: this.sprinting,
      aiming: this.aiming,
      ammo: this.ammo,
      reloading: this.reloading,
      dead: this.dead,
      woundLevel: this.woundLevel,
      bodyHits: this.bodyHits,
      shotsFired: this.shotsFired,
      aimPart: this.aimPart,
    };
  }
}
