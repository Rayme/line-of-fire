/* global __LOF */
const qa = window.__LOF;
const report = document.getElementById('verify-results');
const shaderErrors=[];
const runtimeErrors=[];
window.addEventListener('error',event=>runtimeErrors.push(event.message));
window.addEventListener('unhandledrejection',event=>runtimeErrors.push(String(event.reason)));
const logError=console.error.bind(console);
console.error=(...parts)=>{runtimeErrors.push(parts.join(' '));logError(...parts);};
qa.renderer.debug.onShaderError=(gl,program,vs,fs)=>{
  const message=gl.getProgramInfoLog(program)+' '+gl.getShaderInfoLog(vs)+' '+gl.getShaderInfoLog(fs);
  shaderErrors.push(message);
  report.textContent='FAIL '+message;
};
const originalLock = qa.requestLock.bind(qa);
const originalDamage = qa.player.takeDamage.bind(qa.player);
let coverDemoActive = false;
document.getElementById('verify-hide').onclick = (event) => { event.target.parentElement.hidden = true; };
function requireQA(condition, label) { if (!condition) throw new Error(label); }
function startQA(mapId = 'interior') {
  coverDemoActive = false;
  qa.shoulder.enabled=false;
  qa.player.takeDamage = originalDamage;
  qa.requestLock = () => {};
  qa.debugNoAI = true;
  qa.changeMap(mapId);
  qa.debugStart();
}
function framesQA(n) { for (let i = 0; i < n; i++) { qa.update(1 / 60); qa.input.endFrame(); } }
for(const [id,frames] of [['drop',25],['insert',44]]) {
  document.getElementById('verify-'+id).onclick=()=>{
    startQA('meridian');
    qa.player.ammo=4; qa.player.startReload();
    framesQA(frames);
    qa.state='paused';
    qa.forceRender=true;
    report.textContent='Reload · '+id;
  };
}
function dockQA(third){
  startQA('harbor');
  qa.debugTeleport(-6,0,32.6);
  qa.debugLook(.14,-.04);
  qa.shoulder.enabled=third;
  framesQA(5);
  qa.state='paused';qa.forceRender=true;
}
document.getElementById('verify-pier').onclick=()=>dockQA(false);
document.getElementById('verify-shoulder').onclick=()=>dockQA(true);
document.getElementById('verify-bird').onclick=()=>{
  startQA('harbor');qa.debugTeleport(-15.7,0,25.7);qa.debugLook(.09,-.2);
  framesQA(63);qa.state='paused';qa.forceRender=true;
};
document.getElementById('verify-water').onclick=()=>{
  startQA('harbor');qa.debugTeleport(16.8,0,4);qa.debugLook(-1.05,-.26);
  framesQA(52);qa.state='paused';qa.forceRender=true;
};
for(const which of ['runner','reload3']){
  document.getElementById('verify-'+which).onclick=()=>{
    dockQA(true);
    qa.state='playing';
    qa.debugTeleport(-6,0,32.9);qa.debugLook(.24,-.13);
    if(which==='reload3'){qa.player.ammo=3;qa.player.startReload();}
    else qa.input.keys.add('KeyC');
    for(let i=0;i<40;i++){framesQA(1);qa.shoulder.view(qa,1/60);}
    qa.state='paused';qa.forceRender=true;
  };
}
function counterFiringQA() {
  startQA('hotel');qa.debugTeleport(2.1,0,32.8);qa.debugLook(.06,-.08);framesQA(90);
  requireQA(!qa.player.weaponObstructed && qa.player.weaponCompression>0,'close counter keeps a compact firing hold');
  requireQA(document.getElementById('weapon-clearance').classList.contains('hidden'),'clear barrel has no blocked hint');
  qa.debugFire();requireQA(qa.player.ammo===11,'shoot over the actual hotel counter');
  qa.input.keys.add('KeyC');framesQA(90);
  requireQA(qa.player.weaponObstructed,'crouched barrel stays behind cover');
  requireQA(!document.getElementById('weapon-clearance').classList.contains('hidden'),'blocked barrel explains how to move');
  qa.player.fireCooldown=0;qa.debugFire();requireQA(qa.player.ammo===11,'no firing through the counter');
  qa.input.clear();framesQA(90);qa.player.fireCooldown=0;qa.debugFire();
  requireQA(qa.player.ammo===10 && !qa.player.weaponObstructed,'standing restores fire');
  framesQA(90);
}
document.getElementById('verify-counter').onclick=()=> {
  try {counterFiringQA();report.textContent=`PASS close counter / compact hold ${qa.player.weaponCompression.toFixed(2)} / ammo ${qa.player.ammo}`;}
  catch(e) {report.textContent=`FAIL ${e.stack}`;console.error(e);}
};
for(const pose of ['idle','aim']) document.getElementById(`verify-rig-${pose}`).onclick=()=> {
  startQA(); qa.state='paused'; qa.player.setWeaponVisible(false);
  qa.world.addBox({x:100,z:0,y:-.5,w:10,d:10,h:.5,material:'floor',name:'rig-floor'});
  qa.world.addBox({x:100,z:-1.8,w:7,d:.2,h:3,material:'concreteLight',name:'rig-background'});
  const e=qa.enemies.enemies[0]; e.position.set(100,0,0);e.root.position.copy(e.position);
  e.yaw=Math.PI;e.root.rotation.y=Math.PI;e.cover=null;e.coverPhase='none';e.lean=0;e.crouchT=0;
  e.alerted=pose==='aim';e.state='aim';e.weaponRaise=pose==='aim'?1:0;e.time=0;e.flinch=0;
  e.animateIdle(0);e.aimGun(e.getSceneForwardPoint(5,pose==='aim'?1.35:.25));e.updateArms();
  qa.camera.position.set(100.95,1.1,2.2);qa.camera.lookAt(100,.94,0);
  qa.renderer.render(qa.scene,qa.camera);
  report.textContent=`${pose} / shoulder-elbow-wrist / left hand ${pose==='aim'?'supports pistol':'clear of waist'}`;
};
function blockedPeekQA() {
  for(let sample=0;sample<3;sample++) {
    startQA('hotel'); startQA(); qa.debugTeleport(103,0,-4);
    qa.world.addBox({x:100,z:0,y:-.5,w:16,d:16,h:.5,material:'floor',name:'recover-floor'});
    qa.world.addBox({x:100,z:0,w:2,d:.5,h:2.3,name:'stale-cover'});
    const box=qa.world.colliders.at(-1),e=qa.enemies.enemies[0];
    e.position.set(100.9,0,.65);e.root.position.copy(e.position);e.zone=[94,106,-6,6];e.aggression=0;
    e.alert(qa.player.position,'visual');e.rememberPlayer();e.visiblePlayer=true;
    e.yaw=Math.atan2(-2.1,4.65);e.root.rotation.y=e.yaw;
    e.cover={box,hide:e.position.clone().setX(100),peek:e.position.clone(),lean:1,crouch:false,threat:qa.player.getHeadSphere().center};
    e.coverPhase='exposed';e.state='aim';e.aimTimer=.05+sample*.1;e.lean=1;e.weaponRaise=1;e.time=0;
    e.animateIdle(0);e.aimGun(e.getAimPoint('body'));e.updateArms();
    const p=e.gun.localToWorld(e.gun.userData.muzzle.clone().set(0,.05,-.1));
    qa.world.addBox({x:p.x,z:p.z,y:p.y-.07,w:.2,d:.2,h:.14,name:'muzzle-obstruction'});
    qa.scene.updateMatrixWorld(true);e.updateVision();e.aimGun(e.getAimPoint('body'));
    requireQA(e.visiblePlayer && e.weaponObstructed,'visible target with obstructed gun');
    qa.player.takeDamage=()=>false;
    for(let i=0;i<1440 && e.shotsFired<3;i++) e.update(1/120,{grace:0});
    requireQA(e.shotsFired>=3 && (e.peekAdjustments>0 || e.rejectedCover.has(box)),'must recover and fire a complete burst');
  }
}
function bulletHolesQA(showResult=true) {
  startQA('hotel'); qa.debugTeleport(-1.2,0,40); qa.debugLook(0,0); framesQA(90);
  for(const [yaw,pitch] of [[-.1,0],[.07,-.08],[-.04,.09],[.04,-.03],[.11,.04]]) {
    qa.player.fireCooldown=0; qa.player.shake=0; qa.debugLook(yaw,pitch); qa.debugFire();
  }
  requireQA(qa.effects.bulletHoles.length===5,'five player shots leave five marks');
  const enemy=qa.enemies.enemies[0];
  const muzzle=qa.player.position.clone().set(-.4,1.3,40),target=muzzle.clone().setZ(38);
  qa.resolveEnemyShot(enemy,{muzzle,target,targetPart:'body',spread:0});
  requireQA(qa.effects.bulletHoles.length===6,'enemy shot leaves a mark too');
  qa.effects.update(10); requireQA(qa.effects.bulletHoles.length===6,'marks persist after sparks');
  qa.state='paused'; qa.player.setWeaponVisible(false);
  qa.camera.position.set(-1.2,1.62,39.25); qa.camera.lookAt(-1.2,1.62,38);
  if(showResult) report.textContent='PASS six persistent bullet holes / player + enemy / one render batch';
}
document.getElementById('verify-holes').onclick=()=> { try {bulletHolesQA();} catch(e) {report.textContent=`FAIL ${e.stack}`; console.error(e);} };
async function lowAudioQA() {
  const metrics=[];
  for(const sound of ['hurt','death']) {
    const ctx=new OfflineAudioContext(1,48000,24000), audio=new qa.audio.constructor();
    audio.ctx=ctx; audio.master=ctx.createGain(); audio.master.gain.value=.58; audio.master.connect(ctx.destination);
    audio.delaySend=ctx.createGain(); audio.delaySend.connect(audio.master);
    audio.noiseBuffer=audio.buildNoise(2); audio.ready=true; audio[sound](2);
    const buffer=await ctx.startRendering(), data=buffer.getChannelData(0);
    let peak=0; for(const sample of data) {requireQA(Number.isFinite(sample),'finite audio samples');peak=Math.max(peak,Math.abs(sample));}
    requireQA(peak>.01 && peak<1,'audible signal without clipping');
    const energy=f=> {
      let re=0,im=0;
      for(let i=0;i<4096;i++) {const sample=data[i]*(.5-.5*Math.cos(2*Math.PI*i/4095));re+=sample*Math.cos(i*f*2*Math.PI/24000);im+=sample*Math.sin(i*f*2*Math.PI/24000);}
      return re*re+im*im;
    };
    const low=[60,80,100,150,200,300].reduce((sum,f)=>sum+energy(f),0);
    const high=[2400,2800,3200,3600].reduce((sum,f)=>sum+energy(f),0);
    requireQA(high/low<.02,'low body sound without the previous high ringing');
    metrics.push(`${sound}: high/low ${(high/low).toFixed(5)}, peak ${peak.toFixed(2)}`);
  }
  return metrics.join(' / ');
}
document.getElementById('verify-low-audio').onclick=async()=> {
  try {report.textContent=`PASS ${await lowAudioQA()}`;} catch(e) {report.textContent=`FAIL ${e.stack}`;console.error(e);}
};
document.getElementById('verify-wall').onclick=()=> {
  startQA('hotel'); qa.debugTeleport(0.05,0,38.75); qa.debugLook(-0.25,0);
  framesQA(90);
  report.textContent=`wall / retract ${qa.player.weaponRetraction.toFixed(2)} / fire blocked ${qa.player.weaponObstructed}`;
};
document.getElementById('verify-peek-ads').onclick=()=> {
  startQA('hotel'); qa.debugTeleport(0.1,0,39.2); qa.debugLook(0,-0.01);
  qa.input.keys.add('KeyE'); qa.input.mouse[2]=true; framesQA(90);
  report.textContent=`ADS peek / wrist roll ${qa.player.weapon.rotation.z.toFixed(3)} / clear ${!qa.player.weaponObstructed}`;
};
function fireAtQA(index, part) {
  qa.player.fireCooldown = 0; qa.player.shake = 0;
  qa.debugAimAt(index, part); qa.scene.updateMatrixWorld(true); qa.debugFire();
}
function viewQA(place) {
  startQA();
  if (place === 'archive') { qa.debugTeleport(-8, 0, 4); qa.debugLook(1.35, -0.03); }
  else if (place === 'catwalk') { qa.debugTeleport(14, 6, -18); qa.debugLook(-0.7, -0.02); }
  else { qa.debugTeleport(3.4, 0, 10.5); qa.debugLook(0.08, 0.02); }
  report.textContent = place;
}
for (const place of ['lobby', 'archive', 'catwalk']) {
  document.getElementById(`verify-${place}`).onclick = () => viewQA(place);
}
for(const place of ['hotel','gallery','exit']) {
  document.getElementById(`verify-${place}`).onclick=()=> {
    startQA('hotel');
    if(place==='gallery') { qa.debugTeleport(13.8,3,-7); qa.debugLook(0.25,-0.01); }
    else if(place==='exit') { qa.debugTeleport(-12,6,-59.5); qa.debugLook(0,-0.02); }
    else { qa.debugTeleport(0,0,60.5); qa.debugLook(0.4,-0.04); }
    report.textContent=place;
  };
}
for(const side of [-1,1]) {
  document.getElementById(side<0?'verify-peek-left':'verify-peek-right').onclick=()=> {
    startQA('hotel'); qa.debugTeleport(0.1,0,39.2); qa.debugLook(0,-0.01);
    qa.input.keys.add(side<0?'KeyQ':'KeyE'); framesQA(60);
    report.textContent=`${side<0?'Q / left':'E / right'} lean ${qa.player.peekAmount.toFixed(2)}`;
  };
}
document.getElementById('verify-enemy-peek').onclick=()=> {
  startQA(); qa.debugTeleport(-8,0,4); qa.debugLook(2.214,-0.02);
  const enemy=qa.enemies.enemies[0]; enemy.updateVision(); enemy.coverDecisionTimer=0;
  qa.player.takeDamage=()=>false;
  for(let i=0;i<1800;i++) {
    enemy.update(1/120,{grace:0});
    if(enemy.coverPhase==='exposed' && Math.abs(enemy.leanPivot.rotation.z)>0.5 && enemy.weaponRaise>0.95 && !enemy.weaponObstructed) break;
  }
  qa.state='paused'; qa.player.setWeaponVisible(false);
  const head=enemy.getHeadSphere().center;
  const toward=qa.player.position.clone().sub(enemy.position).setY(0).normalize();
  qa.camera.position.copy(enemy.position).addScaledVector(toward,3.6).add({x:0,y:1.4,z:0});
  qa.camera.lookAt(head.clone().add({x:0,y:-.55,z:0}));
  report.textContent=`enemy lean ${enemy.getDebugState().peek.toFixed(2)} / clear muzzle ${!enemy.weaponObstructed}`;
};
for (const pose of ['guard', 'aim', 'cover', 'crouch']) {
  document.getElementById(`verify-${pose}`).onclick = () => {
    startQA(); qa.debugTeleport(-8, 0, 4); qa.debugLook(2.214, -0.02);
    const enemy = qa.enemies.enemies[0];
    if (pose === 'guard') { report.textContent = 'Guard / low ready'; return; }
    enemy.updateVision(); enemy.coverDecisionTimer = pose === 'aim' ? 99 : 0;
    if (pose === 'aim') {
      for (let i = 0; i < 30; i++) enemy.update(1 / 60, { grace: 0 });
      report.textContent = 'Raised / aiming'; return;
    }
    qa.player.takeDamage = () => false;
    coverDemoActive = true; let previous = performance.now();
    const animate = now => {
      if (!coverDemoActive) return;
      enemy.update(Math.min(0.05, (now - previous) / 1000), { grace: 0 }); previous = now;
      report.textContent = `${enemy.getDebugState().pose} / ${enemy.coverPhase} / shots ${enemy.shotsFired}`;
      if (pose === 'crouch' && enemy.crouchT > 0.99) {
        coverDemoActive = false; qa.state = 'paused';
        // Observe the frozen pose from behind cover without moving the target.
        qa.player.setWeaponVisible(false);
        const box = enemy.cover.box;
        const behind = enemy.position.clone().sub({x:(box.minX+box.maxX)/2,y:enemy.floor,z:(box.minZ+box.maxZ)/2}).normalize();
        qa.camera.position.copy(enemy.position).addScaledVector(behind, 2.8).add({x:0,y:1.7,z:0});
        qa.camera.lookAt(enemy.position.clone().add({ x: 0, y: 0.65, z: 0 }));
        return;
      }
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  };
}
document.getElementById('verify-run').onclick = async () => {
  report.textContent = '';
  const pass = (text) => { report.textContent += `PASS ${text}\n`; };
  try {
    startQA('hotel'); startQA(); // Clear geometry left by standalone QA demos.
    qa.pauseGame(); requireQA(qa.state === 'paused' && !qa.ui.pause.classList.contains('hidden'), 'pause');
    qa.resumeGame(); requireQA(qa.state === 'playing' && qa.ui.pause.classList.contains('hidden'), 'resume');
    pass('pause / resume');
    qa.debugTeleport(-12, 0, 9.8); fireAtQA(0, 'head');
    requireQA(qa.enemies.enemies[0].dead && qa.stats.headshots === 1, 'headshot ray'); pass('one headshot kill');
    qa.debugTeleport(15, 0, 8.7); fireAtQA(1, 'body');
    requireQA(!qa.enemies.enemies[1].neutralized, 'first torso');
    fireAtQA(1, 'body'); requireQA(!qa.enemies.enemies[1].neutralized, 'second torso survives');
    fireAtQA(1, 'body'); requireQA(qa.enemies.enemies[1].downed, 'third torso'); pass('three torso hits down');
    qa.input.mouse[0] = true; qa.input.mousePressed[0] = true;
    qa.player.fireCooldown = 0; framesQA(1); const ammo = qa.player.ammo; framesQA(120);
    requireQA(qa.player.ammo === ammo, 'held trigger'); qa.input.clear(); pass('held trigger fires once');
    qa.input.pressed.add('KeyR'); framesQA(26);
    const pose=qa.player.weapon.userData.reload;
    requireQA(pose.active && pose.old.position.y<-.2 && !pose.fresh.visible,'outgoing magazine');
    framesQA(19);
    requireQA(pose.fresh.visible && !pose.old.visible && pose.hand.position.y<-.2,'incoming magazine');
    framesQA(45);
    requireQA(qa.player.ammo===12 && !pose.active && pose.old.visible && !pose.fresh.visible,'reload');
    pass('reload: drop, new magazine, return');
    qa.debugNeutralizeAll(); framesQA(90);
    requireQA(qa.state === 'cleared' && !qa.ui.end.classList.contains('hidden'), 'victory'); pass('victory overlay');
    startQA(); qa.debugDamage('body'); qa.debugDamage('body'); requireQA(!qa.player.dead, 'critical');
    qa.debugDamage('body'); framesQA(120);
    requireQA(qa.state === 'dead' && !qa.ui.end.classList.contains('hidden'), 'death'); pass('critical / death overlay');
    // Exercise the actual rejected-Promise fallback, then restore the real API.
    startQA(); const nativeRequest = qa.canvas.requestPointerLock;
    let attempts = 0;
    qa.canvas.requestPointerLock = () => { attempts++; return Promise.reject(new Error('QA lock denied')); };
    try { await originalLock(); } finally { qa.canvas.requestPointerLock = nativeRequest; }
    requireQA(attempts === 2 && qa.state === 'paused', 'pointer fallback'); pass('pointer-lock rejection pauses safely');
    // Actual enemy-shot resolver: tall cover protects the centred head, while
    // leaning either side exposes it to the same one-shot head damage rule.
    startQA();
    qa.world.addBox({x:100,z:0,w:12,d:12,y:-0.5,h:0.5,material:'floor',name:'QA-floor'});
    qa.world.addBox({x:100.5,z:0,w:1,d:0.5,h:2.5,name:'QA-peek-cover'});
    for(const side of [-1,1]) {
      qa.debugStart();
      qa.debugTeleport(side<0?100.1:100.9,0,1); qa.debugLook(0,0);
      const shooter=qa.enemies.enemies[0];
      shooter.position.set(side<0?99.65:101.35,0,-4); shooter.root.position.copy(shooter.position);
      shooter.yaw=Math.PI; shooter.root.rotation.y=Math.PI;
      qa.scene.updateMatrixWorld(true);
      const muzzle=shooter.position.clone().add({x:0,y:1.66,z:0});
      shooter.updateVision(); requireQA(!shooter.visiblePlayer,'head must start concealed');
      qa.resolveEnemyShot(shooter,{muzzle,target:qa.player.getHeadSphere().center,targetPart:'head',spread:0});
      requireQA(!qa.player.dead && qa.player.bodyHits===0,'cover must stop the shot');
      qa.input.keys.add(side<0?'KeyQ':'KeyE'); framesQA(60);
      requireQA(qa.player.peekAmount*side>0.99,'Q/E full lean');
      requireQA(qa.camera.rotation.z*side<0,'opposite camera roll');
      shooter.updateVision(); requireQA(shooter.visiblePlayer,'exposed head must be visible');
      qa.resolveEnemyShot(shooter,{muzzle,target:qa.player.getHeadSphere().center,targetPart:'head',spread:0});
      requireQA(qa.player.dead && qa.player.deathCause==='head','lean headshot must kill');
    }
    pass('Q/E: hidden head protected; exposed leaning head detected and killed in one shot');
    qa.changeMap('hotel'); // Dispose the temporary shooting range with its map.
    for(const side of [-1,1]) {
      startQA(); qa.debugTeleport(-12,0,9.8);
      const target=qa.enemies.enemies[0]; target.yaw=0; target.root.rotation.y=0;
      target.cover={lean:side,crouch:false,hide:target.position.clone()}; target.coverPhase='exposed'; target.lean=side;
      target.animateIdle(1); target.updateArms(); fireAtQA(0,'head');
      requireQA(target.dead && qa.stats.headshots===1,'leaning enemy headshot');
    }
    pass('both enemy lean directions retain a one-shot shootable head');
    startQA(); qa.debugTeleport(-8, 0, 4); qa.debugLook(2.214, -0.02);
    const actor = qa.enemies.enemies[0];
    requireQA(actor.weaponRaise === 0, 'guard pose');
    actor.updateVision(); actor.coverDecisionTimer = 0; qa.player.takeDamage = () => false;
    const phases = new Set(); let ducked = false, shotFromCover = false;
    for (let i = 0; i < 1800; i++) {
      actor.update(1 / 120, { grace: 0 }); phases.add(actor.coverPhase);
      if (actor.crouchT > 0.98) ducked = true;
      if (actor.shotsFired >= 3) shotFromCover = true;
      if (ducked && shotFromCover && actor.coverPhase === 'moving') break;
    }
    requireQA(ducked && shotFromCover && phases.has('exposed'), 'cover / peek cycle');
    pass('guard / crouch / peek / three-shot burst / retreat');
    startQA('hotel');
    requireQA(qa.world.objective==='escape' && qa.enemies.total===16,'hotel mission');
    for(const enemy of qa.enemies.enemies) {
      enemy.updateVision(); requireQA(!enemy.visiblePlayer && !enemy.hasVisualMemory,'concealed hotel spawn');
    }
    pass('furnished hotel spawn is hidden from all sixteen guards');
    qa.debugNeutralizeAll(); framesQA(90);
    requireQA(qa.state==='playing' && qa.ui.end.classList.contains('hidden'),'clearing hotel must not win');
    qa.debugTeleport(-12,0,-62.5); requireQA(!qa.checkObjective(),'wrong floor exit');
    startQA('hotel');
    qa.debugTeleport(-12,6,-62.5); framesQA(60);
    requireQA(qa.state==='cleared' && qa.enemies.remaining===16 && qa.ui.endTitle.textContent==='EXTRACTED','exit with live hostiles');
    pass('hotel: exit wins with live enemies; clearing alone and wrong floor cannot win');
    startQA('hotel');
    hotelWalk: for(const target of qa.world.route.slice(1)) {
      let arrived=false;
      for(let i=0;i<2400;i++) {
        const dx=target.x-qa.player.position.x, dz=target.z-qa.player.position.z;
        if(Math.hypot(dx,dz)<0.07) { arrived=true; qa.input.clear(); qa.player.velocity.set(0,0,0); break; }
        qa.player.yaw=Math.atan2(-dx,-dz); qa.input.keys.add('KeyW');
        qa.update(1/120); qa.input.endFrame();
        if(qa.state==='victory') break hotelWalk;
      }
      requireQA(arrived && Math.abs(qa.player.position.y-target.y)<0.03,'hotel walk route / stairs');
    }
    framesQA(60); requireQA(qa.state==='cleared' && qa.enemies.remaining===16,'walk to exit');
    pass('entire hotel route walked through both stair flights to extraction');
    startQA('hotel'); qa.player.dead=true; qa.debugTeleport(-12,6,-62.5);
    requireQA(!qa.checkObjective(),'dead player cannot extract'); pass('dead player cannot extract');
    startQA('hotel'); qa.debugTeleport(0,0,48); qa.debugLook(0,-0.02);
    requireQA(qa.scene.children.filter(o=>o.name==='hotel').length===1 && !qa.scene.children.some(o=>o.name==='interior'),'map cleanup');
    pass('switching maps updates mission and removes previous scene');
    startQA('hotel'); qa.debugTeleport(0.05,0,38.75); qa.debugLook(-0.25,0); framesQA(90);
    requireQA(qa.player.weaponObstructed && qa.player.weapon.visible,'visible tucked weapon at actual hotel cover');
    qa.debugFire(); requireQA(qa.player.ammo===12 && qa.player.shotsFired===0,'blocked gun cannot consume ammo or shoot');
    qa.debugTeleport(0.05,0,40); framesQA(90);
    requireQA(!qa.player.weaponObstructed && qa.player.weaponRetraction<.001,'weapon extends after leaving cover');
    qa.debugFire(); requireQA(qa.player.ammo===11,'clear gun fires again');
    pass('hotel cover: tuck / block fire without ammo loss / extend and fire');
    for(const side of [-1,1]) {
      startQA('hotel'); qa.debugTeleport(1.7,0,44); qa.debugLook(0,0);
      qa.input.keys.add(side<0?'KeyQ':'KeyE'); qa.input.mouse[2]=true; framesQA(90);
      const p=qa.player, dot=p.weapon.userData.slide.children.find(o=>o.geometry?.type==='CircleGeometry');
      requireQA(Math.abs(p.weapon.rotation.z)>.07 && !p.weaponObstructed,'ADS peek wrist cant');
      requireQA(dot,'red dot exists');
      const onScreen=dot.getWorldPosition(p.position.clone()).project(qa.camera);
      requireQA(Math.abs(onScreen.x)<.004 && Math.abs(onScreen.y)<.004,'canted optic stays aligned');
    }
    pass('Q/E ADS: mirrored wrist pose, red dot remains on aim axis');
    counterFiringQA(); pass('hotel sideboard: stand and fire / crouch protected and blocked / stand and fire again');
    blockedPeekQA(); pass('three blocked-peek cases: reposition, clear muzzle, finish body/body/head');
    bulletHolesQA(false); pass('persistent bullet holes from actual player and enemy shots');
    startQA('hotel'); requireQA(qa.effects.bulletHoles.length===0,'new run clears marks');
    startQA('meridian');
    qa.debugTeleport(24,6,-34); framesQA(2);
    requireQA(qa.state==='playing','locked extraction');
    qa.debugTeleport(25,3,-3); qa.input.keys.add('KeyF'); framesQA(125);
    qa.debugDamage('head'); framesQA(120);
    document.getElementById('checkpoint-button').click();
    requireQA(qa.state==='playing' && qa.mission.completed.join('')==='B','restore relay checkpoint');
    qa.debugTeleport(-25,3,-3); qa.input.keys.add('KeyF'); framesQA(125);
    qa.debugTeleport(-24,6,-30); framesQA(245);
    qa.debugTeleport(24,6,-34); framesQA(60);
    requireQA(qa.state==='cleared' && qa.ui.endTitle.textContent==='SIGNAL SENT','relay exit');
    pass('observatory: lock, sync, retry, summit and extraction');
    dockQA(true);
    qa.shoulder.render(qa,1/60);
    requireQA(qa.shoulder.runner.visual.visible,'courier rendered');
    qa.state='playing';
    qa.player.ammo=3;qa.player.startReload();
    for(let i=0;i<84;i++){
      framesQA(1);
      if(i%5===0)qa.shoulder.render(qa,1/60);
      requireQA(qa.shoulder.runner.visual.visible,'third-person reload '+i);
    }
    requireQA(qa.player.ammo===qa.player.magSize,'full reload');
    requireQA(!shaderErrors.length,shaderErrors[0]);
    requireQA(qa.shoulder.runner.gun.userData.magazine.visible,'reload pose restored');
    const bird=qa.world.folds.items[0];
    requireQA(bird.bird.children.length===3,'paper bird mesh');
    const quality=qa.quality;
    qa.quality='low';qa.shoulder.render(qa,1/60);
    qa.quality=quality;qa.shoulder.render(qa,1/60);
    pass('courier reload, birds, water and material shaders');
    qa.debugTeleport(-6,0,29);qa.input.keys.add('KeyF');framesQA(4);
    requireQA(qa.checkpoint?.completed.length===1,'beacon activation');
    qa.input.clear();
    qa.debugTeleport(0,0,-36);framesQA(2);
    requireQA(qa.state==='playing','no early exit');
    for(let i=0;i<1100 && !qa.mission.convoy.done;i++){
      const p=qa.mission.convoy.position;
      qa.debugTeleport(p.x,0,p.z);qa.updateMission(.08);
    }
    qa.debugTeleport(0,0,-36);framesQA(62);
    requireQA(qa.ui.endTitle.textContent==='ALL ABOARD','ferry extraction');
    pass('harbor: shoulder camera, escort checkpoints and ferry');
    pass(`offline audio: ${await lowAudioQA()}`);
    startQA('hotel'); qa.debugTeleport(0,0,48); qa.debugLook(0,-0.02);
    qa.player.takeDamage=()=>false;
    qa.debugNoAI = false;
    qa.enemies.alertAll(qa.player.position, 'gunshot', 50);
    const times = []; let previous = performance.now();
    for (let i = 0; i < 120; i++) {
      await new Promise(requestAnimationFrame); const now = performance.now(); times.push(now - previous); previous = now;
    }
    times.sort((a, b) => a - b);
    qa.debugNoAI = true;
    pass(`render sample with AI: ${Math.round(1000 / times[60])} fps median`);
    startQA('harbor');
    qa.player.takeDamage=()=>false;
    qa.shoulder.enabled=true;
    qa.debugTeleport(-6,0,19);qa.debugLook(-.48,-.08);
    qa.debugNoAI=false;
    qa.enemies.alertAll(qa.player.position,'gunshot',14);
    const samples=[];
    for(let i=0;i<150;i++){
      const start=performance.now();
      await new Promise(requestAnimationFrame);
      if(i>=30)samples.push(performance.now()-start);
    }
    samples.sort((a,b)=>a-b);
    qa.debugNoAI=true;
    pass(`Harbor third person with AI: ${Math.round(1000/samples[60])} fps median`);
    requireQA(!shaderErrors.length,shaderErrors[0]);
    requireQA(!runtimeErrors.length,runtimeErrors[0]);
    report.textContent += 'ALL BROWSER CHECKS PASSED';
  } catch (error) { report.textContent += `FAIL ${error.stack}`; console.error(error); }
};
