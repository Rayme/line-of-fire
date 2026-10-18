const $ = (id) => document.getElementById(id);

export class UI {
  constructor() {
    this.hud = $('hud');
    this.menu = $('menu');
    this.pause = $('pause');
    this.pauseCopy = document.querySelector('.pause-panel .panel-copy');
    this.end = $('end');
    this.enemyCount = $('enemy-count');
    this.conditionLines = $('condition-lines');
    this.crosshair = $('crosshair');
    this.weaponClearance = $('weapon-clearance');
    this.weaponBlocked = false;
    this.hitmarkerEl = $('hitmarker');
    this.ammoCount = $('ammo-count');
    this.bulletRack = $('bullet-rack');
    this.weaponBlock = document.querySelector('.weapon-block');
    this.reloadFill = $('reload-fill');
    this.reloadTrack = $('reload-track');
    this.upperFeed = $('upper-feed');
    this.toastEl = $('toast');
    this.introCard = $('intro-card');
    this.damageFlash = $('damage-flash');
    this.fade = $('fade');
    this.lockHint = $('lock-hint');
    this.startButton = $('start-button');
    this.resumeButton = $('resume-button');
    this.pauseRestartButton = $('pause-restart-button');
    this.pauseMenuButton = $('pause-menu-button');
    this.restartButton = $('restart-button');
    this.endMenuButton = $('end-menu-button');
    this.endTitle = $('end-title');
    this.endKicker = $('end-kicker');
    this.endCopy = $('end-copy');
    this.statTime = $('stat-time');
    this.statAccuracy = $('stat-accuracy');
    this.statHeadshots = $('stat-headshots');
    this.statKills = $('stat-kills');
    this.menu = $('menu');
    this.lastAmmo = -1;
    this.lastReloading = null;
    this.currentCondition = 0;
    this.toastTimer = 0;
    this.feedTimers = [];
    this.hitmarkerTimer = 0;

    this.bullets = [];
    for (let i = 0; i < 12; i++) {
      const b = document.createElement('span');
      b.className = 'bullet';
      this.bulletRack.appendChild(b);
      this.bullets.push(b);
    }
  }

  bind(handlers) {
    this.startButton.addEventListener('click', () => handlers.start());
    $('map-select').addEventListener('change', event => handlers.map(event.target.value));
    this.resumeButton.addEventListener('click', () => handlers.resume());
    this.pauseRestartButton.addEventListener('click', () => handlers.restart());
    this.pauseMenuButton.addEventListener('click', () => handlers.menu());
    this.restartButton.addEventListener('click', () => handlers.restart());
    this.endMenuButton.addEventListener('click', () => handlers.menu());
  }

  showMenu() {
    this.menu.classList.remove('hidden');
    this.hud.classList.add('hidden');
    this.pause.classList.add('hidden');
    this.end.classList.add('hidden');
    this.lockHint.classList.add('hidden');
    document.body.classList.remove('wounded', 'critical');
    this.setCondition(0);
    this.fade.classList.remove('visible');
  }

  startRun() {
    this.setWeaponBlocked(false);
    this.menu.classList.add('hidden');
    this.end.classList.add('hidden');
    this.pause.classList.add('hidden');
    this.hud.classList.remove('hidden');
    this.lockHint.classList.add('hidden');
    this.introCard.classList.remove('show');
    this.clearFeed();
    document.body.classList.remove('wounded', 'critical');
    this.setCondition(0);
  }

  showPause(message = '枪声还在等你。') {
    this.pauseCopy.textContent = message;
    this.pause.classList.remove('hidden');
    this.lockHint.classList.add('hidden');
  }

  hidePause() {
    this.pause.classList.add('hidden');
  }

