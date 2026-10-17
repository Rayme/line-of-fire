import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function circleTouchesBox(x, z, radius, c) {
  const nx = clamp(x, c.minX, c.maxX);
  const nz = clamp(z, c.minZ, c.maxZ);
  const dx = x - nx;
  const dz = z - nz;
  return dx * dx + dz * dz < radius * radius;
}

/**
 * The atrium is a deliberately simple, readable arena:
 * ground floor, a 3 m terrace wrapping the north/east walls, and a 6 m
 * catwalk in the north-east corner. All collision is authoritative AABB,
 * while railings are visual + movement-only so bullets can pass through them.
 */
export class World {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.root.name = 'atrium';
    scene.add(this.root);

    this.colliders = [];
    this.bulletMeshes = [];
    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 140;
    this.dust = null;
    this.fixtureLights = [];
    this.materials = this.createMaterials();

    this.spawn = new THREE.Vector3(0, 0, 27);
    this.spawnYaw = 0;
    this.time = 0;

    this.build();
  }

  createMaterials() {
    const std = (color, roughness = 0.82, metalness = 0.08) =>
      new THREE.MeshStandardMaterial({ color, roughness, metalness, flatShading: true });

    return {
      floor: new THREE.MeshStandardMaterial({ color: 0x0b0f15, roughness: 0.93, metalness: 0.1 }),
      concrete: std(0x151b23, 0.88, 0.06),
      concreteLight: std(0x1d242d, 0.8, 0.08),
      dark: std(0x0b0f14, 0.85, 0.12),
      crate: std(0x1a2028, 0.6, 0.22),
      crateWarm: std(0x24292f, 0.56, 0.2),
      rail: std(0x222a34, 0.55, 0.35),
      pillar: std(0x12171e, 0.8, 0.1),
      red: new THREE.MeshBasicMaterial({ color: 0xff243d, toneMapped: false }),
      redSoft: new THREE.MeshBasicMaterial({
        color: 0xff243d,
        transparent: true,
        opacity: 0.55,
        toneMapped: false,
        depthWrite: false,
      }),
      light: new THREE.MeshBasicMaterial({ color: 0xe9e7df, toneMapped: false }),
      glass: new THREE.MeshStandardMaterial({
        color: 0x1b2632,
        roughness: 0.15,
        metalness: 0.45,
        transparent: true,
        opacity: 0.42,
      }),
      edgeCool: new THREE.LineBasicMaterial({
        color: 0xa6b6c4,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
      }),
      edgeDim: new THREE.LineBasicMaterial({
        color: 0x6d7d8d,
        transparent: true,
        opacity: 0.25,
        depthWrite: false,
      }),
      edgeBright: new THREE.LineBasicMaterial({
        color: 0xd8e0e3,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
      }),
      edgeRed: new THREE.LineBasicMaterial({
        color: 0xff3048,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      }),
    };
  }

  addCollider(minX, maxX, minY, maxY, minZ, maxZ, bullet = false, mesh = null, name = '') {
    const collider = { minX, maxX, minY, maxY, minZ, maxZ, bullet, name };
    this.colliders.push(collider);
    if (bullet && mesh) this.bulletMeshes.push(mesh);
    return collider;
  }

  addBox({
    x,
    z,
    y = 0,
    w,
    h,
    d,
    material = 'concrete',
    edge = 'edgeCool',
    collide = true,
    bullet = true,
    shadow = true,
    name = '',
    rotationY = 0,
  }) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.materials[material] || this.materials.concrete);
    mesh.position.set(x, y + h / 2, z);
    mesh.rotation.y = rotationY;
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    mesh.name = name || 'box';
    this.root.add(mesh);

    if (edge) {
      const lineGeo = new THREE.EdgesGeometry(mesh.geometry, 25);
      const lines = new THREE.LineSegments(lineGeo, this.materials[edge]);
      lines.renderOrder = 2;
      mesh.add(lines);
    }

    if (collide) {
      // Rotated cover is only used for decoration/small crates; AABB is fine here.
      const cos = Math.abs(Math.cos(rotationY));
      const sin = Math.abs(Math.sin(rotationY));
      const hw = (w * cos + d * sin) / 2;
      const hd = (w * sin + d * cos) / 2;
      this.addCollider(x - hw, x + hw, y, y + h, z - hd, z + hd, bullet, mesh, name);
    }

    return mesh;
  }

  addAccent(x, y, z, w, h, d, material = 'red') {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.materials[material]);
    mesh.position.set(x, y, z);
    mesh.renderOrder = 3;
    this.root.add(mesh);
    return mesh;
  }

  addRailing(x, z, w, d, baseY, { height = 1.0, axis = 'x', gapEvery = 2.2 } = {}) {
    const length = axis === 'x' ? w : d;
    const isX = axis === 'x';
    const barThickness = 0.055;

    // Two slim bars + posts make a legible rail without blocking sight lines.
    for (const h of [height, height * 0.48]) {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(isX ? length : barThickness, barThickness, isX ? barThickness : length),
        this.materials.rail,
      );
      bar.position.set(x, baseY + h, z);
      bar.castShadow = false;
      bar.receiveShadow = false;
      this.root.add(bar);
    }

    const count = Math.max(2, Math.round(length / gapEvery));
    for (let i = 0; i <= count; i++) {
      const t = i / count - 0.5;
      const px = isX ? x + t * length : x;
      const pz = isX ? z : z + t * length;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.065, height, 0.065), this.materials.rail);
      post.position.set(px, baseY + height / 2, pz);
      this.root.add(post);
    }

    // Movement-only collider. Bullets thread the bars.
    const t = 0.1;
    this.addCollider(
      x - (isX ? w / 2 : t),
      x + (isX ? w / 2 : t),
      baseY,
      baseY + height,
      z - (isX ? t : d / 2),
      z + (isX ? t : d / 2),
      false,
      null,
      'railing',
    );
  }

  addGrid(x1, x2, z1, z2, y, step, color, opacity) {
    const points = [];
    for (let x = x1; x <= x2 + 0.001; x += step) {
      points.push(x, y, z1, x, y, z2);
    }
    for (let z = z1; z <= z2 + 0.001; z += step) {
      points.push(x1, y, z, x2, y, z);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    const mat = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
    });
    const grid = new THREE.LineSegments(geo, mat);
    grid.renderOrder = 1;
    this.root.add(grid);
    return grid;
  }

  addCircleLine(cx, cz, y, radius, color = 0x8b99a6, opacity = 0.22, segments = 96) {
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(cx + Math.cos(a) * radius, y, cz + Math.sin(a) * radius));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
    const line = new THREE.Line(geo, mat);
    this.root.add(line);
    return line;
  }

  addBodyOutline(x, z, rotation = 0) {
    const pts = [];
    const add = (ax, az) => {
      const c = Math.cos(rotation);
      const s = Math.sin(rotation);
      pts.push(new THREE.Vector3(x + ax * c - az * s, 0.012, z + ax * s + az * c));
    };
    // head
    for (let i = 0; i <= 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      add(Math.cos(a) * 0.22, Math.sin(a) * 0.22 - 0.95);
    }
    // torso
    add(-0.38, -0.66); add(-0.38, 0.12); add(0.38, 0.12); add(0.38, -0.66); add(-0.38, -0.66);
    // legs
    add(-0.38, 0.1); add(-0.7, 0.92); add(-0.16, 0.92); add(0.0, 0.1); add(0.16, 0.92); add(0.7, 0.92);
    // arms
    add(-0.38, -0.55); add(-1.05, -0.1); add(0.38, -0.55); add(1.05, -0.18);
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color: 0xc7c4b8, transparent: true, opacity: 0.2, depthWrite: false });
    const line = new THREE.Line(geo, mat);
    this.root.add(line);
  }

  makeSignTexture(title, subtitle) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#e9e7df';
    ctx.font = '600 132px "Bahnschrift", "Segoe UI", sans-serif';
    ctx.letterSpacing = '14px';
    ctx.fillText(title, 16, 116);
    ctx.fillStyle = '#ff3048';
    ctx.fillRect(16, 193, 110, 5);
    ctx.fillStyle = 'rgba(233,231,223,0.6)';
    ctx.font = '34px "Cascadia Mono", Consolas, monospace';
    ctx.letterSpacing = '8px';
    ctx.fillText(subtitle, 146, 196);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
  }

  addSign(title, subtitle, position, scale, rotationY = 0) {
    const texture = this.makeSignTexture(title, subtitle);
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(scale[0], scale[1]), material);
    plane.position.copy(position);
    plane.rotation.y = rotationY;
    plane.renderOrder = 4;
    this.root.add(plane);
    return plane;
  }

  build() {
    const M = this.materials;

    // ---- ground and shell ----
    this.addBox({ x: 0, z: 0, y: -0.5, w: 64, h: 0.5, d: 64, material: 'floor', edge: null, shadow: false, name: 'floor' });
    this.addGrid(-31, 31, -31, 31, 0.002, 1, 0x8595a4, 0.085);
    this.addGrid(-30, 30, -30, 30, 0.004, 5, 0xb4c2cc, 0.13);
    this.addCircleLine(0, -2, 0.008, 5.1, 0xa8b4bd, 0.18);
    this.addCircleLine(0, -2, 0.009, 0.8, 0xff3048, 0.36, 48);

    const wallHeight = 9.2;
    this.addBox({ x: 0, z: -31.2, y: 0, w: 63, h: wallHeight, d: 1.4, material: 'concrete', edge: 'edgeCool', name: 'north-wall' });
    this.addBox({ x: 0, z: 31.2, y: 0, w: 63, h: wallHeight, d: 1.4, material: 'concrete', edge: 'edgeCool', name: 'south-wall' });
    this.addBox({ x: -31.2, z: 0, y: 0, w: 1.4, h: wallHeight, d: 63, material: 'concrete', edge: 'edgeCool', name: 'west-wall' });
    this.addBox({ x: 31.2, z: 0, y: 0, w: 1.4, h: wallHeight, d: 63, material: 'concrete', edge: 'edgeCool', name: 'east-wall' });

    // Wall ribs give the huge empty planes a sense of scale.
    for (let x = -27; x <= 27; x += 9) {
      this.addBox({ x, z: -30.42, y: 0, w: 0.18, h: wallHeight, d: 0.16, material: 'concreteLight', edge: 'edgeDim', collide: false, bullet: false, shadow: false });
      this.addBox({ x, z: 30.42, y: 0, w: 0.18, h: wallHeight, d: 0.16, material: 'concreteLight', edge: 'edgeDim', collide: false, bullet: false, shadow: false });
    }
    for (let z = -27; z <= 27; z += 9) {
      this.addBox({ x: -30.42, z, y: 0, w: 0.16, h: wallHeight, d: 0.18, material: 'concreteLight', edge: 'edgeDim', collide: false, bullet: false, shadow: false });
      this.addBox({ x: 30.42, z, y: 0, w: 0.16, h: wallHeight, d: 0.18, material: 'concreteLight', edge: 'edgeDim', collide: false, bullet: false, shadow: false });
    }

    // ---- north terrace: 3 m ----
    this.addBox({ x: -5, z: -25.5, y: 0, w: 50, h: 3, d: 9, material: 'concrete', edge: 'edgeCool', name: 'north-terrace' });
    this.addGrid(-30, 20, -30, -21, 3.002, 1, 0x8899a8, 0.1);
    this.addGrid(-30, 20, -30, -21, 3.003, 5, 0xb6c3cd, 0.15);

    // ---- east terrace: 3 m ----
    this.addBox({ x: 25, z: -14, y: 0, w: 10, h: 3, d: 32, material: 'concrete', edge: 'edgeCool', name: 'east-terrace' });
    this.addGrid(20, 30, -30, 2, 3.002, 1, 0x8899a8, 0.1);
    this.addGrid(20, 30, -30, 2, 3.003, 5, 0xb6c3cd, 0.15);

    // Red datum lines mark the elevation change.
    this.addAccent(-5, 2.76, -20.965, 50, 0.035, 0.04, 'redSoft');
    this.addAccent(19.965, 2.76, -14, 0.04, 0.035, 32, 'redSoft');

    // ---- central stairs: ground -> north terrace ----
    const stairSteps = 15;
    const centralDepth = 8 / stairSteps;
    for (let i = 0; i < stairSteps; i++) {
      const top = ((i + 1) / stairSteps) * 3;
      this.addBox({
        x: 0,
        z: -13 - (i + 0.5) * centralDepth,
        y: 0,
        w: 4,
        h: top,
        d: centralDepth + 0.012,
        material: 'concreteLight',
        edge: 'edgeDim',
        name: `central-step-${i}`,
      });
    }
    // stair edge accents
    for (let i = 0; i < stairSteps; i++) {
      const top = ((i + 1) / stairSteps) * 3;
      const z = -13 - (i + 0.5) * centralDepth;
      this.addAccent(0, top + 0.006, z - centralDepth / 2 + 0.01, 3.84, 0.008, 0.025, 'redSoft');
    }

    // ---- east stairs: ground -> east terrace ----
    const eastDepth = 8 / stairSteps;
    for (let i = 0; i < stairSteps; i++) {
      const top = ((i + 1) / stairSteps) * 3;
      this.addBox({
        x: 22,
        z: 10 - (i + 0.5) * eastDepth,
        y: 0,
        w: 4,
        h: top,
        d: eastDepth + 0.012,
        material: 'concreteLight',
        edge: 'edgeDim',
        name: `east-step-${i}`,
      });
    }

    // ---- upper catwalk: deck -> 6 m ----
    this.addBox({ x: 25.5, z: -25.5, y: 5.7, w: 9, h: 0.3, d: 9, material: 'concrete', edge: 'edgeBright', name: 'upper-catwalk' });
    this.addGrid(21, 30, -30, -21, 6.002, 1, 0x91a2b0, 0.12);
    this.addBox({ x: 29.55, z: -21.3, y: 3, w: 0.45, h: 2.7, d: 0.45, material: 'pillar', edge: 'edgeDim', name: 'catwalk-column-a' });
    this.addBox({ x: 29.55, z: -29.55, y: 3, w: 0.45, h: 2.7, d: 0.45, material: 'pillar', edge: 'edgeDim', name: 'catwalk-column-b' });
    this.addBox({ x: 22.1, z: -21.3, y: 3, w: 0.45, h: 2.7, d: 0.45, material: 'pillar', edge: 'edgeDim', name: 'catwalk-column-c' });
    const catwalkDepth = 8 / stairSteps;
    for (let i = 0; i < stairSteps; i++) {
      const top = 3 + ((i + 1) / stairSteps) * 3;
      this.addBox({
        x: 13 + (i + 0.5) * catwalkDepth,
        z: -27,
        y: 3,
        w: catwalkDepth + 0.012,
        h: top - 3,
        d: 4,
        material: 'concreteLight',
        edge: 'edgeDim',
        name: `catwalk-step-${i}`,
      });
    }
    this.addAccent(25.5, 6.01, -20.985, 9, 0.012, 0.03, 'redSoft');

    // ---- terrace railings (segments leave stair openings) ----
    this.addRailing(-16, -20.9, 28, 0, 3, { height: 1.0, axis: 'x' });
    this.addRailing(11, -20.9, 18, 0, 3, { height: 1.0, axis: 'x' });
    this.addRailing(19.95, -9.5, 0, 23, 3, { height: 1.0, axis: 'z' });
    this.addRailing(27, 1.9, 6, 0, 3, { height: 1.0, axis: 'x' });
    this.addRailing(21.1, -21.4, 0, 0.9, 6, { height: 0.95, axis: 'z' });
    this.addRailing(21.1, -23.5, 0, 2.2, 6, { height: 0.95, axis: 'z' });
    this.addRailing(25.5, -20.9, 9, 0, 6, { height: 0.95, axis: 'x' });

    // ---- central monument ----
    this.addBox({ x: 0, z: -2, y: 0, w: 7, h: 0.42, d: 5, material: 'concreteLight', edge: 'edgeBright', name: 'monument-base' });
    this.addBox({ x: 0, z: -2, y: 0.42, w: 0.62, h: 2.4, d: 3.1, material: 'dark', edge: 'edgeBright', name: 'monument-slab' });
    this.addAccent(0.325, 1.7, -2, 0.012, 1.8, 0.14, 'red');
    this.addAccent(-3.0, 0.43, -2, 0.04, 0.01, 4.4, 'redSoft');

    // ---- cover: low walls ----
    this.addBox({ x: -11, z: 6, y: 0, w: 6.2, h: 1.28, d: 0.7, material: 'concreteLight', edge: 'edgeBright', name: 'barrier-west' });
    this.addBox({ x: 12.5, z: -6.5, y: 0, w: 0.7, h: 1.28, d: 6.2, material: 'concreteLight', edge: 'edgeBright', name: 'barrier-east' });
    this.addBox({ x: -18, z: -8, y: 0, w: 5.2, h: 1.28, d: 0.65, material: 'concreteLight', edge: 'edgeBright', name: 'barrier-nw' });
    this.addBox({ x: 7, z: 17, y: 0, w: 5.4, h: 1.28, d: 0.65, material: 'concreteLight', edge: 'edgeBright', name: 'barrier-south' });
    this.addBox({ x: -7, z: 20, y: 0, w: 0.65, h: 1.28, d: 5.0, material: 'concreteLight', edge: 'edgeBright', name: 'barrier-southwest' });
    this.addBox({ x: -4.4, z: 23, y: 0, w: 3.2, h: 1.28, d: 0.65, material: 'concreteLight', edge: 'edgeBright', name: 'barrier-spawn-west' });
    this.addBox({ x: 4.4, z: 23, y: 0, w: 3.2, h: 1.28, d: 0.65, material: 'concreteLight', edge: 'edgeBright', name: 'barrier-spawn-east' });
    this.addBox({ x: 10.5, z: 4, y: 0, w: 4.4, h: 1.28, d: 0.7, material: 'concreteLight', edge: 'edgeBright', name: 'barrier-mid-east' });

    // ---- cover: crates ----
    const crate = (x, z, w, h, d, y = 0, mat = 'crate', edge = 'edgeBright', rot = 0) =>
      this.addBox({ x, z, y, w, h, d, material: mat, edge, name: 'crate', rotationY: rot });

    crate(-13, 11, 2.2, 1.8, 2.2);
    crate(-13, 11, 1.1, 0.9, 1.1, 1.8, 'crateWarm');
    crate(13.2, 12.4, 2.2, 2.2, 2.2, 0, 'crate', 'edgeBright', 0.12);
    crate(15.4, 12.8, 1.35, 1.4, 1.35, 0, 'crateWarm', 'edgeBright', -0.08);
    crate(-22, -16, 2.1, 2.2, 2.1, 0, 'crate', 'edgeBright', 0.18);
    crate(8.1, -14.2, 1.7, 1.35, 1.7, 0, 'crateWarm', 'edgeBright', -0.15);
    crate(18.5, 22, 2.2, 2.4, 2.2, 0, 'crate', 'edgeBright', 0.08);
    crate(26.5, 10, 1.9, 1.6, 1.9, 0, 'crateWarm', 'edgeBright', 0.2);
    crate(-26, 21, 2.4, 1.5, 2.4, 0, 'crate', 'edgeBright', -0.1);

    // terrace cover
    crate(-18, -26.5, 1.9, 1.6, 1.9, 3, 'crateWarm');
    crate(-10.7, -26.4, 1.6, 1.3, 1.6, 3, 'crate');
    this.addBox({ x: 8, z: -27.2, y: 3, w: 5.0, h: 1.28, d: 0.62, material: 'concreteLight', edge: 'edgeBright', name: 'terrace-cover-north' });
    crate(27.3, -12.2, 1.7, 1.5, 1.7, 3, 'crateWarm');
    this.addBox({ x: 26.5, z: -4.2, y: 3, w: 0.62, h: 1.28, d: 4.2, material: 'concreteLight', edge: 'edgeBright', name: 'terrace-cover-east' });
    this.addBox({ x: 25.6, z: -27.8, y: 6, w: 4.4, h: 1.2, d: 0.55, material: 'concreteLight', edge: 'edgeBright', name: 'catwalk-cover' });
    crate(28.1, -25.4, 1.3, 1.1, 1.3, 6, 'crate');

    // ---- pillars ----
    const pillarPositions = [
      [-23, -14],
      [-23, 10],
      [15, -17],
      [18, 24],
      [-5, -17.5],
      [14, -1.5],
      [-27, -2],
    ];
    for (const [x, z] of pillarPositions) {
      this.addBox({ x, z, y: 0, w: 1.25, h: 8.6, d: 1.25, material: 'pillar', edge: 'edgeBright', name: 'pillar' });
      this.addAccent(x + 0.63, 4.2, z, 0.012, 5.5, 0.08, 'redSoft');
    }

    // ---- hanging light fixtures ----
    const fixturePositions = [
      [-13, 7.4, -8],
      [12, 7.7, -7],
      [0, 7.9, 10],
      [23.5, 7.2, 4],
    ];
    for (const [x, y, z] of fixturePositions) {
      this.addBox({ x, z, y, w: 2.6, h: 0.08, d: 0.5, material: 'light', edge: null, collide: false, bullet: false, shadow: false });
      const cable = new THREE.Mesh(new THREE.BoxGeometry(0.018, 1.8, 0.018), M.rail);
      cable.position.set(x, y + 0.9, z);
      this.root.add(cable);
      const light = new THREE.PointLight(0xdce5f2, 20, 17, 2);
      light.position.set(x, y - 0.28, z);
      this.root.add(light);
      this.fixtureLights.push(light);
    }

    // ---- signage ----
    this.addSign('ATRIUM', 'LEVEL 09 / PRIVATE FLOOR', new THREE.Vector3(-2, 6.25, -30.38), [12, 3], 0);
    this.addSign('NO EXIT', 'STAIRWELL SEALED', new THREE.Vector3(30.38, 5.4, -4), [7.5, 1.875], -Math.PI / 2);
    this.addSign('01', 'FLOOR', new THREE.Vector3(-30.38, 5.1, 12), [4.2, 1.05], Math.PI / 2);

    // A chalk outline adds a hint of the story without a cutscene.
    this.addBodyOutline(-3.4, 10.5, 0.32);

    // ---- distant skyline ----
    const skylineMat = new THREE.MeshBasicMaterial({ color: 0x090d13 });
    const skylineEdge = new THREE.LineBasicMaterial({ color: 0x5d6c7b, transparent: true, opacity: 0.13 });
    const skylineSpecs = [
      [-52, -70, 15, 13, 16],
      [-34, -82, 10, 24, 13],
      [-12, -76, 14, 18, 12],
      [12, -88, 18, 30, 16],
      [38, -73, 13, 20, 15],
      [62, -55, 20, 16, 18],
      [-68, -38, 18, 18, 17],
      [54, 18, 16, 13, 20],
      [66, -8, 12, 22, 14],
    ];
    for (const [x, z, w, h, d] of skylineSpecs) {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo, skylineMat);
      mesh.position.set(x, h / 2 - 0.5, z);
      mesh.rotation.y = Math.random() * 0.4;
      this.root.add(mesh);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), skylineEdge);
      mesh.add(edges);
    }

    // ---- sky details ----
    const starGeo = new THREE.BufferGeometry();
    const starPos = [];
    for (let i = 0; i < 380; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.45;
      const r = 110 + Math.random() * 70;
      starPos.push(Math.cos(theta) * Math.cos(phi) * r, Math.sin(phi) * r + 9, Math.sin(theta) * Math.cos(phi) * r);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xb8c4ce, size: 0.24, sizeAttenuation: true, transparent: true, opacity: 0.55, fog: false }),
    );
    this.root.add(stars);

    const moon = new THREE.Mesh(
      new THREE.CircleGeometry(8.5, 48),
      new THREE.MeshBasicMaterial({ color: 0xd5d0c1, fog: false, toneMapped: false }),
    );
    moon.position.set(27, 33, -92);
    this.root.add(moon);
    const moonHalo = new THREE.Mesh(
      new THREE.CircleGeometry(12.5, 48),
      new THREE.MeshBasicMaterial({ color: 0x929ca6, transparent: true, opacity: 0.09, fog: false, toneMapped: false }),
    );
    moonHalo.position.copy(moon.position);
    moonHalo.position.z += 0.1;
    this.root.add(moonHalo);

    // ---- dust ----
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = [];
    for (let i = 0; i < 280; i++) {
      dustPos.push((Math.random() - 0.5) * 58, 0.4 + Math.random() * 8.2, (Math.random() - 0.5) * 58);
    }
    dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(dustPos, 3));
    this.dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: 0xd7dee4,
        size: 0.035,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    this.root.add(this.dust);

    // ---- lighting ----
    const hemi = new THREE.HemisphereLight(0x9db2d4, 0x070a0f, 2.0);
    this.scene.add(hemi);
    const ambient = new THREE.AmbientLight(0x27313d, 0.55);
    this.scene.add(ambient);

    const moonLight = new THREE.DirectionalLight(0xdde6f2, 3.15);
    moonLight.position.set(22, 38, -26);
    moonLight.castShadow = true;
    moonLight.shadow.mapSize.set(2048, 2048);
    moonLight.shadow.camera.left = -38;
    moonLight.shadow.camera.right = 38;
    moonLight.shadow.camera.top = 38;
    moonLight.shadow.camera.bottom = -38;
    moonLight.shadow.camera.near = 1;
    moonLight.shadow.camera.far = 100;
    moonLight.shadow.bias = -0.0004;
    moonLight.shadow.normalBias = 0.02;
    this.scene.add(moonLight);

    const redRim = new THREE.DirectionalLight(0xff233d, 0.55);
    redRim.position.set(-22, 8, 24);
    this.scene.add(redRim);

    const fill = new THREE.PointLight(0x9bb1cc, 55, 32, 2);
    fill.position.set(0, 12, 14);
    this.scene.add(fill);

    // A few emissive red accents near the terrace.
    const redLightA = new THREE.PointLight(0xff213b, 14, 10, 2);
    redLightA.position.set(-5, 2.8, -20.5);
    this.scene.add(redLightA);
    const redLightB = new THREE.PointLight(0xff213b, 11, 9, 2);
    redLightB.position.set(19.7, 2.8, -14);
    this.scene.add(redLightB);

    this.scene.fog = new THREE.FogExp2(0x05070a, 0.0105);
  }

  update(dt) {
    this.time += dt;
    if (this.dust) this.dust.rotation.y += dt * 0.0035;
  }

  // ---- collision queries ----

  verticalOverlap(c, feet, height, stepHeight) {
    return c.maxY > feet + stepHeight + 0.001 && c.minY < feet + height - 0.002;
  }

  moveHorizontal(position, dx, dz, radius, height, feet, stepHeight = 0.42) {
    let x = position.x + dx;
    let z = position.z;

    if (dx !== 0) {
      for (const c of this.colliders) {
        if (!this.verticalOverlap(c, feet, height, stepHeight)) continue;
        if (!circleTouchesBox(x, z, radius, c)) continue;
        if (dx > 0) x = Math.min(x, c.minX - radius);
        else x = Math.max(x, c.maxX + radius);
      }
    }

    z += dz;
    if (dz !== 0) {
      for (const c of this.colliders) {
        if (!this.verticalOverlap(c, feet, height, stepHeight)) continue;
        if (!circleTouchesBox(x, z, radius, c)) continue;
        if (dz > 0) z = Math.min(z, c.minZ - radius);
        else z = Math.max(z, c.maxZ + radius);
      }
    }

    position.x = x;
    position.z = z;
  }

  walkableTop(x, z, radius, maxTop) {
    let top = -Infinity;
    for (const c of this.colliders) {
      if (c.maxY > maxTop + 0.035) continue;
      if (circleTouchesBox(x, z, radius, c) && c.maxY > top) top = c.maxY;
    }
    return top;
  }

  landingTop(x, z, radius, underY) {
    let top = -Infinity;
    for (const c of this.colliders) {
      if (c.maxY > underY + 0.08) continue;
      if (circleTouchesBox(x, z, radius, c) && c.maxY > top) top = c.maxY;
    }
    return top;
  }

  ceilingHeight(x, z, radius, feet, height) {
    let ceiling = Infinity;
    for (const c of this.colliders) {
      if (c.minY < feet + 0.05) continue;
      if (c.minY > feet + height + 0.5) continue;
      if (!circleTouchesBox(x, z, radius, c)) continue;
      ceiling = Math.min(ceiling, c.minY);
    }
    return ceiling;
  }

  // ---- bullet / sight queries ----

  raycastWorld(origin, direction, far = 140) {
    this.raycaster.set(origin, direction.clone().normalize());
    this.raycaster.far = far;
    const hits = this.raycaster.intersectObjects(this.bulletMeshes, false);
    return hits.length ? hits[0] : null;
  }

  lineOfSight(from, to) {
    const delta = new THREE.Vector3().subVectors(to, from);
    const dist = delta.length();
    if (dist < 0.02) return true;
    const hit = this.raycastWorld(from, delta.clone().normalize(), dist + 0.25);
    return !hit || hit.distance >= dist - 0.08;
  }

  /** Ground/terrace surface under an actor, for enemies constrained to a zone. */
  surfaceAt(x, z, maxTop = 7) {
    let top = 0;
    for (const c of this.colliders) {
      if (c.maxY > maxTop + 0.05) continue;
      if (!circleTouchesBox(x, z, 0.25, c)) continue;
      if (c.maxY > top) top = c.maxY;
    }
    return top;
  }
}

export function createWorld(scene) {
  return new World(scene);
}
