import { Folds } from './folds.js';
import { finishScene } from './surfaces.js';
import { downlights } from './lighting.js';
import { buildHarbor } from './harbor.js';
import { buildEndless } from './endless.js';
import { vault } from './vault.js';
import * as THREE from 'three';
import { buildObservatory } from './observatory.js';
import { buildHotel } from './hotel.js';
import { clearPosition, clearRoute } from './tactics.js';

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
 * Bake a list of static meshes (world matrix applied) into one indexed geometry.
 * Attributes missing from a part (for example vertex colours on a plain box that
 * shares a material with painted ones) are filled with neutral values.
 */
function mergeBaked(meshes) {
  const parts = meshes.map(mesh => mesh.geometry.clone().applyMatrix4(mesh.matrixWorld));
  const names = new Set();
  let vertexCount = 0;
  let indexCount = 0;
  for (const part of parts) {
    for (const name in part.attributes) names.add(name);
    vertexCount += part.attributes.position.count;
    indexCount += part.index ? part.index.count : part.attributes.position.count;
  }
  const merged = new THREE.BufferGeometry();
  for (const name of names) {
    const size = parts.find(p => p.attributes[name]).attributes[name].itemSize;
    const array = new Float32Array(vertexCount * size);
    let offset = 0;
    for (const part of parts) {
      const count = part.attributes.position.count;
      const attribute = part.attributes[name];
      if (attribute) array.set(attribute.array, offset);
      else if (name === 'color') array.fill(1, offset, offset + count * size);
      offset += count * size;
    }
    merged.setAttribute(name, new THREE.BufferAttribute(array, size));
  }
  const indices = vertexCount > 65535 ? new Uint32Array(indexCount) : new Uint16Array(indexCount);
  let vertexOffset = 0;
  let indexOffset = 0;
  for (const part of parts) {
    const count = part.attributes.position.count;
    if (part.index) {
      const source = part.index.array;
      for (let i = 0; i < source.length; i++) indices[indexOffset + i] = source[i] + vertexOffset;
      indexOffset += source.length;
    } else {
      for (let i = 0; i < count; i++) indices[indexOffset + i] = vertexOffset + i;
      indexOffset += count;
    }
    vertexOffset += count;
    part.dispose();
  }
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}

/**
 * Hotel escape route and interior training map share collision and ray queries.
 * Both retain traversable 0/3/6 m levels. All collision is authoritative AABB,
 * while railings are visual + movement-only so bullets can pass through them.
 */
export class World {
  constructor(scene, mapId = 'hotel') {
    this.scene = scene;
    const previousObjects = new Set(scene.children);
    this.id = mapId;
    this.objective = mapId === 'hotel' ? 'escape' : 'eliminate';
    this.root = new THREE.Group();
    this.root.name = 'interior';
    scene.add(this.root);

    this.colliders = [];
    this.bulletMeshes = [];
    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 140;
    this.dust = null;
    this.fixtureLights = [];
    this.materials = this.createMaterials();

    this.spawn = new THREE.Vector3(0, 0, 20);
    this.spawnYaw = 0;
    this.time = 0;

    // Boxes built during map construction are collected and merged by material
    // once the map is complete; boxes added later stay individual meshes.
    this.collecting = true;
    this.staticMeshes = [];
    this.staticLines = [];
    this.contactBoxes = [];
    if (mapId === 'harbor') buildHarbor(this);
    else if (mapId === 'hotel') buildHotel(this);
    else if (mapId === 'meridian') buildObservatory(this);
    else if (mapId === 'endless') buildEndless(this);
    else this.build();
    if(mapId==='hotel'||mapId==='interior'){
      const lamps=this.staticMeshes.filter(m=>m.material===this.materials.light && m.position.y>2)
        .map(({position:p})=>[p.x,p.y,p.z]);
      downlights(this,lamps,mapId==='hotel');
    }
    this.collecting = false;
    this.buildContactShadows();
    this.batchStatic();
    finishScene(this);
    this.folds=new Folds(this);
    // Use only opaque, axis-aligned architectural faces for conservative culling.
    this.occluders = this.colliders.filter(c => c.bullet && !c.rotated &&
      c.maxY - c.minY >= 2.5 && Math.max(c.maxX - c.minX, c.maxZ - c.minZ) >= 3);
    this.sceneObjects = scene.children.filter(object => !previousObjects.has(object));
    this.root.name = mapId;
    this.scene.updateMatrixWorld(true);
    this.navigationNodes = (this.navigationNodes || []).filter(p => clearPosition(this,p));
    this.navigationEdges = this.navigationNodes.map((p,i) => this.navigationNodes.flatMap((q,j) =>
      j!==i && p.y===q.y && p.distanceTo(q)<16 && clearRoute(this,p,q) ? [j] : []));
  }

