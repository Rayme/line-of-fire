import { checkDeathView } from './death-view.js';
import { Album } from '../src/folds.js';
import { endlessRecord } from '../src/mission.js';
import { ShaderLib } from 'three';
// Exercise actual Game, UI, Input and Three transforms without a graphics driver.
// Only platform services (DOM, WebGL, audio, pointer lock) are substituted.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import './stubs.js';

const html = fs.readFileSync('src/index.html','utf8');
const canvas = document.createElement('canvas');
class Element extends EventTarget {
  constructor() {
    super();
    this.children=[];
    this.dataset={};
    this.style={setProperty(){}};
    const classes=new Set();
    this.classList={
      add:(...names)=>names.forEach(n=>classes.add(n)),
      remove:(...names)=>names.forEach(n=>classes.delete(n)),
      toggle:(name,state)=>state?classes.add(name):classes.delete(name),
      contains:n=>classes.has(n)
    };
  }
  get firstElementChild() {return this.children[0];}
  get lastElementChild() {return this.children.at(-1);}
  appendChild(e) {this.children.push(e);e.remove=()=>this.children.splice(this.children.indexOf(e),1);}
  replaceChildren() {this.children=[];}
  querySelector(name) {return document.querySelector(name);}
  querySelectorAll() {return maps;}
  setAttribute(name,value) {this[name]=value;}
  click() {this.dispatchEvent(new Event('click'));}
}
const ids=new Map(Array.from(html.matchAll(/ id="([^"]+)"/g),m=>[m[1],new Element()]));
const maps=Array.from(html.matchAll(/ data-map="([^"]+)"/g),m=>{
  const item=new Element();item.dataset.map=m[1];return item;
});
const get=id=>{assert.ok(ids.has(id),id);return ids.get(id);};
Object.assign(window,{innerWidth:1440,innerHeight:900,devicePixelRatio:1});
Object.assign(document,{
  body:new Element(),getElementById:get,createElement:tag=>tag==='canvas'?canvas:new Element(),
  querySelector:q=>{assert.ok(html.includes(q.split('.').at(-1)),q);return new Element();}
});
for(const id of ['bearings','link-hint']) for(let i=0;i<2;i++) get(id).appendChild(new Element());
const store=new Map();
globalThis.localStorage={getItem:key=>store.get(key),setItem:(key,value)=>store.set(key,value)};
globalThis.requestAnimationFrame=()=>{};
globalThis.setTimeout=()=>0;
get('viewport').requestPointerLock=()=>{};
get('performance').hidden=true;
globalThis.TestRenderer=class {
  shadowMap={};
  info={render:{calls:100}};
  setSize(){}
  setPixelRatio(r){this.ratio=r;}
  getContext(){return {};}
  render(scene){scene.updateMatrixWorld();}
};
await import('../src/main.js');
const g=window.__LOF;
assert.ok(g);
const tick=n=>{for(let i=0;i<n;i++){g.update(1/60);g.input.endFrame();}g.loop();};
const go=(x,y,z)=>g.debugTeleport(x,y,z);
assert.equal(g.world.id,'harbor');
maps[2].click();
assert.equal(g.world.id,'meridian');
// The gallery uses real models but keeps the live mission and camera intact.
const assertBatch=(name)=>{
  const art=g.world.root.getObjectByName(name);
  assert.ok(art && art.children.length<=3,name);
  assert.ok(art.children.some(o=>o.isLineSegments));
  art.traverse(o=>{
    if(!o.geometry) return;
    for(const attr of Object.values(o.geometry.attributes))
      assert.ok(attr.array.every(Number.isFinite),name+' has finite vertex data');
  });
};
assertBatch('celestial-court');
assertBatch('solar-crown');
const worldBefore=g.world, castBefore=g.enemies, poseBefore=g.camera.position.clone();
const viewer=g.showroom;
get('show-models').click();
assert.equal(viewer.open,true);
assert.equal(get('menu').classList.contains('hidden'),true);
for(const id of ['eclipse','warden-mask','valet-mask','oracle-mask','pilot-mask','runner-mask']) {
  g.loop();
  assert.ok(viewer.pivot.getObjectByName(id),id);
  assert.equal(viewer.pivot.children.length,1);
  viewer.pivot.traverse(o=>{
    assert.ok(o.matrixWorld.elements.every(Number.isFinite));
    if(o.geometry) assert.ok(o.geometry.attributes.position.array.every(Number.isFinite));
    if(o.material?.isMeshStandardMaterial) {
      const shader={uniforms:{},vertexShader:ShaderLib.standard.vertexShader,fragmentShader:ShaderLib.standard.fragmentShader};
      o.material.onBeforeCompile(shader);
      assert.equal(shader.uniforms.loom.value.name,'grain-atlas');
      assert.match(shader.fragmentShader,/roughnessFactor/);
      assert.match(shader.vertexShader,/weavePos=position/);
      assert.match(shader.fragmentShader,/totalEmissiveRadiance \+= diffuseColor/);
      assert.ok(Number.isFinite(shader.uniforms.penRim.value));
    }
  });
  get('show-zoom').click();
  g.loop();
  assert.equal(viewer.camera.zoom,2.35);
  get('show-next').click();
}
assert.equal(viewer.index,0);
get('show-prev').click();
assert.equal(viewer.index,5);
for(const name of ['行走','奔跑','站立']) {
  get('show-motion').click();
  assert.ok(get('show-motion').textContent.includes(name));
  const boot=viewer.pivot.getObjectByName('boot');
  let high=0;
  for(let i=0;i<72;i++) {
    viewer.render(g.renderer,1.6,1/60);
    const foot=viewer.pivot.children[0].worldToLocal(boot.getWorldPosition(poseBefore.clone()));
    if(i>(name==='站立'?55:28))high=Math.max(high,foot.y);
  }
  if(name==='奔跑')assert.ok(high>.24);
  else if(name==='行走')assert.ok(high>.11 && high<.2);
  else assert.ok(high<.055);
}
const angle=viewer.yaw;
const drag=(type,x,y)=>get('show-stage').dispatchEvent(Object.assign(new Event(type),{clientX:x,clientY:y}));
drag('pointerdown',0,0);
drag('pointermove',130,54);
drag('pointerup',130,54);
assert.notEqual(viewer.yaw,angle);
assert.equal(viewer.auto,false);
get('show-spin').click();
assert.ok(viewer.auto);
get('show-stage').dispatchEvent(Object.assign(new Event('wheel'),{deltaY:-10000}));
assert.equal(viewer.zoom,3.4);
window.dispatchEvent(Object.assign(new Event('keydown'),{code:'Escape'}));
assert.equal(viewer.open,false);
assert.equal(get('menu').classList.contains('hidden'),false);
assert.equal(g.state,'menu');
assert.ok(g.camera.position.equals(poseBefore));
assert.ok(g.world===worldBefore && g.enemies===castBefore);
console.log('PASS gallery lighting hooks, six models, three poses, drag, zoom, return without map reset');
tick(3);
const f3 = Object.assign(new Event('keydown'), {code:'F3'});
window.dispatchEvent(f3);
assert.equal(get('performance').hidden,false);
g.perfTime = .5;
g.loop();
assert.match(get('performance').textContent,/100 CALLS/);
window.dispatchEvent(f3);
assert.equal(get('performance').hidden,true);
assert.ok(g.enemies.distant.mesh.count<=g.enemies.total*24);
maps[0].click();
assert.equal(g.world.id,'interior');
assertBatch('archive-vault');
get('start-button').click();
g.debugNoAI=true;
tick(2);
g.pauseGame();
get('resume-button').click();
assert.equal(g.state,'playing');
g.debugNeutralizeAll();tick(60);
assert.equal(g.state,'cleared');
get('next-button').click();
assert.equal(g.world.id,'hotel');
assertBatch('grand-hotel');
go(12,3,5);tick(2);
assert.deepEqual(g.checkpoint.completed,[1]);
go(-12,6,-39);tick(2);
assert.deepEqual(g.checkpoint.completed,[1,2]);
go(-12,6,-62);tick(60);
assert.equal(g.state,'cleared');
get('next-button').click();
assert.equal(g.world.id,'meridian');
go(24,6,-34);tick(2);assert.equal(g.state,'playing');
g.enemies.enemies[0].neutralize('body');
go(-25,3,-3);g.input.keys.add('KeyF');tick(125);
assert.deepEqual(g.checkpoint.completed,['A']);
g.debugDamage('head');tick(125);
assert.equal(g.state,'dead');
get('checkpoint-button').click();
assert.equal(g.enemies.remaining,17);
assert.equal(g.stats.kills,1);
assert.equal(g.player.woundLevel,0);
go(25,3,-3);g.input.keys.add('KeyF');tick(125);
go(-24,6,-30);tick(245);
assert.deepEqual(g.mission.completed,['A','B','C']);
go(24,6,-34);tick(60);
assert.equal(g.state,'cleared');
assert.equal(g.ui.endTitle.textContent,'SIGNAL SENT');
assert.equal(store.size,0);
get('restart-button').click();tick(2);
assert.equal(g.checkpoint,null);
assert.equal(g.enemies.remaining,18);
assert.equal(g.mission.completed.length,0);
g.debugNoAI=false;
for(let i=0;i<120;i++)g.adaptResolution(.035);
assert.ok(g.renderer.ratio<1);
g.pauseGame();get('pause-menu-button').click();
get('start-button').click();
g.debugNoAI = false;
for(const [x,y,z,duration] of [[25,3,-3,2],[-25,3,-3,2],[-24,6,-30,4]]) {
  go(x,y,z);g.input.keys.add('KeyF');g.updateMission(duration);
}
go(24,6,-34);assert.ok(g.checkObjective());tick(65);
assert.equal(store.get('lof.badges.v1.meridian'),'6');
get('end-menu-button').click();tick(1);
assert.equal(g.state,'menu');
console.log('PASS chapter selection, pause, next, hotel saves, relay retry, extraction, restart, auto resolution');
maps[3].click();get('start-button').click();g.debugNoAI=true;
go(-6,0,29);
g.input.pressed.add('KeyV');tick(3);
const shoulder=g.shoulder;
assert.ok(shoulder.enabled && shoulder.runner.visual.visible && g.player.weapon.visible);
assert.ok(shoulder.camera.position.z>g.camera.position.z+1);
g.input.pressed.add('KeyX');
for(let i=0;i<36;i++) {
  g.update(1/60);g.input.endFrame();shoulder.render(g,1/60);
}
assert.equal(shoulder.side,-1);
assert.ok(shoulder.camera.position.x<g.camera.position.x);
g.input.mouse[2]=true;tick(9);
assert.ok(!shoulder.runner.visual.visible);
g.input.mouse[2]=false;tick(30);
g.player.ammo=4;
g.input.pressed.add('KeyR');
const stages=new Set();
for(let i=0;i<140;i++){
  g.update(1/60);g.input.endFrame();shoulder.render(g,1/60);
  const actor=shoulder.runner;
  assert.ok(actor.visual.visible,'shoulder view during reload '+i);
  if(i===34){
    const frozen=g.player.reloadTimer;
    g.pauseGame();
    tick(5);
    assert.equal(g.player.reloadTimer,frozen);
    assert.ok(actor.visual.visible);
    get('resume-button').click();
  }
  if(actor.outgoing.visible)stages.add('drop');
  if(actor.incoming.visible)stages.add('fresh');
  if(!g.player.reloading)break;
}
assert.equal(stages.size,2);
assert.ok(shoulder.runner.gun.userData.magazine.visible);
assert.ok(!shoulder.runner.outgoing.visible && !shoulder.runner.incoming.visible);
assert.equal(g.player.ammo,g.player.magSize);
console.log('PASS continuous third person reload, pause, both stages and return');
// Exercise a full compression and recovery, with the feet at floor level.
const courier=shoulder.runner;
g.input.keys.add('KeyC');
for(let i=0;i<60;i++){g.update(1/60);shoulder.render(g,1/60);}
assert.ok(courier.crouchT>.94 && courier.pelvis.position.y<-.43);
assert.ok(Math.abs(courier.headVisual.getWorldPosition(courier.position.clone()).y-g.player.eyeCrouch)<.04);
for(const leg of courier.legs){
  const boot=leg.shoe.getWorldPosition(leg.hip.position.clone());
  assert.ok(Math.abs(boot.y-.05)<.01);
}
g.input.clear();
for(let i=0;i<60;i++){g.update(1/60);shoulder.render(g,1/60);}
assert.ok(courier.crouchT<.04 && courier.pelvis.position.y>-.1);
console.log('PASS seated crouch, planted boots and rise');
g.input.keys.add('KeyW');g.input.keys.add('ShiftLeft');
const heels=[0,0], contacts=[];
const oldStep=g.audio.footstep;
g.audio.footstep=(_,pan)=>contacts.push(Math.sign(pan));
let flights=0, plants=0;
const last=[null,null];
for(let frame=0;frame<50;frame++){
  const heard=contacts.length;
  g.update(1/60);shoulder.render(g,1/60);
  if(contacts.length>heard) {
    const side=contacts.at(-1);
    assert.equal(side,g.player.stride.side);
    assert.ok(courier.gait.feet.find(f=>f.side===side).planted,'sound lands on the support foot');
  }
  if(courier.gait.feet.every(f=>!f.planted))flights++;
  const hand=courier.arms[1].wrist.getWorldPosition(courier.position.clone());
  assert.ok(hand.distanceTo(courier.gun.localToWorld(courier.gun.userData.grips[1].clone()))<1e-5);
  for(const [i,leg] of courier.legs.entries()){
    const boot=leg.shoe.getWorldPosition(courier.position.clone());
    assert.ok(boot.y>.042 && boot.y<.39);
    heels[i]=Math.max(heels[i],boot.y);
    const sole=courier.gait.feet[i];
    const flat=frame>12 && sole.planted && Math.abs(sole.roll)<.0001;
    if(flat && last[i]) {
      assert.ok(boot.distanceTo(last[i])<.001,'flat sprint contact must not slide');
      plants++;
    }
    last[i]=flat?boot:null;
  }
}
g.audio.footstep=oldStep;
assert.ok(contacts.length>=3 && contacts.every((s,i)=>!i || s===-contacts[i-1]));
assert.ok(flights>8 && plants>=2,'a sprint has flight and planted intervals');
assert.ok(courier.gait.run>.95 && heels.every(y=>y>.23));
g.input.clear();
g.input.pressed.add('Space');
let jumped=false,landed=false;
for(let frame=0;frame<70;frame++){
  g.update(1/60);g.input.endFrame();shoulder.render(g,1/60);
  jumped ||= !g.player.grounded;
  landed ||= jumped && g.player.grounded && g.player.landingDip<-.015;
}
assert.ok(jumped && landed && courier.shadow.visible);
console.log('PASS alternating sprint heels, jump and landing');
assert.ok(shoulder.runner.visual.visible);
go(0,0,29.22);tick(3);
assert.ok(!shoulder.runner.visual.visible);
go(-6,0,29);g.input.keys.add('KeyF');tick(3);
assert.equal(g.checkpoint.completed.length,1);
g.input.clear();
g.debugDamage('head');tick(125);
get('checkpoint-button').click();
assert.ok(g.mission.convoy.position.equals(g.checkpoint.position));
g.debugNoAI=true;
for(let i=0;i<950 && !g.mission.convoy.done;i++){
  const p=g.mission.convoy.position;
  go(p.x,0,p.z);g.updateMission(.08);
}
assert.ok(g.mission.convoy.done);
go(0,0,-36);tick(62);
assert.equal(g.ui.endTitle.textContent,'ALL ABOARD');
get('end-menu-button').click();tick(1);
assert.ok(!shoulder.runner.visual.visible);
console.log('PASS harbor escort / retry / ferry, shoulder swap, close wall and ADS fallback');
for(const [id,n] of [['motion',0],['sensitivity',145]]) {
  get(id).value=String(n);
  get(id).dispatchEvent(new Event('input'));
  get(id).dispatchEvent(new Event('change'));
  assert.equal(g.player[id],n/100);
  assert.equal(store.get('lof.controls.'+id),String(n));
}
console.log('PASS control adjustments and saved zero motion');

