import * as THREE from 'three';

// Sweep an expanded sphere against authoritative solids, including the start
// point. Mesh raycasts alone miss a shot/camera that starts inside a box.
export function sweepFraction(world, origin, offset, radius = 0.19, bulletOnly = false) {
  if (offset.lengthSq() < 1e-12) return 1;
  let fraction = 1;
  for (const box of world.colliders) {
    if (bulletOnly && !box.bullet) continue;
    let enter = 0, leave = fraction;
    for (const [axis, min, max] of [['x','minX','maxX'],['y','minY','maxY'],['z','minZ','maxZ']]) {
      const lo = box[min] - radius, hi = box[max] + radius;
      if (Math.abs(offset[axis]) < 1e-9) {
        if (origin[axis] < lo || origin[axis] > hi) { enter = 2; break; }
      } else {
        let a = (lo-origin[axis])/offset[axis], b = (hi-origin[axis])/offset[axis];
        if (a>b) [a,b]=[b,a];
        enter=Math.max(enter,a); leave=Math.min(leave,b);
        if (enter>leave) break;
      }
    }
    if (enter<=leave && leave>=0 && enter<=fraction) fraction=Math.max(0,enter-0.004);
  }
  return fraction;
}

export function peekOffset(world, origin, right, amount, reach = 0.52) {
  const offset=right.clone().multiplyScalar(amount*reach);
  offset.y=-Math.abs(amount)*0.06;
  return offset.multiplyScalar(sweepFraction(world,origin,offset));
}

export function facingRight(position, threat) {
  return new THREE.Vector3(position.z-threat.z,0,threat.x-position.x).normalize();
}
