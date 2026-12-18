import { Vector3, Group } from 'three';
import { Etching, TAU } from './engraving.js';

// Each chapter owns three independent bits. Spots are on the walkable floor,
// away from the required objective markers, with one clue per missing bird.
export const collection={
  interior:{name:'绯电',color:0xff5269,spots:[
    [-17,0,3,'西侧档案室的长桌旁'],[14,3,-10,'东梯尽头的栏杆旁'],[18,6,-18,'最高层步道的东南角']
  ]},
  hotel:{name:'鎏金',color:0xffc058,spots:[
    [-5,0,44,'901 号房'],[17,3,-12,'910 号房'],[-17,6,-54,'914 号房']
  ]},
  meridian:{name:'星芒',color:0xc890ff,spots:[
    [-20,0,26,'下层西侧的立柱外'],[27,3,3,'东翼平台的南端'],[-14,6,-23,'穹顶西廊的栏杆边']
  ]},
  harbor:{name:'潮绿',color:0x64ff9f,spots:[
    [-16,0,23,'西岸，第一台吊机以南'],[16,0,1,'东岸，货轮正对的路灯旁'],[-14,0,-34,'渡轮西边的岸角']
  ]},
  endless:{name:'余烬',color:0xff8a4d,spots:[
    [-12.6,0,3.6,'西闸门内侧，风箱屏风后面'],[10.6,0,-11.4,'东北角，熔炉烟囱旁的墙角'],[6.2,0,10.6,'东南角，南闸门与熔炉之间']
  ]}
};
const original={name:'冰蓝',color:0x69dedf};
const key='lof.folds.v1.';
const read=id=>{try{return localStorage.getItem(key+id);}catch{return null;}};
const write=(id,n)=>{try{localStorage.setItem(key+id,String(n));}catch{/* session only */}};

function fold(parent) {
  const bird=new Group();
  parent.add(bird);
  const body=new Etching(),wings=[];
  const tail=[0,.16,.31], neck=[0,.235,-.212], beak=[0,.179,-.31], back=[0,.091,.019];
  for(const s of [-1,1]){
    const front=[.049*s,-.017,-.107], base=[.053*s,-.05,.079];
    body.face([front,base,back],0xffb459,0xffe7ad,true);
    body.face([front,neck,back],0xffd57c,0xffedae,true);
    body.face([base,back,tail],0xffebaa,0xffbf66,true);
    body.face([neck,[s*.022,.182,-.193],beak],0xff7841,null,true);
    const paper=new Etching(),tip=[s*.438,.159,.121],fold=[s*.198,.051,.056];
    paper.face([back,front,tip],0xfff3c0,0xffd482,true);
    paper.face([front,fold,tip],0xffae50,0xffdba0,true);
    paper.face([base,front,fold],0xd86f32,0xffcf75,true);
    paper.face([base,fold,tip],0xffcd75,null,true);
    wings.push(paper.mount(bird,'fold-wing',{opacity:.9}));
  }
  body.mount(bird,'fold');
  const pen=new Etching();
  for(let j=0;j<3;j++){
    const path=[];
    for(let i=0;i<=14;i++){
      const a=TAU*(j/3+i/54);
      path.push([Math.cos(a)*.44,.024,Math.sin(a)*.44]);
    }
    pen.line(path,0xffc164);
  }
  pen.mount(parent,'fold-perch',{opacity:.85});
  return {bird,wings};
}

export class Folds {
  constructor(world){
    this.id=world.id;
    this.items=collection[this.id].spots.map(([x,y,z,clue],i)=>{
      const root=new Group();
      root.position.set(x,y,z);
      world.root.add(root);
      return {root,clue,bit:1<<i,...fold(root)};
    });
    this.animate(0);
  }
  animate(t){
    for(const {root,bird,wings,bit} of this.items)if(root.visible){
      const phase=bit+t*2.3;
      bird.position.y=1.04+.066*Math.sin(phase);
      bird.rotation.y=t*.69+bit;
      const spread=.14+.23*Math.sin(phase*1.3);
      wings[0].rotation.z=-spread; wings[1].rotation.z=spread;
    }
  }
  nearby(world,p){
    for(const item of this.items){
      const spot=item.root.position;
      if(!item.root.visible || Math.abs(p.y-spot.y)>.65 || p.distanceToSquared(spot)>1.34**2)continue;
      const a=new Vector3(p.x,p.y+.85,p.z),b=new Vector3(spot.x,spot.y+1,spot.z);
      if(world.lineOfSight(a,b))return item;
    }
  }
}

export class Album {
  constructor(){
    this.masks={};
    for(const id in collection)this.masks[id]=Number(read(id))&7;
    const saved=read('trim');
    this.trim=this.masks[saved]===7?saved:'default';
  }
  options(){
    return Object.entries({default:original,...collection}).map(([id,{name}])=>({
      id,name,locked:id!=='default' && this.masks[id]!==7
    }));
  }
  wear(id,game){
    if(id!=='default' && this.masks[id]!==7)return;
    if(id!==this.trim)write('trim',id);
    this.trim=id;
    const {color}=id==='default'?original:collection[id];
    game.shoulder.tint=color;
    for(const side of ['left','right']){
      const hand=game.player.weapon.getObjectByName(side+'-hand');
      hand.traverse(c=>{if(c.material?.isMeshBasicMaterial)c.material.color.setHex(color);});
    }
  }
  sync(game){
    const {id,items}=game.world.folds;
    const mask=this.masks[id];
    for(const item of items)item.root.visible=!(mask&item.bit);
    const missing=items.filter(i=>i.root.visible);
    game.ui.setFolds(this.options(),this.trim,collection[id].name,3-missing.length,missing[0]?.clue);
    this.wear(this.trim,game);
  }
  update(game){
    const w=game.world,id=w.id;
    if(this.masks[id]===7)return;
    const item=w.folds.nearby(w,game.player.position);
    if(!item)return;
    this.masks[id]|=item.bit;
    write(id,this.masks[id]);
    const full=this.masks[id]===7;
    if(full)this.wear(id,game);
    this.sync(game);
    const n=w.folds.items.filter(i=>!i.root.visible).length;
    game.ui.toast(full?'纸鹤集齐  ·  已换上「'+collection[id].name+'」绣线':'拾获纸鹤  ·  '+n+' / 3',2300);
    for(const [i,freq] of (full?[659,880,988,1319]:[880,1319]).entries()){
      game.audio.tone({freq,dur:.46,when:i*.084,vol:.047,type:'sine',send:.34});
    }
  }
}