get('start-button').click();
g.debugNoAI=false;
const folds=g.world.folds;
assert.equal(get('trim').children.filter(c=>c.disabled).length,5);
for(const [i,item] of folds.items.entries()){
  g.debugTeleport(...item.root.position.toArray());
  g.update(1/60);
  assert.ok(!item.root.visible);
  assert.equal(g.album.masks.harbor,(1<<(i+1))-1);
  assert.equal(new Album().masks.harbor,g.album.masks.harbor);
  if(!i){
    g.startGame();
    assert.ok(!item.root.visible,'replay keeps collected birds');
  }
}
assert.equal(new Album().trim,'harbor');
assert.equal(get('trim').children.filter(c=>c.disabled).length,4);
assert.equal(g.shoulder.tint,0x64ff9f);
get('trim').value='default';
get('trim').dispatchEvent(new Event('change'));
assert.equal(new Album().trim,'default');
assert.equal(g.shoulder.tint,0x69dedf);
g.changeMap('interior');
assert.ok(g.world.folds.items.every(i=>i.root.visible));
g.changeMap('harbor');
assert.ok(g.world.folds.items.every(i=>!i.root.visible));
console.log('PASS optional birds persist on replay, unlock matching trim and stay separate by chapter');

// ---- The Pit: endless reinforcements, death-only report and records ----
assert.equal(maps.length,5);
maps[4].click();
assert.equal(g.world.id,'endless');
assert.equal(g.world.objective,'endless');
assert.equal(g.world.enemySpecs.length,3);
assert.equal(get('case-mode').textContent,'生存   /   无尽守卫');
assert.equal(get('record').textContent,'最佳战绩   —');
assert.equal(get('exit-guidance').textContent,'守卫持续涌入 · 倒下时结算');
assert.equal(get('trim').children.filter(c=>c.disabled).length,4);

