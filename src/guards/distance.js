import * as THREE from 'three';
import { addRimLight } from './kit.js';

// One batch for the distant cast. Sample the same joint transforms used by
// the full costume, keeping animation and hit tests independent of the LOD.
export class DistantCast {
  constructor(scene, capacity) {
    const fabric = addRimLight(new THREE.MeshStandardMaterial({flatShading:true,roughness:.85}),.26);
    const mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(.51,.5,1,8,1,false,Math.PI/8), fabric, capacity*24);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.name = 'distant-costumes';
    mesh.count = 0;
    mesh.frustumCulled = false;
    mesh.visible = false;
    this.mesh = mesh;
    scene.add(mesh);
    this.transform = new THREE.Matrix4();
    this.color = new THREE.Color();
  }

  part(parent, x,y,z, w,h,d, color) {
    const i = this.mesh.count++;
    this.transform.makeScale(w,h,d).setPosition(x,y,z).premultiply(parent.matrixWorld);
    this.mesh.setMatrixAt(i,this.transform);
    this.mesh.setColorAt(i,this.color.set(color));
  }

  add(e) {
    const dark = 0x10151d, fabric = e.materials.coat?.color || e.materials.suit.color;
    const trim = e.elite ? 0xe9b778 : 0x778899;
    this.part(e.upperBody,0,1.29,0,.42,.4,.3,fabric);
    this.part(e.upperBody,0,1.03,0,.35,.3,.28,fabric);
    this.part(e.upperBody,0,1.38,0,.495,.105,.196,fabric);
    this.part(e.upperBody,0,1.35,-.155,.058,.25,.015,trim);
    this.part(e.pelvis,0,.85,0,.41,.16,.29,dark);
    if(e.headTop) this.part(e.coatTail,0,-.15,0,.431,.32,.327,fabric);
    if(e.headVisual.visible) {
      this.part(e.headVisual,0,0,0,.245,.25,.255,e.materials.skin.color);
      if(e.costume==='oracle') {
        this.part(e.headVisual,0,.127,.018,.225,.129,.214,fabric);
        this.part(e.headVisual,0,.117,-.094,.036,.106,.054,0xffcb82);
        this.part(e.headVisual,0,.078,0,.25,.027,.249,0xe6b673);
      } else if(e.headTop) {
        this.part(e.headVisual,0,.16,0,.22,.135,.25,dark);
        this.part(e.headVisual,0,.094,0,.335,.027,.37,dark);
        this.part(e.headVisual,0,.127,0,.227,.036,.257,0xff3445);
      }
      this.part(e.headVisual,0,.015,-.13,.195,.036,.025,dark);
    }
    for (const {hip,knee,shoe} of e.legs) {
      this.part(hip,0,-.21,0,.17,.42,.22,dark);
      this.part(knee,0,-.2,0,.165,.4,.215,dark);
      this.part(shoe,0,0,-.056,.14,.1,.273,dark);
    }
    for(const {shoulder,elbow,wrist} of e.arms) {
      this.part(shoulder,0,-.16,0,.155,.345,.165,fabric);
      this.part(elbow,0,-.15,0,.122,.315,.141,fabric);
      this.part(wrist,0,0,0,.09,.11,.1,dark);
    }
    if(e.gun.visible) this.part(e.gun,0,.04,-.1,.1,.13,.5,dark);
  }

  commit() {
    this.mesh.visible = this.mesh.count > 0;
    if (!this.mesh.visible) return;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.instanceColor.needsUpdate = true;
  }

  dispose() {
    this.mesh.removeFromParent();
    this.mesh.dispose();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
