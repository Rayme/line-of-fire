import * as THREE from 'three';
import { facingRight, enemyPeekOffset } from './peek.js';

// Cover uses the same solids as movement and bullets. Rails and stair treads
// cannot count as protection. All decisions use the remembered threat point.
export function clearPosition(world, point, radius = 0.3, height = 1.8) {
  if (Math.abs(world.walkableTop(point.x, point.z, radius, point.y + 0.02) - point.y) > 0.03) return false;
  return !world.colliders.some(c => {
    if (!world.verticalOverlap(c, point.y, height, 0.02)) return false;
    const x = Math.max(c.minX, Math.min(c.maxX, point.x));
    const z = Math.max(c.minZ, Math.min(c.maxZ, point.z));
    return (point.x - x) ** 2 + (point.z - z) ** 2 < radius * radius;
  });
}

export function clearRoute(world, from, to, radius = 0.3) {
  const steps = Math.max(1, Math.ceil(from.distanceTo(to) / 0.2));
  const point = new THREE.Vector3();
  for (let i = 0; i <= steps; i++) {
    point.lerpVectors(from, to, i / steps);
    if (!clearPosition(world, point, radius)) return false;
  }
  return true;
}

export function findCover(world, position, threat, zone, radius = 0.3, excluded = null) {
  let best = null;
  const inside = p => p.x >= zone[0] && p.x <= zone[1] && p.z >= zone[2] && p.z <= zone[3];
  const raised = (p, y) => p.clone().add(new THREE.Vector3(0, y, 0));
  for (const box of world.colliders) {
    if(excluded?.has(box)) continue;
    const height = box.maxY - position.y;
    const width = box.maxX - box.minX, depth = box.maxZ - box.minZ;
    if (!box.bullet || box.minY > position.y + 0.03 || height < 1.0 || height > 3.3 || width > 8 || depth > 8) continue;
    if (/step|railing/.test(box.name)) continue;
    const center = new THREE.Vector3((box.minX + box.maxX) / 2, position.y, (box.minZ + box.maxZ) / 2);
    if (center.distanceTo(position) > 9) continue;
    const away = center.clone().sub(threat); away.y = 0; away.normalize();
    for (const [nx, nz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const normal = new THREE.Vector3(nx, 0, nz), tangent = new THREE.Vector3(-nz, 0, nx);
      if (normal.dot(away) < 0.2) continue;
      const halfNormal = nx ? width / 2 : depth / 2;
      const halfSide = nx ? depth / 2 : width / 2;
      const hide = center.clone().addScaledVector(normal, halfNormal + radius + 0.055);
      if (!inside(hide) || !clearPosition(world, hide, radius)) continue;
      const crouch = world.lineOfSight(raised(hide, 1.85), threat) || world.lineOfSight(raised(hide, 1.15), threat);
      // Hide the whole head, not just its centre, behind a low desk.
      if (world.lineOfSight(raised(hide, crouch ? 1.07 : 1.85), threat)) continue;
      if (world.lineOfSight(raised(hide, crouch ? 0.37 : 1.15), threat)) continue;
      for (const side of [-1, 1]) {
       // Prefer leaving the feet behind the corner and leaning the upper body
       // out. Fall back to a wider step only when that sightline is blocked.
       for (const edgeClearance of [-0.1, radius+0.35]) {
        const peek = hide.clone().addScaledVector(tangent, side * (halfSide + edgeClearance));
        if (!inside(peek) || !clearPosition(world, peek, radius)) continue;
        const right=facingRight(peek,threat), lean=Math.sign(right.dot(tangent)*side);
        const offset=enemyPeekOffset(world,raised(peek,1.66),right,lean);
        if (Math.abs(offset.dot(right))<0.42) continue;
        const head=raised(peek,1.66).add(offset);
        const amount=offset.dot(right)/0.52;
        const chest=raised(peek,1-Math.abs(amount)*0.03+0.24*Math.cos(amount*0.55))
          .addScaledVector(right,amount*0.52-0.42*Math.sin(amount*0.55));
        if (!world.lineOfSight(head,threat) || !world.lineOfSight(chest,threat)) continue;
        if (!clearRoute(world, hide, peek, radius)) continue;
        const entry = peek.clone().addScaledVector(normal, -(halfNormal * 2 + radius * 2 + 0.15));
        const routes = [[hide], [peek, hide]];
        if (inside(entry)) routes.push([entry, peek, hide]);
        for (const path of routes) {
          let from = position, distance = 0, valid = true;
          for (const point of path) {
            if (!clearRoute(world, from, point, radius)) { valid = false; break; }
            distance += from.distanceTo(point); from = point;
          }
          if (!valid) continue;
          const score = distance + hide.distanceTo(peek) * 0.45 + (crouch ? 0.3 : 0);
          if (!best || score < best.score) best = { box, hide, peek, lean, path, crouch, score, threat: threat.clone() };
        }
       }
      }
    }
  }
  return best;
}
