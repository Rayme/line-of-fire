const $ = (id) => document.getElementById(id);

export class UI {
  constructor() {
    this.hud = $('hud');
    this.menu = $('menu');
    this.pause = $('pause');
    this.end = $('end');
    this.enemyCount = $('enemy-count');
    this.conditionLines = $('condition-lines');
    this.crosshair = $('crosshair');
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

  showPause() {
    this.pause.classList.remove('hidden');
    this.lockHint.classList.add('hidden');
  }

  hidePause() {
    this.pause.classList.add('hidden');
  }

  showEnd({ victory, reason, stats }) {
    this.end.classList.remove('hidden', 'victory', 'death');
    this.end.classList.add(victory ? 'victory' : 'death');
    this.endTitle.textContent = victory ? 'FLOOR CLEARED' : 'YOU WERE HIT';
    this.endKicker.textContent = victory ? 'MISSION REPORT // COMPLETE' : 'MISSION REPORT // TERMINATED';
    this.endCopy.textContent = victory
      ? '中庭已清空。你还在呼吸。'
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
