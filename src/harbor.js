import * as THREE from 'three';
import { Etching, reflections, TAU } from './engraving.js';
import { waypoints } from './convoy.js';
import { tide } from './tide.js';

const iron=0x192e40, paint=0xba5138, sun=0xffc674, silver=0x97b6c5, mint=0x6affef;
const v=(x,y,z)=>new THREE.Vector3(x,y,z);

// Riveted dockside derricks. All the trusses, cable runs, cabins and hanging
// spreaders share one set of buffers, including the far shore silhouettes.
function crane(a,x,z,side,scale) {
  const p=(u,y,b=0)=>[x+u*side*scale,y*scale,z+b*scale];
  const beam=(l,r,d,c=iron)=>a.bar(l,r,d*scale,d*scale,c,d>.19?silver:null);
  const box=(u,y,b,w,h,d,c)=>a.box(...p(u,y,b),w*scale,h*scale,d*scale,c,silver);
  box(0,0,0,5,3,5,iron);
  box(0,-1.6,0,5.21,1.12,5.21,0x283744);
  box(0,.79,0,5.11,.1,5.11,paint);
  for(let i=-2;i<=2;i++){
    a.line([p(i,-1.45,2.51),p(i,1.48,2.51)],silver);
    a.line([p(2.51,-1.45,i),p(2.51,1.48,i)],silver);
  }
  for(const b of [-1,1]){
    for(const s of [-1,1]) {
      beam(p(2*s,1,2*b),p(.58*s,10,b),.48);
      beam(p(2*s,1,2*b),p(-s,6,1.5*b),.15);
      beam(p(3*s,9,b),p(0,15,b),.26,paint);
    }
    beam(p(-5,9,b),p(15,13,b),.32,paint);
    beam(p(-5,10,b),p(15,14,b),.18,sun);
    for(let i=-5;i<15;i++){
      const y=10+i*.2;
      beam(p(i,y+(i&1),b),p(i+1,y+.2+1-(i&1),b),.095);
      if(i%3===0) beam(p(i,y,-1),p(i,y,1),.14);
    }
    a.line([p(-5,10,b),p(0,15,b),p(14,14,b)],silver);
    a.line([p(0,15,b),p(8,12.6,b)],silver);
    for(const i of [11.5,12.5]) beam(p(i,12.4,b),p(i,7.3,b),.04);
  }
  box(0,8.75,0,7,.52,3,iron);box(-4.6,9,0,2.4,2.4,3.3,iron);
  box(2,8,0,2,1.6,2.6,paint);box(2.1,8.18,0,2,.74,2.65,iron);
  box(12,7.2,0,2.6,.33,2.6,paint);box(0,15,0,.55,.38,2,paint);
  for(const b of [-1,1])a.line([p(0,15.19,b),p(0,15.45,b)],sun);
}

// A moored freighter frames the east channel. Keep a clear stretch of
// open water between its steel hull and the pier.
function freighter(a) {
  const x=46;
  const ring=(height,halfWidth,bow)=>[
    [x-halfWidth,height,25],[x+halfWidth,height,25],[x+halfWidth,height,-12],
    [x+halfWidth*.72,height,-16],[x,height,bow],[x-halfWidth*.72,height,-16],
    [x-halfWidth,height,-12]
  ];
  a.loft([ring(-2.2,4.8,-19),ring(-.65,5.4,-20)],paint,silver);
  a.loft([ring(-.65,5.4,-20),ring(2.1,5.75,-23)],iron,silver);
  a.loft([ring(2.1,5.75,-23),ring(2.25,5.76,-23)],0xc99658,sun);
  for(let i=0;i<14;i++){
    const z=-10.9+i*2.55;
    a.box(x-5.74,1.6,z,.16,.245,.54,0x0c1421,silver);
    a.line([[x-5.76,2.25,z],[x-5.76,2.97,z]],silver);
  }
  a.line([[x-5.76,2.97,-11],[x-5.76,2.97,24]],silver);
  for(let row=0;row<2;row++)for(let i=0;i<6;i++){
    const h=1+(i*7+row*5)%3;
    for(let j=0;j<h;j++){
      const cx=x-2.17+row*4.4,y=3.51+2.55*j,z=-11+i*5.38;
      a.box(cx,y,z,4.32,2.48,5.32,[paint,iron,0x35596a,0xaa956e][(i+j*3+row)%4],silver);
      if(!row)for(let k=-4;k<=4;k++)a.line([[cx-2.18,y-1.17,z+k*.54],[cx-2.18,y+1.17,z+k*.54]],iron);
    }
  }
  for(let i=0;i<3;i++){
    const y=3.43+i*2.34;
    a.box(x,y,19.6,7.5,2.36,5.62,0xe0cda6,silver);
    a.box(x,y+1.09,19.6,8.25,.19,6.26,iron,silver);
    for(let k=-2;k<=2;k++)a.box(x-3.76,y+.22,19.6+k,.07,.8,.7,iron,k===1?sun:silver);
  }
  a.box(x,10.22,21.1,2.57,2.46,1.65,paint,sun);
  a.bar([x,9.25,18],[x,14,18],.15,.13,iron,silver);
  a.line([[x,11.82,16],[x,11.82,20]],silver);
  a.line([[x-4,9.2,17],[x,13.8,18],[x-4,9.2,22]],silver);
}