get('start-button').click();
g.debugNoAI=true;
tick(2);
assert.equal(g.state,'playing');
assert.equal(g.world.id,'endless');
assert.equal(g.enemies.remaining,3);
assert.equal(g.endless.debugState.alive,3);
assert.equal(g.endless.debugState.cap,4);
assert.equal(g.endless.debugState.spawned,0);
assert.deepEqual(g.mission.completed,[]);

// A wipe is not a victory; the director refills the arena.
g.debugNeutralizeAll();
assert.equal(g.stats.kills,3);
assert.equal(g.enemies.remaining,0);
tick(30);
assert.equal(g.state,'playing');
let refill=0;
while(g.enemies.remaining<4 && refill++<900) g.endless.update(1/60);
assert.ok(refill<900,'director refilled the quiet pit');
assert.equal(g.enemies.remaining,4);
assert.equal(g.enemies.neutralizedCount,3);
assert.equal(g.endless.debugState.spawned,4);
const extra=g.enemies.enemies.filter(e=>!['E-01','E-02','E-03'].includes(e.id));
assert.equal(extra.length,4);
assert.deepEqual(extra.map(e=>e.id),['E-04','E-05','E-06','E-07']);
const firstSpawn=extra[0];
assert.equal(firstSpawn.name,'PIT 04');
const point=g.world.spawnPoints.find(s=>Math.abs(s.x-firstSpawn.position.x)<1e-6&&Math.abs(s.z-firstSpawn.position.z)<1e-6);
assert.ok(point,'spawned guard stands at a declared spawn point');
assert.ok(Math.hypot(firstSpawn.position.x-g.player.position.x,firstSpawn.position.z-g.player.position.z)>=6);
assert.equal(firstSpawn.floor,0);
assert.deepEqual(firstSpawn.zone,g.world.arenaZone);
assert.ok(g.enemies.enemies.filter(e=>!e.neutralized).every(e=>e.alerted),'reinforcements are sent toward the player');

