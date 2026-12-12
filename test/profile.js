import * as THREE from 'three';
import { silent } from './stubs.js';
import { World } from '../src/world.js';
import { EnemyManager } from '../src/enemies.js';
import { Player } from '../src/player.js';
import { Input } from '../src/input.js';

// CPU-only repeatable benchmark. Count visible renderables after the same
// bounding sphere test as the main pass. No GPU timing or shadow passes.
const scene = new THREE.Scene();
const world = new World(scene, 'hotel');
const camera = new THREE.PerspectiveCamera(78, 16 / 9, .03, 180);
scene.add(camera);
const input = new Input();
const player = new Player({ scene, world, input, camera, audio:silent, effects:silent, ui:silent,
  callbacks:{...silent, getEnemyHitMeshes:()=>manager.getHitMeshes()} });
const manager = new EnemyManager({ scene, world, player, callbacks:silent });
player.reset(new THREE.Vector3(0,0,48),0);
player.setWeaponVisible(true);
player.pitch = -.02;
const times=[];
for(let i=0; i<120; i++) {
  const start = performance.now();
  player.update(1/60);
  manager.update(1/60);
  world.update(1/60);
  scene.updateMatrixWorld();
  manager.prepareRender?.(camera);
  if(i>=30) times.push(performance.now()-start);
}
const view = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
let renderables=0, lights=0;
scene.traverseVisible(o=>{
  if(o.isPointLight) lights++;
  if ((o.isMesh || o.isLine || o.isPoints || o.isSprite) && o.material.visible &&
     (!o.frustumCulled || (o.isSprite ? view.intersectsSprite(o) : view.intersectsObject(o)))) renderables++;
});
console.log({renderables,lights,medianUpdateMs:times.sort((a,b)=>a-b)[45].toFixed(3)});