function beacon(a,x,z) {
  for(let i=0;i<16;i++) {
    const p=(j,h,r)=>[x+r*Math.cos(j*TAU/16),h,z+r*Math.sin(j*TAU/16)];
    for(const [h,y,r,s,c] of [[-2,1,4,4,iron],[1,6,2.5,2.1,0xc4bb9f],[6,10,2.1,1.78,paint],
      [10,15,1.78,1.38,0xdacdb5],[15,15.7,2,2,iron],[15.7,17.5,1.1,1.1,sun],[17.5,18.8,1.62,.15,iron]]) {
      a.face([p(i,h,r),p(i+1,h,r),p(i+1,y,s),p(i,y,s)],c,i%4===0?silver:null,c===sun);
    }
    a.line([p(i,15.6,2),p(i,16.4,2),p(i+1,16.4,2)],silver);
  }
  a.bar([x,18,z],[x,21,z],.09,.09,iron);
}

function ferry(a){
  const ring=(y,width,length)=>{
    const z=-45;
    return [[-length,y,z],[-length+4,y,z-width],[length-1,y,z-width],
      [length,y,z-width+.8],[length,y,z+width-.8],[length-1,y,z+width],[-length+4,y,z+width]];
  };
  a.loft([ring(-2,2.9,13),ring(1.16,3.6,15.6)],iron,silver);
  a.loft([ring(.96,3.61,15.62),ring(1.22,3.62,15.63)],paint,sun);
  a.box(1,2.38,-45,21,2.32,6,0xddd2b5,silver);
  a.box(1,3.58,-45,23,.23,6.6,iron,silver);
  a.box(-4,4.65,-45,10,2,5,0xe0b798,silver);
  a.box(-4,5.7,-45,11,.32,5.8,iron,silver);
  for(let i=0;i<13;i++){
    const x=-8.6+i*1.58;
    if(Math.abs(x)<1.4)continue;
    a.box(x,2.71,-41.96,1.23,.98,.16,iron,silver);
    a.line([[x-.48,3.03,-41.85],[x+.48,3.03,-41.85]],sun);
  }
  for(let x=-8.4;x<1;x+=1.32)a.box(x,4.88,-42.45,1.1,.89,.2,iron,sun);
  a.box(0,2.2,-41.95,2.6,2,.19,iron,mint);
  a.box(0,1.24,-40.8,2.9,.15,2.4,iron,silver);
  for(const s of [-1,1])a.bar([1.37*s,.06,-38.92],[1.37*s,1.3,-39.7],.09,.1,iron,mint);
  a.box(6,5.1,-45,2.36,3.16,2.6,paint,silver);
  a.box(6,6.36,-45,2.42,.72,2.7,iron,silver);
  a.bar([-5,5.8,-45],[-5,10,-45],.1,.1,iron,silver);
  a.line([[-10,3.8,-45],[-5,9.6,-45],[6,6.7,-45]],iron);
  a.box(-5,8,-45,3,.14,.14,iron,silver);
  for(const s of [-1,1]) for(let i=0;i<11;i++){
    const x=s*(2+i*1.09);
    a.line([[x,1.23,-41.5],[x,2.05,-41.5],[x+s,2.05,-41.5]],silver);
  }
}