// Kill the refill, let it refill again, and push into the next wave.
g.debugNeutralizeAll();
assert.equal(g.stats.kills,7);
refill=0;
while(g.enemies.remaining<4 && refill++<1200) g.endless.update(1/60);
assert.equal(g.enemies.remaining,4);
g.debugNeutralizeAll();
assert.equal(g.stats.kills,11);
assert.equal(g.endless.debugState.cap,5);
refill=0;
while(g.enemies.remaining<1 && refill++<300) g.endless.update(1/60);
const victim=g.enemies.enemies.find(e=>!e.neutralized);
assert.ok(victim);
victim.neutralize('head');
assert.equal(g.stats.kills,12);
assert.equal(g.enemies.remaining,0);
tick(10);
assert.equal(g.state,'playing');

// Corpses retire after ~3.5 s without touching the kill counters; the next
// refill then begins again from the top of the wave cap.
assert.ok(g.enemies.enemies.some(e=>e.neutralized));
for(let i=0;i<300;i++) g.endless.update(1/60);
assert.ok(g.enemies.enemies.every(e=>!e.neutralized),'corpses are retired');
assert.equal(g.stats.kills,12);
assert.equal(g.enemies.neutralizedCount,12);
assert.ok(g.enemies.remaining>=1);
assert.ok(g.enemies.remaining<=5);

