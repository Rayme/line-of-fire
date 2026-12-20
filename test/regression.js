import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Mission } from '../src/mission.js';
import { World } from '../src/world.js';
import { Player } from '../src/player.js';
import { Input } from '../src/input.js';
import { Enemy, EnemyManager } from '../src/enemies.js';
import { findCover, clearPosition, clearRoute } from '../src/tactics.js';
import { facingRight, peekOffset } from '../src/peek.js';
import { weaponBlocked, viewmodelVolumes, sidearmVolumes } from '../src/weapon-collision.js';
import { Effects } from '../src/effects.js';
import { AudioEngine } from '../src/audio.js';
import { MUSIC, Music } from '../src/music.js';

import { silent } from './stubs.js';
const noop = () => {};
const scene = new THREE.Scene();
const world = new World(scene, 'interior');
const input = new Input();
const player = new Player({ scene, world, input, camera: new THREE.PerspectiveCamera(78, 16 / 9, 0.03, 180),
  audio: silent, effects: silent, ui: silent,
  callbacks: new Proxy({}, { get: (_, key) => key === 'getEnemyHitMeshes' ? () => [] : noop }),
});
const shots = [];
const manager = new EnemyManager({ scene, world, player, callbacks: {
  onEnemyFire: (enemy, shot) => shots.push(shot), onAlert: noop, onNeutralized: noop, onGlobalAlert: noop,
} });
const v = (x, y, z) => new THREE.Vector3(x, y, z);
scene.updateMatrixWorld(true);
let count = 0;
function check(name, fn) { fn(); count++; console.log(`PASS ${name}`); }
function tick(frames = 1) {
  for (let i = 0; i < frames; i++) { player.update(1 / 120); input.endFrame(); }
}
function reset(x, y, z) { input.clear(); player.reset(v(x, y, z)); }
function walkTo(x, z) {
  for (let i = 0; i < 2400; i++) {
    const dx = x - player.position.x, dz = z - player.position.z;
    if (Math.hypot(dx, dz) < 0.07) { input.clear(); player.velocity.set(0, 0, 0); return; }
    player.yaw = Math.atan2(-dx, -dz);
    input.keys.add('KeyW'); tick();
  }
  assert.fail(`route blocked at ${player.position.toArray()} toward ${x},${z}`);
}

