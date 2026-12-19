import { Album } from './folds.js';
import { Shoulder } from './shoulder.js';
import { Showroom } from './showroom.js';
import * as THREE from 'three';
import { createWorld } from './world.js';
import { Mission, chapters, maps, formatTime, bestTime, badges, endlessRecord } from './mission.js';
import { EndlessDirector } from './endless.js';
import { Input } from './input.js';
import { AudioEngine } from './audio.js';
import { Effects } from './effects.js';
import { UI } from './ui.js';
import { Player } from './player.js';
import { EnemyManager } from './enemies.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

class Game {
  constructor() {
    this.canvas = document.getElementById('viewport');
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
      stencil: false,
    });
    this.quality = 'auto';
    this.autoScale = 1;
    this.frameBudget = [];
    this.perf = document.getElementById('performance');
    this.perfFrames = 0;
    this.perfTime = 0;
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x05070a);
    this.camera = new THREE.PerspectiveCamera(78, window.innerWidth / window.innerHeight, 0.03, 180);
    this.scene.add(this.camera);

    this.input = new Input();
    this.audio = new AudioEngine();
    this.ui = new UI();
    this.effects = new Effects(this.scene);
    this.world = createWorld(this.scene, 'harbor');
    this.checkpoint = null;
    this.mission = new Mission(this.world);

    this.state = 'menu';
    this.menuTime = 0;
    this.runTime = 0;
    this.dt = 0;
    this.intentionalUnlock = false;
    this.contactNotified = false;
    this.globalAlertPlayed = false;
    this.endCountdown = 0;
    this.pointerLockAvailable = 'requestPointerLock' in this.canvas;
    this.debugNoAI = false;

    this.stats = this.freshStats();
    this.enemies = null;
    this.player = null;
    this.endless = null;

    this.shoulder=new Shoulder();
    this.album=new Album();
    this.buildPlayer();
    this.buildEnemies();

    this.ui.bind({
      start: () => this.startGame(),
      resume: () => this.resumeGame(),
      restart: () => this.startGame(),
      menu: () => this.returnToMenu(),
      retry: () => { if (this.checkpoint) this.startGame(this.checkpoint); },
      next: () => {
        const id = chapters[chapters.indexOf(this.world.id)+1];
        if (id) { this.changeMap(id); this.startGame(); }
      },
      map: id => this.changeMap(id),
      adjust: (name,value)=>{this.player[name]=value;},
      trim: id => {this.album.wear(id,this);this.forceRender=true;},
      quality: value => { this.quality = value; this.resize(); },
    });
    this.ui.setMission(this.world, this.enemies.total);
    this.album.sync(this);

    this.showroom = new Showroom();
    this.bindDom();
    this.ui.showMenu();
    this.player.setWeaponVisible(false);
    this.positionMenuCamera(0);
    this.resize();
    this.clock = new THREE.Clock();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);

    window.__LOF = this;
  }

  freshStats() {
    return {
      shots: 0,
      reloads: 0,
      hits: 0,
      headshots: 0,
      kills: 0,
      bodyDowns: 0,
      startTime: 0,
    };
  }

  buildPlayer() {
    this.player = new Player({
      camera: this.camera,
      scene: this.scene,
      world: this.world,
      input: this.input,
      audio: this.audio,
      effects: this.effects,
      ui: this.ui,
      callbacks: {
        onAmmo: () => {},
        onReloadStart: () => { this.stats.reloads++; },
        onShot: () => {
          this.stats.shots = this.player.shotsFired;
        },
        onWorldHit: () => {},
        onEnemyHit: (enemy, part) => {
          this.stats.hits++;
          if (part === 'head') this.stats.headshots++;
        },
        getEnemyHitMeshes: () => this.enemies ? this.enemies.getHitMeshes() : [],
        alertEnemies: (position, radius, source) => {
          if (this.enemies) this.enemies.alertAll(position, source, radius);
        },
        onPlayerDamaged: (level, part) => this.onPlayerDamaged(level, part),
        onDeath: (cause) => this.onPlayerDeath(cause),
      },
    });
    this.player.game = this;
  }

  buildEnemies() {
    this.enemies = new EnemyManager({
      scene: this.scene,
      world: this.world,
      player: this.player,
      callbacks: {
        onEnemyFire: (enemy, data) => this.resolveEnemyShot(enemy, data),
        onAlert: (enemy, source) => this.onEnemyAlert(enemy, source),
        onNeutralized: (enemy, info) => this.onEnemyNeutralized(enemy, info),
        onGlobalAlert: (source) => this.onGlobalAlert(source),
      },
    });
  }

  bindDom() {
    window.addEventListener('resize', () => this.resize());
    document.addEventListener('pointerlockchange', () => {
      const locked = document.pointerLockElement === this.canvas;
      this.input.locked = locked;
      if (locked) {
        this.ui.setLockHint(false);
        if (this.state === 'playing') this.ui.hidePause();
        return;
      }
      if (this.state === 'playing' && !this.intentionalUnlock) {
        this.pauseGame();
      }
      this.intentionalUnlock = false;
    });
    document.addEventListener('pointerlockerror', () => {
      this.ui.setLockHint(this.state === 'playing');
    });

    // Browsers only allow audio after a gesture. The first click/keypress on
    // the title unlocks the context so the BGM can start before a run begins.
    const wakeAudio = () => {
      this.audio.init();
      this.audio.resume();
    };
    window.addEventListener('pointerdown', wakeAudio, { once: true, passive: true });
    window.addEventListener('keydown', wakeAudio, { once: true });

    this.canvas.addEventListener('click', () => {
      if (this.state === 'playing' && !this.input.locked) this.requestLock();
    });

    window.addEventListener('keydown', (e) => {
      if (e.code === 'F3') {
        e.preventDefault();
        if (!e.repeat) {
          this.perf.hidden = !this.perf.hidden;
          this.perfFrames = this.perfTime = 0;
          this.perf.textContent = '';
        }
      } else if (e.code === 'Escape') {
        if (this.state === 'playing') {
          // Browsers exit pointer lock on ESC themselves; pause here regardless.
          this.pauseGame();
        }
      } else if (e.code === 'KeyM' && this.state === 'playing') {
        const muted = this.audio.toggleMute();
        this.ui.toast(muted ? 'MUTED' : 'AUDIO ON');
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.state === 'playing') this.pauseGame();
    });
  }

  resize() {
    this.forceRender = true;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const native = window.devicePixelRatio || 1;
    const ratio = this.quality === 'high' ? Math.min(native, 2) :
      this.quality === 'low' ? Math.min(native, .8, 1440/w) :
      Math.min(native, 1.5, Math.sqrt(2700000/(w*h))) * this.autoScale;
    // Switch off costly depth passes on the low preset without rebuilding maps.
    this.renderer.shadowMap.enabled=this.quality!=='low';
    this.renderer.setPixelRatio(ratio);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  // -------------------------------------------------------------- run lifecycle

  resetRun(saved) {
    this.shoulder.reset();
    this.frameBudget.length = 0;
    this.checkpoint = saved || null;
    this.mission = new Mission(this.world, saved);
    this.effects.clear();
    this.player.reset(saved?.position || this.world.spawn, saved?.yaw ?? this.world.spawnYaw);
    this.player.setWeaponVisible(true);
    // The menu has a pristine cast. Only replays need to build it again.
    if (this.state !== 'menu' || saved) this.enemies.reset(saved?.cleared);
    this.stats = saved ? { ...saved.stats } : this.freshStats();
    this.player.shotsFired = this.stats.shots;
    this.runTime = saved?.time || 0;
    this.assisted = !!saved;
    this.endless = this.world.objective === 'endless' ? new EndlessDirector(this) : null;
    this.contactNotified = false;
    this.globalAlertPlayed = false;
    this.intentionalUnlock = false;
    this.endCountdown = 0;
    this.input.clear();
    this.ui.reset();
    this.ui.setEnemyCount(this.enemies.remaining);
  }

  startGame(saved) {
    this.audio.init();
    this.audio.resume();
    this.audio.uiClick();
    this.resetRun(saved);
    this.state = 'playing';
    this.input.enabled = true;
    this.ui.startRun();
    this.ui.setFade(true);
    clearTimeout(this.introTimer);
    this.introTimer = setTimeout(() => {
      this.ui.setFade(false);
      if (this.state !== 'playing') return;
      if (saved) this.ui.toast('已从检查点继续 · 本局不计纪录');
      else this.ui.setIntro();
    }, 250);
    this.requestLock();
  }

  returnToMenu({ resetEnemies = true } = {}) {
    this.state = 'menu';
    this.input.enabled = false;
    this.input.clear();
    this.releaseLock();
    this.effects.clear();
    // changeMap() already built a fresh manager for the new world; rebuilding it
    // here would construct and dispose all enemies twice.
    if (resetEnemies) this.enemies.reset();
    this.checkpoint = null;
    this.endless = null;
    this.mission = new Mission(this.world);
    this.ui.setMission(this.world, this.enemies.total);
    this.album.sync(this);
    this.player.reset(this.world.spawn, this.world.spawnYaw);
    this.shoulder.reset();
    this.player.setWeaponVisible(false);
    this.ui.showMenu();
    this.menuTime = 0;
    this.positionMenuCamera(0);
  }

  changeMap(id) {
    if (!maps.includes(id) || id === this.world.id) return;
    this.state = 'menu'; this.input.enabled = false; this.input.clear(); this.releaseLock();
    this.effects.clear(); this.enemies.dispose(); this.world.dispose();
    this.world = createWorld(this.scene, id); this.player.world = this.world;
    this.buildEnemies();
    this.returnToMenu({ resetEnemies: false });
  }

  updateMission(dt) {
    const p = this.player.position;
    const point = this.mission.update(dt,p,this.input.isDown('KeyF'));
    if (point) {
      if(this.world.objective==='escort'){
        this.audio.tone({freq:392,endFreq:784,dur:.38,vol:.07,send:.36});
      } else if (this.world.objective === 'relay') {
        this.enemies.alertAll(p, 'signal', 17);
        this.audio.tone({freq:440,endFreq:880,dur:.32,vol:.07,send:.35});
      } else this.audio.uiClick();
      this.checkpoint = {
        position:point.position.clone(), yaw:this.player.yaw, completed:[...this.mission.completed],
        stats:{...this.stats}, time:this.runTime,
        cleared:this.enemies.enemies.filter(e=>e.neutralized).map(e=>e.id)
      };
      this.ui.toast(point.key+'  ·  已保存检查点');
    }
    this.ui.guidance(this.mission, this.player, this.runTime, this.stats);
  }

  checkObjective() {
    if (this.state !== 'playing' || this.player.dead || !this.mission.won(this.player.position)) return false;
    this.beginVictory(); return true;
  }

  beginVictory() {
    this.state = 'victory'; this.input.enabled = false; this.input.clear();
    this.endCountdown = 0.9; this.player.setWeaponVisible(false);
  }

  pauseGame() {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.input.enabled = false;
    this.input.clear();
    this.ui.showPause();
    this.releaseLock();
  }

  resumeGame() {
    if (this.state !== 'paused') return;
    this.audio.init();
    this.audio.resume();
    this.audio.uiClick();
    this.state = 'playing';
    this.input.enabled = true;
    this.ui.hidePause();
    this.requestLock();
  }

  async requestLock() {
    if (!this.pointerLockAvailable) {
      if (this.state === 'playing') this.pauseGame();
      this.ui.showPause('浏览器不支持鼠标锁定，请在独立浏览器中打开游戏。');
      this.ui.setLockHint(true);
      return;
    }
    for (const options of [{ unadjustedMovement: true }, undefined]) {
      try {
        await this.canvas.requestPointerLock(options);
        this.ui.setLockHint(false);
        return;
      } catch {
        // Both the raw-input attempt and its fallback can reject asynchronously.
      }
    }
    if (this.state === 'playing') this.pauseGame();
    this.ui.showPause('浏览器未能锁定鼠标。点击继续重试，或在独立浏览器中打开游戏。');
    this.ui.setLockHint(true);
  }

  releaseLock() {
    if (document.pointerLockElement) {
      this.intentionalUnlock = true;
      try {
        document.exitPointerLock();
      } catch {
        // ignore
      }
    }
  }

  finishRound(victory) {
    this.forceRender = true;
    this.releaseLock();
    const accuracy = this.stats.shots > 0 ? Math.round((this.stats.hits / this.stats.shots) * 100) : 0;
    const endlessMode = this.world.objective === 'endless';
    // An endless run ends in death, but it is still a complete, unassisted run:
    // it may write records and challenges even though victory is false.
    const eligible = (endlessMode || victory) && !this.assisted && !this.debugNoAI;
    const best = victory ? bestTime(this.world.id, eligible ? this.runTime : null) : null;
    const record = endlessMode ? endlessRecord(eligible ? { kills: this.stats.kills, time: this.runTime } : null) : null;
    const awards = badges(this.world.id, eligible ? {
      ...this.stats, time:this.runTime, wounded:this.player.wounded, first:this.mission.completed[0]
    } : null);
    this.ui.showEnd({
      victory, best, awards, assisted:this.assisted, retry:!!this.checkpoint,
      reason: this.player.deathCause,
      endless: endlessMode ? {
        kills: this.stats.kills, time: this.runTime, record,
        newBest: record?.newBest || { kills:false, time:false },
      } : null,
      stats: {
        time: formatTime(this.runTime),
        accuracy: `${accuracy}%`,
        headshots: String(this.stats.headshots).padStart(2, '0'),
        kills: String(this.stats.kills).padStart(2, '0'),
      },
    });
    this.ui.setEnemyCount(this.enemies.remaining);
    if (victory) this.audio.victory();
  }

  // -------------------------------------------------------------- combat callbacks

  onEnemyAlert(enemy, source) {
    if (source === 'visual' && !this.contactNotified) {
      this.contactNotified = true;
      this.audio.enemyAlert();
      this.pushFeed('CONTACT', '');
    }
  }

  onGlobalAlert(source) {
    if (this.globalAlertPlayed) return;
    this.globalAlertPlayed = true;
    this.audio.enemyAlert();
    if (source === 'visual') this.pushFeed('CONTACT', '');
  }

  onEnemyNeutralized(enemy, info) {
    this.stats.kills++;
    if (info.cause === 'body' || info.cause === 'limb') this.stats.bodyDowns++;
    const remaining = this.enemies.remaining;
    this.ui.setEnemyCount(remaining);
    this.audio.neutralized();
    if (info.cause === 'head') this.pushFeed('HOSTILE DOWN // HEADSHOT', 'head');
    else if (info.cause === 'limb') this.pushFeed('HOSTILE DOWN // LIMB', '');
    else this.pushFeed('HOSTILE DOWN // INCAPACITATED', '');
    this.player.shake = Math.min(1, this.player.shake + 0.08);
    if (remaining === 0 && this.state === 'playing') {
      if (this.world.objective === 'eliminate') this.beginVictory();
      else if (this.world.objective === 'endless') {
        // The director fills the empty slot on the next frame; stay quiet.
      } else this.ui.toast(this.world.objective !== 'escape' ? '威胁已解除 · 继续任务' : '威胁已解除，继续前往安全出口');
    }
  }

  onPlayerDamaged(level, part) {
    const text = part === 'limb' ? 'GRAZED' : level >= 2 ? 'CRITICAL — MOVE' : 'HIT — TORSO';
    this.pushFeed(text, level >= 2 ? 'head' : '');
    this.player.shake = Math.min(1.5, this.player.shake + (level >= 2 ? 0.65 : 0.25));
  }

  onPlayerDeath(cause) {
    if (this.state !== 'playing') return;
    this.state = 'dying';
    this.input.enabled = false;
    this.input.clear();
    this.endCountdown = 1.9;
    this.player.setWeaponVisible(false);
    this.pushFeed(cause === 'head' ? 'FATAL // HEAD' : 'FATAL // BLOOD LOSS', 'head');
  }

  resolveEnemyShot(enemy, { muzzle, targetPart, target, spread }) {
    if (this.state !== 'playing' && this.state !== 'dying') return;
    if (this.player.dead) return;

    const toCam = enemy.position.clone().sub(this.camera.position);
    const right = V(1, 0, 0).applyQuaternion(this.camera.quaternion);
    const pan = clamp(toCam.normalize().dot(right), -1, 1);
    const dist = enemy.position.distanceTo(this.player.position);
    this.audio.gunshot(false, pan, dist);
    // Guards hear the shooter, not an omniscient update about the player.
    this.enemies.alertAll(enemy.position, 'combat', 26);

    const aimDir = target.clone().sub(muzzle).normalize();
    const side = new THREE.Vector3().crossVectors(aimDir, V(0, 1, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(side, aimDir).normalize();
    const dir = aimDir.clone()
      .addScaledVector(side, (Math.random() - 0.5) * spread * 2)
      .addScaledVector(up, (Math.random() - 0.5) * spread * 2)
      .normalize();

    const ray = new THREE.Ray(muzzle.clone(), dir);
    const headSphere = this.player.getHeadSphere();
    const bodySphere = this.player.getBodySphere();
    const headPoint = ray.intersectSphere(headSphere, new THREE.Vector3());
    const bodyPoint = ray.intersectSphere(bodySphere, new THREE.Vector3());
    let playerDist = Infinity;
    let hitPart = null;
    let hitPoint = null;
    if (headPoint) {
      const d = muzzle.distanceTo(headPoint);
      if (d < playerDist) {
        playerDist = d;
        hitPart = 'head';
        hitPoint = headPoint;
      }
    }
    if (bodyPoint) {
      const d = muzzle.distanceTo(bodyPoint);
      if (d < playerDist) {
        playerDist = d;
        hitPart = 'body';
        hitPoint = bodyPoint;
      }
    }

    const worldHit = this.world.raycastWorld(muzzle, dir, 120);
    const worldDist = worldHit ? worldHit.distance : Infinity;

    let endpoint;
    if (hitPart && playerDist < worldDist) {
      endpoint = hitPoint.clone();
      this.effects.enemyTracer(muzzle, endpoint);
      this.player.takeDamage(hitPart, enemy);
      if (hitPart === 'head') this.ui.damage(3);
    } else if (worldHit) {
      endpoint = worldHit.point.clone();
      this.effects.enemyTracer(muzzle, endpoint);
      this.effects.impact(worldHit.point,worldHit);
    } else {
      endpoint = muzzle.clone().addScaledVector(dir, 90);
      this.effects.enemyTracer(muzzle, endpoint);
    }

    // Whizz-by feedback when a round passes close without connecting.
    if (!hitPart) {
      const headCenter = this.player.getHeadSphere().center;
      const distanceToRay = Math.sqrt(ray.distanceSqToPoint(headCenter));
      if (distanceToRay < 2.8) {
        this.audio.whiz(pan, Math.max(0.2, 1 - distanceToRay / 2.8));
        this.player.shake = Math.min(1, this.player.shake + 0.12);
      }
    }
  }

  pushFeed(text, kind = '') {
    this.ui.feed(text, kind);
  }

  // -------------------------------------------------------------- menu camera / loop

  positionMenuCamera(dt) {
    this.menuTime += dt;
    if(this.world.id==='harbor'){
      const drift=Math.sin(this.menuTime*.1);
      this.camera.position.set(-11+drift*2.3,6.4,34);
      this.camera.rotation.order='YXZ';
      this.camera.lookAt(-9,7.4,1);
      return;
    }
    if (this.world.id === 'meridian') {
      const angle = -.32 + Math.sin(this.menuTime * .09) * .14;
      this.camera.position.set(11.4*Math.sin(angle), 4.4, 11+11.4*Math.cos(angle));
      this.camera.rotation.order = 'YXZ';
      this.camera.lookAt(0,6.55,11);
      this.camera.rotateY(Math.atan(Math.min(.72,this.camera.aspect*.285)));
      return;
    }
    if (this.world.id === 'hotel') {
      this.camera.position.set(1.5 + Math.sin(this.menuTime * 0.1) * 0.1, 1.8, 60.5);
      this.camera.rotation.order = 'YXZ'; this.camera.lookAt(-2,1.25,56.5); return;
    }
    if (this.world.id === 'endless') {
      const c = this.world.menuCamera || { x: 10.5, y: 5.6, z: 12.4, tx: 0, ty: 2.1, tz: 0 };
      const drift = Math.sin(this.menuTime * .085) * .55;
      this.camera.position.set(c.x + drift, c.y + Math.sin(this.menuTime * .06) * .12, c.z);
      this.camera.rotation.order = 'YXZ';
      this.camera.lookAt(c.tx, c.ty, c.tz);
      return;
    }
    this.camera.position.set(3.4 + Math.sin(this.menuTime * 0.08) * 0.35, 2.2, 12.2);
    this.camera.rotation.order = 'YXZ';
    this.camera.lookAt(-1.2, 1.8, -5);
  }

  update(dt, elapsed = dt) {
    if (this.state === 'menu') {
      this.positionMenuCamera(dt);
      this.world.update(dt);
      this.effects.update(dt);
      return;
    }

    if (this.state === 'playing') {
      if(this.input.consume('KeyV')){
        this.shoulder.enabled=!this.shoulder.enabled;
        this.ui.toast(this.shoulder.enabled?'第三人称  ·  X 换肩':'第一人称');
      }
      if(this.input.consume('KeyX') && this.shoulder.enabled) this.shoulder.side*=-1;
      this.runTime += elapsed;
      this.player.update(dt);
      if (this.state !== 'playing') return;
      this.updateMission(dt);
      if (this.checkObjective()) return;
      if (!this.debugNoAI) {
        this.album.update(this);
        this.endless?.update(dt);
        this.enemies.update(dt);
      }
      this.world.update(dt);
      this.effects.update(dt);
      this.ui.setEnemyCount(this.enemies.remaining);
      return;
    }

    if (this.state === 'dying') {
      this.player.update(dt);
      this.enemies.update(dt);
      this.world.update(dt);
      this.effects.update(dt);
      this.endCountdown -= dt;
      if (this.endCountdown <= 0) {
        this.state = 'dead';
        this.finishRound(false);
      }
      return;
    }

    if (this.state === 'victory') {
      this.world.update(dt);
      this.effects.update(dt);
      this.enemies.updateCorpses(dt);
      this.endCountdown -= dt;
      if (this.endCountdown <= 0) {
        this.state = 'cleared';
        this.finishRound(true);
      }
    }
  }

  adaptResolution(elapsed) {
    if (this.state !== 'playing' || this.quality !== 'auto' || elapsed > .25) return;
    this.frameBudget.push(elapsed);
    if (this.frameBudget.length < 120) return;
    const median = this.frameBudget.sort((a,b)=>a-b)[60];
    this.frameBudget.length = 0;
    const next = clamp(this.autoScale + (median > .021 ? -.1 : median < .0175 ? .05 : 0), .7, 1);
    if (next !== this.autoScale) {
      this.autoScale = next;
      this.resize();
    }
  }

  loop() {
    requestAnimationFrame(this.loop);
    const elapsed = this.clock.getDelta();
    const dt = Math.min(0.05, elapsed);
    this.dt = dt;
    // Keep the score fed even while paused or on the title/showroom screens.
    this.audio.updateMusic(dt, this.state, !!this.endless);
    if (this.showroom.open) {
      this.showroom.render(this.renderer,this.camera.aspect,dt);
      this.input.endFrame();
      return;
    }
    this.adaptResolution(elapsed);
    this.update(dt, elapsed);
    if (this.forceRender || (this.state !== 'paused' && this.state !== 'dead' && this.state !== 'cleared')) {
      this.shoulder.render(this,dt);
      this.forceRender = false;
      if (!this.perf.hidden) {
        this.perfFrames++;
        this.perfTime += elapsed;
        if (this.perfTime >= .5) {
          const fps = Math.round(this.perfFrames / this.perfTime);
          const { calls } = this.renderer.info.render;
          this.perf.textContent = fps + ' FPS   /   ' + calls + ' CALLS   /   ' +
            this.canvas.width + ' × ' + this.canvas.height;
          this.perfFrames = this.perfTime = 0;
        }
      }
    }
    this.input.endFrame();
  }

  // -------------------------------------------------------------- debug helpers

  debugStart() {
    this.startGame();
  }

  debugTeleport(x, y, z) {
    this.player.position.set(x, y, z);
    this.player.velocity.set(0, 0, 0);
    this.player.grounded = true;
    this.player.updateCamera(0);
    return this.player.getDebugState();
  }

  debugLook(yaw, pitch) {
    this.player.yaw = yaw;
    this.player.pitch = pitch;
    this.player.updateCamera(0);
    return this.player.getDebugState();
  }

  debugAimAt(index, part = 'head') {
    const enemy = this.enemies.enemies[index];
    if (!enemy) return false;
    const target = part === 'head' ? enemy.getHeadSphere().center.clone() : enemy.getChestPoint();
    const eye = this.player.getEyePosition();
    const d = target.clone().sub(eye).normalize();
    this.player.yaw = Math.atan2(-d.x, -d.z);
    this.player.pitch = Math.asin(clamp(d.y, -1, 1));
    this.player.updateCamera(0);
    return true;
  }

  debugFire() {
    this.player.tryFire();
    return this.player.getDebugState();
  }

  debugNeutralizeAll() {
    for (const enemy of this.enemies.enemies) {
      if (!enemy.neutralized) enemy.neutralize('head');
    }
    return this.enemies.getDebugState();
  }

  debugDamage(part = 'body') {
    this.player.takeDamage(part);
    return this.player.getDebugState();
  }

  debugState() {
    return {
      state: this.state,
      stats: this.stats,
      runTime: this.runTime,
      player: this.player.getDebugState(),
      enemies: this.enemies.getDebugState(),
      pointerLocked: document.pointerLockElement === this.canvas,
      map: this.world.id,
      thirdPerson:this.shoulder.enabled,
      convoy:this.mission.convoy?.progress,
      completed:[...this.mission.completed],
      checkpoint:!!this.checkpoint,
      endless:this.endless?.debugState ?? null,
      objective: this.world.objective,
      exit: this.world.exit || null,
      exitDistance: this.world.exitDistance(this.player.position),
    };
  }
}

function boot() {
  try {
    const game = new Game();
    const errorBox = document.getElementById('boot-error');
    if (!game.renderer.getContext()) throw new Error('WebGL unavailable');
    if (errorBox) errorBox.classList.add('hidden');
    return game;
  } catch (err) {
    const errorBox = document.getElementById('boot-error');
    if (errorBox) {
      errorBox.classList.remove('hidden');
      errorBox.textContent =
        'LINE OF FIRE could not start.\n\n' +
        'This game needs WebGL. Try a current version of Chrome, Edge, or Firefox,\n' +
        'and make sure hardware acceleration is enabled.\n\n' +
        String(err && err.message ? err.message : err);
    }
    // eslint-disable-next-line no-console
    console.error(err);
    return null;
  }
}

boot();