// Death is the only end: survival time, kills and bests are recorded.
g.debugNoAI=false;
g.runTime=61;
g.debugDamage('head');
assert.equal(g.state,'dying');
tick(125);
assert.equal(g.state,'dead');
assert.equal(g.ui.endKicker.textContent,'SURVIVAL REPORT // TERMINATED');
assert.equal(g.ui.endTitle.textContent,'SURVIVAL ENDED');
assert.match(g.ui.endCopy.textContent,/你击倒 12 名守卫，存活 01:01。/);
assert.match(g.ui.endCopy.textContent,/个人最佳：击杀 12 · 存活 01:01。/);
assert.match(g.ui.endCopy.textContent,/新纪录/);
assert.equal(get('stat-kills').textContent,'12');
assert.equal(get('stat-time').textContent,'01:01');
assert.ok(get('checkpoint-button').classList.contains('hidden'));
assert.ok(get('next-button').classList.contains('hidden'));
assert.deepEqual(JSON.parse(store.get('lof.endless.v1')),{kills:12,time:61,runs:1});
assert.equal(store.get('lof.badges.v1.endless'),'3');

// The next run is a setback: records survive, runs grows, bests do not move.
get('end-menu-button').click();
tick(1);
assert.equal(g.state,'menu');
assert.equal(get('record').textContent,'最佳战绩   击杀 12 · 存活 01:01');
assert.deepEqual(get('challenges').children.map(c=>c.textContent),['◆ 十连斩','◆ 撑过一分钟','◇ 爆头八次']);
get('start-button').click();
g.debugNoAI=true;
tick(2);
assert.equal(g.stats.kills,0);
assert.equal(g.enemies.remaining,3);
g.debugNeutralizeAll();
g.debugNoAI=false;
g.runTime=10;
g.debugDamage('head');
tick(125);
assert.equal(g.state,'dead');
assert.deepEqual(JSON.parse(store.get('lof.endless.v1')),{kills:12,time:61,runs:2});
assert.equal(store.get('lof.badges.v1.endless'),'3');
assert.equal(g.ui.endCopy.textContent.includes('新纪录'),false);

