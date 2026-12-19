// Original background music for LINE OF FIRE, synthesized at runtime so the
// single-file build still needs no audio assets or network. One 16-bar loop
// in D minor at 92 BPM: pad, pulsing bass, kick/snare/hats, and a delayed
// arpeggio. The loop is arranged in four 4-bar sections so the last half
// carries more percussion than the first.
//
// Timing lives here rather than in the per-frame game loop: Game.loop only
// calls AudioEngine.updateMusic(dt, state), which feeds a small look-ahead
// scheduler. If the tab sleeps, update() re-syncs to the audio clock instead
// of firing a burst of overdue notes.

const BPM = 92;
const BARS = 16;
const STEPS_PER_BAR = 16;
const STEP_DURATION = 60 / BPM / 4; // one sixteenth note, seconds
const LOOP_STEPS = BARS * STEPS_PER_BAR;
const BUS_LEVEL = 1.9;

// Two bars per chord. Notes stay in the D-minor family; the final A major
// (C#) is the raised leading tone that turns the loop back to Dm.
const CHORDS = [
  { name: 'Dm', bass: 73.416, notes: [146.832, 174.614, 220.0, 293.665] },
  { name: 'Bb', bass: 58.27,  notes: [146.832, 174.614, 233.082, 293.665] },
  { name: 'F',  bass: 87.307, notes: [174.614, 220.0, 261.626, 349.228] },
  { name: 'C',  bass: 65.406, notes: [130.813, 164.814, 195.998, 261.626] },
  { name: 'Dm', bass: 73.416, notes: [146.832, 174.614, 220.0, 293.665] },
  { name: 'Bb', bass: 58.27,  notes: [146.832, 174.614, 233.082, 293.665] },
  { name: 'Gm', bass: 97.999, notes: [195.998, 233.082, 293.665, 391.995] },
  { name: 'A',  bass: 110.0,  notes: [110.0, 138.591, 164.814, 220.0] },
];
// Eight eighth-note bass pulses per bar: root, root, fifth, root, root,
// root, octave, root. Ratios keep the movement musical without a scale lookup.
const BASS_RATIOS = [1, 1, 1.5, 1, 1, 1, 2, 1];
// Which chord tone the eighth-note arpeggio plays on each of its eight slots.
const ARP_PATTERN = [0, 1, 2, 3, 2, 1, 2, 1];

export const MUSIC = Object.freeze({
  bpm: BPM,
  bars: BARS,
  stepsPerBar: STEPS_PER_BAR,
  steps: LOOP_STEPS,
  stepDuration: STEP_DURATION,
  chords: CHORDS,
  bassRatios: BASS_RATIOS,
  arp: ARP_PATTERN,
});

export class Music {
  constructor(audio) {
    this.audio = audio;
    this.ctx = audio.ctx;
    this.bus = null;
    this.started = false;
    this.step = 0;
    this.next = 0;
    this.loops = 0;
    this.scheduled = 0;
    this.energy = 1;
    this.targetEnergy = 1;
  }

  start() {
    if (this.started || !this.ctx || !this.audio.master) return;
    this.started = true;
    this.bus = this.ctx.createGain();
    this.bus.gain.value = 0.0001;
    this.bus.connect(this.audio.master);
    const now = this.ctx.currentTime;
    this.next = now + 0.12;
    this.step = 0;
    this.bus.gain.setValueAtTime(0.0001, now);
    this.bus.gain.linearRampToValueAtTime(BUS_LEVEL * this.targetEnergy, now + 1.4);
  }

  // Full energy while playing; menu, pause and result screens duck to ~60%.
  setEnergy(target) {
    target = Math.max(0, Math.min(1, Number(target) || 0));
    if (Math.abs(target - this.targetEnergy) < 0.01) return;
    this.targetEnergy = target;
    if (!this.ctx || !this.bus) return;
    const now = this.ctx.currentTime;
    this.bus.gain.cancelScheduledValues(now);
    this.bus.gain.setTargetAtTime(BUS_LEVEL * target, now, 0.25);
  }

  update(dt, energy = 1) {
    if (!this.ctx || !this.bus || this.ctx.state === 'closed') return;
    this.setEnergy(energy);
    const now = this.ctx.currentTime;
    // A hidden tab pauses rAF; jump to the present instead of replaying old beats.
    if (this.next < now - 0.5) this.next = now + 0.06;
    while (this.next < now + 0.18) {
      const t = this.next;
      this.schedule(this.step, t);
      this.step = (this.step + 1) % LOOP_STEPS;
      if (this.step === 0) this.loops++;
      this.next += STEP_DURATION;
    }
  }

