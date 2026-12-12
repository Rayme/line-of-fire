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
for(const id of ['eclipse','warden-mask','valet-mask','oracle-mask']) {
  g.loop();
  assert.ok(viewer.pivot.getObjectByName(id),id);
  assert.equal(viewer.pivot.children.length,1);
  viewer.pivot.traverse(o=>{
    assert.ok(o.matrixWorld.elements.every(Number.isFinite));
    if(o.geometry) assert.ok(o.geometry.attributes.position.array.every(Number.isFinite));
    if(o.material?.isMeshStandardMaterial) {
      const shader={uniforms:{},fragmentShader:ShaderLib.standard.fragmentShader};
      o.material.onBeforeCompile(shader);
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
assert.equal(viewer.index,3);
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
console.log('PASS gallery lighting hooks, four models, drag, scale, spin, return without map reset');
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