check('reload shows both props in sequence and issues each cue once',()=>{
  const cues=[], audio=player.audio;
  const pose=player.weapon.userData.reload;
  const onScreen=(mesh,point)=>{
    player.camera.updateMatrixWorld(true);
    const p=mesh.localToWorld(point).project(player.camera);
    assert.ok(mesh.visible && Math.max(Math.abs(p.x),Math.abs(p.y),Math.abs(p.z))<1,p.toArray().join(','));
  };
  try {
    player.audio=new Proxy({reload:cue=>cues.push(cue)}, {get:(o,k)=>o[k]||noop});
    reset(0,0,20);
    player.ammo=5; player.startReload(); tick(50);
    assert.deepEqual(cues,['start','drop']);
    assert.ok(pose.active && pose.old.position.y<-.2 && !pose.fresh.visible);
    onScreen(pose.old,v(0,-.15,.07));
    tick(39);
    assert.ok(!pose.old.visible && pose.fresh.position.y<-.2);
    onScreen(pose.fresh,v(0,-.15,.07));
    onScreen(pose.hand,v(-.06,-.09,.02));
    tick(30);
    assert.deepEqual(cues,['start','drop','seat']);
    assert.ok(pose.fresh.position.length()<.001 && player.reloading && player.ammo===5);
    tick(35);
    assert.deepEqual(cues,['start','drop','seat','return']);
    assert.ok(!pose.active && !pose.fresh.visible && pose.old.visible && !pose.hand.position.length());
    assert.equal(player.ammo,12);
  } finally {player.audio=audio; reset(0,0,20);}
});
check('interrupted reload cannot leave a prop or displaced hand on retry',()=>{
  player.ammo=2; player.startReload(); tick(90);
  const pose=player.weapon.userData.reload;
  assert.ok(pose.active && pose.fresh.visible);
  player.die('body');
  assert.ok(!pose.active && !pose.fresh.visible && !player.reloading && player.ammo===2);
  reset(0,0,20);
  assert.ok(pose.old.visible && !pose.old.position.length() && !pose.hand.position.length());
});
check('all seven spawns are supported, clear of solids, and hidden from reception', () => {
  for (const enemy of manager.enemies) {
    assert.equal(world.walkableTop(enemy.position.x, enemy.position.z, 0.3, enemy.floor + 0.01), enemy.floor);
    const before = enemy.position.clone();
    world.moveHorizontal(enemy.position, 0, 0, enemy.radius, enemy.height, enemy.floor, 0);
    assert.ok(before.distanceTo(enemy.position) < 0.001, enemy.id);
    assert.equal(world.lineOfSight(world.spawn.clone().add(v(0, 1.66, 0)), enemy.getHeadSphere().center), false, enemy.id);
  }
});
check('reception connects to both side rooms and the stair hall', () => {
  reset(0, 0, 20); walkTo(0, 16); walkTo(0, 11); walkTo(3.6, 11); walkTo(3.6, 4);
  walkTo(7, 4); walkTo(7, 8); walkTo(7, 4); walkTo(3.6, 4); walkTo(3.6, 0);
  walkTo(-3.6, 0); walkTo(-3.6, 4); walkTo(-7, 4); walkTo(-7, 8);
  walkTo(-7, 4); walkTo(-3.6, 4); walkTo(-3.6, 0); walkTo(0, 0);
});
check('central stairs ascend and descend without jumping', () => {
  reset(0, 0, -6); walkTo(0, -18); assert.ok(Math.abs(player.position.y - 3) < 0.01);
  walkTo(0, -6); assert.ok(Math.abs(player.position.y) < 0.01);
});
check('offset rear-room doors reconnect to the central hall', () => {
  reset(-7, 0, 4); walkTo(-7, 0); walkTo(-14, 0); walkTo(-14, -4);
  walkTo(-11, -4); walkTo(-11, -9); walkTo(-7, -9); walkTo(-7, -8); walkTo(-3.6, -8);
  reset(11, 0, 3); walkTo(11, -4); walkTo(11, -8); walkTo(7, -8); walkTo(3.6, -8);
});
check('east stairs and their lintel are traversable both ways', () => {
  reset(16, 0, 3); walkTo(16, -8); assert.ok(Math.abs(player.position.y - 3) < 0.01);
  walkTo(16, 3); assert.ok(Math.abs(player.position.y) < 0.01);
});
check('north gallery connects to the 6 m catwalk and back', () => {
  reset(0, 3, -18); walkTo(2.7, -18); walkTo(2.7, -20); walkTo(14, -20);
  assert.ok(Math.abs(player.position.y - 6) < 0.01);
  walkTo(2.7, -20); assert.ok(Math.abs(player.position.y - 3) < 0.01);
  walkTo(0, -20); walkTo(-12, -20);
});
check('east gallery connects under the upper deck to the north gallery', () => {
  reset(16, 3, -10); walkTo(16, -18); walkTo(10, -18); walkTo(0, -18);
  assert.ok(Math.abs(player.position.y - 3) < 0.01);
});
check('cover corner slides without the old sideways snap and releases cleanly', () => {
  const isolated = Object.create(World.prototype);
  isolated.colliders = [{ minX: -3, maxX: 3, minY: 0, maxY: 2, minZ: -0.5, maxZ: 0.5 }];
  const p = v(3.2, 0, -0.9);
  let previous = p.clone();
  for (let i = 0; i < 100; i++) {
    isolated.moveHorizontal(p, 0.015, 0.03, 0.34, 1.8, 0, 0.44);
    assert.ok(p.distanceTo(previous) < 0.065, `corner snap ${p.distanceTo(previous)}`);
    previous.copy(p);
  }
  assert.ok(p.z > 1.5);
  const flat = v(0, 0, -0.84001);
  for (let i = 0; i < 150; i++) isolated.moveHorizontal(flat, 0.04, 0.02, 0.34, 1.8, 0, 0.44);
  assert.ok(flat.x > 5.8 && flat.z > 0);
  isolated.moveHorizontal(flat, 0, -1, 0.34, 1.8, 0, 0.44);
  assert.ok(Number.isFinite(flat.z));
});
check('thin walls block fast movement; an initial overlap has a local exit', () => {
  const isolated = Object.create(World.prototype);
  isolated.colliders = [{ minX: 0, maxX: 0.1, minY: 0, maxY: 3, minZ: -2, maxZ: 2 }];
  const p = v(-2, 0, 0); isolated.moveHorizontal(p, 5, 0, 0.34, 1.8, 0, 0.44);
  assert.ok(p.x <= -0.34);
  p.set(0.04, 0, 0); isolated.moveHorizontal(p, 0, 0, 0.34, 1.8, 0, 0.44);
  assert.ok(p.x < 0 && p.x > -0.35);
});
check('menu / unlocked clicks cannot become gameplay trigger presses', () => {
  input.clear();
  const click = () => { const event = new Event('mousedown'); event.button = 0; document.dispatchEvent(event); };
  input.enabled = true; input.locked = false; click(); assert.equal(input.mousePressed[0], false);
  input.enabled = false; input.locked = true; click(); assert.equal(input.mousePressed[0], false);
  input.enabled = true; click(); assert.equal(input.consumeMouse(0), true);
  input.locked = false; input.clear();
});
check('one press fires once, holding never repeats, cooldown rejects fast clicks', () => {
  reset(0, 0, 20); input.mouse[0] = true; input.mousePressed[0] = true; tick(240);
  assert.equal(player.ammo, 11);
  input.mousePressed[0] = true; tick(); assert.equal(player.ammo, 10);
  input.mousePressed[0] = true; tick(30); assert.equal(player.ammo, 10);
  input.mousePressed[0] = true; tick(); assert.equal(player.ammo, 9);
  player.startReload(); tick(180); assert.equal(player.ammo, 12);
  tick(180); assert.equal(player.ammo, 12);
});
check('head/body damage rules are preserved for player and enemies', () => {
  reset(0, 0, 20); player.takeDamage('body'); player.takeDamage('body');
  assert.equal(player.woundLevel, 2); assert.equal(player.dead, false);
  player.takeDamage('body'); assert.equal(player.dead, true);
  reset(0, 0, 20); player.takeDamage('head'); assert.equal(player.dead, true);
  const [a, b] = manager.enemies;
  a.takeBullet('head', v(0, 0, -1)); assert.equal(a.dead, true);
  b.takeBullet('body', v(0, 0, -1)); assert.equal(b.neutralized, false); assert.ok(b.staggerTimer > 0);
  b.takeBullet('body', v(0, 0, -1)); assert.equal(b.neutralized, false);
  b.takeBullet('body', v(0, 0, -1)); assert.equal(b.downed, true);
});
check('Q/E lean moves the head and camera, rolls in opposite directions, and releases smoothly', () => {
  reset(0,0,20); const base=player.position.clone();
  input.keys.add('KeyQ'); tick(90);
  assert.ok(player.getHeadSphere().center.x < -0.50 && player.camera.rotation.z>0.15);
  assert.ok(player.camera.position.distanceTo(player.getEyePosition())<0.001);
  assert.ok(player.position.equals(base));
  input.keys.delete('KeyQ'); input.keys.add('KeyE'); tick(120);
  assert.ok(player.getHeadSphere().center.x > 0.50 && player.camera.rotation.z < -0.15);
  input.keys.add('KeyQ'); tick(90); assert.ok(Math.abs(player.peekAmount)<0.001);
  input.clear(); input.keys.add('KeyC'); input.keys.add('KeyE'); tick(90);
  assert.ok(player.getHeadSphere().center.y<1.05 && player.peekAmount>0.99);
  input.clear(); tick(90); assert.ok(Math.abs(player.peekAmount)<0.001);
  input.keys.add('KeyE'); tick(90); reset(0,0,20); assert.equal(player.peekAmount,0);
});
check('lean sweep cannot cross thin walls, including turning beside a wall', () => {
  const before=player.world;
  const pocket={colliders:[{minX:0.3,maxX:0.32,minY:0,maxY:3,minZ:-2,maxZ:2,bullet:true}]};
  player.world=pocket; player.position.set(0,0,0); player.yaw=0; player.lean=1;
  player.updatePeek(0);
  assert.ok(player.getHeadSphere().center.x<0.111 && player.peekAmount<0.23);
  player.yaw=Math.PI/2; player.updatePeek(0); assert.ok(player.peekAmount>0.99);
  player.yaw=0; player.updatePeek(0); assert.ok(player.peekAmount<0.23);
  player.world=before; reset(0,0,20);
});
check('enemy detects an exposed leaning head and cannot see the player behind tall cover', () => {
  const pocket=Object.create(World.prototype); pocket.colliders=[]; pocket.bulletMeshes=[];
  pocket.root=new THREE.Group(); pocket.materials=world.materials; pocket.raycaster=new THREE.Raycaster();
  const pocketScene=new THREE.Scene(); pocketScene.add(pocket.root);
  pocket.addBox({x:0.5,z:0,w:1,d:0.5,h:2.5,name:'peek-test-cover'});
  const before=player.world; player.world=pocket; reset(0.9,0,1); player.yaw=0;
  const e=new Enemy({id:'peek-test',name:'test',accuracy:1,x:1.35,z:-4,floor:0,heading:Math.PI,zone:[-5,5,-5,5]},
    {scene:pocketScene,world:pocket,player,callbacks:{onAlert:noop}});
  pocketScene.updateMatrixWorld(true); e.updateVision(); assert.equal(e.visiblePlayer,false);
  player.lean=1; player.updatePeek(0); e.updateVision(); assert.equal(e.visiblePlayer,true);
  assert.ok(e.lastKnownHead.distanceTo(player.getHeadSphere().center)<1e-6);
  const origin=v(1.35,1.66,-4), head=player.getHeadSphere();
  const ray=new THREE.Ray(origin,head.center.clone().sub(origin).normalize());
  assert.ok(ray.intersectSphere(head,new THREE.Vector3()));
  assert.equal(pocket.raycastWorld(origin,ray.direction,origin.distanceTo(head.center)),null);
  player.lean=0; player.updatePeek(0); e.updateVision(); assert.equal(e.visiblePlayer,false);
  e.dispose(); player.world=before; reset(0,0,20);
});
check('both enemy lean directions move the visible head and its shootable proxy together', () => {
  const e=manager.enemies[2]; const saved=e.world; e.world={colliders:[]};
  e.position.set(-16,0,-9); e.root.position.copy(e.position); e.yaw=0; e.root.rotation.y=0;
  e.flinch=0; e.time=0; e.crouchT=0; e.coverPhase='exposed';
  for(const side of [-1,1]) {
    e.cover={lean:side,crouch:false}; e.lean=side; e.animateIdle(1); e.updateArms();
    const head=e.getHeadSphere(), visible=new THREE.Vector3(); e.headVisual.getWorldPosition(visible);
    assert.ok(visible.distanceTo(head.center)<0.02);
    assert.ok((head.center.x-e.position.x)*side>0.5);
    assert.ok(e.leanPivot.rotation.z*side<0);
    const origin=head.center.clone().add(v(0,0,5));
    const ray=new THREE.Raycaster(origin,head.center.clone().sub(origin).normalize());
    assert.ok(ray.intersectObject(e.headHitbox).length>0,'lean head must remain shootable');
  }
  e.world=saved; manager.reset();
});
check('losing sight freezes observed aim points, stance and search destination', () => {
  reset(0, 0, -4); const e = manager.enemies[3]; e.updateVision(); assert.equal(e.visiblePlayer, true);
  const known = e.lastKnown.clone(), head = e.lastKnownHead.clone();
  reset(0, 0, 20); e.update(1 / 120, { grace: 0 }); assert.equal(e.visiblePlayer, false);
  assert.deepEqual(e.lastKnown.toArray(), known.toArray());
  e.state = 'burst'; e.burstQueue = ['body', 'body', 'head']; e.shotTimer = 0; e.staggerTimer = 0;
  const first = shots.length;
  for (let i = 0; i < 150; i++) e.update(1 / 120, { grace: 0 });
  assert.equal(shots.length - first, 3);
  assert.deepEqual(shots.slice(first).map(s => s.targetPart), ['body', 'body', 'head']);
  assert.deepEqual(shots.at(-1).target.toArray(), head.toArray());
  assert.deepEqual(e.lastKnown.toArray(), known.toArray());
  const finished = shots.length;
  for (let i = 0; i < 600; i++) e.update(1 / 120, { grace: 0 });
  assert.equal(shots.length, finished, 'suppression must end');
  e.alert(v(18, 0, 20), 'combat'); assert.deepEqual(e.lastKnown.toArray(), known.toArray());
  reset(0, 0, -4); e.visionTimer = 0; e.update(1 / 120, { grace: 0 });
  assert.equal(e.visiblePlayer, true); assert.ok(e.lastKnown.distanceTo(player.position) < 0.01);
});
check('noise alone cannot shoot or acquire a visual memory', () => {
  const e = manager.enemies[2]; reset(0, 0, 20);
  e.alert(v(-10, 0, 6), 'gunshot'); assert.equal(e.hasVisualMemory, false);
  const first = shots.length;
  for (let i = 0; i < 600; i++) e.update(1 / 120, { grace: 0 });
  assert.equal(shots.length, first);
});
check('solid cover blocks bullets, movement-only railings do not', () => {
  scene.updateMatrixWorld(true);
  assert.equal(world.lineOfSight(v(-12.5, 0.8, 4), v(-12.5, 0.8, 6)), false);
  assert.equal(world.lineOfSight(v(11, 3.6, -10), v(13, 3.6, -10)), true);
});
check('guards lower weapons; aiming raises gun and both hands stay attached', () => {
  manager.reset(); reset(-8, 0, 4); const e = manager.enemies[0];
  e.update(1 / 60, { grace: 10 });
  assert.equal(e.getDebugState().pose, 'low-ready'); const low = e.getMuzzleWorld().y;
  e.alert(player.position, 'visual'); e.coverDecisionTimer = 99;
  for (let i = 0; i < 30; i++) e.update(1 / 60, { grace: 0 });
  assert.ok(e.weaponRaise > 0.95); assert.ok(e.getMuzzleWorld().y > low + 0.3);
  for (const arm of e.arms) {
    assert.ok(Math.abs(arm.shoulder.getWorldPosition(v(0,0,0)).distanceTo(arm.elbow.getWorldPosition(v(0,0,0)))-arm.upperLength)<.0001);
    assert.ok(Math.abs(arm.elbow.getWorldPosition(v(0,0,0)).distanceTo(arm.wrist.getWorldPosition(v(0,0,0)))-arm.foreLength)<.0001);
  }
});
check('cover selection finds solid protection and a reachable clear peek', () => {
  manager.reset();
  const threats = [v(-8,1.66,4), v(8,1.66,6), v(-11,1.66,-4), v(0,1.66,0),
    v(0,4.66,-20), v(16,4.66,-5), v(14,7.66,-18)];
  manager.enemies.forEach((e, index) => {
    const plan = findCover(world, e.position, threats[index], e.zone);
    assert.ok(plan, `no cover for ${e.id}`);
    assert.equal(plan.box.bullet, true); assert.ok(!/step|railing/.test(plan.box.name));
    assert.ok(clearPosition(world, plan.hide)); assert.ok(clearRoute(world, plan.hide, plan.peek));
    assert.equal(world.lineOfSight(plan.hide.clone().add(v(0, plan.crouch ? 1.07 : 1.85, 0)), threats[index]), false);
    const head=plan.peek.clone().add(v(0,1.66,0));
    head.add(peekOffset(world,head,facingRight(plan.peek,threats[index]),plan.lean));
    assert.equal(world.lineOfSight(head, threats[index]), true);
  });
});
check('enemy reaches cover, crouches, peeks, fires and retreats without shooting while hidden', () => {
  manager.reset(); reset(-8, 0, 4); const e = manager.enemies[0];
  e.updateVision(); e.coverDecisionTimer = 0;
  const phases = new Set(); let lastShots = e.shotsFired, crouched = false, fired = false, leaned = false;
  for (let i = 0; i < 1440; i++) {
    e.update(1 / 120, { grace: 0 }); phases.add(e.coverPhase);
    if (e.coverBlocksFire()) assert.equal(e.shotsFired, lastShots);
    if (e.crouchT > 0.95) {
      crouched = true;
      assert.ok(e.getHeadSphere().center.y < 1);
      const visible = new THREE.Vector3(); e.headVisual.getWorldPosition(visible);
      assert.ok(visible.distanceTo(e.getHeadSphere().center) < 0.02);
      assert.ok(e.getChestPoint().y < 0.55,'crouched chest follows the rebuilt torso');
    }
    for (const leg of e.legs) {
      const foot = new THREE.Vector3(); leg.shoe.getWorldPosition(foot);
      assert.ok(foot.y >= e.floor + 0.025, `foot below floor: ${foot.y}`);
    }
    if (e.shotsFired >= 3) fired = true;
    if(Math.abs(e.leanPivot.rotation.z)>0.13) {
      leaned=true;
      const visible=new THREE.Vector3(); e.headVisual.getWorldPosition(visible);
      assert.ok(visible.distanceTo(e.getHeadSphere().center)<0.02,'lean hitbox mismatch');
    }
    assert.ok(clearPosition(world, e.position, e.radius, e.height), 'actor inside solid / off level');
    lastShots = e.shotsFired;
    if (crouched && fired && e.coverPhase === 'moving') break;
  }
  assert.ok(crouched); assert.ok(fired); assert.ok(leaned); assert.ok(phases.has('hidden') && phases.has('peeking') && phases.has('exposed'));
});
check('being hit interrupts a peek and sends the enemy back behind its cover', () => {
  const e = manager.enemies[0]; assert.ok(e.cover);
  e.coverPhase = 'exposed'; e.takeBullet('body', v(0, 0, -1));
  assert.equal(e.coverPhase, 'moving'); assert.ok(e.coverPath[0].equals(e.cover.hide));
  assert.equal(e.neutralized, false); e.takeBullet('body', v(0, 0, -1)); assert.equal(e.neutralized, false);
  e.takeBullet('body', v(0, 0, -1)); assert.equal(e.downed, true);
});
const hotelScene = new THREE.Scene();
const hotel = new World(hotelScene);
player.world = hotel;
const hotelManager = new EnemyManager({scene:hotelScene,world:hotel,player,callbacks:{
  onEnemyFire:noop,onAlert:noop,onNeutralized:noop,onGlobalAlert:noop,
}});
check('hotel is the default map, with sixteen supported spawns and abundant cover', () => {
  assert.equal(hotel.id,'hotel'); assert.equal(hotel.objective,'escape'); assert.equal(hotelManager.total,16);
  assert.ok(hotel.exitDistance(hotel.spawn)>140);
  assert.ok(hotel.colliders.filter(c=> /cart|desk|wardrobe|console|breaker|partition/.test(c.name)).length>=40);
  for(const e of hotelManager.enemies) assert.ok(clearPosition(hotel,e.position),e.id);
});
check('hotel cover uses furnished cabinets and full-height dividers with matching solid faces', () => {
  const covers=[];hotel.root.traverse(mesh=>{if(mesh.userData.coverKind)covers.push(mesh);});
  assert.ok(covers.length>=20);
  for(const mesh of covers) {
    assert.ok(mesh.material.vertexColors && mesh.geometry.attributes.color);
    const collider=hotel.colliders.find(c=>c.name===mesh.name && Math.abs((c.minX+c.maxX)/2-mesh.position.x)<.001 && Math.abs((c.minZ+c.maxZ)/2-mesh.position.z)<.001);
    assert.ok(collider?.bullet,'visible cabinets remain solid cover');
    if(mesh.userData.coverKind==='hotel-sideboard') assert.ok(Math.abs(collider.maxY-collider.minY-1.22)<.001);
    else assert.ok(collider.maxY-collider.minY>=2.3,'dividers still limit long corridor sightlines');
  }
});
check('hotel starts in a furnished room, concealed from every guard without a timed exemption', () => {
  assert.ok(clearPosition(hotel,hotel.spawn,player.radius,player.height));
  reset(hotel.spawn.x,hotel.spawn.y,hotel.spawn.z);
  for(const e of hotelManager.enemies) {
    assert.equal(hotel.lineOfSight(player.position.clone().add(v(0,1.66,0)),e.getHeadSphere().center),false,e.id);
    for(let i=0;i<120;i++) e.update(1/60,{grace:0});
    assert.equal(e.visiblePlayer,false,e.id);
    assert.equal(e.hasVisualMemory,false,e.id);
  }
  assert.equal(hotel.colliders.filter(c=>c.name==='hotel-bed-base').length,15);
  assert.equal(hotel.colliders.filter(c=>c.name==='guest-television').length,15);
});
check('all fourteen guest rooms still connect to the narrower halls with furniture in place', () => {
  for(const [hallX,side,z,y] of [
    ...[44,34,24].flatMap(z=>[[-3,-1,z,0],[3,1,z,0]]),
    ...[0,-12,-24].flatMap(z=>[[9,-1,z,3],[15,1,z,3]]),
    [-15,-1,-44,6],[-15,-1,-54,6],
  ]) {
    reset(hallX-side*0.7,y,z); walkTo(hallX+side*2,z); walkTo(hallX-side*0.7,z);
    assert.ok(Math.abs(player.position.y-y)<0.03);
  }
});
check('entire hotel route, both stairs and exit are reachable by walking', () => {
  reset(hotel.spawn.x,hotel.spawn.y,hotel.spawn.z);
  for(const p of hotel.route.slice(1)) {
    walkTo(p.x,p.z); assert.ok(Math.abs(player.position.y-p.y)<0.03,`wrong level at ${p.toArray()}: ${player.position.toArray()}`);
  }
  assert.equal(hotel.atExit(player.position),true);
  assert.ok(hotel.exitDistance(player.position)<2);
});
check('hotel stairs can be walked down as well as up', () => {
  reset(-12,6,-39); walkTo(-12,-29); assert.ok(Math.abs(player.position.y-3)<0.02);
  reset(12,3,5); walkTo(12,14.5); assert.ok(Math.abs(player.position.y)<0.02);
  assert.equal(hotel.walkableTop(-15.45,-35,0.34,3.02),3,'upper stair side must not drop into an unreachable basement');
});
check('exit requires its actual volume and upper floor', () => {
  assert.equal(hotel.atExit(v(-12,0,-62.5)),false);
  assert.equal(hotel.atExit(v(-12,3,-62.5)),false);
  assert.equal(hotel.atExit(v(-15,6,-62.5)),false);
  assert.equal(hotel.atExit(v(-12,6,-60)),false);
  assert.equal(hotel.atExit(v(-12,6,-62.5)),true);
});
check('navigation leaves a guest room and goes around the staggered hall cover', () => {
  const from=v(-5,0,24), goal=v(1.8,0,35);
  assert.equal(clearRoute(hotel,from,goal),false);
  const path=hotel.findRoute(from,goal,hotelManager.enemies[2].zone);
  assert.ok(path.length>1); assert.ok(path.at(-1).distanceTo(goal)<0.01);
  let previous=from;
  for(const point of path) { assert.ok(clearRoute(hotel,previous,point)); previous=point; }
  const intoSuite=hotel.findRoute(v(1.8,0,44),hotel.spawn,hotelManager.enemies[0].zone);
  assert.ok(intoSuite.length>1 && intoSuite.at(-1).distanceTo(hotel.spawn)<0.01,'guards can enter the starting suite after a noise');
  previous=v(1.8,0,44);
  for(const point of intoSuite) { assert.ok(clearRoute(hotel,previous,point)); previous=point; }
});
check('hotel guard pursues gunshot memory around cover without following a hidden player', () => {
  reset(hotel.spawn.x,0,hotel.spawn.z); const e=hotelManager.enemies[2]; const remembered=v(1.8,0,35);
  e.alert(remembered,'gunshot'); const before=e.position.clone();
  for(let i=0;i<1800;i++) e.update(1/120,{grace:0});
  assert.ok(before.distanceTo(e.position)>8,`guard did not advance: ${e.position.toArray()}`);
  assert.ok(e.position.distanceTo(remembered)<2,`did not reach memory: ${e.position.toArray()}`);
  assert.deepEqual(e.lastKnown.toArray(),remembered.toArray());
  assert.equal(e.hasVisualMemory,false);
});
check('changing maps releases map objects without retaining old scene lighting', () => {
  hotelManager.dispose(); hotel.dispose(); assert.equal(hotelScene.children.length,0);
});
check('weapon volume retracts at a wall and rejects firing without consuming ammunition', () => {
  reset(0,0,20); const saved=player.world;
  player.world={colliders:[{minX:-2,maxX:2,minY:0,maxY:3,minZ:19.48,maxZ:19.52,bullet:true}]};
  const feet=player.position.clone();
  try {
    player.updateWeapon(1/60);
    assert.ok(player.weaponRetraction>0.1);
    assert.ok(player.weapon.visible,'compact hold remains visible');
    assert.equal(weaponBlocked(player.world,player.weapon,viewmodelVolumes,player.getEyePosition()),false);
    player.tryFire(); assert.equal(player.ammo,12); assert.equal(player.shotsFired,0);
    assert.ok(player.position.equals(feet),'contact must not shove or stick the player');
    player.world=saved;
    for(let i=0;i<90;i++) player.updateWeapon(1/60);
    assert.ok(player.weaponRetraction<0.001); assert.equal(player.weaponObstructed,false);
    player.tryFire(); assert.equal(player.ammo,11);
  } finally { player.world=saved; }
});
check('optic and side volumes collide independently of the muzzle centerline', () => {
  reset(0,0,20); player.updateWeapon(1);
  const c=player.weapon.localToWorld(v(.048,.15,.052));
  const solid={minX:c.x-.008,maxX:c.x+.008,minY:c.y-.008,maxY:c.y+.008,minZ:c.z-.008,maxZ:c.z+.008,bullet:true};
  assert.equal(weaponBlocked({colliders:[solid]},player.weapon,viewmodelVolumes,player.getEyePosition()),true);
});
check('fast turns, low cover and movement-only rails cannot swallow the weapon', () => {
  const saved=player.world;
  try {
    for(const [height,bullet] of [[3,true],[1.42,true],[3,false]]) {
      reset(0,0,20);
      player.world={colliders:[{minX:-2,maxX:2,minY:0,maxY:height,minZ:19.5,maxZ:19.51,bullet}]};
      for(const yaw of [0,.3,-.3,Math.PI/2,Math.PI,0]) {
        player.yaw=yaw; player.updateCamera(0); player.updateWeapon(1/60);
        assert.ok(!player.weapon.visible || !weaponBlocked(player.world,player.weapon,viewmodelVolumes,player.getEyePosition()));
      }
    }
  } finally { player.world=saved; }
});
check('peek adds a mirrored wrist and hand pose that clears on release', () => {
  const saved=player.world; player.world={colliders:[]};
  try {
    const poses=[];
    for(const lean of [-1,0,1]) {
      reset(0,0,20); player.peekAmount=lean;
      for(let i=0;i<100;i++) player.updateWeapon(1/60);
      poses.push({x:player.weapon.position.x,z:player.weapon.position.z,roll:player.weapon.rotation.z});
    }
    assert.ok(poses[0].x<poses[1].x-.05 && poses[2].x>poses[1].x+.05);
    assert.ok(poses[0].roll>.13 && poses[2].roll<-.13);
    assert.ok(poses[0].z<poses[1].z-.04 && poses[2].z<poses[1].z-.04);
    player.peekAmount=0;
    for(let i=0;i<100;i++) player.updateWeapon(1/60);
    assert.ok(Math.abs(player.weapon.rotation.z-.006)<.001);
    for(const lean of [-1,1]) {
      player.peekAmount=lean; player.adsT=1;
      for(let i=0;i<100;i++) player.updateWeapon(1/60);
      const dot=v(0,.148,.064).multiplyScalar(.66).applyEuler(player.weapon.rotation).add(player.weapon.position);
      assert.ok(Math.abs(dot.x)<.0001 && Math.abs(dot.y)<.0001,'peek ADS dot stays on the aim axis');
      assert.ok(Math.abs(player.weapon.rotation.z)>.07,'ADS keeps a visible wrist cant');
    }
  } finally { player.world=saved; }
});
check('enemy gun retracts at cover, hands follow, and blocked shots are rejected', () => {
  manager.reset(); const e=manager.enemies[0],saved=e.world;
  e.alerted=true; e.state='aim'; e.visiblePlayer=true; e.weaponRaise=1; e.cover=null;
  e.animateIdle(1); e.aimGun(e.getSceneForwardPoint(4,1.4));
  const c=e.getMuzzleWorld();
  e.world={colliders:[{minX:c.x-.2,maxX:c.x+.2,minY:c.y-.2,maxY:c.y+.2,minZ:c.z-.04,maxZ:c.z+.04,bullet:true}]};
  try {
    e.aimGun(e.getSceneForwardPoint(4,1.4)); e.updateArms();
    assert.equal(e.weaponObstructed,true);
    assert.ok(!e.gun.visible || !weaponBlocked(e.world,e.gun,sidearmVolumes,e.getHeadSphere().center));
    for(const arm of e.arms) {
      const grip=e.gun.localToWorld(e.gun.userData.grips[arm.side<0?0:1].clone());
      assert.ok(arm.hand.getWorldPosition(v(0,0,0)).distanceTo(grip)<.001);
    }
    const before=e.shotsFired; e.fireCurrentShot(); assert.equal(e.shotsFired,before);
  } finally { e.world=saved; manager.reset(); }
});
check('enemy peek bends from a connected pelvis with planted feet and articulated knees', () => {
  manager.reset(); const e=manager.enemies[2],saved=e.world;
  e.world={colliders:[]}; e.time=0; e.flinch=0; e.moveSpeed=0; e.yaw=0; e.root.rotation.y=0;
  try {
    for(const side of [-1,1]) {
      e.cover={lean:side,crouch:false}; e.coverPhase='exposed'; e.lean=side;
      e.animateIdle(1); e.aimGun(e.getSceneForwardPoint(5,1.4)); e.updateArms();
      assert.ok(Math.abs(e.leanPivot.rotation.z)>.5);
      assert.ok(Math.abs(e.pelvis.position.x)<.19,'waist stays over the supporting stance');
      assert.equal(e.pelvis.position.x,e.leanPivot.position.x);
      const head=e.headVisual.getWorldPosition(v(0,0,0));
      assert.ok(head.distanceTo(e.getHeadSphere().center)<.02);
      assert.ok(head.y>e.floor+1.5 && head.y<e.floor+1.56,'natural bend lowers the head');
      for(const leg of e.legs) {
        const foot=leg.shoe.getWorldPosition(v(0,0,0));
        assert.ok(Math.abs(foot.y-e.floor-.05)<.012,'feet remain on the floor');
        assert.ok(Math.abs(leg.hip.position.x-leg.side*.13-e.pelvis.position.x)<1e-6);
        assert.ok(Math.abs(leg.knee.quaternion.x)>.01 || Math.abs(leg.knee.quaternion.z)>.01,'knees bend');
      }
    }
    e.cover=null; e.coverPhase='none';
    for(let i=0;i<90;i++) e.animateIdle(1/60);
    assert.ok(Math.abs(e.pelvis.position.x)<.001 && Math.abs(e.leanPivot.rotation.z)<.001);
  } finally { e.world=saved; manager.reset(); }
});
check('bullet holes adhere to rotated surfaces, clip at edges, persist and clear with a bounded batch', () => {
  const scene=new THREE.Scene(),effects=new Effects(scene);
  effects.buildBulletHoleTexture=()=>new THREE.Texture();
  effects.maxBulletHoles=4;
  const target=new THREE.Mesh(new THREE.BoxGeometry(2,2,.2),new THREE.MeshBasicMaterial());
  target.rotation.y=.47; target.scale.set(1.2,.8,1); target.position.set(3,2,-4); scene.add(target);
  scene.updateMatrixWorld(true);
  const normal=v(0,0,1).transformDirection(target.matrixWorld);
  for(let i=0;i<10;i++) {
    const point=target.localToWorld(v(i===0?.99:(i%3-.9)*.1,0,.1));
    const ray=new THREE.Raycaster(point.clone().add(normal),normal.clone().negate());
    const hit=ray.intersectObject(target)[0]; assert.ok(hit);
    effects.impact(hit.point,hit);
    const position=effects.bulletHoles.at(-1).attributes.position;
    for(let n=0;n<position.count;n++) {
      const p=target.worldToLocal(v(position.getX(n),position.getY(n),position.getZ(n)));
      const surface=Math.min(Math.abs(Math.abs(p.x)-1),Math.abs(Math.abs(p.y)-1),Math.abs(p.z-.1));
      assert.ok(surface<.0001 && p.z>.07 && Math.abs(p.x)<=1.0001 && Math.abs(p.y)<=1.0001,'clipped to front face or its adjoining edge');
    }
  }
  assert.equal(effects.bulletHoles.length,4);
  assert.equal(scene.children.filter(o=>o.name==='bullet-holes').length,1,'one draw for all marks');
  effects.update(30); assert.equal(effects.bulletHoles.length,4,'marks outlive sparks');
  let disposed=false; effects.bulletHoleMesh.geometry.addEventListener('dispose',()=>{disposed=true;});
  effects.clear(); assert.equal(effects.bulletHoles.length,0); assert.equal(effects.bulletHoleMesh,null); assert.ok(disposed);
  target.geometry.dispose(); target.material.dispose();
});
check('hurt, death and enemy hit feedback use low, muffled layers without the high ringing tone', () => {
  const audio=new AudioEngine(),layers=[]; audio.ready=true;
  audio.tone=options=>layers.push(options); audio.noise=options=>layers.push(options);
  audio.lowBreath=options=>layers.push({freq:options.pitch,...options});
  audio.hurt(1); audio.hurt(2); audio.hurt(3); audio.death(); audio.hitmarker(false); audio.hitmarker(true); audio.neutralized();
  assert.ok(layers.length>15);
  for(const layer of layers) {
    assert.ok(layer.freq<=440 && (!layer.endFreq || layer.endFreq<=layer.freq),'no high-frequency hit/death ping');
    if(layer.type==='lowpass') assert.ok(layer.q<=.55,'muffled broad-band thud');
  }
});
check('the 16-bar score leaves space between calls and varies both the motif and the syncopation', () => {
  assert.equal(MUSIC.steps,256);
  assert.equal(MUSIC.steps*MUSIC.stepDuration,48);
  assert.equal(MUSIC.strings.length*2,MUSIC.bars);
  assert.ok(MUSIC.phrases.length>4,'reserve answers for subsequent passes');
  for(const phrase of MUSIC.phrases) {
    let last=-1,gap=0;
    for(const [beat,note,touch] of phrase) {
      assert.ok(beat>last && beat<64 && note>=48 && note<=70 && touch>0);
      gap=Math.max(gap,beat-last); last=beat;
    }
    assert.ok(phrase.length>=4 && gap>=8,'a half-bar breath');
  }
  for(const rhythm of MUSIC.strokes) {
    assert.ok(rhythm.every((s,i)=>s>=0 && s<16 && (!i || s>rhythm[i-1])));
    assert.ok(new Set(rhythm.slice(1).map((s,i)=>s-rhythm[i])).size>1,'not a straight ostinato');
  }
});
check('music responds to shots, not alerts; the Pit, pause, mute and a sleeping tab share one audio clock', () => {
  const audio=new AudioEngine(),sources=[];
  audio.init(); audio.updateMusic(.1,'playing'); assert.equal(audio.bgm,null);
  const param=()=>({value:0,setValueAtTime(v){this.value=v;},linearRampToValueAtTime(v){this.value=v;},
    exponentialRampToValueAtTime:noop,setTargetAtTime(v,t,tau){assert.ok(tau>0);this.value=v;},cancelScheduledValues:noop});
  const node=()=>({outputs:[],connect(to){this.outputs.push(to);}});
  const ctx=audio.ctx={currentTime:0,state:'running',sampleRate:8000,
    createGain:()=>({...node(),gain:param()}),createConvolver:node,createPeriodicWave:noop,
    createBuffer:(channels,n)=>({getChannelData:()=>new Float32Array(n)}),
    createBufferSource:()=>({...node(),playbackRate:param(),start(t){this.begin=t;sources.push(this);},stop(t){this.end=t;}}),
    createOscillator:()=>({...ctx.createBufferSource(),frequency:param(),detune:param(),setPeriodicWave:noop}),
    createBiquadFilter:()=>({...node(),frequency:param(),Q:param()}),
    createStereoPanner:()=>({...node(),pan:param()}),
  };
  audio.ready=true; audio.noise=audio.tone=noop;
  audio.master=ctx.createGain(); audio.noiseBuffer=ctx.createBuffer(1,2*ctx.sampleRate);
  const music=audio.bgm=new Music(audio);
  music.start(); const bus=music.bus; music.start(); assert.equal(music.bus,bus);
  const feed=(state='playing',pit=false)=>{ctx.currentTime+=.1;audio.updateMusic(.1,state,pit);};
  audio.enemyAlert(); feed(); assert.equal(music.debugState.pressure,0);
  audio.gunshot(); feed(); const single=music.debugState.pressure; assert.ok(single>0 && single<1);
  audio.gunshot(false); feed(); assert.ok(music.debugState.pressure>single);
  for(let i=0;i<30;i++) feed();
  assert.equal(music.debugState.pressure,0,'calm after the last report');
  for(let i=0;i<500;i++) feed('playing',true);
  const state=music.debugState;
  assert.ok(state.endless && state.pressure>0 && state.pressure<single);
  assert.equal(state.loops,1); assert.equal(state.step,state.scheduled%MUSIC.steps);
  for(const screen of ['paused','menu','dying','victory','dead','cleared']) {
    feed(screen,true); assert.ok(music.debugState.energy<1 && !music.debugState.endless && !music.debugState.pressure);
  }
  audio.setMuted(true); assert.equal(audio.master.gain.value,0);
  audio.setMuted(false); assert.ok(audio.master.gain.value>0);
  const scheduled=music.scheduled; ctx.currentTime+=20; feed();
  assert.equal(music.scheduled,scheduled+1,'no backlog'); assert.equal(music.debugState.energy,1);
  const throughBus=n=>n===bus || (n.outputs.length>0 && n.outputs.every(throughBus));
  assert.deepEqual(bus.outputs,[audio.master]); assert.ok(sources.length>100);
  assert.ok(sources.every(o=>o.end>o.begin && throughBus(o)),'all voices stop and every path runs through the music bus');
});
check('jointed arms keep fixed lengths and stay outside the jacket throughout draw and holster poses', () => {
  manager.reset(); const e=manager.enemies[0],saved=e.world;
  e.world={colliders:[]}; e.time=0; e.flinch=0;
  try {
    for(const alerted of [false,true]) for(const lean of [-1,0,1]) for(let frame=0;frame<=20;frame++) {
      e.alerted=alerted; e.state='aim'; e.cover={lean,crouch:false}; e.coverPhase='exposed'; e.lean=lean;
      e.weaponRaise=frame/20; e.animateIdle(0);
      e.aimGun(e.getSceneForwardPoint(5,frame===0?.25:1.4)); e.updateArms();
      for(const arm of e.arms) {
        const shoulder=e.upperBody.worldToLocal(arm.shoulder.getWorldPosition(v(0,0,0)));
        const elbow=e.upperBody.worldToLocal(arm.elbow.getWorldPosition(v(0,0,0)));
        const wrist=e.upperBody.worldToLocal(arm.wrist.getWorldPosition(v(0,0,0)));
        assert.ok(Math.abs(shoulder.distanceTo(elbow)-arm.upperLength)<.00001);
        assert.ok(Math.abs(elbow.distanceTo(wrist)-arm.foreLength)<.00001);
        for(const [from,to,radius] of [[shoulder,elbow,.054],[elbow,wrist,.048]]) for(let i=1;i<=10;i++) {
          const p=from.clone().lerp(to,i/10);
          if(p.y<.845 || p.y>1.46) continue;
          const width=p.y>1.01?.16+THREE.MathUtils.clamp((p.y-1.01)/.46,0,1)*.05:.15;
          const depth=p.y>1.01?.13+THREE.MathUtils.clamp((p.y-1.01)/.46,0,1)*.02:.13;
          const clearance=Math.hypot(Math.max(0,Math.abs(p.x)-width),Math.max(0,Math.abs(p.z)-depth));
          assert.ok(clearance>=radius,
            `arm enters jacket: alert=${alerted} lean=${lean} raise=${frame/20} side=${arm.side} at ${p.toArray()}`);
        }
        assert.ok(arm.upperHit.getWorldPosition(v(0,0,0)).distanceTo(arm.upper.getWorldPosition(v(0,0,0)))<.00001);
        assert.ok(arm.foreHit.getWorldPosition(v(0,0,0)).distanceTo(arm.fore.getWorldPosition(v(0,0,0)))<.00001);
      }
    }
  } finally {e.world=saved;manager.reset();}
});
check('a visible target behind a stale peek plan causes a wider step or a new firing position', () => {
  const arena=Object.create(World.prototype),localScene=new THREE.Scene();
  Object.assign(arena,{colliders:[],bulletMeshes:[],root:new THREE.Group(),materials:world.materials,raycaster:new THREE.Raycaster()});
  localScene.add(arena.root);
  arena.addBox({x:0,z:0,y:-.5,w:16,d:16,h:.5,name:'test-floor'});
  arena.addBox({x:0,z:0,w:2,d:.5,h:2.3,name:'stale-peek-cover'});
  const box=arena.colliders.at(-1),saved=player.world; player.world=arena;reset(3,0,-4);
  const fired=[];
  const e=new Enemy({id:'recovery',name:'recovery',x:.9,z:.65,floor:0,heading:0,zone:[-6,6,-6,6],accuracy:1},
    {scene:localScene,world:arena,player,callbacks:{onAlert:noop,onEnemyFire:(_,shot)=>fired.push(shot)}});
  try {
    e.alert(player.position,'visual'); e.rememberPlayer(); e.visiblePlayer=true;
    e.yaw=Math.atan2(-(3-.9),-(-4-.65)); e.root.rotation.y=e.yaw;
    e.cover={box,hide:v(0,0,.65),peek:e.position.clone(),lean:1,crouch:false,threat:player.getHeadSphere().center};
    e.coverPhase='exposed';e.state='aim';e.aimTimer=.05;e.lean=1;e.weaponRaise=1;e.animateIdle(0);e.aimGun(e.getAimPoint('body'));e.updateArms();
    const obstruction=e.gun.localToWorld(v(0,.05,-.1));
    arena.addBox({x:obstruction.x,z:obstruction.z,y:obstruction.y-.07,w:.2,d:.2,h:.14,name:'muzzle-only-obstruction'});
    localScene.updateMatrixWorld(true); e.updateVision(); assert.equal(e.visiblePlayer,true,'head can see around the obstruction');
    e.aimGun(e.getAimPoint('body'));assert.equal(e.weaponObstructed,true,'gun cannot fire from the cached peek');
    for(let i=0;i<1440 && fired.length<3;i++) e.update(1/120,{grace:0});
    assert.ok(e.peekAdjustments>0 || e.rejectedCover.has(box),'must change the failed peek plan');
    assert.ok(fired.length>=3,`enemy stuck: ${JSON.stringify(e.getDebugState())}`);
    assert.deepEqual(fired.slice(0,3).map(s=>s.targetPart),['body','body','head']);
    for(const shot of fired) {
      const path=shot.target.clone().sub(shot.muzzle);
      assert.equal(arena.raycastWorld(shot.muzzle,path.clone().normalize(),Math.min(.7,path.length())),null,'no forced shot through nearby cover');
    }
    const choice=findCover(arena,e.position,e.lastKnownHead,e.zone,.3,new Map([[box,99]]));
    assert.ok(!choice || choice.box!==box,'rejected cover is excluded from reselection');
  } finally {e.dispose();player.world=saved;reset(0,0,20);}
});
check('standing at a low counter raises the hands and permits fire while crouching stays blocked', () => {
  const saved=player.world,arena=Object.create(World.prototype),localScene=new THREE.Scene();
  Object.assign(arena,{colliders:[],bulletMeshes:[],root:new THREE.Group(),materials:world.materials,raycaster:new THREE.Raycaster()});
  localScene.add(arena.root);player.world=arena;
  try {
    for(const height of [1.18,1.22,1.25,1.30]) {
      arena.colliders=[];arena.bulletMeshes=[];arena.root.clear();
      arena.addBox({x:0,z:0,w:3,d:1,h:height,name:'close-low-counter'});localScene.updateMatrixWorld(true);
      reset(0,0,.85);
      assert.equal(weaponBlocked(arena,player.weapon,viewmodelVolumes,player.getEyePosition()),true,'old extended hands touch counter');
      player.updateWeapon(1/60);
      assert.equal(player.weaponObstructed,false,`standing counter ${height}`);
      assert.ok(player.weaponCompression>0 && player.weaponRetraction===0,'compact firing hold, not lowered pistol');
      assert.equal(weaponBlocked(arena,player.weapon,viewmodelVolumes,player.getEyePosition()),false);
      const feet=player.position.clone();player.tryFire();assert.equal(player.ammo,11);assert.equal(player.shotsFired,1);
      assert.ok(player.position.equals(feet),'no involuntary movement / extra head exposure');
    }
    reset(0,0,.85);player.eyeHeight=player.eyeCrouch;player.height=player.crouchHeight;player.updateCamera(0);player.updateWeapon(1/60);
    assert.equal(player.weaponObstructed,true,'counter above the crouched barrel still blocks firing');
    player.tryFire();assert.equal(player.ammo,12);
    reset(0,0,2);player.adsT=1;player.peekAmount=1;
    for(let i=0;i<90;i++)player.updateWeapon(1/60);
    const dot=v(0,.148,.064).multiplyScalar(.66).applyEuler(player.weapon.rotation).add(player.weapon.position);
    assert.ok(Math.abs(dot.x)<.0001 && Math.abs(dot.y)<.0001,'ADS still aligns after changing hold');
  } finally {player.world=saved;reset(0,0,20);}
});
check('enemy muzzle flash clears even when the player dies mid-shot', () => {
  const localScene = new THREE.Scene();
  const e = new Enemy(
    { id: 'flash-state', name: 'test', x: 0, z: 0, floor: 0, heading: 0, zone: [-2, 2, -2, 2], accuracy: 1 },
    { scene: localScene, world, player, callbacks: { onAlert: noop } },
  );
  const wasDead = player.dead;
  try {
    e.alert(player.position, 'visual');
    player.dead = true;
    e.flashTimer = 0.06;
    e.muzzleFlash.visible = true;
    e.muzzleLight.intensity = 10;
    for (let i = 0; i < 6; i++) e.update(1 / 60, { grace: 0 });
    assert.equal(e.muzzleFlash.visible, false);
    assert.equal(e.muzzleLight.intensity, 0);
    assert.equal(e.muzzleFlash.material.opacity, 0);
  } finally {
    player.dead = wasDead;
    e.dispose();
  }
});
check('enemy disposal releases the muzzle-flash texture', () => {
  const localScene = new THREE.Scene();
  const e = new Enemy(
    { id: 'flash-dispose', name: 'test', x: 0, z: 0, floor: 0, heading: 0, zone: [-2, 2, -2, 2], accuracy: 1 },
    { scene: localScene, world, player, callbacks: { onAlert: noop } },
  );
  const texture = e.muzzleFlash.material.map;
  let disposed = false;
  texture.addEventListener('dispose', () => { disposed = true; });
  e.dispose();
  assert.ok(disposed);
});
check('moving guards plant alternate feet in world space and settle after stopping',()=>{
  for(const [dx,dz] of [[0,-1],[0,1],[1,0],[-1,0]]) {
    const e=new Enemy({id:'walk',name:'test',x:0,z:0,floor:0,heading:0,zone:[-5,5,-5,5],accuracy:1},
      {scene:new THREE.Scene(),world,player,callbacks:silent});
    const last=[v(),v()], peak=[0,0];
    let held=0;
    try {
      e.moveSpeed=1.4;
      for(let i=0;i<120;i++) {
        e.position.x+=.014*dx; e.position.z+=.014*dz;
        e.root.position.copy(e.position); e.animateIdle(.01);
        for(const [j,leg] of e.legs.entries()) {
          const p=leg.shoe.getWorldPosition(v());
          assert.ok(p.y>.025 && p.y<.18);
          peak[j]=Math.max(peak[j],p.y);
          if(p.distanceTo(last[j])<.001) held++;
          last[j].copy(p);
        }
      }
      assert.ok(held>85 && peak.every(y=>y>.11),[dx,dz,held,...peak].join(','));
      e.moveSpeed=0;
      for(let i=0;i<80;i++) e.animateIdle(.01);
      for(const leg of e.legs) assert.ok(Math.abs(leg.shoe.getWorldPosition(v()).y-.05)<.01);
      assert.ok(Math.abs(e.getHeadSphere().center.y-1.66)<.02);
    } finally {e.dispose();}
  }
});
const roofScene=new THREE.Scene();
const roof=new World(roofScene,'meridian');
player.world=roof;
const roofEnemies=new EnemyManager({scene:roofScene,world:roof,player,callbacks:silent});
check('observatory has solid supported spawns and a sheltered entrance',()=>{
  assert.ok(clearPosition(roof,roof.spawn));
  for(const e of roofEnemies.enemies) {
    assert.ok(clearPosition(roof,e.position),'solid '+e.id);
    assert.ok(!roof.lineOfSight(roof.spawn.clone().add(v(0,1.66,0)),e.getHeadSphere().center),'visible '+e.id);
  }
});
check('a full wall culls the costume but never a partial silhouette or a doorway',()=>{
  const eye=v(0,1.66,33);
  assert.ok(roof.occluded(eye,v(0,0,22),1.55));
  assert.ok(!roof.occluded(eye,v(9,0,27),1.55));
  assert.ok(!roof.occluded(v(12,1.66,32),v(12,0,27),1.55));
});
check('distant character instances keep finite transforms, with the full rig on approach',()=>{
  const camera=new THREE.PerspectiveCamera(78,16/9,.03,180);
  camera.position.set(0,15,60);
  roofEnemies.prepareRender(camera);
  const mesh=roofEnemies.distant.mesh;
  assert.ok(mesh.count>0 && mesh.count<=mesh.instanceMatrix.count);
  assert.ok(mesh.instanceMatrix.array.every(Number.isFinite));
  const e=roofEnemies.enemies[0];
  camera.position.copy(e.position).add(v(0,1.66,1));
  roofEnemies.prepareRender(camera);
  assert.ok(e.root.visible && e.visual.visible);
});
check('both wings, central stairs, summit and lift are walkable in both directions',()=>{
  for(const side of [-1,1]) {
    reset(0,0,33);
    const path=[[9*side,31],[18.5*side,26],[18.5*side,15],[21*side,15],[21*side,4],[21*side,-3],[25*side,-3],
      [21*side,-3],[21*side,-12],[13*side,-12],[13*side,-13],[2*side,-13],[0,-19],[0,-29],[0,-33],
      [-14,-33],[-19,-33],[-19,-30],[-24,-30],[-19,-30],[-19,-34],[0,-34],[18,-34],[24,-34]];
    for (const p of path) walkTo(...p);
    assert.ok(roof.atExit(player.position));
    for (const p of path.reverse()) walkTo(...p);
    walkTo(0,33);assert.equal(player.position.y,0);
  }
  reset(0,0,5);walkTo(0,-7);assert.equal(player.position.y,3);
  walkTo(0,5);assert.equal(player.position.y,0);
});
check('observatory sight has a tracking margin, local noise and gradual distance penalty',()=>{
  const e=roofEnemies.enemies[0], tuning=roof.encounter;
  try {
    const sight=d=>{reset(e.position.x,e.floor,e.position.z-d);e.updateVision();return e.visiblePlayer;};
    roofEnemies.alertAll(e.position.clone(),'gunshot');
    for(const other of roofEnemies.enemies) {
      const offset=other.position.clone().sub(e.position);
      assert.equal(other.alerted,Math.hypot(offset.x,offset.z)<=16);
    }
    assert.ok(!e.canSuppress());
    e.world={encounter:tuning,lineOfSight:()=>true};
    e.state='aim'; e.aimTimer=.01;
    assert.ok(!sight(19) && sight(17) && e.aimTimer>=.75);
    assert.ok(sight(20) && !sight(22) && !e.canSuppress() && !sight(20));
    for(const d of [8,15,21]) {
      e.lastKnown.copy(e.position); e.lastKnown.z-=d;
      e.world.encounter=null;
      const baseline=e.computeSpread('body');
      e.world.encounter=tuning;
      assert.ok(Math.abs(e.computeSpread('body')/baseline-({8:1,15:2,21:3})[d])<1e-6);
    }
    e.world.encounter=null;
    assert.ok(sight(38));
  } finally {e.world=roof;roofEnemies.reset();}
});
check('observatory route exposure stays bounded with every guard alerted at spawn',()=>{
  const samples=[[0,0,33],[0,0,5],[0,3,-7],[0,3,-19],[0,6,-29],[0,6,-33],[24,6,-34]];
  for(const side of [-1,1]) {
    for(const [x,y,z] of [[9,0,31],[18.5,0,26],[18.5,0,15],[21,0,15],[21,3,4],[21,3,-3],
      [25,3,-3],[21,3,-12],[13,3,-12],[2,3,-13],[19,6,-33],[19,6,-30],[24,6,-30]]) {
      samples.push([x*side,y,z]);
    }
  }
  try {
    let exposed=0;
    for(const point of samples) {
      reset(...point);
      assert.ok(clearPosition(roof,player.position));
      const seen=roofEnemies.enemies.filter(e=>{
        e.visiblePlayer=false; e.alerted=true; e.updateVision();
        return e.visiblePlayer;
      }).length;
      if(seen) exposed++;
      assert.ok(seen<=4,point.join(','));
    }
    assert.ok(exposed>samples.length*.75);
  } finally {roofEnemies.reset();}
});
check('relay requires local sustained interaction, both orders, all links, then extraction',()=>{
  for(const order of [[0,1],[1,0]]) {
    const m = new Mission(roof), lift=v(24,6,-34);
    const [a,b,c]=[...order,2].map(i=>m.stations[i]);
    m.update(10,c.position,true);
    assert.equal(c.progress,0);
    m.update(1,a.position,true); m.update(4,lift,true);m.update(1,a.position,false);
    assert.equal(a.progress,.5);
    assert.equal(m.update(1,a.position,true),a);
    assert.equal(m.update(2,b.position,true),b);
    assert.equal(m.won(lift),false);
    const restored = new Mission(roof,{completed:m.completed});
    assert.deepEqual(restored.targets,[c]);
    restored.update(4,c.position,true);
    assert.ok(!restored.won(c.position) && restored.won(lift));
  }
  roofEnemies.reset(['M-1','M-2']);assert.equal(roofEnemies.remaining,16);
  roofEnemies.dispose();roof.dispose();assert.equal(roofScene.children.length,0);
});
const portScene=new THREE.Scene(), port=new World(portScene,'harbor');
const pitScene=new THREE.Scene(), pit=new World(pitScene,'endless');
player.world=port;
check('a fast turn uses full mouse travel, ground braking stops drift, jump can be queued',()=>{
  reset(0,0,36);
  input.dx=250;tick();
  assert.ok(Math.abs(player.yaw+250*.00225)<.00001);
  reset(0,0,36);
  input.keys.add('KeyW'); tick(30); input.clear();
  const stop=player.position.clone();tick(30);
  assert.ok(player.position.distanceTo(stop)<.2);
  player.grounded=false;player.position.y=.04;player.velocity.y=-3;
  input.pressed.add('Space');tick(6);
  assert.ok(!player.grounded && player.velocity.y>0);
  reset(0,0,36);
});
const crew = new EnemyManager({scene:portScene,world:port,player,callbacks:silent});
check('harbor guard posts and patrol lanes are clear',()=>{
  reset(0,0,36);
  assert.ok(clearPosition(port,player.position));
  for(const guard of crew.enemies){
    assert.ok(clearPosition(port,guard.position),guard.id);
    if(guard.patrol)assert.ok(clearRoute(port,...guard.patrol),guard.id+' patrol');
    guard.updateVision();
    assert.ok(!guard.visiblePlayer,guard.id+' at spawn');
  }
});
check('the quay can be walked from spawn through every bend to the ferry',()=>{
  reset(0,0,36);walkTo(-6,36);
  const m=new Mission(port);
  for(const p of m.convoy.path)walkTo(p.x,p.z);
  walkTo(6,-36);walkTo(0,-36);
  assert.ok(port.atExit(player.position) && !m.won(player.position));
});
check('escort waits, advances, saves and resumes at each mooring before extraction',()=>{
  let m=new Mission(port);
  const start=m.convoy.position.clone(),end=v(0,0,-36);
  m.update(.5,port.spawn,true);
  assert.equal(m.completed.length,0);
  assert.ok(m.update(.1,start,true));
  m.update(.2,start,false);
  const wait=m.convoy.position.clone();
  m.update(10,end,false);
  assert.ok(wait.equals(m.convoy.position) && !m.won(end));
  for(let i=0;i<900&&!m.convoy.done;i++) {
    const saved=m.update(.1,m.convoy.position,false);
    if(saved) {
      m=new Mission(port,{completed:m.completed});
      assert.ok(m.convoy.position.equals(saved.position));
    }
  }
  assert.equal(m.completed.length,4);
  assert.ok(m.won(end) && !m.won(start));
  assert.equal(m.convoy.progress,100);
});
check('all fifteen birds have free space, ground and a clear pickup path',()=>{
  for(const map of [world,hotel,roof,port,pit]){
    assert.equal(map.folds.items.length,3);
    for(const item of map.folds.items) {
      const p=item.root.position;
      assert.ok(clearPosition(map,p,.4),map.id+' '+p.toArray());
      assert.ok(map.folds.nearby(map,p)===item,'unreachable '+map.id+' '+p.toArray());
      assert.ok(!map.folds.nearby(map,p.clone().setY(p.y+3)));
    }
  }
});
check('harbor reflection reuses the target, skips low quality, restores rendering and disposes',()=>{
  const eye=new THREE.PerspectiveCamera(78,1.6,.03,180);
  eye.position.set(-15,1.66,21);
  let rendered=0,mirror,disposed=false;
  const previous={},renderer={
    current:previous,getRenderTarget(){return this.current;},
    setRenderTarget(t){this.current=t;},
    render(backdrop,camera){
      assert.ok(!backdrop.getObjectByName('courier'));
      assert.ok(backdrop.getObjectByName('port-authority'));
      assert.ok(Math.abs(camera.position.y+4.58)<.001);
      rendered++;
      mirror=this.current;
    }
  };
  port.reflect(renderer,eye,'low');
  assert.equal(rendered,0);
  port.reflect(renderer,eye,'auto');port.reflect(renderer,eye,'auto');
  assert.equal(rendered,1);
  assert.equal(renderer.current,previous);
  mirror.addEventListener('dispose',()=>{disposed=true;});
  eye.position.x+=1;port.update(.1);
  renderer.render=()=>{throw Error('interrupted');};
  assert.throws(()=>port.reflect(renderer,eye,'auto'),/interrupted/);
  assert.equal(renderer.current,previous);
  port.disposeReflection();
  assert.equal(disposed,true);
});
check('harbor patrols walk before contact and remain on the pier',()=>{
  reset(0,0,36);
  const e=crew.enemies.find(g=>g.patrol);
  const start=e.position.clone();
  for(let i=0;i<270;i++)crew.update(1/60);
  assert.ok(start.distanceTo(e.position)>.45);
  for(const g of crew.enemies)assert.ok(clearPosition(port,g.position));
  crew.dispose();port.dispose();assert.equal(portScene.children.length,0);
});
check('endless pit keeps spawn points, the opening cast and the floor lattice legal',()=>{
  assert.equal(pit.objective,'endless');
  assert.equal(pit.enemySpecs.length,3);
  assert.ok(pit.spawnPoints.length>=14);
  assert.ok(pit.arenaZone[1]-pit.arenaZone[0]>=37);
  for(const sign of [-1,1]) {
    const edge=sign*17.6;
    assert.ok(clearRoute(pit,v(edge,0,-17.6),v(edge,0,17.6),.34));
    assert.ok(clearRoute(pit,v(-17.6,0,edge),v(17.6,0,edge),.34));
    assert.ok(clearRoute(pit,v(-17.6,0,sign*9.6),v(17.6,0,sign*9.6),.34));
  }
  assert.ok(clearPosition(pit,pit.spawn,.34));
  for(const p of pit.spawnPoints){
    const at=v(p.x,0,p.z);
    assert.ok(clearPosition(pit,at,.4),`spawn point ${p.x},${p.z}`);
    assert.ok(p.x>=pit.arenaZone[0]&&p.x<=pit.arenaZone[1]&&p.z>=pit.arenaZone[2]&&p.z<=pit.arenaZone[3]);
  }
  assert.ok(pit.navigationNodes.length>=100);
  const eye=v(pit.spawn.x,1.66,pit.spawn.z);
  for(const spec of pit.enemySpecs){
    const at=v(spec.x,0,spec.z);
    assert.ok(clearPosition(pit,at,.3),spec.id);
    assert.ok(!pit.lineOfSight(eye,v(spec.x,1.66,spec.z)),spec.id+' visible from spawn');
  }
});
check('The Pit doubles the player torso-hit limit while headshots stay lethal',()=>{
  const before=player.world;
  player.world=pit; reset(0,0,13);
  for(let i=0;i<3;i++){ player.takeDamage('body'); assert.equal(player.dead,false); assert.equal(player.woundLevel,1); }
  player.takeDamage('body'); assert.equal(player.woundLevel,2);
  player.takeDamage('body'); assert.equal(player.dead,false);
  assert.equal(player.bodyHits,5);
  player.takeDamage('body'); assert.equal(player.dead,true);
  assert.equal(player.deathCause,'body');
  player.world=pit; reset(0,0,13); player.takeDamage('head');
  assert.equal(player.dead,true);
  assert.equal(player.deathCause,'head');
  // Story chapters keep the original three torso hits.
  player.world=world; reset(0,0,20);
  player.takeDamage('body'); assert.equal(player.dead,false);
  player.takeDamage('body'); assert.equal(player.woundLevel,2); assert.equal(player.dead,false);
  player.takeDamage('body'); assert.equal(player.dead,true);
  player.world=before; reset(0,0,20);
});
check('the pit disposes and rebuilds cleanly in another scene',()=>{
  const again=new THREE.Scene();
  const rebuilt=new World(again,'endless');
  assert.equal(rebuilt.enemySpecs.length,3);
  assert.equal(rebuilt.folds.items.length,3);
  rebuilt.dispose();
  assert.equal(again.children.length,0);
  pit.dispose();
  assert.equal(pitScene.children.length,0);
});
console.log(`${count} regression checks passed.`);
