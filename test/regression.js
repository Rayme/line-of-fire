import assert from 'node:assert/strict';
import * as THREE from 'three';
import { World } from '../src/world.js';
import { Player } from '../src/player.js';
import { Input } from '../src/input.js';
import { Enemy, EnemyManager } from '../src/enemies.js';
import { findCover, clearPosition, clearRoute } from '../src/tactics.js';
import { facingRight, peekOffset } from '../src/peek.js';

// Only drawing is stubbed: run the actual movement, rays, weapons and AI.
const noop = () => {};
globalThis.window = new EventTarget();
globalThis.document = Object.assign(new EventTarget(), {
  createElement: () => ({ getContext: () => ({
    clearRect: noop, fillRect: noop, fillText: noop,
    beginPath: noop, moveTo: noop, lineTo: noop, closePath: noop, stroke: noop, fill: noop,
    createRadialGradient: () => ({ addColorStop: noop }),
  }) }),
});
const silent = new Proxy({}, { get: () => noop });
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
    assert.ok(arm.hand.position.distanceTo(arm.fore.position) < 0.4);
    assert.ok(arm.fore.position.distanceTo(arm.upper.position) < 0.5);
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
      assert.ok(e.getChestPoint().y < 0.5);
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
console.log(`${count} regression checks passed.`);
