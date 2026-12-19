import * as THREE from 'three';

const DOWN=new THREE.Vector3(0,-1,0);

// Fixed-length two-bone chain. Joint-local rotations carry the meshes and
// invisible proxies together, instead of stretching independent arm boxes.
export function solveArm(arm, target, pole, handRotation) {
  const origin=arm.shoulder.position;
  const axis=target.clone().sub(origin);
  const distance=THREE.MathUtils.clamp(axis.length(),.035,arm.upperLength+arm.foreLength-.001);
  axis.normalize();
  const wrist=origin.clone().addScaledVector(axis,distance);
  const along=(arm.upperLength**2-arm.foreLength**2+distance**2)/(2*distance);
  const bend=pole.clone().addScaledVector(axis,-pole.dot(axis)).normalize();
  const elbow=origin.clone().addScaledVector(axis,along)
    .addScaledVector(bend,Math.sqrt(Math.max(0,arm.upperLength**2-along**2)));
  arm.shoulder.quaternion.setFromUnitVectors(DOWN,elbow.clone().sub(origin).normalize());
  const foreRotation=new THREE.Quaternion().setFromUnitVectors(DOWN,wrist.sub(elbow).normalize());
  arm.elbow.quaternion.copy(arm.shoulder.quaternion).invert().multiply(foreRotation);
  arm.wrist.quaternion.copy(foreRotation).invert().multiply(handRotation);
}

// Move the shoulder blade forward with the reaching hand. The pole rotates
// down as the arm lifts, so the elbows don't flare at chest height.
export function poseArm(arm,target,rotation,reach) {
  const s=arm.side;
  arm.shoulder.position.set(s*(.268-.004*reach),1.388-.018*(1-reach),-.091*reach);
  // Tuck the free elbow behind the ribs. On joining the grip it rolls down
  // and slightly out, keeping the forearm clear of the front of the coat.
  const free=THREE.MathUtils.smoothstep(target.x*s,.18,.285)*(1-reach);
  const drive=free*THREE.MathUtils.smoothstep(-target.z,.13,.45);
  const pole=new THREE.Vector3(s*(1.08+.52*reach-.76*free),-.41-1.41*reach-.77*drive,.12-.64*reach+.77*free);
  solveArm(arm,target,pole,rotation);
}

export function chestGeometry() {
  // A narrow waist and broader chest leave space for arms beside the body.
  const geometry=new THREE.BoxGeometry(1,1,1);
  const points=geometry.attributes.position;
  for(let i=0;i<points.count;i++) {
    const top=points.getY(i)>0;
    points.setXYZ(i,points.getX(i)*(top?.42:.32),points.getY(i)*.46,points.getZ(i)*(top?.30:.26));
  }
  geometry.computeVertexNormals(); geometry.computeBoundingBox(); geometry.computeBoundingSphere();
  return geometry;
}