  createMaterials() {
    // Lit faces sit a hair behind their own edge lines. The lines are coplanar
    // with the faces, so without this bias they z-fight and flicker at distance.
    const offset = { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 };
    const std = (color, roughness = 0.82, metalness = 0.08) =>
      new THREE.MeshStandardMaterial({ color, roughness, metalness, flatShading: true, ...offset });

    return {
      floor: new THREE.MeshStandardMaterial({ color: 0x19212b, roughness: 0.93, metalness: 0.1, ...offset }),
      concrete: std(0x303944, 0.88, 0.06),
      concreteLight: std(0x3b4652, 0.8, 0.08),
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
    contact = 0,
    reach = 0,
  }) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.materials[material] || this.materials.concrete);
    mesh.position.set(x, y + h / 2, z);
    mesh.rotation.y = rotationY;
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    mesh.name = name || 'box';
    this.root.add(mesh);

    // Grounded boxes get a soft footprint shadow once the map is complete.
    if (this.collecting && contact > 0 && !rotationY) {
      this.contactBoxes.push({ x, z, y, w, d, strength: contact, reach: reach || 0.24 + 0.14 * Math.min(1, Math.min(w, d) / 1.2) });
    }

    if (edge) {
      const lineGeo = new THREE.EdgesGeometry(mesh.geometry, 25);
      const lines = new THREE.LineSegments(lineGeo, this.materials[edge]);
      lines.renderOrder = 2;
      mesh.add(lines);
      if (this.collecting) this.staticLines.push(lines);
    }
    if (this.collecting) this.staticMeshes.push(mesh);

    if (collide) {
      // Rotated cover is only used for decoration/small crates; AABB is fine here.
      const cos = Math.abs(Math.cos(rotationY));
      const sin = Math.abs(Math.sin(rotationY));
      const hw = (w * cos + d * sin) / 2;
      const hd = (w * sin + d * cos) / 2;
      this.addCollider(x - hw, x + hw, y, y + h, z - hd, z + hd, bullet, mesh, name).rotated = !!rotationY;
    }

    return mesh;
  }

  addAccent(x, y, z, w, h, d, material = 'red') {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.materials[material]);
    mesh.position.set(x, y, z);
    mesh.renderOrder = 3;
    this.root.add(mesh);
    if (this.collecting) this.staticMeshes.push(mesh);
    return mesh;
  }

  /**
   * Contact shadows. The hotel has no shadow-casting light, so furniture and
   * walls look like they float. Every grounded box gets a nine-slice footprint
   * quad: a soft dark falloff that starts at the box face and reaches zero
   * `reach` metres away. All of them live in one mesh (one draw call). Sides
   * that hang over a floor edge are dropped, so nothing floats in mid-air.
   */
  buildContactShadows() {
    const boxes = this.contactBoxes;
    this.contactBoxes = [];
    if (!boxes.length) return;
    const positions = [];
    const uvs = [];
    const colors = [];
    const indices = [];
    const quad = (x0, z0, x1, z1, y, strength, a, b, c, d) => {
      const base = positions.length / 3;
      positions.push(x0, y, z0, x0, y, z1, x1, y, z1, x1, y, z0);
      uvs.push(...a, ...b, ...c, ...d);
      for (let i = 0; i < 4; i++) colors.push(0, 0, 0, strength);
      indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    };
    // Lifted just above the carpets and rugs so it darkens them too.
    const lift = 0.026;
    const i0 = 1 / 3;
    const i1 = 2 / 3;
    const floorAt = (x, z, y) => this.colliders.some(c =>
      Math.abs(c.maxY - y) < 0.06 && x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ);
    for (const box of boxes) {
      const x0 = box.x - box.w / 2;
      const x1 = box.x + box.w / 2;
      const z0 = box.z - box.d / 2;
      const z1 = box.z + box.d / 2;
      const m = box.reach;
      const h = m / 2;
      const y = box.y + lift;
      const s = box.strength;
      const sidesX = floorAt(x1 + h, box.z, box.y) && floorAt(x0 - h, box.z, box.y);
      const sidesZ = floorAt(box.x, z1 + h, box.y) && floorAt(box.x, z0 - h, box.y);
      if (sidesX) {
        quad(x1, z0, x1 + m, z1, y, s, [i1, i0], [i1, i1], [1, i1], [1, i0]);
        quad(x0 - m, z0, x0, z1, y, s, [0, i0], [0, i1], [i1, i1], [i1, i0]);
      }
      if (sidesZ) {
        quad(x0, z1, x1, z1 + m, y, s, [i0, i1], [i0, 1], [i1, 1], [i1, i1]);
        quad(x0, z0 - m, x1, z0, y, s, [i0, 0], [i0, i1], [i1, i1], [i1, 0]);
      }
      if (sidesX && sidesZ && floorAt(x1 + h, z1 + h, box.y) && floorAt(x0 - h, z1 + h, box.y)
        && floorAt(x1 + h, z0 - h, box.y) && floorAt(x0 - h, z0 - h, box.y)) {
        quad(x1, z1, x1 + m, z1 + m, y, s, [i1, i1], [i1, 1], [1, 1], [1, i1]);
        quad(x0 - m, z1, x0, z1 + m, y, s, [0, i1], [0, 1], [i1, 1], [i1, i1]);
        quad(x1, z0 - m, x1 + m, z0, y, s, [i1, 0], [i1, i1], [1, i1], [1, 0]);
        quad(x0 - m, z0 - m, x0, z0, y, s, [0, 0], [0, i1], [i1, i1], [i1, 0]);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 4));
    geometry.setIndex(indices);
    const material = new THREE.MeshBasicMaterial({
      color: 0x000000,
      alphaMap: this.makeContactTexture(),
      transparent: true,
      opacity: 0.64,
      depthWrite: false,
      vertexColors: true,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = 'contact-shadows';
    mesh.renderOrder = 0.5;
    this.root.add(mesh);
  }

  /** Nine-slice falloff texture: (1 - t)^2 outside the inner square, zero inside it. */
  makeContactTexture() {
    const size = 96;
    const cell = size / 3;
    const far = 1000;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, size, size);
    const paint = (cx, cy, r0, x, y, w, h) => {
      const gradient = ctx.createRadialGradient(cx, cy, r0, cx, cy, r0 + cell);
      for (const t of [0, 0.2, 0.4, 0.6, 0.8, 1]) {
        const value = Math.round(255 * (1 - t) ** 2);
        gradient.addColorStop(t, `rgb(${value},${value},${value})`);
      }
      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, w, h);
    };
    // Corners are true radial falloffs; edges are the same profile swept along
    // the side (a far-away centre makes the radial gradient linear).
    for (const [cx, cy, x, y] of [[cell, cell, 0, 0], [2 * cell, cell, 2 * cell, 0], [cell, 2 * cell, 0, 2 * cell], [2 * cell, 2 * cell, 2 * cell, 2 * cell]]) {
      paint(cx, cy, 0, x, y, cell, cell);
    }
    paint(1.5 * cell, cell + far, far, cell, 0, cell, cell);
    paint(1.5 * cell, 2 * cell - far, far, cell, 2 * cell, cell, cell);
    paint(cell + far, 1.5 * cell, far, 0, cell, cell, cell);
    paint(2 * cell - far, 1.5 * cell, far, 2 * cell, cell, cell, cell);
    const texture = new THREE.CanvasTexture(canvas);
    texture.generateMipmaps = false;
    texture.minFilter = THREE.LinearFilter;
    return texture;
  }

  /**
   * Merge everything collected during construction: one mesh per material (and
   * shadow flag) plus one LineSegments per edge material. The original box
   * meshes stay in the graph with `visible = false`, so bullets still raycast
   * the exact box that was hit. Freeze those transforms at bake time and
   * discard purely decorative source meshes once their geometry is merged.
   */
  batchStatic() {
    const meshes = this.staticMeshes;
    const lines = this.staticLines;
    this.staticMeshes = [];
    this.staticLines = [];

    const meshGroups = new Map();
    for (const mesh of meshes) {
      mesh.updateWorldMatrix(true, false);
      const key = `${mesh.material.uuid}|${mesh.castShadow ? 1 : 0}${mesh.receiveShadow ? 1 : 0}|${mesh.renderOrder}`;
      if (!meshGroups.has(key)) meshGroups.set(key, []);
      meshGroups.get(key).push(mesh);
    }
    for (const group of meshGroups.values()) {
      const first = group[0];
      const batch = new THREE.Mesh(mergeBaked(group), first.material);
      batch.name = `static-${first.name}`;
      batch.castShadow = first.castShadow;
      batch.receiveShadow = first.receiveShadow;
      batch.renderOrder = first.renderOrder;
      this.root.add(batch);
    }

    const lineGroups = new Map();
    for (const line of lines) {
      line.updateWorldMatrix(true, false);
      if (!lineGroups.has(line.material)) lineGroups.set(line.material, []);
      lineGroups.get(line.material).push(line);
    }
    const point = new THREE.Vector3();
    for (const [material, group] of lineGroups) {
      const total = group.reduce((sum, line) => sum + line.geometry.attributes.position.count, 0);
      const array = new Float32Array(total * 3);
      let offset = 0;
      for (const line of group) {
        const position = line.geometry.attributes.position;
        for (let i = 0; i < position.count; i++) {
          point.fromBufferAttribute(position, i).applyMatrix4(line.matrixWorld).toArray(array, offset + i * 3);
        }
        offset += position.count * 3;
        line.removeFromParent();
        line.geometry.dispose();
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(array, 3));
      const batch = new THREE.LineSegments(geometry, material);
      batch.name = 'static-edges';
      batch.renderOrder = 2;
      this.root.add(batch);
    }

    const proxies = new Set(this.bulletMeshes);
    for (const mesh of meshes) {
      if (!proxies.has(mesh)) {
        mesh.removeFromParent();
        mesh.geometry.dispose();
        continue;
      }
      mesh.visible = false;
      mesh.matrixAutoUpdate = mesh.matrixWorldAutoUpdate = false;
    }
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
      if (this.collecting) this.staticMeshes.push(bar);
    }

    const count = Math.max(2, Math.round(length / gapEvery));
    for (let i = 0; i <= count; i++) {
      const t = i / count - 0.5;
      const px = isX ? x + t * length : x;
      const pz = isX ? z : z + t * length;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.065, height, 0.065), this.materials.rail);
      post.position.set(px, baseY + height / 2, pz);
      this.root.add(post);
      if (this.collecting) this.staticMeshes.push(post);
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
    const wallHeight = 9.4;
    const wall = (name, x, z, w, d, y = 0, h = wallHeight - y) =>
      this.addBox({ x, z, w, d, y, h, material: 'concrete', edge: 'edgeCool', name, contact: y === 0 || y === 3 ? 0.6 : 0, reach: 0.26 });
    const cover = (name, x, z, w, d, y = 0, h = 1.18) =>
      this.addBox({ x, z, w, d, y, h, material: 'concreteLight', edge: 'edgeBright', name, contact: 1 });
    const crate = (x, z, y = 0, h = 1.6) =>
      this.addBox({ x, z, y, w: 1.5, d: 1.5, h, material: 'crateWarm', edge: 'edgeBright', name: 'crate', contact: 1 });

    // A real ceiling and full-height partitions, not distance fog, limit vision.
    this.addBox({ x: 0, z: 0, y: -0.5, w: 40, d: 48, h: 0.5, material: 'floor', edge: null, name: 'floor' });
    wall('north-wall', 0, -24, 40.8, 0.8);
    wall('south-wall', 0, 24, 40.8, 0.8);
    wall('west-wall', -20, 0, 0.8, 48);
    wall('east-wall', 20, 0, 0.8, 48);
    wall('ceiling', 0, 0, 40, 48, wallHeight, 0.35);
    wall('reception-ceiling', 0, 19, 39.2, 9.5, 3.8, 0.2);
    wall('lobby-ceiling', 0, 3, 10, 22, 4, 0.2);
    wall('archive-ceiling-south', -12.5, 6, 14.5, 16, 3.6, 0.2);
    wall('archive-ceiling-north', -12.5, -9, 14.5, 14, 3.6, 0.2);
    wall('service-ceiling', 12.5, 7, 14.5, 14, 3.6, 0.2);
    this.addGrid(-19, 19, -23, 23, 0.003, 2, 0xb4c2cc, 0.1);

    // Reception: a six-metre doorway funnels the opening into a short lobby.
    wall('reception-west', -11.5, 14, 17, 0.5);
    wall('reception-east', 11.5, 14, 17, 0.5);
    wall('reception-lintel', 0, 14, 6, 0.5, 2.8);
    cover('reception-desk', -7, 18, 4.2, 1.1);
    cover('reception-bench', 8, 20.5, 4, 0.8, 0, 0.7);
    wall('entry-door', 0, 23.5, 3, 0.16, 0, 2.8);
    this.addAccent(0, 2.5, 23.39, 2.7, 0.035, 0.025);
    // Recessed reception portal with an inset ribbed desk and light guides.
    for (const side of [-1,1]) {
      this.addAccent(side*3.22,1.9,14.29,.42,3.8,.07,'pillar');
      this.addAccent(side*3.1,1.55,14.34,.032,3.1,.027,'red');
      this.addAccent(side*2.62,.017,19,.04,.02,9,'light');
      for(let i=0;i<12;i++) {
        const h=3.6-.13*i;
        this.addAccent(side*(3.71+i*.23),h/2,14.29,.11,h,.065,'rail');
      }
    }
    for(let i=0;i<26;i++) this.addAccent(-9+i*.16,.56,18.58,.065,1.06,.068,'pillar');
    this.addAccent(-7,1.175,18,4.27,.04,1.16,'rail');
    this.addAccent(-7,.17,18.62,4,.024,.01,'red');
    this.addAccent(8,.69,20.5,4,.06,.8,'crateWarm');

    // Two side routes have doorways offset from the internal room doors.
    for (const x of [-5, 5]) {
      wall(`room-spine-${x}-south`, x, 10, 0.5, 8);
      wall(`room-spine-${x}-middle`, x, -2, 0.5, 8);
      wall(`room-spine-${x}-north`, x, -13, 0.5, 6);
      wall(`room-lintel-${x}-south`, x, 4, 0.5, 4, 2.8);
      wall(`room-lintel-${x}-north`, x, -8, 0.5, 4, 2.8);
      this.addAccent(x + (x < 0 ? 0.26 : -0.26), 1.4, 6.15, 0.025, 2.5, 0.035, 'redSoft');
    }
    wall('archive-divider-west', -18, -2, 4, 0.5);
    wall('archive-divider-east', -8.5, -2, 7, 0.5);
    wall('archive-door-lintel', -14, -2, 4, 0.5, 2.8);
    wall('service-divider-west', 7, 0, 4, 0.5);
    wall('service-divider-east', 13.5, 0, 1, 0.5);
    wall('service-stair-wall', 19, 0, 2, 0.5);
    wall('service-door-lintel', 11, 0, 4, 0.5, 2.8);
    wall('service-stair-lintel', 16, 0, 4, 0.5, 3.6);

    // Lobby sight breaker: players pass on either side, then choose a route.
    wall('lobby-baffle', 0, 7, 3.4, 0.65, 0, 3.1);
    cover('lobby-cover', -2.9, -3.5, 1.3, 1.2);
    cover('archive-desk', -12.5, 5, 4, 0.8);
    crate(-17, 9, 0, 2.1);
    crate(-9, 10);
    cover('archive-back-cover', -15, -7, 3.6, 0.7);
    crate(-8.5, -12, 0, 2.2);
    cover('service-desk', 14.5, 4, 4, 0.8);
    crate(17.5, 10, 0, 2.0);
    crate(8, -4);

    // Three connected levels, with 0.20 m risers below the 0.44 m step height.
    this.addBox({ x: 0, z: -20, y: 0, w: 40, d: 8, h: 3, name: 'north-terrace' });
    this.addBox({ x: 16, z: -11, y: 0, w: 8, d: 10, h: 3, name: 'east-terrace' });
    this.addBox({ x: 16, z: -20, y: 5.7, w: 8, d: 8, h: 0.3, name: 'upper-catwalk' });
    this.addGrid(-19, 11, -23, -16.5, 3.003, 2, 0xb4c2cc, 0.12);
    this.addGrid(12.5, 19, -15.5, -6.5, 3.003, 2, 0xb4c2cc, 0.12);
    this.addGrid(12.5, 19, -23, -16.5, 6.003, 2, 0xb4c2cc, 0.12);
    for (let i = 0; i < 15; i++) {
      const depth = 8 / 15;
      const top = (i + 1) * 0.2;
      this.addBox({ x: 0, z: -8 - (i + 0.5) * depth, w: 4, d: depth + 0.012, y: 0, h: top, name: `central-step-${i}`, material: 'concreteLight', edge: 'edgeDim' });
      this.addBox({ x: 16, z: 2 - (i + 0.5) * depth, w: 4, d: depth + 0.012, y: 0, h: top, name: `east-step-${i}`, material: 'concreteLight', edge: 'edgeDim' });
      this.addBox({ x: 4 + (i + 0.5) * depth, z: -20, w: depth + 0.012, d: 3, y: 3, h: top, name: `catwalk-step-${i}`, material: 'concreteLight', edge: 'edgeDim' });
      this.addAccent(0, top + 0.008, -8 - i * depth, 3.8, 0.01, 0.025, 'redSoft');
      this.addAccent(16, top + 0.008, 2 - i * depth, 3.8, 0.01, 0.025, 'redSoft');
    }

    // Enclose the gallery front; the central stairs enter through a doorway.
    wall('gallery-front-west', -11, -16, 18, 0.45, 3);
    wall('gallery-front-east', 7, -16, 10, 0.45, 3);
    wall('gallery-door-lintel', 0, -16, 4, 0.45, 5.8);
    this.addRailing(12, -11, 0, 10, 3, { axis: 'z' });
    this.addRailing(13, -6, 2, 0, 3);
    this.addRailing(19, -6, 2, 0, 3);
    this.addRailing(12, -22.85, 0, 2.3, 6, { axis: 'z' });
    this.addRailing(12, -17.15, 0, 2.3, 6, { axis: 'z' });
    this.addRailing(16, -16, 8, 0, 6);
    cover('gallery-cover', -11, -21.7, 3.8, 0.65, 3);
    crate(-17, -19, 3);
    cover('east-gallery-cover', 17.5, -12.7, 0.65, 2.7, 3);
    cover('catwalk-cover', 16, -22.6, 3.6, 0.65, 6, 1.22);

    vault(this);
    // Ceiling beams and a few local lights keep the line-art readable indoors.
    for (const z of [-16, -4, 8, 20]) {
      this.addBox({ x: 0, z, y: 8.95, w: 39, d: 0.22, h: 0.45, material: 'rail', edge: 'edgeDim', collide: false, bullet: false, shadow: false });
    }
    const fixtures = [
      [0, 3.4, 19], [0, 3.6, 10.5], [0, 3.6, -3],
      [-12, 3.2, 7], [-13, 3.2, -9], [13, 3.2, 7],
      [16, 7.8, -9], [-10, 7.8, -20], [16, 8.6, -20],
    ];
    for (const [x, y, z] of fixtures) {
      this.addBox({ x, z, y, w: 2.4, d: 0.35, h: 0.07, material: 'light', edge: null, collide: false, bullet: false, shadow: false });
      this.addBox({ x, z, y: y + 0.07, w: 0.025, d: 0.025, h: wallHeight - y - 0.07, material: 'rail', edge: null, collide: false, bullet: false, shadow: false });
      const light = new THREE.PointLight(0xdce5ed, 48, 18, 2);
      light.position.set(x, y - 0.15, z);
      this.root.add(light);
      this.fixtureLights.push(light);
    }
    this.scene.add(new THREE.HemisphereLight(0xc9d9e8, 0x27303b, 1.6));
    this.scene.add(new THREE.AmbientLight(0xa4b2c2, 0.8));
    const key = new THREE.DirectionalLight(0xe6edf2, 1.5);
    key.position.set(6, 9, 8);
    // Only structural surfaces cast this shadow; the roof must not extinguish
    // the indoor key light. Fixtures provide the visible lighting motivation.
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -24;
    key.shadow.camera.right = 24;
    key.shadow.camera.top = 28;
    key.shadow.camera.bottom = -28;
    key.shadow.camera.far = 70;
    key.shadow.normalBias = 0.025;
    this.scene.add(key);
    this.root.getObjectByName('ceiling').castShadow = false;
    this.scene.fog = new THREE.FogExp2(0x111820, 0.008);
    this.scene.background = new THREE.Color(0x111820);

    this.addSign('RECEPTION', '01 / PRIVATE FLOOR', new THREE.Vector3(0, 3.25, 14.39), [4.8, 0.8]);
    this.addSign('ARCHIVE', '02 / WEST WING', new THREE.Vector3(-4.73, 3.15, 4), [2.6, 0.65], Math.PI / 2);
    this.addSign('SERVICE', '03 / EAST WING', new THREE.Vector3(4.73, 3.15, 4), [2.6, 0.65], -Math.PI / 2);
    this.addSign('GALLERY', '+03 / UPPER ACCESS', new THREE.Vector3(0, 4.2, -23.32), [6, 1.5]);
    this.addSign('CONTROL', '+06 / CATWALK', new THREE.Vector3(16, 7.6, -23.32), [4, 1]);
    this.addBodyOutline(-2.5, 10.5, 0.32);
  }
  update(dt) {
    this.time += dt;
    this.animateScene?.(this.time);
    this.folds.animate(this.time);
    this.drift?.(this.time);
    if (this.dust) this.dust.rotation.y += dt * 0.0035;
  }

  // The entire actor box must project inside ONE intervening wall. Both
  // near and far depths are tested, so doorways and partial peeks stay visible.
  occluded(eye, p, radius) {
    for (const c of this.occluders || []) {
      const alongX = c.maxX - c.minX < c.maxZ - c.minZ;
      const depth = alongX ? p.x - eye.x : p.z - eye.z;
      const wall = alongX ? (c.minX + c.maxX) / 2 - eye.x : (c.minZ + c.maxZ) / 2 - eye.z;
      if (depth * wall <= 0 || Math.abs(wall) >= Math.abs(depth) - radius) continue;
      const origin = alongX ? eye.z : eye.x;
      const offset = (alongX ? p.z : p.x) - origin;
      const lo = alongX ? c.minZ : c.minX, hi = alongX ? c.maxZ : c.maxX;
      const inside = t => origin + (offset - radius) * t > lo && origin + (offset + radius) * t < hi &&
        eye.y + (p.y - .5 - eye.y) * t > c.minY && eye.y + (p.y + 2.4 - eye.y) * t < c.maxY;
      if (inside(wall / (depth - radius)) && inside(wall / (depth + radius))) return true;
    }
    return false;
  }

  // ---- collision queries ----

  verticalOverlap(c, feet, height, stepHeight) {
    return c.maxY > feet + stepHeight + 0.001 && c.minY < feet + height - 0.002;
  }

  moveHorizontal(position, dx, dz, radius, height, feet, stepHeight = 0.42) {
    // Small steps prevent tunnelling. Project along the actual contact normal,
    // so brushing a corner slides around it instead of snapping to a whole face.
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / (radius * 0.45)));
    const skin = 0.00001;
    for (let step = 0; step < steps; step++) {
      position.x += dx / steps;
      position.z += dz / steps;
      for (let pass = 0; pass < 8; pass++) {
        let corrected = false;
        for (const c of this.colliders) {
          if (!this.verticalOverlap(c, feet, height, stepHeight)) continue;
          const nx = clamp(position.x, c.minX, c.maxX);
          const nz = clamp(position.z, c.minZ, c.maxZ);
          const ox = position.x - nx;
          const oz = position.z - nz;
          const distanceSq = ox * ox + oz * oz;
          if (distanceSq >= radius * radius) continue;
          if (distanceSq > 1e-12) {
            const distance = Math.sqrt(distanceSq);
            const push = (radius - distance + skin) / distance;
            position.x += ox * push;
            position.z += oz * push;
          } else {
            // Recover a genuine overlap using its nearest exit, independent of
            // input direction. This also handles a spawn/reset touching cover.
            const exits = [
              [position.x - c.minX, c.minX - radius - skin, null],
              [c.maxX - position.x, c.maxX + radius + skin, null],
              [position.z - c.minZ, null, c.minZ - radius - skin],
              [c.maxZ - position.z, null, c.maxZ + radius + skin],
            ];
            const exit = exits.reduce((a, b) => a[0] < b[0] ? a : b);
            if (exit[1] !== null) position.x = exit[1];
            else position.z = exit[2];
          }
          corrected = true;
        }
        if (!corrected) break;
      }
    }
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

  findRoute(from, target, zone) {
    const goal=target.clone(); goal.y=from.y;
    const inside=p=>p.x>=zone[0]&&p.x<=zone[1]&&p.z>=zone[2]&&p.z<=zone[3];
    if (inside(goal) && clearRoute(this,from,goal)) return [goal];
    const nodes=this.navigationNodes;
    const eligible=nodes.map(p=>p.y===from.y&&inside(p));
    const distances=nodes.map(()=>Infinity), previous=nodes.map(()=>-1), closed=new Set();
    nodes.forEach((p,i)=> { if(eligible[i]&&clearRoute(this,from,p)) distances[i]=from.distanceTo(p); });
    let end=-1, best=Infinity;
    for(let step=0;step<nodes.length;step++) {
      let i=-1;
      distances.forEach((d,j)=>{ if(!closed.has(j)&&Number.isFinite(d)&&(i<0||d<distances[i])) i=j; });
      if(i<0) break;
      closed.add(i);
      const canFinish=inside(goal)&&clearPosition(this,goal)&&clearRoute(this,nodes[i],goal);
      const score=distances[i]+nodes[i].distanceTo(goal)*(canFinish?1:3)+ (canFinish?0:100);
      if(score<best) { best=score; end=i; }
      for(const j of this.navigationEdges[i]) {
        if(!eligible[j]) continue;
        const next=distances[i]+nodes[i].distanceTo(nodes[j]);
        if(next<distances[j]) { distances[j]=next; previous[j]=i; }
      }
    }
    if(end<0) return [];
    const path=[];
    for(let i=end;i>=0;i=previous[i]) path.unshift(nodes[i].clone());
    if(inside(goal)&&clearPosition(this,goal)&&clearRoute(this,path.at(-1),goal)) path.push(goal);
    return path;
  }

  atExit(position) {
    const e=this.exit;
    return !!e && Math.abs(position.y-e.y)<0.35 && position.x>=e.minX && position.x<=e.maxX && position.z>=e.minZ && position.z<=e.maxZ;
  }

  exitDistance(position) {
    if(!this.route) return 0;
    let closest=Infinity, remaining=0, tail=0;
    for(let i=this.route.length-2;i>=0;i--) {
      const a=this.route[i], b=this.route[i+1], delta=b.clone().sub(a), length=delta.length();
      const t=Math.max(0,Math.min(1,position.clone().sub(a).dot(delta)/(length*length)));
      const distance=position.distanceTo(a.clone().addScaledVector(delta,t));
      if(distance<closest) { closest=distance; remaining=tail+length*(1-t); }
      tail+=length;
    }
    return Math.ceil(remaining);
  }

  dispose() {
    this.disposeReflection?.();
    const geometries=new Set(), materials=new Set(), textures=new Set();
    for(const object of this.sceneObjects) {
      object.traverse(child=> {
        if (child.isInstancedMesh) child.dispose();
        if(child.geometry) geometries.add(child.geometry);
        if(child.material) for(const material of Array.isArray(child.material)?child.material:[child.material]) materials.add(material);
        if(child.isLight) child.dispose?.();
      });
      this.scene.remove(object);
    }
    for(const material of Object.values(this.materials)) materials.add(material);
    for(const material of materials) { for(const value of Object.values(material)) if(value?.isTexture) textures.add(value); material.dispose(); }
    for(const texture of textures) texture.dispose();
    for(const geometry of geometries) geometry.dispose();
  }
}

export function createWorld(scene, mapId = 'hotel') {
  return new World(scene, mapId);
}