function pilot(w) {
  const node=new THREE.Group(), orb=new THREE.Group();
  node.add(orb);w.root.add(node);w.drone=node;
  w.droneColor=new THREE.MeshBasicMaterial({color:sun,toneMapped:false});
  const shell=new Etching();
  for(const s of [-1,1]){
    shell.face([[s*.14,.2,0],[s*.62,.04,.2],[s*.49,-.09,.14],[s*.12,-.18,0]],iron,silver);
    shell.line([[s*.14,.14,.01],[s*.58,.025,.21],[s*.46,-.075,.154]],mint);
    shell.bar([s*.2,.12,0],[s*.34,.29,.12],.038,.044,paint,sun);
  }
  shell.mount(orb,'pilot-wings');
  orb.add(new THREE.Mesh(new THREE.OctahedronGeometry(.23),w.droneColor));
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.31,.019,5,36),w.droneColor);
  orb.add(rim);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.63,1.7,72,1,0,TAU),w.droneColor);
  ring.rotation.x=-Math.PI/2;ring.position.y=.04;node.add(ring);
  const lamp=new THREE.PointLight(0x62ffdd,6,4);
  orb.add(lamp);
  let last=0,height=1.45;
  return t=>{
    height=THREE.MathUtils.damp(height,node.userData.airborne?2.34:1.45,5,t-last);
    last=t;
    orb.position.y=height+Math.sin(t*2.7)*.085;
    rim.rotation.y=t*2.2;
    orb.rotation.z=Math.sin(t*1.9)*.09;
    lamp.color.copy(w.droneColor.color);
  };
}

