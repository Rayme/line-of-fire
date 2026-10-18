/* global __LOF */
const qa = window.__LOF;
const report = document.getElementById('verify-results');
const originalLock = qa.requestLock.bind(qa);
const originalDamage = qa.player.takeDamage.bind(qa.player);
let coverDemoActive = false;
document.getElementById('verify-hide').onclick = (event) => { event.target.parentElement.hidden = true; };
function requireQA(condition, label) { if (!condition) throw new Error(label); }
function startQA(mapId = 'interior') {
  coverDemoActive = false;
  qa.player.takeDamage = originalDamage;
  qa.requestLock = () => {};
  qa.debugNoAI = true;
  qa.changeMap(mapId);
  qa.debugStart();
}
function framesQA(n) { for (let i = 0; i < n; i++) { qa.update(1 / 60); qa.input.endFrame(); } }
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
    if(enemy.coverPhase==='exposed' && Math.abs(enemy.leanPivot.rotation.z)>0.15 && enemy.weaponRaise>0.95) break;
  }
  qa.state='paused'; qa.player.setWeaponVisible(false);
  const head=enemy.getHeadSphere().center;
  const toward=qa.player.position.clone().sub(enemy.position).setY(0).normalize();
  qa.camera.position.copy(enemy.position).addScaledVector(toward,3.5).add({x:0,y:1.7,z:0});
  qa.camera.lookAt(head);
  report.textContent=`enemy lean ${enemy.getDebugState().peek.toFixed(2)}`;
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
    startQA();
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
    qa.input.pressed.add('KeyR'); framesQA(90); requireQA(qa.player.ammo === 12, 'reload'); pass('reload');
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
    report.textContent += 'ALL BROWSER CHECKS PASSED';
  } catch (error) { report.textContent += `FAIL ${error.stack}`; console.error(error); }
};