// Replaying from the death screen resets the run, not the records.
get('restart-button').click();
tick(2);
assert.equal(g.state,'playing');
assert.equal(g.stats.kills,0);
assert.equal(g.enemies.remaining,3);
assert.equal(g.checkpoint,null);
assert.equal(g.assisted,false);
assert.equal(g.endless.debugState.cap,4);

// The Pit doubles the player's torso-hit limit; a headshot still ends any run.
g.debugNoAI=true;
for(let i=0;i<5;i++){ g.debugDamage('body'); assert.equal(g.player.dead,false); }
assert.equal(g.player.woundLevel,2);
assert.equal(g.player.bodyHits,5);
assert.equal(g.state,'playing');
g.debugDamage('body');
assert.equal(g.player.dead,true);
assert.equal(g.player.deathCause,'body');
assert.equal(g.state,'dying');

// With localStorage unavailable the page keeps the best in memory.
const savedStorage=globalThis.localStorage;
globalThis.localStorage={getItem(){throw new Error('blocked');},setItem(){throw new Error('blocked');}};
try{
  assert.equal(endlessRecord().kills,12);
  const merged=endlessRecord({kills:15,time:20});
  assert.equal(merged.kills,15);
  assert.equal(merged.time,61);
  assert.deepEqual(merged.newBest,{kills:true,time:false});
  assert.equal(endlessRecord().kills,15);
} finally {
  globalThis.localStorage=savedStorage;
}
console.log('PASS endless arena refills, retires corpses, ends only on death and records survival time + kills');

