import * as THREE from 'three';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const UP = new THREE.Vector3(0, 1, 0);

// Camera-facing ribbon for thin additive lines (aim lasers, tracers). A 1 px
// line disappears at range; the ribbon keeps a minimum width in screen pixels.
// Its eight vertices are rebuilt in onBeforeRender from the stored end points,
// so it faces whichever camera draws it and nothing is allocated per frame.
const ribbonDir = new THREE.Vector3();
const ribbonToCam = new THREE.Vector3();
const ribbonSide = new THREE.Vector3();
const ribbonBuffer = new THREE.Vector2();

export class Ribbon {
  constructor({ material, minPixels = 1.5, width = 0.008, core = 0.45 }) {
    this.minPixels = minPixels;
    this.width = width;
    this.core = core;
    this.ends = new Float32Array(6);
    const colors = new Float32Array(32);
    for (let end = 0; end < 2; end++) {
      // outer left, core left, core right, outer right: a bright core with soft edges
      colors.set([1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0], end * 16);
    }
    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position',
      new THREE.BufferAttribute(new Float32Array(24), 3).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 4));
    this.geometry.setIndex([0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6]);
    this.mesh = new THREE.Mesh(this.geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.onBeforeRender = (renderer, scene, camera) => this.face(camera, renderer);
  }

  setEnds(ax, ay, az, bx, by, bz) {
    const e = this.ends;
    e[0] = ax; e[1] = ay; e[2] = az;
    e[3] = bx; e[4] = by; e[5] = bz;
  }

  face(camera, renderer) {
    const e = this.ends;
    const p = this.geometry.attributes.position.array;
    ribbonDir.set(e[3] - e[0], e[4] - e[1], e[5] - e[2]).normalize();
    const m = camera.matrixWorld.elements;
    renderer.getDrawingBufferSize(ribbonBuffer);
    // world size of one pixel at distance 1
    const pixel = 2 / (camera.projectionMatrix.elements[5] * Math.max(1, ribbonBuffer.y));
    for (let end = 0; end < 2; end++) {
      const x = e[end * 3], y = e[end * 3 + 1], z = e[end * 3 + 2];
      ribbonToCam.set(m[12] - x, m[13] - y, m[14] - z);
      const half = Math.max(this.width * 0.5, this.minPixels * 0.5 * pixel * ribbonToCam.length());
      const inner = half * this.core;
      ribbonSide.crossVectors(ribbonDir, ribbonToCam);
      if (ribbonSide.lengthSq() < 1e-8) ribbonSide.crossVectors(ribbonDir, UP);
      if (ribbonSide.lengthSq() < 1e-8) ribbonSide.set(1, 0, 0);
      ribbonSide.normalize();
      const o = end * 12;
      p[o] = x - ribbonSide.x * half; p[o + 1] = y - ribbonSide.y * half; p[o + 2] = z - ribbonSide.z * half;
      p[o + 3] = x - ribbonSide.x * inner; p[o + 4] = y - ribbonSide.y * inner; p[o + 5] = z - ribbonSide.z * inner;
      p[o + 6] = x + ribbonSide.x * inner; p[o + 7] = y + ribbonSide.y * inner; p[o + 8] = z + ribbonSide.z * inner;
      p[o + 9] = x + ribbonSide.x * half; p[o + 10] = y + ribbonSide.y * half; p[o + 11] = z + ribbonSide.z * half;
    }
    this.geometry.attributes.position.needsUpdate = true;
  }

  dispose() {
    this.geometry.dispose();
  }
}

