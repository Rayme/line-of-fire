import { crown, celestialCourt } from './celestial.js';
import * as THREE from 'three';

const v = (x,y,z) => new THREE.Vector3(x,y,z);
const TAU = Math.PI * 2;
const ink = color => new THREE.MeshBasicMaterial({ color, toneMapped:false });

// The distant buildings and lit windows are one vertex-coloured mesh. A fixed
// seed keeps the silhouette identical in the title flyby and in play.
function skyline(w) {
  let seed = 1709;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const positions = [], colors = [];
  function panel(x,z,y,width,height,angle,color) {
    const dx = Math.cos(angle)*width/2, dz = Math.sin(angle)*width/2;
    const c = new THREE.Color(color);
    for (const [s,t] of [[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]) {
      positions.push(x+s*dx,y+t*height,z+s*dz);
      colors.push(c.r,c.g,c.b);
    }
  }
  for (let i=0;i<112;i++) {
    const a = i/112*TAU, r = 65+random()*32;
    const x = -Math.sin(a)*r, z = Math.cos(a)*r;
    const width = 3+random()*6, top = random()**2*24+2;
    panel(x,z,-28,width,top+28,a, r>80 ? 0x294258 : 0x152a40);
    panel(x*.999,z*.999,top,width*.68,1.4,a,0x24374a);
    if (i%4===0) {
      panel(x,z,top+1.4,.11,4,a,0x58758b);
      panel(x,z,top+5.4,.27,.27,a,0xff5061);
    }
    for (let j=0;j<24;j++) {
      const h = top-.85*j-.6;
      for (let k=-1;k<=1;k++) if(random()<.36) {
        const offset=k*width*.29;
        panel(x*.997+Math.cos(a)*offset,z*.997+Math.sin(a)*offset,h,width*.22,.13,a,
          random()<.15 ? 0xffb480 : 0x7298ad);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  w.root.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({
    vertexColors:true,side:THREE.DoubleSide,toneMapped:false,fog:false
  })));

  const sky = new THREE.SphereGeometry(130,48,40);
  const attr = sky.attributes.position;
  const gradient = new Float32Array(attr.count*3), c = new THREE.Color();
  const night = new THREE.Color(0x061225), horizon = new THREE.Color(0xc96e72);
  for(let i=0;i<attr.count;i++) {
    const h=attr.getY(i)/130;
    c.setHex(0x385570).lerp(night,THREE.MathUtils.smoothstep(h,.04,.46));
    c.lerp(horizon,1-THREE.MathUtils.smoothstep(Math.abs(h-.058),0,.13));
    c.toArray(gradient,3*i);
  }
  sky.setAttribute('color',new THREE.BufferAttribute(gradient,3));
  w.root.add(new THREE.Mesh(sky,new THREE.MeshBasicMaterial({
    vertexColors:true,side:THREE.BackSide,toneMapped:false,fog:false
  })));
  const stars=[];
  for(let i=0;i<1700;i++) {
    const a=random()*TAU, h=random(), r=Math.sqrt(1-h*h);
    stars.push(116*r*Math.cos(a),116*h,116*r*Math.sin(a));
  }
  const points=new THREE.BufferGeometry();
  points.setAttribute('position',new THREE.Float32BufferAttribute(stars,3));
  w.root.add(new THREE.Points(points,new THREE.PointsMaterial({
    size:1.4,sizeAttenuation:false,color:0xc3dfff,fog:false,toneMapped:false
  })));
}

// An equatorial mount with engraved hour divisions and independently
// revolving brass bands. Only the three pivots move.
function armillary(w) {
  const camera = w.scene.getObjectByProperty('isPerspectiveCamera',true);
  const mount = new THREE.Group();
  mount.position.set(0,7.8,11);
  w.root.add(mount);
  const ring = (parent,r,thickness,material) => {
    const part=new THREE.Mesh(new THREE.TorusGeometry(r,thickness,6,112),w.materials[material]);
    parent.add(part);
    return part;
  };
  const bands = [];
  for (const [r,tilt,twist] of [[4.9,.08,0],[4.22,.65,-.48],[3.66,-.94,.53]]) {
    const pivot=new THREE.Group();
    pivot.rotation.set(tilt,twist,.24);
    mount.add(pivot); bands.push(pivot);
    ring(pivot,r,.083,'bronze');
    const channel = ring(pivot,r-.102,.022,'gold');
    channel.material = w.stations[bands.length-1].material;
    ring(pivot,r+.102,.011,'ice');
    const ticks=[];
    for(let i=0;i<120;i++) {
      const a=TAU*i/120, x=Math.cos(a), y=Math.sin(a), len=i%10===0?.49:i%5===0?.32:.19;
      ticks.push(x*(r-.11),y*(r-.11),0,x*(r-len),y*(r-len),0);
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(ticks,3));
    pivot.add(new THREE.LineSegments(g,w.materials.edgeBright));
    const satellite=new THREE.Mesh(new THREE.IcosahedronGeometry(.17,1),w.materials.light);
    satellite.position.x=r; pivot.add(satellite);
  }
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.82,2),w.materials.obsidian);
  mount.add(core);
  core.add(new THREE.LineSegments(new THREE.EdgesGeometry(core.geometry,5),w.materials.edgeDim));
  const corona = new THREE.Group();
  mount.add(corona);
  const rays=crown(corona);
  ring(corona,1.91,.086,'red');
  ring(corona,2.06,.018,'light');
  ring(corona,2.37,.012,'gold');
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d'), g=ctx.createRadialGradient(128,128,0,128,128,128);
  for(const [t,a] of [[0,0],[.39,0],[.43,.95],[.5,.46],[.74,.1],[1,0]])
    g.addColorStop(t,'rgba(255,55,36,'+a+')');
  ctx.fillStyle=g; ctx.fillRect(0,0,256,256);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({
    map:new THREE.CanvasTexture(canvas),transparent:true,depthWrite:false,
    blending:THREE.AdditiveBlending,toneMapped:false,fog:false
  }));
  glow.scale.set(9,9,1); mount.add(glow);
  return time => {
    bands[0].rotation.z=time*.055;
    bands[1].rotation.y=time*.18-.48;
    bands[2].rotation.z=-time*.21;
    core.rotation.y=time*.08;
    rays.rotation.z=time*.032;
    if (camera) corona.lookAt(camera.position);
  };
}

