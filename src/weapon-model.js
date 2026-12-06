import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Visual model coordinates; world scale and handling belong to the gun rig.
// Every static part is baked into one mesh per material and parent (the slide
// still moves as a group), so a sidearm draws 12 meshes and 3 edge objects
// instead of one draw call per part.
export function buildSidearm({ closeUp = false } = {}) {
  const gun=new THREE.Group(); gun.name='ported-match-sidearm';
  const lit=(color,roughness,metalness)=> {
    const material=new THREE.MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity:0.3});
    // A faint view-dependent lift on top of the emissive floor keeps the form
    // readable where no scene light reaches the gun.
    material.onBeforeCompile=shader=> {
      shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\n\ttotalEmissiveRadiance += totalEmissiveRadiance * pow( 1.0 - saturate( dot( normalize( vViewPosition ), normal ) ), 2.5 ) * 5.0;');
    };
    return material;
  };
  const steel=lit(0x3c4652,0.59,0.28);
  const frame=lit(0x252e38,0.7,0.14);
  const rubber=lit(0x10161c,0.96,0.01);
  const copper=lit(0xbd8c5d,0.4,0.48);
  const silver=lit(0x90979b,0.45,0.42);
  const black=new THREE.MeshBasicMaterial({color:0x06090c});
  const red=new THREE.MeshBasicMaterial({color:0xff3e48,toneMapped:false});
  const sight=new THREE.MeshBasicMaterial({color:0xbed39b,toneMapped:false});
  const edge=new THREE.LineBasicMaterial({color:0x9daebd,transparent:true,opacity:0.3});
  const softEdge=new THREE.LineBasicMaterial({color:0x647180,transparent:true,opacity:0.2});
  // parent -> material -> baked geometries
  const solids=new Map(), outlines=new Map();
  const bin=(map,parent,material,geometry)=> {
    if(!map.has(parent)) map.set(parent,new Map());
    const byMaterial=map.get(parent);
    if(!byMaterial.has(material)) byMaterial.set(material,[]);
    byMaterial.get(material).push(geometry);
  };
  const matrix=new THREE.Matrix4(), euler=new THREE.Euler(), quat=new THREE.Quaternion();
  const at=new THREE.Vector3(), one=new THREE.Vector3(1,1,1);
  const add=(geometry,material,x=0,y=0,z=0,parent=gun,outline=null,rx=0,ry=0,rz=0,scale=one)=> {
    matrix.compose(at.set(x,y,z),quat.setFromEuler(euler.set(rx,ry,rz)),scale);
    if(outline) bin(outlines,parent,outline,new THREE.EdgesGeometry(geometry,32).applyMatrix4(matrix));
    const flat=geometry.index?geometry.toNonIndexed():geometry;
    flat.applyMatrix4(matrix);
    bin(solids,parent,material,flat);
    if(flat!==geometry) geometry.dispose();
  };
  const box=(w,h,d,x,y,z,mat=frame,parent=gun,r=0.004,outline=null,rx=0)=>
    add(new RoundedBoxGeometry(w,h,d,1,r),mat,x,y,z,parent,outline,rx);
  const inlay=(w,h,d,x,y,z,material,parent=gun,rx=0)=>
    add(new THREE.BoxGeometry(w,h,d),material,x,y,z,parent,null,rx);
  const polygon=(points,Type=THREE.Shape)=> {
    const shape=new Type(); shape.moveTo(...points[0]);
    points.slice(1).forEach(p=>shape.lineTo(...p)); shape.closePath(); return shape;
  };
  const slide=new THREE.Group(); slide.name='slide'; gun.add(slide);
  // Real openings in the thin slide walls reveal the single copper barrel.
  for(const side of [-1,1]) {
    const wall=polygon([[-0.085,0.014],[-0.085,0.072],[-0.072,0.09],
      [0.29,0.09],[0.31,0.076],[0.31,0.006],[-0.065,0.006]]);
    wall.holes.push(polygon([[-0.035,0.036],[-0.04,0.046],[-0.04,0.086],
      [0.053,0.086],[0.053,0.043],[0.044,0.036]],THREE.Path));
    for(const [a,b] of [[0.145,0.204],[0.218,0.253]]) {
      wall.holes.push(polygon([[a,0.034],[a+0.012,0.064],[b,0.064],[b-0.012,0.034]],THREE.Path));
    }
    const geometry=new THREE.ExtrudeGeometry(wall,{depth:0.006,bevelEnabled:false});
    geometry.rotateY(Math.PI/2); geometry.translate(side<0?-0.043:0.037,0,0);
    add(geometry,steel,0,0,0,slide,edge);
    for(const z of [0.045,0.058,0.071,-0.267,-0.281,-0.295]) {
      inlay(0.0015,0.052,0.005,side*0.0438,0.045,z,black,slide,-0.38);
    }
  }
  box(0.074,0.012,0.04,0,0.084,0.065,steel,slide,0.003);
  box(0.074,0.012,0.255,0,0.084,-0.1825,steel,slide,0.003);
  box(0.074,0.01,0.39,0,0.011,-0.11,steel,slide,0.002);
  box(0.078,0.071,0.009,0,0.049,0.081,frame,slide,0.003,softEdge);
  add(new THREE.CylinderGeometry(0.018,0.018,0.405,12),copper,0,0.049,-0.1625,gun,null,Math.PI/2);
  // Integrated chamfered nose with one bore and a small top scallop.
  const nose=polygon([[-0.043,0.021],[-0.043,0.075],[-0.034,0.084],
    [-0.014,0.084],[-0.014,0.074],[0.014,0.074],[0.014,0.084],
    [0.034,0.084],[0.043,0.075],[0.043,0.021],[0.03,0.006],[-0.03,0.006]]);
  const hole=new THREE.Path(); hole.absarc(0,0.049,0.019,0,Math.PI*2,true); nose.holes.push(hole);
  add(new THREE.ExtrudeGeometry(nose,{depth:0.055,bevelEnabled:false}),steel,0,0,-0.365,gun,softEdge);
  add(new THREE.TorusGeometry(0.017,0.002,5,12),copper,0,0.049,-0.366);
  add(new THREE.CircleGeometry(0.015,12),black,0,0.049,-0.368,gun,null,0,Math.PI);
  box(0.078,0.049,0.39,0,-0.0185,-0.12,frame,gun,0.004,softEdge);
  for(const side of [-1,1]) {
    inlay(0.002,0.009,0.24,side*0.04,-0.028,-0.17,black);
    inlay(0.004,0.015,0.047,side*0.042,-0.006,0.022,steel);
    inlay(0.003,0.008,0.05,side*0.043,-0.04,-0.062,rubber);
  }
  box(0.074,0.202,0.115,0,-0.144,0.058,rubber,gun,0.012,softEdge,-0.22);
  box(0.095,0.025,0.142,0,-0.245,0.081,frame,gun,0.004,softEdge);
  for(const side of [-1,1]) {
    for(let i=0;i<(closeUp?8:5);i++) {
      const y=-0.09-i*(closeUp?0.018:0.029), z=0.048+(-y-0.09)*0.22;
      inlay(0.002,0.006,0.074,side*0.0375,y,z,frame);
    }
    for(const y of [-0.11,-0.205]) inlay(0.003,0.009,0.009,side*0.039,y,0.058,steel);
  }
  box(0.069,0.081,0.018,0,-0.085,-0.12,frame,gun,0.004,softEdge,0.18);
  box(0.07,0.015,0.139,0,-0.132,-0.059,frame,gun,0.005,softEdge);
  box(0.013,0.052,0.018,0,-0.088,-0.042,silver,gun,0.003,null,-0.18);
  for(const y of [-0.073,-0.087,-0.101]) inlay(0.002,0.007,0.009,0.007,y,-0.044,black);
  box(0.057,0.016,0.061,0,-0.014,0.113,frame,gun,0.004,softEdge,0.3);
  add(new THREE.TorusGeometry(0.023,0.0045,5,10,Math.PI*1.65),copper,0,0.016,0.117,gun,null,0,Math.PI/2,0,new THREE.Vector3(0.8,0.65,1));
  // Open reflex hood; its red dot at y=.148 is aligned by the ADS rig.
  const hood=polygon([[-0.043,0.09],[-0.043,0.151],[-0.034,0.19],[-0.024,0.201],
    [0.024,0.201],[0.037,0.185],[0.043,0.149],[0.043,0.09]]);
  hood.holes.push(polygon([[-0.03,0.112],[-0.03,0.15],[-0.022,0.183],
    [0.022,0.183],[0.03,0.15],[0.03,0.112]],THREE.Path));
  add(new THREE.ExtrudeGeometry(hood,{depth:0.018,bevelEnabled:false}),frame,0,0,0.044,slide,softEdge);
  box(0.084,0.014,0.094,0,0.094,0.035,frame,slide,0.003);
  const glass=new THREE.MeshBasicMaterial({color:0x719a87,transparent:true,opacity:0.09,depthWrite:false,side:THREE.DoubleSide});
  add(new THREE.PlaneGeometry(0.059,0.065),glass,0,0.148,0.055,slide);
  // The dot stays its own positioned mesh: the ADS checks project its origin.
  const dot=new THREE.Mesh(new THREE.CircleGeometry(0.002,8),red);
  dot.position.set(0,0.148,0.064); dot.castShadow=true; dot.receiveShadow=true; slide.add(dot);
  for(const side of [-1,1]) {
    add(new THREE.CylinderGeometry(0.012,0.012,0.007,10),frame,side*0.046,0.126,0.051,slide,null,0,0,Math.PI/2);
  }
  box(0.013,0.015,0.025,0,0.097,-0.281,frame,slide,0.002);
  inlay(0.006,0.004,0.017,0,0.106,-0.281,sight,slide);
  for(const [parent,byMaterial] of solids) for(const [material,list] of byMaterial) {
    const mesh=new THREE.Mesh(mergeGeometries(list),material);
    mesh.castShadow=true; mesh.receiveShadow=true; parent.add(mesh);
    list.forEach(geometry=>geometry.dispose());
  }
  for(const [parent,byMaterial] of outlines) for(const [material,list] of byMaterial) {
    parent.add(new THREE.LineSegments(mergeGeometries(list),material));
    list.forEach(geometry=>geometry.dispose());
  }
  gun.userData={slide,muzzle:new THREE.Vector3(0,0.049,-0.368),
    ejection:new THREE.Vector3(0.045,0.052,-0.005),
    grips:[new THREE.Vector3(-0.1,-0.105,-0.015),new THREE.Vector3(0.035,-0.095,0.065)]};
  return gun;
}