  schedule(step, t) {
    if (!this.bus) return;
    this.scheduled++;
    const bar = Math.floor(step / STEPS_PER_BAR);
    const s = step % STEPS_PER_BAR;
    // 0-3: sparse opening · 4-7: backbeat enters · 8-11: full · 12-15: full + fill
    const section = bar < 4 ? 0 : bar < 8 ? 1 : bar < 12 ? 2 : 3;
    const chord = CHORDS[Math.floor(bar / 2) % CHORDS.length];

    if (s === 0 && bar % 2 === 0) this._pad(chord, t, 2 * STEPS_PER_BAR * STEP_DURATION);

    // Bass: eighth-note pulse on every even step.
    if ((s & 1) === 0) {
      const ratio = BASS_RATIOS[s >> 1];
      this._bass(chord.bass * ratio, t, section === 0 ? 0.085 : 0.10);
    }

    // Kick: beats 1 and 3; soft syncopations once the backbeat is running.
    if (s === 0 || s === 8) this._kick(t, section === 0 ? 0.12 : 0.145);
    else if (s === 6 && section >= 1) this._kick(t, 0.05);
    else if (s === 14 && section >= 2) this._kick(t, 0.04);

    // Snare: beats 2 and 4 from bar 5 onward, plus a turnaround fill in bar 16.
    if ((s === 4 || s === 12) && section >= 1) this._snare(t, section >= 2 ? 0.052 : 0.042);
    if (bar === 15 && (s === 13 || s === 15)) this._snare(t, 0.032);

    // Hats: offbeat eighths throughout; quiet sixteenths in the second half.
    if (s === 2 || s === 6 || s === 10 || s === 14) {
      this._hat(t, s === 14 ? 0.016 : 0.011, s === 14 && section >= 2, s < 8 ? -0.18 : 0.18);
    } else if ((s & 1) === 1 && section >= 2) {
      this._hat(t, 0.0055, false, (s & 2) ? 0.22 : -0.22);
    }

    // Arp: the moving hook, one note per eighth; the slap-back delay is its echo.
    if ((s & 1) === 0) {
      const freq = chord.notes[ARP_PATTERN[s >> 1]];
      this._arp(freq, t, 0.30, section === 0 ? 0.024 : 0.031, (s & 2) ? 0.14 : -0.14);
    }
  }

  _out(node, send = 0, pan = 0) {
    let tail = node;
    if (pan && typeof this.ctx.createStereoPanner === 'function') {
      const p = this.ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      tail.connect(p);
      tail = p;
    }
    tail.connect(this.bus);
    if (send > 0 && this.audio.delaySend) {
      const s = this.ctx.createGain();
      s.gain.value = send;
      tail.connect(s);
      s.connect(this.audio.delaySend);
    }
  }

  _noise(t, { dur, vol, freq, q = 1, type = 'highpass', pan = 0, send = 0, attack = 0.002 }) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.audio.noiseBuffer;
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(g);
    this._out(g, send, pan);
    src.start(t);
    src.stop(t + dur + 0.03);
  }

  _pad(chord, t, dur) {
    // Four detuned voices through a dark low-pass; the top voice is a triangle
    // for a little warmth over the saws.
    chord.notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      osc.type = i === 3 ? 'triangle' : 'sawtooth';
      osc.frequency.value = freq;
      osc.detune.value = i % 2 ? 6 : -6;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 470;
      filter.Q.value = 0.55;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.032, t + 1.25);
      g.gain.setValueAtTime(0.032, t + dur - 0.3);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 1.15);
      osc.connect(filter);
      filter.connect(g);
      this._out(g, 0.10, [-0.22, 0, 0.2, 0.1][i]);
      osc.start(t);
      osc.stop(t + dur + 1.2);
    });
  }

  _bass(freq, t, vol = 0.1, dur = 0.23) {
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, t);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 0.85;
    filter.frequency.setValueAtTime(300, t);
    filter.frequency.exponentialRampToValueAtTime(120, t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.03);
    osc.connect(filter);
    filter.connect(g);
    this._out(g, 0, 0);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  _kick(t, vol = 0.14) {
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(128, t);
    osc.frequency.exponentialRampToValueAtTime(43, t + 0.15);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.27);
    osc.connect(g);
    this._out(g, 0, 0);
    osc.start(t);
    osc.stop(t + 0.3);
    this._noise(t, { dur: 0.03, vol: vol * 0.22, freq: 240, q: 0.7, type: 'lowpass', attack: 0.001 });
  }

  _snare(t, vol = 0.05) {
    this._noise(t, { dur: 0.15, vol, freq: 1700, q: 0.85, type: 'bandpass', send: 0.16, attack: 0.002 });
    this._noise(t, { dur: 0.04, vol: vol * 0.5, freq: 4800, q: 0.8, type: 'highpass', attack: 0.001 });
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(185, t);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol * 0.35, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
    osc.connect(g);
    this._out(g, 0, 0);
    osc.start(t);
    osc.stop(t + 0.1);
  }

  _hat(t, vol = 0.012, open = false, pan = 0.18) {
    this._noise(t, {
      dur: open ? 0.09 : 0.026,
      vol,
      freq: 7200,
      q: 0.7,
      type: 'highpass',
      pan,
      send: 0.03,
      attack: 0.001,
    });
  }

  _arp(freq, t, dur = 0.30, vol = 0.031, pan = 0) {
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    const upper = this.ctx.createOscillator();
    upper.type = 'sine';
    upper.frequency.setValueAtTime(freq * 2, t);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 0.7;
    filter.frequency.setValueAtTime(2300, t);
    filter.frequency.exponentialRampToValueAtTime(760, t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const upperGain = this.ctx.createGain();
    upperGain.gain.value = 0.22;
    osc.connect(filter);
    upper.connect(upperGain);
    upperGain.connect(filter);
    filter.connect(g);
    this._out(g, 0.34, pan);
    osc.start(t);
    upper.start(t);
    osc.stop(t + dur + 0.04);
    upper.stop(t + dur + 0.04);
  }

  get debugState() {
    return {
      ready: !!this.bus,
      step: this.step,
      loops: this.loops,
      scheduled: this.scheduled,
      energy: this.targetEnergy,
      next: +this.next.toFixed(3),
    };
  }
}