  showEnd({ victory, reason, stats }) {
    this.end.classList.remove('hidden', 'victory', 'death');
    this.end.classList.add(victory ? 'victory' : 'death');
    this.endTitle.textContent = victory ? this.mission === 'escape' ? 'EXTRACTED' : 'FLOOR CLEARED' : 'YOU WERE HIT';
    this.endKicker.textContent = victory ? 'MISSION REPORT // COMPLETE' : 'MISSION REPORT // TERMINATED';
    this.endCopy.textContent = victory
      ? this.mission === 'escape' ? '已抵达安全出口。你活着离开了酒店。' : '内区已清空。你还在呼吸。'
      : reason === 'head'
        ? '一枪。结果已经写好了。'
        : reason === 'body'
          ? '他们按顺序开枪：躯干，躯干，然后头部。'
          : '别在原地停留。';
    this.statTime.textContent = stats.time;
    this.statAccuracy.textContent = stats.accuracy;
    this.statHeadshots.textContent = stats.headshots;
    this.statKills.textContent = stats.kills;
    this.fade.classList.remove('visible');
    this.lockHint.classList.add('hidden');
  }

  hideEnd() {
    this.end.classList.add('hidden');
  }

  setFade(visible) {
    this.fade.classList.toggle('visible', visible);
  }

  setLockHint(visible) {
    this.lockHint.classList.toggle('hidden', !visible);
  }

  setIntro() {
    this.introCard.classList.remove('show');
    // Force restart of the CSS keyframe.
    void this.introCard.offsetWidth;
    this.introCard.classList.add('show');
  }

  setEnemyCount(count) {
    const display = String(Math.max(0, count)).padStart(2, '0');
    if (this.enemyCount.textContent !== display) this.enemyCount.textContent = display;
  }

  setMission(world, total) {
    const hotel = world.id === 'hotel';
    this.mission = world.objective;
    $('map-select').value = world.id;
    $('mission-label').textContent = hotel ? 'CASE 02 // HOTEL CORRIDORS' : 'CASE 01 // THE INTERIOR';
    $('mission-title').textContent = hotel ? 'REACH THE SAFE EXIT' : 'CLEAR THE FLOOR';
    $('exit-guidance').classList.toggle('hidden', !hotel);
    $('mission-tagline').innerHTML = hotel ? '酒店回廊。只有一条出路。<br />沿红色地毯推进，抵达安全出口。' : '七个人。一把手枪。<br />他们出手之前，会先告诉你。';
    this.startButton.querySelector('.button-copy').innerHTML = hotel ? '进入酒店<em>ENTER THE HOTEL</em>' : '进入内区<em>ENTER THE INTERIOR</em>';
    $('briefing-objective').textContent = hotel ? '抵达安全出口即可获胜，无需清除所有敌人。' : '逐室推进，清除内区所有武装人员。';
    this.menu.querySelector('.menu-kicker').innerHTML = hotel ? '<span></span> ONE MAN. ONE PISTOL. ONE WAY OUT.' : '<span></span> ONE MAN. ONE PISTOL. ONE FLOOR.';
    this.menu.dataset.scene = hotel ? 'SCENE 02 / HOTEL / 03:27' : 'SCENE 01 / INTERIOR / 03:14';
    this.introCard.querySelector('.intro-kicker').textContent = hotel ? `HOTEL // ${total} HOSTILES` : `THE INTERIOR // ${total} HOSTILES`;
    this.introCard.querySelector('.intro-title').textContent = hotel ? 'FIND THE SAFE EXIT' : 'THEY SHOOT IN THREES';
    this.introCard.querySelector('.intro-sub').innerHTML = hotel ? '沿红色地毯与楼梯前进。<br />活着抵达出口，不必清场。' : '两枪躯干，一枪头。<br />别停在原地。';
    this.setEnemyCount(total); this.setExitDistance(world.exitDistance(world.spawn));
  }

  setExitDistance(distance) {
    const text = `安全出口 · 约 ${distance} M`;
    if ($('exit-guidance').textContent !== text) $('exit-guidance').textContent = text;
  }

