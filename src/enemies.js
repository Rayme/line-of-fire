import * as THREE from 'three';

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
    id: 'H-01', x: -13, z: 4.8, floor: 0,
    heading: Math.PI, accuracy: 0.7, zone: [-24, -6, -1, 11],
    reaction: 0.95, name: 'WEST BARRIER',
  },
  {
    id: 'H-02', x: 13.1, z: 8.6, floor: 0,
    heading: 0.1, accuracy: 0.6, zone: [6.5, 19, 3, 17],
    reaction: 0.72, name: 'CRATE LINE',
  },
  {
    id: 'H-03', x: -19.5, z: -12, floor: 0,
    heading: Math.PI * 0.52, accuracy: 0.72, zone: [-28, -11, -20, -2],
    reaction: 1.1, name: 'NORTHWEST',
  },
  {
    id: 'H-04', x: 5.2, z: -16.5, floor: 0,
    heading: Math.PI * 0.04, accuracy: 0.66, zone: [-3, 13, -20, -10],
    reaction: 0.9, name: 'STAIR MOUTH',
  },
  {
    id: 'H-05', x: -6.5, z: -25.3, floor: 3,
    heading: Math.PI * 0.95, accuracy: 0.74, zone: [-25, 5, -29.2, -22],
    reaction: 1.0, name: 'NORTH TERRACE', elevated: true,
  },
  {
    id: 'H-06', x: 26.2, z: -8.5, floor: 3,
    heading: -Math.PI * 0.55, accuracy: 0.78, zone: [20.6, 28.8, -20, 0],
    reaction: 1.05, name: 'EAST TERRACE', elevated: true,
  },
  {
    id: 'H-07', x: 26.6, z: -27.2, floor: 6,
    heading: Math.PI * 0.08, accuracy: 0.84, zone: [21.7, 29.2, -29.3, -22],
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

    this.root = new THREE.Group();
    this.root.position.copy(this.position);
    this.root.rotation.y = this.yaw;
    this.root.name = `enemy-${this.id}`;
    this.visual = new THREE.Group();
    this.root.add(this.visual);
    this.scene.add(this.root);

    this.hitMeshes = [];
    this.materials = {};
    this.buildModel();
    this.buildLaser();
    this.root.updateMatrixWorld(true);
  }

  buildModel() {
    const suit = new THREE.MeshStandardMaterial({ color: 0x19212a, roughness: 0.82, metalness: 0.12, flatShading: true });
    const suitLight = new THREE.MeshStandardMaterial({ color: 0x232c36, roughness: 0.74, metalness: 0.16, flatShading: true });
    const skin = new THREE.MeshStandardMaterial({ color: 0xd3cebd, roughness: 0.66, metalness: 0.03, flatShading: true });
    const glove = new THREE.MeshStandardMaterial({ color: 0x0c0f13, roughness: 0.9, metalness: 0.02 });
    const gunMetal = new THREE.MeshStandardMaterial({ color: 0x252b33, roughness: 0.36, metalness: 0.75 });
    const red = new THREE.MeshBasicMaterial({ color: 0xff3048, toneMapped: false });
    const edge = new THREE.LineBasicMaterial({ color: 0xb2bec7, transparent: true, opacity: 0.5, depthWrite: false });
    const edgeDim = new THREE.LineBasicMaterial({ color: 0x64727e, transparent: true, opacity: 0.34, depthWrite: false });
    this.materials = { suit, suitLight, skin, edge, edgeDim, red };

    const addMesh = (geo, mat, x, y, z, edgeMat = edge, parent = this.visual) => {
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
    const legGeo = new THREE.BoxGeometry(0.17, 0.82, 0.22);
    this.leftLeg = addMesh(legGeo, suit, -0.13, 0.44, 0, edge);
    this.rightLeg = addMesh(legGeo, suit, 0.13, 0.44, 0, edge);
    const shoeGeo = new THREE.BoxGeometry(0.18, 0.1, 0.32);
    addMesh(shoeGeo, suitLight, -0.13, 0.05, -0.06, edgeDim);
    addMesh(shoeGeo, suitLight, 0.13, 0.05, -0.06, edgeDim);

    // torso
    this.torso = addMesh(new THREE.CapsuleGeometry(0.225, 0.32, 3, 8), suitLight, 0, 1.17, 0, edge);
    // coat tails
    addMesh(new THREE.BoxGeometry(0.42, 0.42, 0.05), suit, 0, 0.85, 0.12, edgeDim);
    addMesh(new THREE.BoxGeometry(0.25, 0.13, 0.28), suit, 0, 0.87, 0, edgeDim);

    // shoulders and arms
    addMesh(new THREE.BoxGeometry(0.16, 0.15, 0.24), suitLight, -0.3, 1.4, 0, edge);
    addMesh(new THREE.BoxGeometry(0.16, 0.15, 0.24), suitLight, 0.3, 1.4, 0, edge);
    this.leftArm = addMesh(new THREE.BoxGeometry(0.13, 0.56, 0.14), suit, -0.32, 1.12, -0.1, edge);
    this.leftArm.rotation.x = -0.75;
    this.leftArm.rotation.z = 0.1;
    this.rightArm = addMesh(new THREE.BoxGeometry(0.13, 0.56, 0.14), suit, 0.31, 1.12, -0.1, edge);
    this.rightArm.rotation.x = -0.82;
    this.rightArm.rotation.z = -0.1;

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
    this.visual.add(gun);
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
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.11, 0.12), glove);
    hand.position.set(0.006, -0.075, 0.0);
    gun.add(hand);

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
    const addHit = (geo, part, x, y, z) => {
      const m = new THREE.Mesh(geo, invisibleHitMaterial);
      m.position.set(x, y, z);
      m.userData.enemy = this;
      m.userData.part = part;
      m.castShadow = false;
      m.receiveShadow = false;
      this.visual.add(m);
      this.hitMeshes.push(m);
      return m;
    };
    addHit(new THREE.SphereGeometry(0.19, 10, 8), 'head', 0, 1.66, 0);
    addHit(new THREE.BoxGeometry(0.58, 0.8, 0.36), 'body', 0, 1.15, 0);
    addHit(new THREE.BoxGeometry(0.18, 0.85, 0.25), 'limb', -0.13, 0.43, 0);
    addHit(new THREE.BoxGeometry(0.18, 0.85, 0.25), 'limb', 0.13, 0.43, 0);

    this.headHitbox = this.hitMeshes[0];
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
    if (this.visionTimer <= 0) {
      this.visionTimer = 0.14 + Math.random() * 0.12;
      if (context.grace <= 0 || this.alerted) this.updateVision();
    }

    if (!this.alerted) {
      this.state = 'guard';
      this.yaw = dampAngle(this.yaw, this.baseHeading + Math.sin(this.time * 0.35) * 0.22, 1.4, dt);
      this.root.rotation.y = this.yaw;
      this.aimGun(this.getSceneForwardPoint(2.4, 1.35));
      this.root.updateMatrixWorld(true);
      this.updateLaser(0);
      this.animateIdle(dt);
      return;
    }

    const playerAlive = !this.player.dead;
    if (!playerAlive) {
      this.updateLaser(0);
      this.aimGun(this.getSceneForwardPoint(2.4, 1.2));
      this.root.updateMatrixWorld(true);
      return;
    }

    if (this.visiblePlayer) {
      this.sinceSeen = 0;
      this.lastKnown.copy(this.player.position);
    }

    const dx = this.lastKnown.x - this.position.x;
    const dz = this.lastKnown.z - this.position.z;
    const targetYaw = yawToFace(dx, dz);

    // Combat state machine.
    if (this.state === 'guard') {
      this.state = 'aim';
      this.aimTimer = this.reaction * (0.8 + Math.random() * 0.55);
      this.burstQueue = ['body', 'body', 'head'];
    }

    if (this.staggerTimer <= 0) {
      if (this.state === 'aim') {
        this.aimTimer -= dt;
        if (this.aimTimer <= 0) {
          if (this.visiblePlayer) {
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
          if (!this.visiblePlayer) {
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

    // Move tactically. Holding ground behind cover is better than blindly rushing.
    this.updateMovement(dt);

    // Aim pose and laser.
    this.aimTargetPart = this.burstQueue[0] || (this.state === 'recover' ? 'body' : 'body');
    const aimPoint = this.aimTargetPart === 'head'
      ? this.player.getHeadSphere().center
      : this.player.getChestPoint();
    this.aimGun(aimPoint);
    this.root.updateMatrixWorld(true);

    let laserStrength = 0;
    if (this.visiblePlayer) {
      if (this.state === 'aim') laserStrength = Math.max(0, Math.min(1, (1 - this.aimTimer / 0.6)));
      else if (this.state === 'burst') laserStrength = 1;
    }
    this.updateLaser(laserStrength, aimPoint);

    this.animateIdle(dt);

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

    const eye = V(this.position.x, this.position.y + 1.58, this.position.z);
    const head = this.player.getHeadSphere().center;
    const chest = this.player.getChestPoint();
    const canSeeHead = this.world.lineOfSight(eye, head);
    const canSeeChest = this.world.lineOfSight(eye, chest);
    this.visiblePlayer = canSeeHead || canSeeChest;

    if (this.visiblePlayer) {
      this.lastKnown.copy(this.player.position);
      if (!this.alerted) this.alert(this.player.position, 'visual');
    }
  }

  alert(pos, source = 'noise', delay = 0) {
    const wasAlerted = this.alerted;
    this.alerted = true;
    if (pos) this.lastKnown.copy(pos);
    this.lastKnown.y = this.floor;
    if (!wasAlerted) {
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

  updateMovement(dt) {
    if (this.staggerTimer > 0.2) return;
    const dx = this.player.position.x - this.position.x;
    const dz = this.player.position.z - this.position.z;
    const dist = Math.hypot(dx, dz);
    this.strafeTimer -= dt;
    if (this.strafeTimer <= 0) {
      this.strafeTimer = 1.3 + Math.random() * 1.7;
      this.strafeDir = Math.random() < 0.5 ? -1 : 1;
    }

    let moveX = 0;
    let moveZ = 0;
    if (dist > 0.01) {
      const nx = dx / dist;
      const nz = dz / dist;
      const sideX = -nz;
      const sideZ = nx;
      if (this.visiblePlayer && dist > 13) {
        moveX = nx * 0.8;
        moveZ = nz * 0.8;
      } else if (this.visiblePlayer && dist < 5.5) {
        moveX = -nx * 1.15;
        moveZ = -nz * 1.15;
      } else {
        moveX = sideX * this.strafeDir * 0.72;
        moveZ = sideZ * this.strafeDir * 0.72;
      }
      if (!this.visiblePlayer && this.state === 'search') {
        moveX = nx * 0.9;
        moveZ = nz * 0.9;
      }
    }

    if (moveX === 0 && moveZ === 0) return;
    const speed = (this.elite ? 1.35 : 1.05) + Math.random() * 0.18;
    const beforeX = this.position.x;
    const beforeZ = this.position.z;
    this.world.moveHorizontal(
      this.position,
      moveX * speed * dt,
      moveZ * speed * dt,
      this.radius,
      this.height,
      this.position.y,
      0.03,
    );

    // Keep everyone inside their tactical pocket and on their assigned level.
    this.position.x = Math.max(this.zone[0], Math.min(this.zone[1], this.position.x));
    this.position.z = Math.max(this.zone[2], Math.min(this.zone[3], this.position.z));
    this.position.y = this.floor;
    this.root.position.copy(this.position);

    const moved = Math.hypot(this.position.x - beforeX, this.position.z - beforeZ);
    if (moved < 0.001) this.strafeDir *= -1;
    this.root.position.y = this.floor;
  }

  getSceneForwardPoint(distance, y) {
    return V(
      this.position.x - Math.sin(this.yaw) * distance,
      this.position.y + y,
      this.position.z - Math.cos(this.yaw) * distance,
    );
  }

  getHeadSphere(target = new THREE.Sphere()) {
    target.center.set(this.position.x, this.position.y + 1.66, this.position.z);
    target.radius = 0.19;
    return target;
  }

  getChestPoint(target = new THREE.Vector3()) {
    return target.set(this.position.x, this.position.y + 1.15, this.position.z);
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
    if (!this.visiblePlayer || this.player.dead) return;
    const part = this.burstQueue.shift() || 'body';
    if (part === 'head' && (!this.visiblePlayer || this.player.dead)) return;
    this.aimTargetPart = part;
    this.shotsFired++;
    this.lastShotAt = this.time;
    this.flashTimer = 0.06;
    this.recoilKick = 0.22;
    this.staggerTimer = 0.02;
    const muzzle = this.getMuzzleWorld();
    const target = part === 'head' ? this.player.getHeadSphere().center.clone() : this.player.getChestPoint();
    const spread = this.computeSpread(part);
    this.callbacks.onEnemyFire(this, { muzzle, targetPart: part, target, spread });
  }

  computeSpread(part) {
    const dist = this.position.distanceTo(this.player.position);
    const base = part === 'head' ? 0.0058 : 0.0088;
    let spread = base * (0.9 + dist * 0.015);
    const mobility = Math.min(1, this.player.horizontalSpeed / 6.5);
    spread *= 1 + mobility * 0.75;
    if (this.player.crouching) spread *= 0.82;
    if (!this.player.grounded) spread *= 1.2;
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

    if (part === 'head') {
      this.neutralize('head', direction);
      return true;
    }
    if (part === 'body') {
      this.bodyHits++;
      if (this.bodyHits >= 2) {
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
    for (const spec of ENEMY_SPECS) {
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
