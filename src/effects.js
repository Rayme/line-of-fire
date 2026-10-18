import * as THREE from 'three';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const UP = new THREE.Vector3(0, 1, 0);

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.items = [];
    this.bulletHoles = [];
    this.maxBulletHoles = 128;
    this.bulletHoleMesh = null;
    this.bulletHoleMaterial = null;
  }

  tracer(from, to, color = 0xf2f0e8, life = 0.075, opacity = 0.6) {
    const geo = new THREE.BufferGeometry().setFromPoints([from.clone(), to.clone()]);
    const mat = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const line = new THREE.Line(geo, mat);
    line.renderOrder = 6;
    this.scene.add(line);
    this.items.push({ type: 'line', obj: line, mat, life, maxLife: life, opacity });
  }

  enemyTracer(from, to, panColor = 0xff3b4e) {
    this.tracer(from, to, panColor, 0.1, 0.44);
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
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const dir = new THREE.Vector3(
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2,
      ).normalize();
      dir.y += 0.25;
      dir.normalize();
      const s = speed * (0.35 + Math.random() * 0.85);
      positions[i * 3] = position.x;
      positions[i * 3 + 1] = position.y;
      positions[i * 3 + 2] = position.z;
      velocities[i * 3] = dir.x * s * spread;
      velocities[i * 3 + 1] = dir.y * s * spread;
      velocities[i * 3 + 2] = dir.z * s * spread;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color,
      size,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.scene.add(points);
    this.items.push({ type: 'points', obj: points, mat, geo, velocities, life, maxLife: life, gravity });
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
    const count = head ? 26 : 12;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const spread = new THREE.Vector3(
        (Math.random() - 0.5) * 2.2,
        Math.random() * 1.4,
        (Math.random() - 0.5) * 2.2,
      );
      const v = spread.add(dir.clone().multiplyScalar(2.8 + Math.random() * 4.2));
      if (head) v.multiplyScalar(1.25);
      positions[i * 3] = base.x;
      positions[i * 3 + 1] = base.y;
      positions[i * 3 + 2] = base.z;
      velocities[i * 3] = v.x;
      velocities[i * 3 + 1] = v.y;
      velocities[i * 3 + 2] = v.z;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: head ? 0xff243d : 0x9e1729,
      size: head ? 0.05 : 0.032,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.scene.add(points);
    this.items.push({
      type: 'points',
      obj: points,
      mat,
      geo,
      velocities,
      life: head ? 1.1 : 0.75,
      maxLife: head ? 1.1 : 0.75,
      gravity: 10,
    });

    if (head) {
      this.burst(point, { count: 10, color: 0xff465c, size: 0.035, speed: 3.5, gravity: 9, life: 0.8 });
    }
  }

  casing(position, direction) {
    const geo = new THREE.BoxGeometry(0.012, 0.022, 0.035);
    const mat = new THREE.MeshBasicMaterial({ color: 0xd8c58f, toneMapped: false, transparent: true });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(position);
    this.scene.add(mesh);
    const right = new THREE.Vector3().crossVectors(direction, UP).normalize();
    const velocity = new THREE.Vector3()
      .addScaledVector(right, 0.8 + Math.random() * 0.8)
      .addScaledVector(UP, 0.9 + Math.random() * 0.7)
      .addScaledVector(direction, -0.3);
    this.items.push({
      type: 'casing',
      obj: mesh,
      mat,
      geo,
      velocity,
      angular: new THREE.Vector3(Math.random() * 9, Math.random() * 9, Math.random() * 9),
      life: 1.2,
      maxLife: 1.2,
      bounced: false,
    });
  }

  clear() {
    if(this.bulletHoleMesh) {
      this.scene.remove(this.bulletHoleMesh); this.bulletHoleMesh.geometry.dispose(); this.bulletHoleMesh=null;
    }
    for(const geometry of this.bulletHoles) geometry.dispose();
    this.bulletHoles=[];
    for (const item of this.items) {
      this.scene.remove(item.obj);
      if (item.geo) item.geo.dispose();
      if (item.mat) item.mat.dispose();
    }
    this.items = [];
  }

  update(dt) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const item = this.items[i];
      item.life -= dt;
      if (item.life <= 0) {
        this.scene.remove(item.obj);
        if (item.geo) item.geo.dispose();
        if (item.mat) item.mat.dispose();
        this.items.splice(i, 1);
        continue;
      }
      const alpha = Math.min(1, item.life / (item.maxLife * 0.65));
      if (item.type === 'line') {
        item.mat.opacity = item.opacity * alpha;
      } else if (item.type === 'points') {
        item.mat.opacity = 0.95 * alpha;
        const pos = item.geo.attributes.position.array;
        const vel = item.velocities;
        for (let p = 0; p < pos.length; p += 3) {
          vel[p + 1] -= item.gravity * dt;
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
        item.geo.attributes.position.needsUpdate = true;
      } else if (item.type === 'casing') {
        const p = item.obj.position;
        item.velocity.y -= 9.8 * dt;
        p.addScaledVector(item.velocity, dt);
        item.obj.rotation.x += item.angular.x * dt;
        item.obj.rotation.y += item.angular.y * dt;
        item.obj.rotation.z += item.angular.z * dt;
        if (p.y < 0.03 && !item.bounced) {
          p.y = 0.03;
          item.velocity.y *= -0.36;
          item.velocity.x *= 0.55;
          item.velocity.z *= 0.55;
          item.angular.multiplyScalar(0.55);
          item.bounced = true;
        }
        if (item.life < 0.4) item.mat.opacity = item.life / 0.4;
      }
    }
  }
}

export { UP };