export function buildHarbor(w){
  w.objective='escort';
  w.spawn.set(0,0,36);
  w.exit={minX:-3,maxX:3,minZ:-38.6,maxZ:-34.2,y:0};
  w.encounter={acquire:16,track:19,falloffStart:8,maxSpreadFactor:3,hearing:{gunshot:14,combat:10}};
  const a=new Etching(), spots=[];
  const box=(name,x,z,width,depth,h,material='concrete',y=0)=>w.addBox({
    name,x,z,w:width,d:depth,y,h,material,edge:'edgeDim',contact:y===0 ? .9 : 0
  });
  const sea=tide(w), fly=pilot(w);
  w.scene.fog=new THREE.FogExp2(0x957376,.014);
  w.scene.add(new THREE.HemisphereLight(0xb5ddff,0x877363,1.88));
  const key=new THREE.DirectionalLight(0xffc68b,3.15);
  key.position.set(28,27,-57);key.castShadow=true;
  Object.assign(key.shadow.camera,{left:-35,right:35,top:26,bottom:-26,near:1,far:124});
  key.shadow.mapSize.set(2048,2048);key.shadow.normalBias=.035;key.shadow.bias=-.00023;
  key.shadow.camera.updateProjectionMatrix();
  w.scene.add(key);
  const rim=new THREE.DirectionalLight(0x9adcff,1.05);
  rim.position.set(-6,5,9);w.scene.add(rim);
  for(const [name,color] of Object.entries({oxide:0x82392c,petrol:0x1a4858,pearl:0x998972,sea:0x24455b})) {
    w.materials[name]=w.materials.crate.clone();w.materials[name].color.setHex(color);
  }
  w.materials.landing=new THREE.MeshBasicMaterial({color:mint,toneMapped:false});
  w.materials.floor.roughness=.47;
  box('wharf',0,0,36,78,.86,'floor',-.86);
  w.addGrid(-18,18,-39,39,.012,3,0x97c8cf,.14);
  for(const s of [-1,1]){
    w.addRailing(s*17.84,0,0,78,0,{axis:'z',height:1.32});
    w.addRailing(0,s*38.84,36,0,0,{height:1.32});
    // A jumper cannot vault the waterfront and fall out of the chapter.
    w.addCollider(s*17.84-.09,s*17.84+.09,0,4,-39,39);
    w.addCollider(-18,18,0,4,s*38.84-.09,s*38.84+.09);
    for(let z=-36;z<=36;z+=6) {
      a.box(s*17.41,.31,z,.38,.62,.48,iron,silver);
      a.box(s*17.41,.61,z,.52,.12,.58,paint,sun);
      a.line([[s*17,.03,z-2.6],[s*17,.03,z+2.6]],sun);
      if(z%12===0){
        a.box(s*17.7,2,z,.14,4,.14,iron,silver);
        a.bar([s*17.7,4,z],[s*16.4,4.42,z],.11,.11,iron,silver);
        w.addAccent(s*16.4,4.33,z,.65,.1,.31,'light');
        spots.push([s*16,0,z,2.2,4.6,0xffcc84,.26]);
      }
    }
  }
  for(const [x,z,s,k] of [[-24,15,1,1.43],[24,-8,-1,1.2],[-26,-29,1,1.04],[43,-43,-1,.83],[-49,-55,1,.68]])
    crane(a,x,z,s,k);
  beacon(a,-10,-55);
  ferry(a);
  freighter(a);
  // Open lanes alternate on each side of the convoy's switchbacks.
  const stacks=[
    [0,31,7,2.6,3],[12,29,4,7,1],[-12,26,4,7,2],[1,23,5,4,0],
    [11,20,7,3,2],[-12,15,6,3,0],[-1,9,7,3,3],[12,7,4,6,1],
    [-11,4,4,7,2],[-2,1,4,3,1],[12,-4,6,3,0],
    [-12,-10,4,6,3],[1,-10,6,4,2],[11,-14,5,6,1],
    [-12,-20,6,3,1],[0,-25,6,3,0],[12,-27,4,7,2],[-10,-30,4,6,3]
  ];
  for(const [i,[x,z,b,d,n]] of stacks.entries()){
    const h=i%4===1?5.4:2.7;
    box('freight-'+i,x,z,b,d,h,['oxide','petrol','pearl','sea'][n]);
    for(const side of [-1,1]){
      const front=z+side*(d/2+.025),end=x+side*(b/2+.025);
      for(let t=-b/2+.22;t<b/2;t+=.39)
        a.line([[x+t,.14,front],[x+t,h-.14,front]],iron);
      for(let t=-d/2+.22;t<d/2;t+=.39)
        a.line([[end,.14,z+t],[end,h-.14,z+t]],iron);
      for(const y of [.08,h-.08,...(h>3?[2.7]:[])]) {
        a.box(x,y,front,b,.115,.067,iron,silver);
        a.box(end,y,z,.067,.115,d,iron,silver);
      }
      a.box(end,.5*h,z+d/2,.12,h,.12,iron,silver);
      a.box(x+side*.27,h/2,z+d/2+.06,.045,h-.32,.048,silver);
      for(let j=0;j<3;j++)a.box(x+side*(b/2-.19-j*.147),h-.31,front,.076,.23,.035,sun);
    }
    if(i%3===0) w.addSign(i===0?'D  /  04':'P  /  '+String(i).padStart(2,'0'),'LOW TIDE   •   PORT AUTHORITY',
      v(x-.1,1.53,z+d/2+.095),[3.65,.91]);
  }
  for(const [x,z] of [[-9,32],[7,26],[-3,21],[4,18],[-8,10],[9,3],[-6,0],
    [8,-8],[-1,-15],[-9,-17],[6,-19],[-5,-24],[9,-33],[-4,-32]]){
    box('packing',x,z,2.45,1.64,1.12,'crateWarm');
    for(const s of [-1,1])a.box(x+s*.83,.565,z,.095,1.15,1.68,paint,sun);
  }
  for(let i=1;i<waypoints.length;i++){
    const [x,z]=waypoints[i-1],[u,q]=waypoints[i];
    const n=Math.ceil(Math.hypot(u-x,q-z)/1.32);
    for(let k=0;k<n;k++){
      const p=t=>[x+(u-x)*t/n,.033,z+(q-z)*t/n];
      a.bar(p(k),p(k+.68),.075,.024,0xe3ac63,sun);
    }
  }
  for(const [x,z] of [waypoints[0],waypoints[2],waypoints[5],waypoints[7]]) {
    w.addCircleLine(x,z,.035,1.89,sun,.8);
    spots.push([x,0,z,2.9,2.9,sun,.29]);
  }
  for(const side of [-1,1]){
    box('ferry-gate',side*3.48,-37,.62,.7,5,'pillar');
    w.addAccent(side*3.13,2.1,-36.61,.095,4.2,.075,'landing');
  }
  box('terminal',0,-37,7.52,.75,1.27,'petrol',4.2);
  w.addSign('FERRY','04     /     DEPARTURES',v(0,4.81,-36.58),[4.2,1.05]);
  for(let i=0;i<5;i++)w.addAccent(0,.025,-34.6-i*.74,6,.025,.08,'light');
  spots.push([0,0,-36,5,3,mint,.34]);
  a.mount(w.root,'port-authority',{opacity:.57,rough:.64,shadow:false});
  reflections(w.root,spots);
  w.animateScene=t=>{sea(t);fly(t);};
  w.navigationNodes=[];
  for(let x=-15;x<=15;x+=3)for(let z=-36;z<=33;z+=4)w.navigationNodes.push(v(x,0,z));
  const patrolEnd={0:[-8,20],3:[-2,16.5],6:[14,3.5],9:[-10,-15],12:[-9,-26]};
  w.enemySpecs=[
    [-12,20],[6,23],[13,15],[-2,13],[-12,10],[2,5],[14,0],
    [-7,-4],[7,-10],[-14,-15],[1,-18],[13,-21],[-6,-27],[7,-29],[-4,-36]
  ].map(([x,z],i)=>({
    id:'P-'+(i+1),name:'TIDE '+(i+1),floor:0,x,z,heading:Math.PI,accuracy:.54,
    reaction:1.18,elite:i===8||i===13,aggression:i%4===0?1:0,
    zone:[-17,17,Math.max(-37,z-12),Math.min(29,z+10)],
    patrol:patrolEnd[i] ? [[x,z],patrolEnd[i]] : null
  }));
}
