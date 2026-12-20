import { missions, chapters, formatTime, bestTime, badges, endlessRecord } from './mission.js';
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
    for(const [name,min,max,initial] of [['sensitivity',25,200,100],['motion',0,100,70]]) {
      const slider=$(name), key='lof.controls.'+name;
      let stored;
      try { stored=localStorage.getItem(key); } catch { /* session only */ }
      const apply=raw=>{
        const n=Number(raw);
        const value=raw!=null && Number.isFinite(n) ? Math.max(min,Math.min(max,n)) : initial;
        slider.value=String(value);
        $(name+'-value').textContent=value+'%';
        handlers.adjust(name,value/100);
      };
      apply(stored);
      slider.addEventListener('input',()=>apply(slider.value));
      slider.addEventListener('change',()=>{
        try { localStorage.setItem(key,slider.value); } catch { /* session only */ }
      });
    }
    this.startButton.addEventListener('click', () => handlers.start());
    for (const button of this.menu.querySelectorAll('[data-map]')) {
      button.addEventListener('click', () => handlers.map(button.dataset.map));
    }
    $('trim').addEventListener('change',event=>handlers.trim(event.target.value));
    $('quality').addEventListener('change', event => handlers.quality(event.target.value));
    $('help-toggle').addEventListener('click', () => $('help').showModal());
    $('checkpoint-button').addEventListener('click', handlers.retry);
    $('next-button').addEventListener('click', handlers.next);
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

  showEnd({ victory, reason, stats, retry, assisted, best, awards, endless = null }) {
    this.end.classList.remove('hidden', 'victory', 'death');
    this.end.classList.add(endless || !victory ? 'death' : 'victory');
    if (endless) {
      // The Pit has no victory state: every run ends with a survival report.
      this.endKicker.textContent = 'SURVIVAL REPORT // TERMINATED';
      this.endTitle.textContent = 'SURVIVAL ENDED';
      let copy = '你击倒 ' + endless.kills + ' 名守卫，存活 ' + formatTime(endless.time) + '。';
      if (endless.record) {
        copy += '个人最佳：击杀 ' + endless.record.kills + ' · 存活 ' + formatTime(endless.record.time) + '。';
        if (endless.newBest && (endless.newBest.kills || endless.newBest.time)) copy += ' 新纪录。';
      }
      this.endCopy.textContent = copy;
      $('checkpoint-button').classList.add('hidden');
      $('next-button').classList.add('hidden');
    } else {
      this.endTitle.textContent = victory ? this.mission === 'escape' ? 'EXTRACTED' : 'FLOOR CLEARED' : 'YOU WERE HIT';
      this.endKicker.textContent = victory ? 'MISSION REPORT // COMPLETE' : 'MISSION REPORT // TERMINATED';
      this.endCopy.textContent = victory
        ? this.mission === 'escape' ? '已抵达安全出口。你活着离开了酒店。' : '内区已清空。你还在呼吸。'
        : reason === 'head'
          ? '一枪。结果已经写好了。'
          : reason === 'body'
            ? '他们按顺序开枪：躯干，躯干，然后头部。'
            : '别在原地停留。';
      if(victory && this.mission==='escort') {
        this.endTitle.textContent='ALL ABOARD';
        this.endCopy.textContent='引航机已靠岸。你乘上了离港的第一班渡轮。';
      }
      if (victory && this.mission === 'relay') {
        this.endTitle.textContent = 'SIGNAL SENT';
        this.endCopy.textContent = '三处信号已同步。你赶在天亮前离开了天文台。';
      }
      if (victory && assisted) this.endCopy.textContent += ' 检查点续关，本局不计纪录。';
      else if (victory && best) this.endCopy.textContent += ' 个人最佳 ' + formatTime(best);
      $('checkpoint-button').classList.toggle('hidden', victory || !retry);
      // Endless is not in `chapters`; never let indexOf() -1 fall back to chapter one.
      const index = chapters.indexOf(this.map);
      const next = index < 0 ? undefined : chapters[index + 1];
      $('next-button').classList.toggle('hidden', !victory || !next);
      if (next) $('next-button').textContent = '下一章 · ' + missions[next].title + ' →';
    }
    const earned = (awards || []).filter(b=>b.earned);
    $('awards').textContent = earned.length ? '◆  ' + earned.map(b=>b.name).join('   /   ') : '';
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

  setFolds(options,trim,reward,count,clue) {
    const select=$('trim');
    select.replaceChildren();
    for(const {id,name,locked} of options){
      const opt=document.createElement('option');
      opt.value=id;
      opt.textContent=name+(locked?' · 未解锁':'');
      opt.disabled=locked;
      select.appendChild(opt);
    }
    select.value=trim;
    $('fold-record').textContent='纸鹤 '+count+' / 3  ·  '+(clue?'集齐解锁':'已解锁')+reward;
    $('fold-count').textContent=count+' / 3';
    $('fold-clue').textContent=clue?'纸鹤线索  ·  '+clue+'，靠近即可拾取。':'本章纸鹤已集齐，已解锁「'+reward+'」。';
  }

  setEnemyCount(count) {
    const display = String(Math.max(0, count)).padStart(2, '0');
    if (this.enemyCount.textContent !== display) this.enemyCount.textContent = display;
  }

  setMission(world, total) {
    this.mission = world.objective;
    this.map = world.id;
    const m = missions[this.map];
    const endless = !!m.endless;
    for (const button of this.menu.querySelectorAll('[data-map]')) {
      button.setAttribute('aria-pressed', String(button.dataset.map === this.map));
    }
    $('mission-label').textContent = 'CASE ' + m.code + ' // ' + m.english.toUpperCase();
    $('mission-title').textContent = m.task;
    $('exit-guidance').classList.toggle('hidden', this.mission === 'eliminate');
    if (endless) {
      $('exit-guidance').classList.remove('hidden');
      $('exit-guidance').textContent = '守卫持续涌入 · 倒下时结算';
    }
    $('bearings').classList.toggle('hidden', this.mission !== 'relay' && this.mission !== 'escort');
    $('link-hint').classList.add('hidden');
    $('case-label').textContent = 'CH. ' + m.code + '   /   ' + m.english.toUpperCase() + '    —    ' + m.time;
    $('case-name').textContent = m.title;
    $('case-mode').textContent = m.mode + '   /   ' + (endless ? '无尽守卫' : total + ' 名守卫');
    $('mission-tagline').textContent = m.objective + '\n' + m.hint;
    $('challenges').replaceChildren();
    for (const b of badges(this.map)) {
      const mark = document.createElement('span');
      mark.className = b.unlocked ? 'earned' : '';
      mark.textContent = (b.unlocked ? '◆ ' : '◇ ') + b.name;
      $('challenges').appendChild(mark);
    }
    if (endless) {
      const record = endlessRecord();
      const played = record && (record.runs > 0 || record.kills > 0 || record.time > 0);
      $('record').textContent = played
        ? '最佳战绩   击杀 ' + record.kills + ' · 存活 ' + formatTime(record.time)
        : '最佳战绩   —';
    } else {
      const best = bestTime(this.map);
      $('record').textContent = '个人最佳   ' + (best ? formatTime(best) : '– – : – –');
    }
    this.introCard.querySelector('.intro-kicker').textContent = endless
      ? m.english.toUpperCase() + ' // ENDLESS HOSTILES'
      : m.english.toUpperCase() + ' // ' + total + ' HOSTILES';
    this.introCard.querySelector('.intro-title').textContent = m.task;
    this.introCard.querySelector('.intro-sub').textContent = m.intro;
    this.setEnemyCount(total);
  }

  bearings(mission,player) {
    for (let i=0; i<2; i++) {
      const el = $('bearings').children[i], t = mission.targets[i];
      el.hidden = !t;
      if (!t) continue;
      const {x,y,z} = player.position;
      const dx = t.position.x-x, dz = t.position.z-z;
      const angle = Math.atan2(dx,-dz) + player.yaw;
      const arrow = '↑↗→↘↓↙←↖'[(Math.round(angle*4/Math.PI)%8+8)%8];
      const text = arrow + ' ' + t.key + '  ' + Math.round(Math.hypot(dx,dz)) + 'm' +
        (t.position.y > y+.44 ? ' 上层' : '');
      if (el.textContent !== text) { el.textContent = text; el.dataset.key = t.key; }
    }
  }

  guidance(mission, player, time, stats = null) {
    const clock = $('run-clock');
    const now = formatTime(time);
    if (clock.textContent !== now) clock.textContent = now;
    if (missions[this.map]?.endless) {
      const guide = $('exit-guidance');
      const kills = String(Math.max(0, Math.trunc(Number(stats?.kills) || 0))).padStart(2, '0');
      const pit=player.game?.endless;
      const status=pit && player.bodyHits ? '恢复倒计时 '+Math.max(1,Math.ceil(pit.recovery))+' 秒' : '存活 '+now;
      const text = '第 '+(pit?.wave??1)+' 波  ·  击杀 ' + kills + '  ·  ' + status;
      if (guide.textContent !== text) guide.textContent = text;
      guide.classList.remove('hidden');
      return;
    }
    if (this.mission === 'escape') {
      this.setExitDistance(mission.world.exitDistance(player.position));
      return;
    }
    if(mission.convoy){
      const c=mission.convoy;
      const started=mission.completed.length>0;
      const task=c.done?'登上渡轮':!started?'启动引航机':'护送引航机  /  '+c.progress+'%';
      const hint=c.done?'前往绿色渡口':!started?'靠近金色光圈，按 F 启动':c.following?
        '正在引航   ·   跟随青色光圈':'引航机等待中   ·   返回 4.5 米内';
      if($('mission-title').textContent!==task) $('mission-title').textContent=task;
      if($('exit-guidance').textContent!==hint) $('exit-guidance').textContent=hint;
      this.bearings(mission,player);
      return;
    }
    if (this.mission !== 'relay') return;
    const n = mission.completed.length;
    const task = ['同步 A 和 B','同步另一翼','登顶同步 C','前往升降梯'][n];
    const label = task + '   /   ' + n + ' · 3';
    if ($('mission-title').textContent !== label) {
      $('mission-title').textContent = label;
      $('exit-guidance').textContent = n < 3 ? '光圈内按住 F · 离开保留进度' : '抵达顶层东侧出口';
    }
    this.bearings(mission,player);
    const prompt = $('link-hint'), s = mission.near;
    prompt.classList.toggle('hidden', !s);
    if (!s) return;
    const text = s.key + '  /  ' + (s.progress===1 ? '已同步' :
      !mission.targets.includes(s) ? '请先同步 A 和 B' : '按住 F 同步  ' + Math.floor(s.progress*100) + '%');
    if (prompt.firstElementChild.textContent !== text) {
      prompt.firstElementChild.textContent = text;
      prompt.lastElementChild.style.transform = 'scaleX('+s.progress+')';
    }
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
      this.bullets.forEach((b,i) => b.classList.toggle('spent', i < 12-ammo));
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
