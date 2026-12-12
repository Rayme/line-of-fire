import { grandHotel } from './grand-hotel.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const v = (x, y, z) => new THREE.Vector3(x, y, z);
export const HOTEL_ROUTE = [
  v(-2.7,0,60), v(0,0,60.5), v(2,0,60.5), v(2,0,58), v(2,0,54.5), v(2,0,51),
  v(1.8,0,44), v(1.8,0,35), v(-1.8,0,33), v(-1.8,0,24),
  v(0,0,20), v(0,0,14), v(12,0,14.5), v(12,3,5),
  v(13.8,3,2), v(13.8,3,-7), v(10.2,3,-10), v(10.2,3,-20), v(12,3,-24),
  v(12,3,-28), v(2,3,-28), v(-12,3,-28), v(-12,3,-29), v(-12,6,-39),
  v(-10,6,-42), v(-10,6,-49), v(-14,6,-51), v(-14,6,-58), v(-12,6,-62.5),
];

export function buildHotel(w) {
  w.spawn.copy(HOTEL_ROUTE[0]); w.spawnYaw = -0.35;
  w.exit = { minX:-13.5, maxX:-10.5, minZ:-63.5, maxZ:-61.5, y:6 };
  w.route = HOTEL_ROUTE.map(p => p.clone());
  w.navigationNodes = [];
  const zones = [[-10,16,10,62],[-16,22,-34,6],[-22,-8,-64,-38]];
  const specs = [
    [1.5,35,0,'LOBBY GUARD'], [-1.5,25,0,'LUGGAGE HALL'], [-5,24,0,'ROOM 905'],
    [17,0,3,'ROOM 908'], [11,-10,3,'EAST PATROL'], [13.8,-24,3,'BANQUET APPROACH'],
    [5,-28,3,'BANQUET GUARD'], [-10.5,-41,6,'UPPER PATROL'], [-17,-54,6,'ROOM 914'], [-12,-59,6,'EXIT GUARD'],
    [-5,34,0,'ROOM 903'], [5,34,0,'ROOM 904'], [7,-12,3,'ROOM 909'],
    [17,-24,3,'ROOM 912'], [-17,-44,6,'ROOM 913'], [-13.5,-51.5,6,'UPPER REINFORCEMENT'],
  ];
  w.enemySpecs = specs.map(([x,z,floor,name],i) => ({
    id:`H-${String(i+1).padStart(2,'0')}`, x,z,floor,name, zone:zones[floor/3],
    heading:Math.PI, accuracy:0.63 + (i % 3) * 0.035, reaction:0.95,
    elevated:floor>0, elite:i===9, aggression:1,
  }));
  // Hotel materials are scoped to this World instance; the training map keeps its palette.
  w.materials.concrete.color.setHex(0x3a424c);
  w.materials.concreteLight.color.setHex(0x777777);
  // Same edge-line depth bias as the shared world materials (see createMaterials).
  const bias={polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1};
  const std = color => new THREE.MeshStandardMaterial({color,roughness:0.9,...bias});
  w.materials.sconce = new THREE.MeshBasicMaterial({color:0xffd19a,toneMapped:false});
  w.materials.lacquer = std(0x17252f);
  w.materials.carpet = std(0xffffff);
  w.materials.ceiling = std(0x837671);
  w.materials.linen = std(0xe4dfd1);
  w.materials.brass = std(0xa79777);
  w.materials.roomRug = std(0x44343d);
  w.materials.wood = new THREE.MeshStandardMaterial({color:0x342c2c,roughness:0.8,...bias});
  w.materials.coverWood = std(0x59483c);
  w.materials.coverStone = std(0xb5afa2);
  w.materials.hotelCover = new THREE.MeshStandardMaterial({color:0xffffff,roughness:.85,vertexColors:true,...bias});
  w.materials.exit = new THREE.MeshBasicMaterial({color:0xa8e1c8,toneMapped:false});
  // Generated textures stay inside the offline bundle: woven diamonds and a TV picture.
  const weave=document.createElement('canvas'); weave.width=weave.height=256;
  const ctx=weave.getContext('2d');
  ctx.fillStyle='#39242c'; ctx.fillRect(0,0,256,256);
  ctx.strokeStyle='#785d58'; ctx.lineWidth=3;
  for(const [x,z] of [[128,128],[0,0],[256,0],[0,256],[256,256]]) {
    ctx.beginPath(); ctx.moveTo(x,z-60); ctx.lineTo(x+38,z); ctx.lineTo(x,z+60); ctx.lineTo(x-38,z); ctx.closePath(); ctx.stroke();
    ctx.fillStyle='#ad9080'; ctx.fillRect(x-3,z-3,6,6);
  }
  ctx.fillStyle='#47313a';
  for(let i=0;i<256;i+=8) ctx.fillRect(i,0,1,256);
  const carpetTexture=new THREE.CanvasTexture(weave);
  carpetTexture.colorSpace=THREE.SRGBColorSpace; carpetTexture.wrapS=carpetTexture.wrapT=THREE.RepeatWrapping;
  carpetTexture.anisotropy=4;
  w.materials.carpet.map=carpetTexture;
  const screen=document.createElement('canvas'); screen.width=256; screen.height=144;
  const tv=screen.getContext('2d'); tv.fillStyle='#192e41'; tv.fillRect(0,0,256,144);
  tv.fillStyle='#9f9690'; tv.fillRect(0,78,256,66);
  tv.fillStyle='#536e7a'; tv.beginPath(); tv.moveTo(0,100); tv.lineTo(80,38); tv.lineTo(147,97); tv.lineTo(212,54); tv.lineTo(256,99); tv.lineTo(256,144); tv.lineTo(0,144); tv.closePath(); tv.fill();
  tv.fillStyle='#eadbb7'; tv.fillRect(193,23,15,15); tv.fillRect(16,124,65,2);
  const tvTexture=new THREE.CanvasTexture(screen); tvTexture.colorSpace=THREE.SRGBColorSpace;
  w.materials.tvScreen=new THREE.MeshBasicMaterial({map:tvTexture,color:0xb4bec8,toneMapped:false});
  // Small repeated furnishings share one draw per material, even with all rooms furnished.
  const details=new Map();
  const detail=(x,z,width,depth,y,height,material) => {
    if(!details.has(material)) details.set(material,[]);
    details.get(material).push([x,y+height/2,z,width,height,depth]);
  };
  const box = (name,x,z,width,depth,y,height,material='concrete',contact=0,reach=0) =>
    w.addBox({name,x,z,w:width,d:depth,y,h:height,material,edge:'edgeCool',contact,reach});
  // Walls that start on a floor level get a tight contact strip along their base.
  const wall = (name,x,z,width,depth,y=0,height=3.6) =>
    box(name,x,z,width,depth,y,height,'concrete',y===0||y===3||y===6?.6:0,.26);
  const cover = (name,x,z,width,depth,y=0,height=1.22) => {
    const tall=height>1.8, alongX=width>=depth, length=alongX?width:depth;
    const mesh=box(name,x,z,width,depth,y,height,'hotelCover',1);
    mesh.userData.coverKind=tall?'hotel-divider':'hotel-sideboard';
    // Colour actual struck faces, so bullet holes remain on the visible panel.
    // Vertex colours keep the complete cabinet in one draw call.
    const wood=new THREE.Color(0x59483c),panel=new THREE.Color(tall?0x92948a:0x797c70);
    const stone=new THREE.Color(tall?0x59483c:0xb5afa2);
    const faces=alongX?[wood,wood,stone,wood,panel,panel]:[panel,panel,stone,wood,wood,wood];
    const count=mesh.geometry.attributes.position.count,colors=new Float32Array(count*3);
    for(let i=0;i<count;i++) faces[Math.floor(i/4)].toArray(colors,i*3);
    mesh.geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
    const trim=(along,normal,wid,h,yBottom,material='coverWood')=> {
      detail(x+(alongX?along:normal),z+(alongX?normal:along),alongX?wid:.018,alongX?.018:wid,yBottom,h,material);
    };
    const halfNormal=(alongX?depth:width)/2;
    for(const side of [-1,1]) {
      const face=side*(halfNormal+.004);
      trim(0,face,length,.07,y);
      trim(0,face,length,tall?.09:.055,y+height-(tall?.09:.055),tall?'coverWood':'coverStone');
      for(const edge of [-1,1]) trim(edge*(length/2-.035),face,.07,height,y);
      const panels=tall?Math.max(2,Math.round(length/.9)):2;
      for(let i=1;i<panels;i++) trim(-length/2+length*i/panels,face,.025,height-.1,y+.05);
      for(let i=0;i<panels;i++) {
        const handle=-length/2+length*(i+.5)/panels;
        trim(handle,face+side*.012,.14,.018,y+(tall?1.14:.76),'brass');
      }
    }
    return mesh;
  };
  const roof = (x,z,width,depth,y) => {
    const mesh=box('hotel-ceiling',x,z,width,depth,y,0.18,'ceiling'); mesh.castShadow=false;
  };
  const nav = (x,y,z) => w.navigationNodes.push(v(x,y,z));
  const carpet = (x,z,width,depth,y) => {
    const mesh=w.addBox({x,z,w:width,d:depth,y:y+0.004,h:0.008,material:'carpet',edge:null,collide:false,bullet:false,shadow:false});
    // One shared weave texture: each runner scales its own UVs by its size
    // instead of cloning the material, so every carpet merges into one draw.
    const uv=mesh.geometry.attributes.uv;
    for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*width/1.15,uv.getY(i)*depth/1.15);
    // Fine border strips follow the long direction of each runner.
    if(depth>width) for(const side of [-1,1]) detail(x+side*(width/2-0.09),z,0.035,depth,y+0.014,0.006,'brass');
    else for(const side of [-1,1]) detail(x,z+side*(depth/2-0.09),width,0.035,y+0.014,0.006,'brass');
  };
  const lamps=[];
  const lamp = (x,y,z,lit=true) => {
    w.addBox({x,z,y,w:1.7,d:0.28,h:0.055,material:'light',edge:null,collide:false,bullet:false,shadow:false});
    lamps.push([x,y,z]);
    for (const side of [-1,1]) {
      detail(x+side*.88,z,.07,.37,y-.025,.115,'brass');
      detail(x,z+side*.19,1.86,.032,y-.018,.082,'brass');
      detail(x,z+side*.32,2.21,.036,y+.065,.042,'wood');
      for(let i=0;i<4;i++) detail(x+side*(.97+i*.1),z,.055,.59-i*.11,y+.014,.046,'brass');
    }
    // Hang the light well below the fixture. A point light 0.47 m under the
    // ceiling burns a pure white hot spot into it; from 1.35 m the ceiling stays
    // bright but keeps its tone and the room reads more evenly.
    if (lit) { const light=new THREE.PointLight(0xf0e2cf,15,15,2); light.position.set(x,y-1.0,z); w.root.add(light); }
  };
  const furnishings=(cx,z,y,side=1) => {
    const bx=cx+side*1.1;
    box('hotel-bed-base',bx,z+0.6,2.1,2.85,y,0.35,'wood',1);
    box('hotel-mattress',bx,z+0.6,2.12,2.85,y+0.35,0.25,'linen');
    box('hotel-headboard',bx,z+2.18,2.4,0.13,y,1.25,'wood',1);
    for(const px of [-1.5,1.5]) {
      box('guest-bedside-table',bx+px,z+1.75,0.55,0.65,y,0.53,'wood',1);
      detail(bx+px,z+1.75,0.21,0.2,y+0.53,0.04,'brass');
      detail(bx+px,z+1.75,0.05,0.05,y+0.57,0.25,'brass');
      detail(bx+px,z+1.75,0.23,0.23,y+0.82,0.17,'light');
    }
    box('guest-wardrobe',cx-side*1.65,z-2.05,1.15,1.45,y,2.4,'wood',1);
    for(const dx of [-0.28,0.28]) detail(cx-side*1.65+dx,z-1.31,0.018,0.025,y+0.9,0.42,'brass');
    box('guest-tv-cabinet',bx,z-2.55,2.15,0.52,y,0.65,'wood',1);
    box('guest-television',bx,z-2.76,1.92,0.1,y+1.0,1.12,'dark');
    detail(bx,z-2.699,1.79,0.012,y+1.065,0.99,'tvScreen');
    detail(bx+0.55,z-2.48,0.08,0.22,y+0.65,0.022,'dark');
    box('guest-desk',cx-side*1.45,z+2.4,1.55,0.65,y,0.76,'wood',1);
    detail(cx-side*1.45,z+2.4,1.6,0.68,y+0.76,0.04,'brass');
    detail(cx-side*1.45,z+2.4,0.35,0.25,y+0.8,0.02,'linen');
    detail(cx,z,5.5,5.5,y+0.014,0.008,'roomRug');
    // Ceiling cornice and horizontal timber trim make each doorway read as a room.
    for(const dz of [-2.83,2.83]) detail(cx,z+dz,5.7,0.13,y+3.35,0.16,'brass');
  };
  // A furnished guest room opens into the hall through a real doorway.
  const room = (side,hallX,z,y,number) => {
    const cx=hallX+side*3;
    if (y>0) box('guest-room-floor',cx,z,6,6,0,y,'floor');
    wall('guest-room-back',hallX+side*6,z,0.35,6,y);
    wall('guest-room-divider',cx,z-3,6,0.35,y);
    wall('guest-room-divider',cx,z+3,6,0.35,y);
    wall('guest-door-lintel',hallX,z,0.35,2.8,y+2.6,1);
    roof(cx,z,6,6,y+3.6);
    furnishings(cx,z,y,side);
    w.addSign(String(number),'GUEST SUITE',v(hallX-side*0.2,y+2.95,z),[1.7,0.42],side>0?-Math.PI/2:Math.PI/2);
    // Stepped jambs, fluted wall sconces and a fan-shaped lintel inlay.
    // All suites share the same instanced brass, opal and lacquer batches.
    const face = hallX-side*.2;
    for (const end of [-1,1]) {
      const edge=z+end*1.5;
      detail(face,edge,.065,.2,y,2.72,'lacquer');
      for (const offset of [-.07,.055]) detail(face-side*.04,edge+offset,.018,.018,y,2.72,'brass');
      const lightZ=z+end*1.96;
      detail(face,lightZ,.07,.29,y+1.15,1.28,'lacquer');
      for(let i=-2;i<=2;i++) {
        const inset=.07*Math.abs(i);
        detail(face-side*.068,lightZ+i*.054,.08,.044,y+1.32+inset,.94-inset*2,'sconce');
        detail(face-side*.11,lightZ+i*.054,.012,.012,y+1.23+inset,1.12-inset*2,'brass');
      }
      for (let i=0;i<6;i++) {
        detail(face,z+end*(.91+i*.119),.036,.062,y+2.74,.62-i*.075,'brass');
      }
    }
    detail(face,z,.08,3.2,y+2.61,.08,'brass');
    detail(face,z,.05,3.25,y+3.45,.036,'sconce');
    nav(hallX+side*2,y,z); nav(hallX-side*0.7,y,z); nav(hallX+side*0.7,y,z);
  };
  // Segment corridor side walls around the room door openings.
  const sideWall = (name,x,zMin,zMax,y,doors=[]) => {
    let start=zMin;
    for (const z of [...doors].sort((a,b)=>a-b)) {
      const end=z-1.4;
      if(end>start) wall(name,x,(start+end)/2,0.35,end-start,y);
      start=z+1.4;
    }
    if(start<zMax) wall(name,x,(start+zMax)/2,0.35,zMax-start,y);
  };

  box('floor',0,0,52,132,-0.5,0.5,'floor');
  // Room 900 starts behind a dogleg vestibule, separated from every guard's sightline.
  wall('starting-suite-west',-4.5,57,0.35,10);
  wall('starting-suite-east',4.5,57,0.35,10);
  wall('starting-suite-south',0,62,9.35,0.35);
  wall('starting-suite-north',-1.9,52,5.2,0.35);
  wall('starting-suite-north',3.9,52,1.2,0.35);
  wall('starting-suite-lintel',2,52,2.6,0.35,2.6,1);
  wall('suite-vestibule-partition',-1.65,54,5.7,0.35);
  roof(0,57,9,10,3.6);
  furnishings(-1,57,0,-1);
  carpet(2.5,57.5,1.2,8.5,0);
  w.addSign('900','GUEST SUITE',v(0.1,2.9,51.78),[1.6,0.42],Math.PI);
  lamp(0,3.25,57);
  // Lacquer backing for the sunrise mural on the partition visible from room 900.
  detail(-1.68,54.2,5.46,.052,.18,3.24,'lacquer');
  for(const side of [-1,1]) {
    detail(-1.68,54.24,5.39,.04,1.78+side*1.52,.028,'brass');
  }
  nav(2,0,52.5); nav(2,0,55); nav(2,0,58);

  roof(0,33,6,38,3.6); roof(3,14,12,8,3.6);
  sideWall('lobby-west-wall',-3,10,52,0,[24,34,44]);
  sideWall('lobby-east-wall',3,18,52,0,[24,34,44]);
  wall('lobby-turn-north',3,10,12,0.35);
  wall('lobby-turn-south',9,18,12,0.35);
  wall('lobby-turn-east',15,14,0.35,8);
  for (const [i,z] of [44,34,24].entries()) {
    room(-1,-3,z,0,901+i*2); room(1,3,z,0,902+i*2);
  }
  carpet(0,33,2.5,38,0); carpet(6,14,12,2.5,0);
  cover('lobby-sight-breaker',-1.2,38,3,0.7,0,2.3);
  cover('lobby-sight-breaker',1.2,28,3,0.7,0,2.3);
  for (const [x,z] of [[-2.1,48],[-2.1,45],[2.1,32],[2.1,23],[-2.1,16],[10,16.6]]) cover('luggage-cart',x,z,1.2,0.85);

  box('east-gallery-floor',12,-14,8,40,0,3,'floor');
  box('banquet-floor',0,-30,32,8,0,3,'floor');
  box('upper-gallery-floor',-12,-51,8,26,0,6,'floor');
  box('upper-stairwell-floor',-12,-34,8,8,0,3,'floor');
  for(let i=0;i<15;i++) {
    const top=(i+1)*0.2, d=8/15;
    box(`hotel-east-step-${i}`,12,14-(i+0.5)*d,4.8,d+0.012,0,top,'concreteLight');
    box(`hotel-upper-step-${i}`,-12,-30-(i+0.5)*d,4.8,d+0.012,3,top,'concreteLight');
    w.addAccent(12,top+0.008,14-i*d,4.5,0.01,0.03,'redSoft');
    w.addAccent(-12,3+top+0.008,-30-i*d,4.5,0.01,0.03,'redSoft');
  }
  wall('east-stair-west',9,10,0.35,8,0,6.6);
  wall('east-stair-east',15,10,0.35,8,0,6.6);
  roof(12,10,6,8,6.6);
  sideWall('east-gallery-west',9,-27,6,3,[0,-12,-24]);
  sideWall('east-gallery-east',15,-33,6,3,[0,-12,-24]);
  for(const [i,z] of [0,-12,-24].entries()) {
    room(-1,9,z,3,907+i*2); room(1,15,z,3,908+i*2);
  }
  roof(12,-13.5,6,39,6.6); roof(3,-30,24,6,6.6);
  wall('banquet-south',-3,-27,24,0.35,3);
  wall('banquet-north',3,-33,24,0.35,3);
  wall('banquet-west',-15,-28.5,0.35,3,3);
  carpet(12,-14,2.5,40,3); carpet(0,-28.5,30,2.5,3);
  cover('east-sight-breaker',10.7,-4,3,0.7,3,2.3);
  cover('east-sight-breaker',13.3,-16,3,0.7,3,2.3);
  cover('banquet-partition',2,-31.5,0.7,3.8,3,2.35);
  for(const [x,z] of [[9.9,3],[14.1,-9],[14.1,-22],[10,-32],[-3,-32],[-8,-32]]) cover('hotel-console',x,z,1.2,0.8,3);

  wall('upper-stair-west',-15,-34,0.35,8,3,6.6);
  wall('upper-stair-east',-9,-36,0.35,4,3,6.6);
  roof(-12,-34,6,8,9.6);
  sideWall('upper-west-wall',-15,-64,-38,6,[-44,-54]);
  sideWall('upper-east-wall',-9,-64,-38,6);
  room(-1,-15,-44,6,913); room(-1,-15,-54,6,914);
  wall('exit-end-wall',-12,-64,6.35,0.35,6);
  roof(-12,-51,6,26,9.6); carpet(-12,-51,2.5,25,6);
  cover('upper-sight-breaker',-13.7,-46,3.4,0.7,6,2.3);
  cover('upper-sight-breaker',-10.3,-55,3.4,0.7,6,2.3);
  for(const [x,z] of [[-14.1,-40],[-9.9,-50],[-14.1,-60]]) cover('luggage-cart',x,z,1.2,0.85,6);
  box('exit-door',-12,-63.72,2.8,0.1,6,2.6,'dark');
  w.addAccent(-12,9.45,-63.57,2.8,0.08,0.04,'exit');
  w.addAccent(-12,6.02,-62.5,2.8,0.025,1.7,'exit');
  w.addSign('SAFE EXIT','REACH THE DOOR',v(-12,9,-63.55),[4.5,1.05]);

  // Lights alternate between lit fixtures and emissive-only fixtures.
  for(const [i,z] of [48,40,32,24,16].entries()) lamp(0,3.25,z,i%2===0);
  for(const [i,z] of [4,-4,-12,-20,-28].entries()) lamp(12,6.25,z,i%2===0);
  lamp(0,6.25,-29); lamp(-12,9.25,-33);
  for(const [i,z] of [-40,-48,-56,-62].entries()) lamp(-12,9.25,z,i%2===0);
  // Every fixture gets a soft additive halo just under it, merged into one mesh,
  // so the lamp reads as a light source instead of a white box. Fog is off for
  // the halo: an additive quad must not fade toward the fog colour.
  {
    const canvas=document.createElement('canvas'); canvas.width=128; canvas.height=64;
    const g=canvas.getContext('2d');
    const falloff=g.createRadialGradient(64,32,0,64,32,64);
    falloff.addColorStop(0,'rgba(255,255,255,1)');
    falloff.addColorStop(0.22,'rgba(255,255,255,0.5)');
    falloff.addColorStop(0.55,'rgba(255,255,255,0.13)');
    falloff.addColorStop(1,'rgba(255,255,255,0)');
    g.fillStyle=falloff; g.fillRect(0,0,128,64);
    const texture=new THREE.CanvasTexture(canvas); texture.colorSpace=THREE.SRGBColorSpace;
    const quads=lamps.map(([x,y,z])=>{ const quad=new THREE.PlaneGeometry(3.6,1.8); quad.rotateX(Math.PI/2); quad.translate(x,y-0.012,z); return quad; });
    const halo=new THREE.Mesh(mergeGeometries(quads),new THREE.MeshBasicMaterial({
      map:texture,color:0xffe6c8,transparent:true,opacity:0.55,blending:THREE.AdditiveBlending,
      depthWrite:false,side:THREE.DoubleSide,toneMapped:false,fog:false }));
    halo.name='hotel-lamp-halo'; halo.renderOrder=1; w.root.add(halo);
  }
  // Slightly stronger fill compensates for the lower lamp intensity.
  w.scene.add(new THREE.HemisphereLight(0xd0dceb,0x303038,2.0));
  w.scene.add(new THREE.AmbientLight(0xd5c9be,1.2));
  w.scene.fog=new THREE.FogExp2(0x15151d,0.012);
  w.scene.background=new THREE.Color(0x15151d);
  w.addSign('HOTEL','09 / GUEST CORRIDORS',v(0,2.5,10.23),[5,1.2]);
  w.addSign('STAIRS','UP / EXIT ROUTE',v(14.78,2.7,14),[3.6,0.9],-Math.PI/2);
  w.addSign('EXIT <','WEST STAIR',v(12,5.5,-32.75),[5,1.2]);
  w.addSign('BANQUET','WEST WING',v(0,5.5,-27.23),[5,1.2],Math.PI);
  w.addSign('STAIRS','UP / SAFE EXIT',v(-14.75,5.6,-28),[3.5,0.9],Math.PI/2);
  for(const z of [48,38,28]) {
    for(const x of [-2.77,2.77]) box('wall-panel',x,z,0.025,3.8,0.3,1.8,'wood');
  }
  grandHotel(w);
  w.route.forEach(p => { if(clearFloorPoint(p)) nav(p.x,p.y,p.z); });
  for(const z of [44,34,24]) nav(0,0,z);
  for(const z of [0,-12,-24]) nav(12,3,z);
  nav(-14,6,-44); nav(-12,6,-44); nav(-14,6,-54);
  for(const [material,transforms] of details) {
    const mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),w.materials[material],transforms.length);
    const matrix=new THREE.Matrix4(), rotation=new THREE.Quaternion();
    transforms.forEach(([x,y,z,sx,sy,sz],i) => mesh.setMatrixAt(i,matrix.compose(v(x,y,z),rotation,v(sx,sy,sz))));
    mesh.name=`hotel-detail-${material}`; mesh.receiveShadow=true; w.root.add(mesh);
  }
  function clearFloorPoint(p) { return !((p.y===0 && p.z<14) || (p.y===3 && p.x===-12 && p.z<-29)); }
}