export function buildObservatory(w) {
  w.objective='relay';
  // Outdoor encounters stay local to one wing or a stretch of the gallery.
  w.encounter={
    acquire:18, track:21, falloffStart:9, maxSpreadFactor:3,
    hearing:{gunshot:16,combat:12}
  };
  w.spawn.set(0,0,33);
  w.exit={minX:21.8,maxX:26.2,minZ:-35.6,maxZ:-32.5,y:6};
  w.stations=[
    {key:'A',label:'西翼',position:v(-25,3,-3)},
    {key:'B',label:'东翼',position:v(25,3,-3)},
    {key:'C',label:'穹顶',position:v(-24,6,-30)},
  ];
  w.scene.background=new THREE.Color(0x273a50);
  w.scene.fog=new THREE.FogExp2(0x34445a,.014);
  w.scene.add(new THREE.HemisphereLight(0xd4eaff,0x6c5168,2.1));
  const moon=new THREE.DirectionalLight(0xffdfb8,2.1);
  moon.position.set(-38,57,-33);
  moon.castShadow=true;
  moon.shadow.mapSize.set(1536,1536);
  moon.shadow.normalBias=.045;moon.shadow.bias=-.00022;
  Object.assign(moon.shadow.camera,{left:-49,right:49,bottom:-42,top:42,near:1,far:145});
  moon.shadow.camera.updateProjectionMatrix();
  w.scene.add(moon);
  const rim=new THREE.DirectionalLight(0x92cfff,1.35);
  rim.position.set(9,4,8); w.scene.add(rim);
  const red=new THREE.PointLight(0xff3933,124,14,2);
  red.position.set(0,5,11); w.root.add(red);
  const metal = (color,metalness=.3) => new THREE.MeshStandardMaterial({
    color,roughness:.55,metalness,flatShading:true,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1
  });
  Object.assign(w.materials,{
    bronze:metal(0xac7041,.48), obsidian:metal(0x101319), slate:metal(0x25374b),
    enamel:metal(0x49627b), gold:ink(0xffc685), ice:ink(0x9beaff), mint:ink(0x74ffd4)
  });
  w.materials.edgeCool.opacity=.49;
  const block=(name,x,z,y,width,d,h,material='slate',edge='edgeCool')=>
    w.addBox({name,x,z,y,w:width,d,h,material,edge,shadow:h>.4,contact:y>=0 && h>=1?.88:0});
  const trim=(x,y,z,width,h,d,m='gold')=>w.addAccent(x,y,z,width,h,d,m);
  const sign=(title,sub,x,y,z,width=4,rotation=0)=>w.addSign(title,sub,v(x,y,z),[width,width/4],rotation);
  // The facade is broken into three steps. Every floor extends down to
  // bedrock so there is no unlabelled crawlspace below the terraces.
  block('court',0,16,-.5,60,40,.5,'floor');
  block('bridge',0,-12,0,60,16,3);
  block('summit',0,-32,0,60,8,6);
  w.addGrid(-30,30,-4,36,.006,2,0x99bed2,.16);
  w.addGrid(-30,30,-20,-4,3.006,2,0x99bed2,.2);
  w.addGrid(-30,30,-36,-28,6.006,2,0x99bed2,.2);
  const stairs=(x,z,y,width) => {
    for(let i=0;i<16;i++) {
      block('step',x,z-i*.5-.25,y,width,.507,(i+1)*.1875,'enamel','edgeDim');
      for(const s of [-1,1]) trim(x+s*(width/2-.45),y+(i+1)*.1875+.01,z-i*.5-.04,.76,.016,.07,'gold');
    }
  };
  stairs(0,4,0,6);
  stairs(0,-20,3,6);
  // Perimeter parapets are solid, with separate movement-only top rails.
  const rail=(x,z,y,length,axis='x')=>{
    const horizontal=axis==='x', width=horizontal?length:.36, d=horizontal?.36:length;
    block('parapet',x,z,y,width,d,.74,'slate','edgeDim');
    trim(x,y+.75,z,width,.032,d,'bronze');
    w.addRailing(x,z,width,d,y+.74,{height:.54,axis});
  };
  rail(0,36,0,60);
  rail(0,-36,6,60);

  const pylon=(x,z,y,h=3.8) => {
    block('fluted-column',x,z,y,1.45,1.45,h,'obsidian','edgeBright');
    for(const s of [-1,1]) {
      for(const u of [-.55,-.42,.42,.55]) {
        trim(x+u,y+h/2,z+s*.738,.042,h,.045,'bronze');
        trim(x+s*.738,y+h/2,z+u,.045,h,.042,'bronze');
      }
      trim(x,y+h*.72,z+s*.745,.11,h*.38,.04,'ice');
    }
    trim(x,y+h-.22,z,1.49,.085,1.49);
    trim(x,y+h-.4,z,1.49,.03,1.49);
  };
  const cabinet=(x,z,y,width=3,h=1.22) => {
    block('console',x,z,y,width,1.1,h,'enamel','edgeBright');
    trim(x,y+h,z,width+.035,.05,1.15,'bronze');
    for(const s of [-1,1]) {
      for(let i=0;i<6;i++) trim(x,y+h*.4+.062*i,z+s*.56,width-.36,.028,.024,'obsidian');
      trim(x-width*.33,y+h-.14,z+s*.565,width*.22,.04,.025,'gold');
    }
  };

  for(const s of [-1,1]) {
    const x=s*21;
    block('wing',s*22,1,0,16,10,3);
    block('upper-wing',s*16.5,-24,0,27,8,6);
    w.addGrid(s<0?-30:14,s<0?-14:30,-4,6,3.006,2,0x99bed2,.2);
    w.addGrid(s<0?-30:3,s<0?-3:30,-28,-20,6.006,2,0x99bed2,.2);
    stairs(x,14,0,5);
    rail(s*30,21,0,30,'z'); rail(s*30,-7,3,26,'z'); rail(s*30,-28,6,16,'z');
    rail(s*14,1,3,10,'z');
    rail(s*10,-4,3,8);
    rail(s*16.5,-20,6,27);
    rail(s*3,-24,6,8,'z');
    pylon(s*7.6,28,0,5.6);
    pylon(s*7.6,17,0,5.6); pylon(s*7.6,5,0,5.6);
    pylon(s*17,16,0); pylon(s*26,21,0);
    pylon(s*16,3,3,4.4); pylon(s*16,-9,3,4.4);
    pylon(s*4.7,-18,3,5.3); pylon(s*9,-31,6,5.4);
    cabinet(s*13,23,0,5); cabinet(s*21,19,0);
    cabinet(s*11,10,0,3.6,2.55);
    cabinet(s*18,-3,3,4,2.6); cabinet(s*25,-10,3,5);
    cabinet(s*10,-11,3,4.2); cabinet(s*6,-7,3,3.5,2.5);
    cabinet(s*6,-30,6,3.4,2.35); cabinet(s*17,-26,6,5);
    for(const z of [28,17,5]) {
      trim(s*7.6,5.72,z,1.3,.1,1.3,'bronze');
    }
    trim(s*7.6,5.87,11,.48,.3,13.5,'bronze');
    trim(s*7.6,5.69,11,.12,.055,10.5,'light');
    for(let i=0;i<16;i++) trim(s*7.6,5.61,5.75+i*.7,1.24,.1,.09,'bronze');
    // Inset light strips lead from the sheltered entrance to the twin stairs.
    const path=s<0?'ice':'gold';
    trim(s*10.6,.021,30.4,21,.02,.06,path);
    trim(x,.021,22.2,.06,.02,16.4,path);
    trim(x,3.021,1,.06,.02,10,path);
    trim(s*23,3.021,-3,4,.02,.06,path);
    sign(s<0?'A   WEST':'B   EAST','RELAY   /   +03',s*17.1,2.1,6.06,3.15);
    for (const edge of [-1,1]) {
      for (let i=0;i<16;i++) trim(x+edge*2.45,(i+1)*.1875+.018,13.75-i*.5,.069,.024,.46,path);
    }
    sign('SUMMIT','C   /   +06',s*6.9,5.14,-19.96,4);
  }
  // Concealed spawn, freestanding art deco screen and a radial instrument dais.
  block('arrival-screen',0,28,0,14,.8,3.65,'obsidian','edgeBright');
  for(const s of [-1,1]) for(let i=0;i<11;i++) {
    const h=3.5-i*.19;
    trim(s*(3.25+i*.32),1.81,28.425,.06,h,.055,i%3?'bronze':'gold');
  }
  sign('MERIDIAN','A   <   RELAYS   >   B',0,1.91,28.44,5.7);
  for(const [y,width,h,mat] of [[0,6,.35,'bronze'],[.35,5.6,1.88,'obsidian'],[2.23,5.8,.25,'bronze']])
    block('orrery-plinth',0,11,y,width,width,h,mat);
  // A graduated dial on each face of the plinth.
  for (const s of [-1,1]) {
    for (let i=-17;i<=17;i++) {
      const h = i%6===0 ? 1.28 : i%3===0 ? .82 : .41;
      const material = i%6===0 ? 'gold' : 'bronze';
      trim(i*.15,1.27,11+s*2.815,.025,h,.04,material);
      trim(s*2.815,1.27,11+i*.15,.04,h,.025,material);
    }
    for (const y of [.52,2.04]) {
      trim(0,y,11+s*2.812,5.48,.025,.03,'bronze');
      trim(s*2.812,y,11,.03,.025,5.48,'bronze');
    }
  }
  for(const r of [4.8,5,5.9,6]) w.addCircleLine(0,11,.015,r,0xffbb78,.68,128);
  for(let i=0;i<72;i++) {
    const a=i*TAU/72;
    trim(Math.sin(a)*5.45,.015,11+Math.cos(a)*5.45,.035,.015,i%6?.2:.68,'bronze').rotation.y=a;
  }
  // Low equipment walls break cross-court sightlines without enclosing the level.
  for(const s of [-1,1]) {
    block('baffle',s*15,11,0,.7,8,2.9,'slate');
    block('relay-back',s*25,-5,3,6,.65,3.25,'obsidian');
    block('stair-screen',s*10,-16,3,.8,5,3.35,'slate');
    block('upper-screen',s*12,-26,6,.7,6,3.3,'slate');
    block('doorpost',24+s*2.5,-35.2,6,.5,1,4,'bronze');
    trim(24+s*2.18,7.61,-34.6,.09,3.22,.08,'mint');
  }
  block('summit-door',24,-35.25,6,4.5,.6,3.9,'obsidian');
  sign('EXIT','NORTH LIFT',24,9,-34.88,3.8);
  trim(24,6.02,-34,4.34,.02,1.9,'mint');
  for (const x of [-27,-21,21,27]) pylon(x,-32,6,5.2);
  for (const x of [-24,24]) {
    trim(x,11.25,-32,8,.18,1.6,'bronze');
    trim(x,11.14,-32,4,.04,.3,'light');
    for (const z of [-33,-29]) trim(x/2,6.024,z,24,.018,.047,'gold');
  }
  block('summit-back',-24,-32,6,5.1,.55,3.9,'obsidian');
  for (const station of w.stations) {
    const {x,y,z}=station.position;
    const color=station.key==='B'?0xffc685:0x9beaff;
    block('terminal',x,z-1.24,y,1.44,.55,1.14,'obsidian','edgeBright');
    const mat=ink(color);
    const screen=new THREE.Mesh(new THREE.BoxGeometry(1.15,.52,.06),mat);
    screen.position.set(x,y+.77,z-.94);
    w.root.add(screen);
    const halo=new THREE.Mesh(new THREE.RingGeometry(1.77,1.84,64),mat);
    halo.rotation.x=-Math.PI/2; halo.position.set(x,y+.038,z); w.root.add(halo);
    station.material=mat; station.color=color;
    const back = station.key === 'C' ? z-1.71 : z-1.66;
    sign(station.key+'  /  LINK','HOLD   F',x,y+2.04,back,3.05);
    // Twin prongs and an elevated locator remain visible from the next deck.
    for(const side of [-1,1]) {
      trim(x+side*1.95,y+1.58,back,.12,3.16,.15,'bronze');
      const bar=new THREE.Mesh(new THREE.BoxGeometry(.05,2.84,.035),mat);
      bar.position.set(x+side*1.95,y+1.59,back+.085);
      w.root.add(bar);
    }
    const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(.48),mat);
    beacon.position.set(x,y+4.16,z-2);
    beacon.scale.y=1.6;
    w.root.add(beacon);
    station.beacon = beacon;
  }
  celestialCourt(w);
  skyline(w);
  const rotate = armillary(w);
  w.animateScene = time => {
    rotate(time);
    for(const s of w.stations) {
      s.beacon.rotation.y=time*1.5;
      s.beacon.visible = s.progress !== 1;
    }
  };
  w.navigationNodes=[];
  w.enemySpecs=[];
  const zones=[[-29,29,6.5,27],[-29,29,-19.5,5.6],[-29,29,-35.5,-20.5]];
  for(const [i,points] of [
    [[-12,19],[13,17],[-24,16],[27,11],[5,9]],
    [[-22,1],[27,-8],[-27,-12],[17,-8],[-7,-13],[7,-15],[1,-10]],
    [[-8,-24],[8,-24],[-4,-33],[5,-33],[-18,-32],[19,-30]]
  ].entries()) {
    for (const [x,z] of points) {
      const id=w.enemySpecs.length+1;
      w.enemySpecs.push({id:'M-'+id,name:'MERIDIAN '+id,x,z,floor:i*3,zone:zones[i],
        heading:Math.PI,accuracy:.58+i*.035,reaction:1.12,elite:id%4===0,elevated:i>0,aggression:id%3===0?1:0});
    }
    for(const x of [-27,-22,-17,-12,-7,-3,0,3,7,12,17,22,27])
      for(const z of [[8,14,21,26],[-18,-13,-7,0,4],[-34,-30,-24]][i])
        w.navigationNodes.push(v(x,i*3,z));
  }
}
