// The guard as shipped: dark suit, red tie, wraparound shades and a lit visor
// line. This is the reference style; its proportions are what the regression
// checks were written against.
import * as THREE from 'three';
import { chestGeometry } from '../character-rig.js';

export function build(kit) {
  const { RoundedBoxGeometry, addRimLight, mergeParts, enemy: e, variant, elite } = kit;
  const suit = addRimLight(new THREE.MeshStandardMaterial({ color: [0x202936,0x272a31,0x253039][variant], roughness: 0.92, metalness: 0.02, flatShading: true }), 0.3);
  const suitLight = addRimLight(new THREE.MeshStandardMaterial({ color: [0x374555,0x41434a,0x3b4a50][variant], roughness: 0.84, metalness: 0.04, flatShading: true }), 0.3);
  const skin = addRimLight(new THREE.MeshStandardMaterial({ color: [0xbfb09c,0xc9b9a6,0xa89887][variant], roughness: 0.86, metalness: 0.0, flatShading: true }), 0.16);
  const glove = addRimLight(new THREE.MeshStandardMaterial({ color: 0x0c0f13, roughness: 0.9, metalness: 0.02 }), 0.22);
  const shirt = new THREE.MeshStandardMaterial({color:0xbec1bb,roughness:0.95});
  const trim = new THREE.MeshStandardMaterial({color:0x707985,roughness:0.45,metalness:0.65});
  const red = new THREE.MeshBasicMaterial({ color: 0xff3048, toneMapped: false });
  const edge = new THREE.LineBasicMaterial({ color: 0xb2bec7, transparent: true, opacity: 0.36, depthWrite: false });
  const edgeDim = new THREE.LineBasicMaterial({ color: 0x64727e, transparent: true, opacity: 0.22, depthWrite: false });
  e.materials = { suit, suitLight, skin, edge, edgeDim, red };

  const addMesh = (geo, mat, x, y, z, edgeMat = edge, parent = e.upperBody) => {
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
  const bevel=(w,h,d,r=0.015)=>new RoundedBoxGeometry(w,h,d,1,r);
  const detail=(w,h,d,x,y,z,mat=glove,parent=e.upperBody)=>addMesh(new THREE.BoxGeometry(w,h,d),mat,x,y,z,null,parent);
  const lapel=(side,mat,x,y,z) => {
    const shape=new THREE.Shape();
    shape.moveTo(-0.06*side,0.14); shape.lineTo(0.065*side,0.07);
    shape.lineTo(0.018*side,-0.13); shape.lineTo(-0.035*side,-0.02); shape.closePath();
    return addMesh(new THREE.ExtrudeGeometry(shape,{depth:0.012,bevelEnabled:false}),mat,x,y,z,edgeDim);
  };

  // feet / legs
  e.legs = [-1, 1].map(side => {
    const hip = new THREE.Group(); hip.position.set(side * 0.13, 0.86, 0); e.visual.add(hip);
    addMesh(bevel(0.17, 0.42, 0.22), suit, 0, -0.21, 0, edgeDim, hip);
    const knee = new THREE.Group(); knee.position.y = -0.42; hip.add(knee);
    addMesh(bevel(0.16, 0.4, 0.21), suit, 0, -0.2, 0, edgeDim, knee);
    const shoe = addMesh(bevel(0.18, 0.1, 0.32,0.023), glove, 0, -0.4, 0, edgeDim, knee);
    detail(0.175,0.018,0.30,0,-0.032,0,trim,shoe);
    return { hip, knee, shoe, side };
  });

  // torso
  e.torso = addMesh(chestGeometry(), suitLight, 0, 1.24, 0, edge);
  e.abdomen = addMesh(bevel(0.30,0.23,0.26,0.025),suit,0,0.96,0,edgeDim);
  // Pelvis/coat follow weight transfer without tilting the legs as one slab.
  e.pelvis = new THREE.Group(); e.visual.add(e.pelvis);
  const pelvisPart=(mesh)=> { e.pelvis.add(mesh); return mesh; };
  // coat tails
  e.coatTail = pelvisPart(addMesh(bevel(0.42, 0.42, 0.05,0.015), suit, 0, 0.85, 0.12, edgeDim));
  pelvisPart(addMesh(bevel(0.35, 0.13, 0.28), suit, 0, 0.87, 0, edgeDim));
  pelvisPart(detail(0.37,0.045,0.29,0,0.91,0,glove));
  pelvisPart(detail(0.045,0.036,0.014,0,0.91,-0.151,trim));
  pelvisPart(detail(0.10,0.15,0.055,0.23,0.79,0.075,glove));
  // Shirt opening, folded lapels and a slim red tie replace the red neck block.
  detail(0.155,0.30,0.012,0,1.31,-0.151,shirt);
  lapel(-1,suit,-0.105,1.33,-0.172); lapel(1,suit,0.105,1.33,-0.172);
  detail(0.11,0.012,0.014,-0.12,1.21,-0.16,glove);
  detail(0.045,0.02,0.015,-0.12,1.23,-0.16,elite?red:shirt);
  detail(0.007,0.105,0.014,0.04,1.02,-0.159,glove);
  detail(0.022,0.018,0.016,0.04,1.12,-0.16,trim);

  // shoulders and arms
  e.arms = [-1, 1].map(side => {
    const shoulder=new THREE.Group(); shoulder.position.set(side*.29,1.4,0); e.upperBody.add(shoulder);
    const elbow=new THREE.Group(); elbow.position.y=-.32; shoulder.add(elbow);
    const wrist=new THREE.Group(); wrist.position.y=-.30; elbow.add(wrist);
    addMesh(bevel(.14,.14,.21,.025),suitLight,0,-.018,0,edgeDim,shoulder);
    const upper=addMesh(bevel(.112,.32,.125),suit,0,-.16,0,edgeDim,shoulder);
    addMesh(bevel(.113,.09,.122,.02),suit,0,0,0,edgeDim,elbow);
    const fore=addMesh(bevel(.098,.30,.112),suitLight,0,-.15,0,edgeDim,elbow);
    const hand=addMesh(bevel(.082,.095,.10),glove,0,0,0,edgeDim,wrist);
    return {side,shoulder,elbow,wrist,upper,fore,hand,upperLength:.32,foreLength:.30};
  });

  // Bald bevelled skull with wraparound shades and a thin lit visor line, so
  // the head reads as a head at range; accessories follow it on lean/death.
  // The skull's centre stays on the head hitbox.
  e.headVisual = addMesh(bevel(0.25,0.25,0.26,0.042), skin, 0, 1.66, -0.005, edgeDim);
  const shades = [];
  for(const side of [-1,1]) {
    shades.push([bevel(0.096,0.051,0.016,0.004),side*0.055,0.025,-0.132]);
    shades.push([new THREE.BoxGeometry(0.009,0.013,0.15),side*0.128,0.035,-0.055]);
  }
  shades.push([new THREE.BoxGeometry(0.019,0.012,0.016),0,0.034,-0.132]);
  shades.push([new THREE.BoxGeometry(0.023,0.046,0.03),-0.137,-0.005,0.008]);
  addMesh(mergeParts(shades), glove, 0, 0, 0, null, e.headVisual);
  detail(0.196,0.009,0.005,0,0.025,-0.1415,red,e.headVisual);
  addMesh(new THREE.CylinderGeometry(0.075, 0.09, 0.13, 6), skin, 0, 1.53, 0, edgeDim);
  lapel(-1,shirt,-0.038,1.43,-0.154).scale.set(0.55,0.35,1);
  lapel(1,shirt,0.038,1.43,-0.154).scale.set(0.55,0.35,1);
  detail(0.035,0.037,0.018,0,1.445,-0.17,red);
  detail(0.028,0.21,0.015,0,1.31,-0.171,red);
}