  setCondition(level) {
    if (this.currentCondition === level) return;
    this.currentCondition = level;
    document.body.classList.toggle('wounded', level >= 1);
    document.body.classList.toggle('critical', level >= 2);
    this.conditionLines.innerHTML = '';
    if (level >= 1) {
      const a = document.createElement('div');
      a.className = 'condition-tag';
      a.textContent = level >= 2 ? 'CRITICAL' : 'WOUNDED';
      this.conditionLines.appendChild(a);
      const b = document.createElement('div');
      b.className = 'condition-tag sub';
      b.textContent = level >= 2 ? 'BLEEDING OUT · MOVE' : 'BLEEDING · KEEP MOVING';
      this.conditionLines.appendChild(b);
    }
  }

  setAmmo(ammo, { reloading = false, progress = 0 } = {}) {
    if (ammo !== this.lastAmmo) {
      this.ammoCount.textContent = String(ammo).padStart(2, '0');
      this.bulletRack.replaceChildren();
      this.bullets = [];
      for (let i = 0; i < 12; i++) {
        const b = document.createElement('span');
        b.className = `bullet${i < 12 - ammo ? ' spent' : ''}`;
        this.bulletRack.appendChild(b);
        this.bullets.push(b);
      }
      this.weaponBlock.classList.toggle('empty', ammo === 0);
      this.lastAmmo = ammo;
    }
    if (reloading !== this.lastReloading) {
      this.weaponBlock.classList.toggle('reloading', reloading);
      this.lastReloading = reloading;
    }
    const pct = reloading ? Math.max(0, Math.min(1, progress)) * 100 : 0;
    this.reloadFill.style.width = `${pct.toFixed(1)}%`;
  }

  setSpread(pixels) {
    this.crosshair.style.setProperty('--gap', `${pixels.toFixed(1)}px`);
  }

  setWeaponBlocked(blocked) {
    if(this.weaponBlocked===blocked) return;
    this.weaponBlocked=blocked;
    this.crosshair.classList.toggle('obstructed',blocked);
    this.weaponClearance.classList.toggle('hidden',!blocked);
  }

  setAimTarget(part) {
    this.crosshair.classList.toggle('on-target', part === 'head');
  }

  hitmarker(head = false, killed = false) {
    const el = this.hitmarkerEl;
    el.classList.remove('show', 'head');
    void el.offsetWidth;
    if (head) el.classList.add('head');
    if (killed) el.classList.add('head');
    el.classList.add('show');
    clearTimeout(this.hitmarkerTimer);
    this.hitmarkerTimer = setTimeout(() => el.classList.remove('show'), 300);
  }

  damage(level = 1) {
    const el = this.damageFlash;
    el.classList.remove('hit', 'critical');
    void el.offsetWidth;
    el.classList.add(level >= 2 ? 'critical' : 'hit');
  }

  feed(text, kind = '') {
    const el = document.createElement('div');
    el.className = `feed-item ${kind}`;
    el.textContent = text;
    this.upperFeed.appendChild(el);
    while (this.upperFeed.children.length > 4) this.upperFeed.firstElementChild.remove();
    const timer = setTimeout(() => {
      this.feedTimers = this.feedTimers.filter((pending) => pending !== timer);
      el.classList.add('fade-out');
      setTimeout(() => el.remove(), 380);
    }, 2300);
    this.feedTimers.push(timer);
  }

  clearFeed() {
    for (const t of this.feedTimers) clearTimeout(t);
    this.feedTimers = [];
    this.upperFeed.replaceChildren();
  }

  toast(text, ms = 1700) {
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastEl.classList.remove('show'), ms);
  }

  reset() {
    this.lastAmmo = -1;
    this.lastReloading = null;
    this.currentCondition = -1;
    this.setCondition(0);
    this.setAmmo(12);
    this.clearFeed();
    this.upperFeed.replaceChildren();
    this.crosshair.classList.remove('on-target');
    this.hitmarkerEl.classList.remove('show', 'head');
    this.toastEl.classList.remove('show');
    this.lockHint.classList.add('hidden');
  }
}
