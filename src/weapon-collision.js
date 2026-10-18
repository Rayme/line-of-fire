import * as THREE from 'three';
import { OBB } from 'three/addons/math/OBB.js';
import { sweepFraction } from './peek.js';

const v = (x,y,z) => new THREE.Vector3(x,y,z);
// Local volumes include the slide/nose, optic, frame and slanted grip. They
// rotate with the weapon rather than becoming an oversized world-axis box.
export const sidearmVolumes = [
  [v(0,.05,-.105),v(.054,.055,.27)],
  [v(0,.15,.052),v(.047,.056,.026)],
  [v(0,-.048,-.02),v(.047,.055,.135)],
  [v(0,-.164,.065),v(.052,.111,.094)],
];
export const viewmodelVolumes = sidearmVolumes.concat([
  [v(.015,-.155,.065),v(.058,.071,.087)],
  [v(-.052,-.09,-.02),v(.055,.052,.077)],
  [v(.02,-.31,.12),v(.052,.107,.107)],
]);
const oriented = new OBB(), box = new THREE.Box3(), extent = new THREE.Box3();
const center = v(0,0,0), muzzle = v(0,0,0);

export function weaponBlocked(world, weapon, volumes, anchor) {
  weapon.updateWorldMatrix(true,false);
  muzzle.copy(weapon.userData.muzzle).applyMatrix4(weapon.matrixWorld);
  // Also catch thin walls crossed completely by a pose change or fast turn.
  if (sweepFraction(world,anchor,muzzle.clone().sub(anchor),.025)<.999) return true;
  for (const [localCenter,halfSize] of volumes) {
    oriented.center.set(0,0,0);
    oriented.halfSize.copy(halfSize).addScalar(.006);
    oriented.rotation.identity();
    oriented.applyMatrix4(weapon.matrixWorld);
    oriented.center.copy(localCenter).applyMatrix4(weapon.matrixWorld);
    center.copy(oriented.halfSize);
    // Cheap broad phase before the oriented-box separating-axis test.
    const r=oriented.rotation.elements;
    extent.min.set(
      Math.abs(r[0])*center.x+Math.abs(r[3])*center.y+Math.abs(r[6])*center.z,
      Math.abs(r[1])*center.x+Math.abs(r[4])*center.y+Math.abs(r[7])*center.z,
      Math.abs(r[2])*center.x+Math.abs(r[5])*center.y+Math.abs(r[8])*center.z);
    extent.max.copy(oriented.center).add(extent.min);
    extent.min.negate().add(oriented.center);
    for (const solid of world.colliders) {
      box.min.set(solid.minX,solid.minY,solid.minZ);
      box.max.set(solid.maxX,solid.maxY,solid.maxZ);
      if (extent.intersectsBox(box) && oriented.intersectsBox3(box)) return true;
    }
  }
  return false;
}

// A compact firing hold preserves barrel orientation. In particular, sleeves
// touching a low counter should raise the hands before lowering the pistol.
export function fitReadyWeapon(world, weapon, volumes, anchor, readyPosition, readyRotation,
  compactPosition, previous=0, dt=0) {
  weapon.rotation.copy(readyRotation);
  const pose=t=>weapon.position.lerpVectors(readyPosition,compactPosition,t);
  let amount=previous*Math.exp(-12*dt);
  pose(amount);
  if(!weaponBlocked(world,weapon,volumes,anchor)) return {clear:true,amount};
  let blocked=amount, clear=null;
  for(let i=1;i<=8;i++) {
    const t=amount+(1-amount)*i/8; pose(t);
    if(!weaponBlocked(world,weapon,volumes,anchor)) {clear=t;break;}
    blocked=t;
  }
  if(clear===null) return {clear:false,amount:0};
  for(let i=0;i<5;i++) {
    const t=(blocked+clear)/2;pose(t);
    if(weaponBlocked(world,weapon,volumes,anchor)) blocked=t; else clear=t;
  }
  amount=clear;pose(amount);
  return {clear:true,amount};
}

// Find a clear pose on the path to a compact, muzzle-down hold. Contact snaps
// inward immediately; outward motion is eased but checked every frame too.
export function fitWeapon(world, weapon, volumes, anchor, readyPosition, readyRotation,
  tuckedPosition, tuckedRotation, previous=0, dt=0) {
  const readyQ=new THREE.Quaternion().setFromEuler(readyRotation);
  const tuckedQ=new THREE.Quaternion().setFromEuler(tuckedRotation);
  const pose=t=> {
    weapon.position.lerpVectors(readyPosition,tuckedPosition,t);
    weapon.quaternion.slerpQuaternions(readyQ,tuckedQ,t);
  };
  let amount=Math.max(0,previous*Math.exp(-10*dt));
  pose(amount);
  if (weaponBlocked(world,weapon,volumes,anchor)) {
    let blocked=amount, clear=null;
    for (let i=1;i<=12;i++) {
      const t=amount+(1-amount)*i/12;
      pose(t);
      if (!weaponBlocked(world,weapon,volumes,anchor)) { clear=t; break; }
      blocked=t;
    }
    if (clear===null) { pose(1); return {amount:1,hidden:true}; }
    for (let i=0;i<5;i++) {
      const t=(blocked+clear)/2; pose(t);
      if (weaponBlocked(world,weapon,volumes,anchor)) blocked=t; else clear=t;
    }
    amount=clear;
    pose(amount);
  }
  return {amount,hidden:false};
}