// Read the actual red line endpoint and step aside after the second shot.
g.debugStart();
const director=g.endless;
assert.equal(director.tryBurst(),true);
assert.equal(director.tryBurst(),false);
for(let i=0;i<4;i++)g.debugDamage('body');
const wait=seconds=>{for(let i=0;i<seconds*60;i++)director.update(1/60);};
wait(4.9);assert.equal(g.player.bodyHits,4);
g.debugDamage('body');wait(4.9);assert.equal(g.player.bodyHits,5);
wait(.2);assert.equal(g.player.bodyHits,4);
wait(3);assert.equal(g.player.woundLevel,1);
wait(12);assert.equal(g.player.bodyHits,0);assert.equal(g.ui.currentCondition,0);
assert.equal(g.player.woundLevel,0);
assert.equal(g.player.wounded,true);
assert.equal(director.tryBurst(),true);
const guard=g.enemies.enemies[0];
const hidden=director.pickSpawnPoint();
assert.ok(hidden && hidden.score>0);
const target=g.player.position.clone().set(hidden.point.x,1.8,hidden.point.z);
assert.ok(!g.world.lineOfSight(g.player.getEyePosition(),target));
assert.ok(target.distanceTo(g.player.getEyePosition())>=11);
const real=g.world.lineOfSight;
g.world.lineOfSight=()=>true;
assert.equal(director.pickSpawnPoint(),null);
g.world.lineOfSight=real;
// Isolate a live burst from steering and other actors, keeping the real fire path.
guard.position.copy(g.player.position);guard.position.z-=2.5;guard.yaw=Math.PI;
guard.root.position.copy(guard.position);guard.root.rotation.y=guard.yaw;
guard.alerted=true;guard.visiblePlayer=true;guard.weaponRaise=1;guard.state='burst';
guard.staggerTimer=guard.shotTimer=0;guard.burstQueue=['body','head'];
guard.updateMovement=()=>{};guard.callbacks={...guard.callbacks,onEnemyFire:()=>{}};
guard.update(1/60,g.enemies);
assert.equal(guard.aimTargetPart,'head');assert.ok(guard.shotTimer>=.75);
const mark=guard.getAimPoint('head').clone();
g.player.position.x+=1;guard.rememberPlayer();
assert.ok(guard.getAimPoint('head').equals(mark));assert.ok(!guard.lastKnownHead.equals(mark));
console.log('PASS Pit recovery, burst spacing, screened reinforcements and dodgeable high shot');
checkDeathView(g);