export function ribbonMaterial(color, opacity) {
  return new THREE.MeshBasicMaterial({
    color,
    vertexColors: true,
    transparent: true,
    opacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
}

// Small round sprites for point particles, shared by the whole game: untextured
// points read as square confetti. `falloff` > 1 gives a soft glow, 0 a firm disc.
function dotTexture(falloff) {
  const size = 32;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const r = Math.hypot((x + 0.5) / size * 2 - 1, (y + 0.5) / size * 2 - 1);
      const edge = Math.max(0, Math.min(1, (1 - r) / 0.18));
      const alpha = falloff > 0 ? Math.pow(Math.max(0, 1 - r), falloff) : edge * edge * (3 - 2 * edge);
      const i = (y * size + x) * 4;
      data[i] = data[i + 1] = data[i + 2] = 255;
      data[i + 3] = Math.round(255 * alpha);
    }
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

let softDot = null;
let roundDot = null;
/** Soft glowing dot: sparks, flares. */
export function softDotTexture() {
  return softDot || (softDot = dotTexture(1.7));
}
/** Firm round dot: blood droplets. */
export function roundDotTexture() {
  return roundDot || (roundDot = dotTexture(0));
}

const POINT_CAPACITY = 32;
const casingRight = new THREE.Vector3();

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.bulletHoles = [];
    this.maxBulletHoles = 128;
    this.bulletHoleMesh = null;
    this.bulletHoleMaterial = null;

    // Everything below is built once and reused: an effect only rewrites a slot.
    this.tracers = [];
    for (let i = 0; i < 12; i++) {
      const material = ribbonMaterial(0xffffff, 0);
      const ribbon = new Ribbon({ material, minPixels: 1.4, width: 0.005, core: 0.5 });
      ribbon.mesh.renderOrder = 6;
      ribbon.mesh.visible = false;
      scene.add(ribbon.mesh);
      this.tracers.push({ ribbon, material, life: 0, maxLife: 0, opacity: 0, active: false });
    }
    this.nextTracer = 0;

    this.points = [];
    for (let i = 0; i < 12; i++) {
      const positions = new Float32Array(POINT_CAPACITY * 3);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
      const mat = new THREE.PointsMaterial({
        map: softDotTexture(), color: 0xffffff, size: 0.035, transparent: true, opacity: 0,
        depthWrite: false, sizeAttenuation: true,
      });
      const points = new THREE.Points(geo, mat);
      points.frustumCulled = false;
      points.visible = false;
      scene.add(points);
      this.points.push({
        points, geo, mat, positions, velocities: new Float32Array(POINT_CAPACITY * 3),
        count: 0, life: 0, maxLife: 0, gravity: 0, opacity: 0, active: false,
      });
    }
    this.nextPoint = 0;

    this.casingGeometry = new THREE.CylinderGeometry(0.0056, 0.0056, 0.03, 8);
    this.casings = [];
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xc9a24a, metalness: 0.55, roughness: 0.36, emissive: 0x241a06, transparent: true,
      });
      const mesh = new THREE.Mesh(this.casingGeometry, mat);
      mesh.visible = false;
      scene.add(mesh);
      this.casings.push({
        mesh, mat, velocity: new THREE.Vector3(), angular: new THREE.Vector3(),
        life: 0, bounced: false, active: false,
      });
    }
    this.nextCasing = 0;
  }

  tracer(from, to, color = 0xf2f0e8, life = 0.075, opacity = 0.6) {
    const slot = this.tracers[this.nextTracer];
    this.nextTracer = (this.nextTracer + 1) % this.tracers.length;
    slot.ribbon.setEnds(from.x, from.y, from.z, to.x, to.y, to.z);
    slot.material.color.setHex(color);
    slot.material.opacity = opacity;
    slot.opacity = opacity;
    slot.life = life;
    slot.maxLife = life;
    slot.active = true;
    slot.ribbon.mesh.visible = true;
  }

  enemyTracer(from, to, panColor = 0xff3b4e) {
    this.tracer(from, to, panColor, 0.1, 0.44);
  }

  takePointSlot() {
    const slot = this.points[this.nextPoint];
    this.nextPoint = (this.nextPoint + 1) % this.points.length;
    slot.active = true;
    slot.points.visible = true;
    return slot;
  }

  burst(position, {
    count = 8,
    color = 0xffffff,
    size = 0.035,
    speed = 2.2,
    spread = 1,
    gravity = 8,
    life = 0.55,
    additive = true,
  } = {}) {
    const slot = this.takePointSlot();
    const positions = slot.positions;
    const velocities = slot.velocities;
    const n = Math.min(count, POINT_CAPACITY);
    for (let i = 0; i < n; i++) {
      const x = (Math.random() - 0.5) * 2;
      const y = (Math.random() - 0.5) * 2 + 0.25;
      const z = (Math.random() - 0.5) * 2;
      const s = speed * (0.35 + Math.random() * 0.85) * spread / Math.hypot(x, y, z);
      positions[i * 3] = position.x;
      positions[i * 3 + 1] = position.y;
      positions[i * 3 + 2] = position.z;
      velocities[i * 3] = x * s;
      velocities[i * 3 + 1] = y * s;
      velocities[i * 3 + 2] = z * s;
    }
    slot.count = n;
    slot.life = life;
    slot.maxLife = life;
    slot.gravity = gravity;
    slot.opacity = 0.95;
    slot.geo.setDrawRange(0, n);
    slot.geo.attributes.position.needsUpdate = true;
    slot.mat.map = softDotTexture();
    slot.mat.color.setHex(color);
    slot.mat.size = size * 1.3;
    slot.mat.blending = additive ? THREE.AdditiveBlending : THREE.NormalBlending;
    slot.mat.opacity = 0.95;
  }

  impact(point, hit = null) {
    if (hit?.object && hit.face) this.bulletHole(hit);
    this.burst(point, { count: 7, color: 0xffe5c4, size: 0.028, speed: 2.8, gravity: 12, life: 0.35 });
    this.burst(point, { count: 3, color: 0x9cabb6, size: 0.018, speed: 1.1, gravity: 3, life: 0.5 });
  }

  buildBulletHoleTexture() {
    const canvas=document.createElement('canvas'); canvas.width=canvas.height=128;
    const ctx=canvas.getContext('2d');
    ctx.clearRect(0,0,128,128);
    const soot=ctx.createRadialGradient(64,64,9,64,64,44);
    soot.addColorStop(0,'rgba(5,5,6,0.9)'); soot.addColorStop(.45,'rgba(15,13,12,0.68)');
    soot.addColorStop(1,'rgba(15,13,12,0)');
    ctx.fillStyle=soot; ctx.fillRect(0,0,128,128);
    ctx.beginPath();
    for(let i=0;i<14;i++) {
      const angle=i/14*Math.PI*2, radius=20+(i*7%13);
      const x=64+Math.cos(angle)*radius,y=64+Math.sin(angle)*radius;
      if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    }
    ctx.closePath(); ctx.fillStyle='rgba(105,100,90,0.76)'; ctx.fill();
    ctx.strokeStyle='rgba(150,145,135,0.48)'; ctx.lineWidth=1.5; ctx.stroke();
    for(let i=0;i<5;i++) {
      const angle=i*2.39+.3;
      ctx.beginPath(); ctx.moveTo(64+Math.cos(angle)*24,64+Math.sin(angle)*24);
      ctx.lineTo(64+Math.cos(angle+.08)*37,64+Math.sin(angle+.08)*37);
      ctx.lineTo(64+Math.cos(angle+.03)*49,64+Math.sin(angle+.03)*49);
      ctx.strokeStyle='rgba(12,11,10,0.7)'; ctx.lineWidth=2; ctx.stroke();
    }
    ctx.beginPath(); ctx.ellipse(64,64,15,13,.3,0,Math.PI*2);
    ctx.fillStyle='#060607'; ctx.fill();
    const texture=new THREE.CanvasTexture(canvas); texture.colorSpace=THREE.SRGBColorSpace;
    return texture;
  }

  bulletHole(hit) {
    hit.object.updateWorldMatrix(true,false);
    const normal=hit.face.normal.clone().applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(hit.object.matrixWorld));
    const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),normal);
    q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),Math.random()*Math.PI*2));
    const size=.14+Math.random()*.025;
    // Clip the mark onto the actual struck triangles, including cover corners.
    const geometry=new DecalGeometry(hit.object,hit.point.clone().addScaledVector(normal,.002),
      new THREE.Euler().setFromQuaternion(q),new THREE.Vector3(size,size,.018));
    if(!geometry.attributes.position.count) { geometry.dispose(); return; }
    this.bulletHoles.push(geometry);
    if(this.bulletHoles.length>this.maxBulletHoles) this.bulletHoles.shift().dispose();
    const batch=mergeGeometries(this.bulletHoles);
    if(!this.bulletHoleMaterial) this.bulletHoleMaterial=new THREE.MeshBasicMaterial({
      map:this.buildBulletHoleTexture(),transparent:true,depthWrite:false,
      polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:false,
    });
    if(!this.bulletHoleMesh) {
      this.bulletHoleMesh=new THREE.Mesh(batch,this.bulletHoleMaterial);
      this.bulletHoleMesh.name='bullet-holes'; this.bulletHoleMesh.renderOrder=1;
      this.scene.add(this.bulletHoleMesh);
    } else { this.bulletHoleMesh.geometry.dispose(); this.bulletHoleMesh.geometry=batch; }
  }

  blood(point, direction, head = false) {
    const dir = direction.clone().normalize();
    const base = point.clone().addScaledVector(dir, -0.05);
    const slot = this.takePointSlot();
    const positions = slot.positions;
    const velocities = slot.velocities;
    const n = Math.min(head ? 26 : 12, POINT_CAPACITY);
    for (let i = 0; i < n; i++) {
      const push = 2.8 + Math.random() * 4.2;
      const scale = head ? 1.25 : 1;
      positions[i * 3] = base.x;
      positions[i * 3 + 1] = base.y;
      positions[i * 3 + 2] = base.z;
      velocities[i * 3] = ((Math.random() - 0.5) * 2.2 + dir.x * push) * scale;
      velocities[i * 3 + 1] = (Math.random() * 1.4 + dir.y * push) * scale;
      velocities[i * 3 + 2] = ((Math.random() - 0.5) * 2.2 + dir.z * push) * scale;
    }
    slot.count = n;
    slot.life = slot.maxLife = head ? 1.1 : 0.75;
    slot.gravity = 10;
    slot.opacity = 0.92;
    slot.geo.setDrawRange(0, n);
    slot.geo.attributes.position.needsUpdate = true;
    slot.mat.map = roundDotTexture();
    slot.mat.color.setHex(head ? 0xff243d : 0x9e1729);
    slot.mat.size = head ? 0.062 : 0.04;
    slot.mat.blending = THREE.NormalBlending;
    slot.mat.opacity = 0.92;

    if (head) {
      this.burst(point, { count: 10, color: 0xff465c, size: 0.035, speed: 3.5, gravity: 9, life: 0.8 });
    }
  }

  casing(position, direction) {
    const slot = this.casings[this.nextCasing];
    this.nextCasing = (this.nextCasing + 1) % this.casings.length;
    const mesh = slot.mesh;
    mesh.position.copy(position);
    mesh.rotation.set(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28);
    mesh.visible = true;
    slot.mat.opacity = 1;
    casingRight.crossVectors(direction, UP).normalize();
    slot.velocity.set(0, 0, 0)
      .addScaledVector(casingRight, 0.8 + Math.random() * 0.8)
      .addScaledVector(UP, 0.9 + Math.random() * 0.7)
      .addScaledVector(direction, -0.3);
    slot.angular.set(Math.random() * 9, Math.random() * 9, Math.random() * 9);
    slot.life = 1.2;
    slot.bounced = false;
    slot.active = true;
  }

  clear() {
    if(this.bulletHoleMesh) {
      this.scene.remove(this.bulletHoleMesh); this.bulletHoleMesh.geometry.dispose(); this.bulletHoleMesh=null;
    }
    for(const geometry of this.bulletHoles) geometry.dispose();
    this.bulletHoles=[];
    for (const slot of this.tracers) { slot.active = false; slot.ribbon.mesh.visible = false; }
    for (const slot of this.points) { slot.active = false; slot.points.visible = false; }
    for (const slot of this.casings) { slot.active = false; slot.mesh.visible = false; }
  }

  update(dt) {
    for (const slot of this.tracers) {
      if (!slot.active) continue;
      slot.life -= dt;
      if (slot.life <= 0) {
        slot.active = false;
        slot.ribbon.mesh.visible = false;
        continue;
      }
      slot.material.opacity = slot.opacity * Math.min(1, slot.life / (slot.maxLife * 0.65));
    }
    for (const slot of this.points) {
      if (!slot.active) continue;
      slot.life -= dt;
      if (slot.life <= 0) {
        slot.active = false;
        slot.points.visible = false;
        continue;
      }
      slot.mat.opacity = slot.opacity * Math.min(1, slot.life / (slot.maxLife * 0.65));
      const pos = slot.positions;
      const vel = slot.velocities;
      for (let p = 0, end = slot.count * 3; p < end; p += 3) {
        vel[p + 1] -= slot.gravity * dt;
        pos[p] += vel[p] * dt;
        pos[p + 1] += vel[p + 1] * dt;
        pos[p + 2] += vel[p + 2] * dt;
        if (pos[p + 1] < 0.02) {
          pos[p + 1] = 0.02;
          vel[p + 1] *= -0.18;
          vel[p] *= 0.8;
          vel[p + 2] *= 0.8;
        }
      }
      slot.geo.attributes.position.needsUpdate = true;
    }
    for (const slot of this.casings) {
      if (!slot.active) continue;
      slot.life -= dt;
      const mesh = slot.mesh;
      if (slot.life <= 0) {
        slot.active = false;
        mesh.visible = false;
        continue;
      }
      const p = mesh.position;
      slot.velocity.y -= 9.8 * dt;
      p.addScaledVector(slot.velocity, dt);
      mesh.rotation.x += slot.angular.x * dt;
      mesh.rotation.y += slot.angular.y * dt;
      mesh.rotation.z += slot.angular.z * dt;
      if (p.y < 0.03 && !slot.bounced) {
        p.y = 0.03;
        slot.velocity.y *= -0.36;
        slot.velocity.x *= 0.55;
        slot.velocity.z *= 0.55;
        slot.angular.multiplyScalar(0.55);
        slot.bounced = true;
      }
      if (slot.life < 0.4) slot.mat.opacity = slot.life / 0.4;
    }
  }
}

export { UP };
