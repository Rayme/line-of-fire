// “Blind Corner” — original score for LINE OF FIRE. The room already hums at
// 46/69 Hz: write around that F# / C# instead of laying chords over it.
const BPM = 80, STEP = 60 / BPM / 4, BARS = 16;
const hz = note => 440 * 2 ** ((note - 69) / 12);

// Each pair is two bars of divisi strings. Upper entries trail the bass.
const STRINGS = [[42,49], [42,50], [38,54], [37,52], [42,57], [42,56], [47,54], [37,53]];
// Four-bar fragments: [sixteenth, MIDI note, touch]. C#–D, drop to A–G#;
// the far side of the room answers in a lower register. Reframe the last
// two phrases against a different bass line on the next pass.
const PHRASES = [
  [[3,61,9], [6,62,6], [8,57,8], [14,56,6], [29,54,5], [34,61,4], [49,64,6], [54,62,5]],
  [[1,61,8], [7,57,5], [18,56,7], [21,57,4], [27,54,6], [44,52,5], [47,56,5], [58,61,7]],
  [[0,66,7], [6,64,5], [11,61,8], [14,62,6], [16,57,8], [23,56,7], [38,54,5], [43,49,5], [55,56,4]],
  [[5,57,6], [10,59,5], [13,61,7], [25,54,6], [39,56,6], [42,57,4], [48,53,6]],
  [[2,54,7], [10,61,6], [15,62,7], [18,57,6], [27,56,5], [43,59,5], [50,57,4], [61,54,6]],
  [[4,61,8], [7,62,5], [12,66,5], [23,61,6], [29,57,5], [35,56,6], [47,52,4], [54,53,6]],
];
// The bow changes direction across the bar line; no continuous eighths.
const STROKES = [[0,3,6,10,13], [0,5,7,11], [2,5,8,12,15], [1,4,6,9,14], [0,3,5,10,12,14]];
// Partial: frequency ratio, amplitude, seconds to decay by 60 dB.
const FELT = [[1,1,2.6], [1.003,.37,2], [2.002,.51,1.45], [3.009,.33,.92], [4.02,.18,.48], [6.08,.12,.22]];
const STEEL = [[1,1,1.5], [2.01,.45,1.15], [2.72,.24,.63], [4.48,.15,.42], [6.8,.11,.25]];
export const MUSIC = Object.freeze({
  bpm: BPM, bars: BARS, stepsPerBar: 16, steps: BARS * 16, stepDuration: STEP,
  strings: STRINGS, phrases: PHRASES, strokes: STROKES,
});

export class Music {
  constructor(audio) {
    this.audio = audio;
    this.ctx = audio.ctx;
    this.bus = null;
    this.step = this.next = this.loops = this.scheduled = 0;
    this.energy = this.pressure = this.salvo = 0;
    this.lastShot = -Infinity;
    this.endless = false;
  }

  start() {
    const ctx = this.ctx;
    if (this.bus || !ctx || !this.audio.master) return;
    this.bus = this._gain(this.audio.master);
    this.chase = this._gain(this.bus);
    this.pit = this._gain(this.bus);
    const harmonics = [0, 1, .61, .38, .16, .29, .12, .1, .15, .07, .05, .09, .04];
    this.bow = ctx.createPeriodicWave(new Float32Array(harmonics.length), harmonics);

    // A shared, dark stereo room. Shape two decorrelated tails from the
    // engine's existing noise. Even the wet return stays inside the BGM bus.
    const noise = this.audio.noiseBuffer.getChannelData(0);
    const ir = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 1.8), ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const out = ir.getChannelData(ch);
      let v = 0;
      for (let i = Math.floor(.032 * ctx.sampleRate); i < out.length; i++) {
        v += .38 * (noise[ch ? noise.length - 1 - i : i] - v);
        out[i] = v * (1 - i / out.length) ** 4 * 1.8 / Math.sqrt(ctx.sampleRate);
      }
    }
    this.room = ctx.createConvolver();
    this.room.normalize = false;
    this.room.buffer = ir;
    const cut = ctx.createBiquadFilter();
    cut.type = 'highpass';
    cut.frequency.value = 135;
    this.room.connect(cut);
    cut.connect(this.bus);
    this.pit.connect(this.room);
    this.next = ctx.currentTime + .08;
    this.setEnergy(1);
  }

  _gain(dest) {
    const g = this.ctx.createGain();
    g.gain.value = 0;
    g.connect(dest);
    return g;
  }

  setEnergy(target) {
    if (!this.bus || this.energy === target) return;
    this.energy = target;
    this.bus.gain.setTargetAtTime(target, this.ctx.currentTime, .32);
  }

  // Only audible reports feed this envelope. A solitary shot draws a half
  // response; a burst brings the whole desk in. No AI or proximity signals.
  onShot() {
    const now = this.ctx.currentTime;
    this.salvo = Math.min(1, .52 + this.salvo * Math.exp((this.lastShot - now) / 1.7));
    this.lastShot = now;
  }

  update(dt, energy = 1, endless = false) {
    if (!this.bus || this.ctx.state === 'closed') return;
    const now = this.ctx.currentTime;
    this.setEnergy(energy);
    if (energy < 1) this.lastShot = -Infinity;
    const pressure = Math.max(endless ? .43 : 0, now - this.lastShot < 2.2 ? this.salvo : 0);
    if (pressure !== this.pressure) {
      this.chase.gain.setTargetAtTime(pressure, now, pressure > this.pressure ? .32 : energy < 1 ? .2 : 1.45);
      this.pressure = pressure;
    }
    if (this.endless !== endless) {
      this.pit.gain.setTargetAtTime(endless ? 1 : 0, now, endless ? .65 : .25);
      this.endless = endless;
    }
    // Follow the audio clock, not capped frame deltas. Never catch up a
    // suspended tab by firing a backlog of attacks on the same sample.
    if (this.next < now - .09) this.next = now + .035;
    while (this.next < now + .18) {
      this.schedule(this.step, Math.max(this.next, now + .008));
      this.scheduled++;
      this.step = (this.step + 1) % MUSIC.steps;
      if (!this.step) this.loops++;
      this.next += STEP;
    }
  }

  schedule(step, t) {
    const bar = step >> 4, s = step % 16;
    const [low, high] = STRINGS[bar >> 1];
    if (step % 32 === 0) this._string(t, low, 6.9, .026, -.16);
    if (step % 32 === 6) this._string(t, high, bar === 14 ? 3.9 : 5.6, .018, .32);

    const phrase = PHRASES[((bar >> 2) + 4 * this.loops) % PHRASES.length];
    for (const [beat, note, touch] of phrase) {
      if (beat === step % 64) this._key(t, note, .0051 * touch, beat < 28 ? -.21 : .34);
    }

    const pattern = STROKES[(bar + BARS * this.loops) % STROKES.length];
    const i = pattern.indexOf(s);
    if (i >= 0 && (this.pressure || this.chase.gain.value > .01)) {
      const accent = i === 0 || i === 3;
      const note = i === 2 ? low + 12 : i === 4 ? high : low;
      this._string(t + (accent ? 0 : .012), note, accent ? .46 : .29, accent ? .11 : .064, 0, this.chase);
      if (i === 0 || (i === 3 && bar % 2)) this._skin(t, i === 0 ? .107 : .068);
    }
    // Muted steel answers a sixteenth behind the bow in the Pit.
    if (this.endless && (s === pattern[1] + 1 || s === pattern[3] + 1 || (s === 14 && !(bar % 2)))) {
      this._key(t + .015, s < 8 ? high : low + 12, s < 8 ? .069 : .057, .14, this.pit);
    }
  }

  _out(dest, pan) {
    const p = this.ctx.createStereoPanner();
    p.pan.value = pan;
    p.connect(dest);
    if (dest === this.bus) p.connect(this.room);
    return p;
  }

  _string(t, note, dur, vol, pan, dest = this.bus) {
    const long = dest === this.bus;
    const attack = long ? dur * .31 : .034;
    const g = this._gain(this._out(dest, pan));
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    if (long) g.gain.linearRampToValueAtTime(vol * .66, t + dur * .78);
    g.gain.linearRampToValueAtTime(0, t + dur);
    const filter = this.ctx.createBiquadFilter();
    filter.Q.value = .35;
    filter.frequency.setValueAtTime(260, t);
    filter.frequency.linearRampToValueAtTime(long ? 920 : 1550, t + attack);
    filter.frequency.exponentialRampToValueAtTime(210, t + dur);
    filter.connect(g);
    // Rosin follows the same moving filter and envelope as the string.
    const hair = this.ctx.createBufferSource(), grain = this._gain(filter);
    hair.buffer = this.audio.noiseBuffer;
    hair.loop = true;
    hair.playbackRate.value = .78 + .03 * (note % 9);
    grain.gain.value = long ? .19 : .32;
    hair.connect(grain);
    hair.start(t, t % 1.9);
    hair.stop(t + dur);
    for (const side of long ? [-1, 1] : [1]) {
      const o = this.ctx.createOscillator();
      o.setPeriodicWave(this.bow);
      o.frequency.value = hz(note);
      o.detune.setValueAtTime(side * (long ? 8 : 14), t);
      o.detune.linearRampToValueAtTime(side * 3, t + attack);
      o.detune.linearRampToValueAtTime(side * 6, t + dur);
      o.connect(filter);
      o.start(t);
      o.stop(t + dur + .01);
    }
  }

  // Felted, slightly stretched strings. Upper partials die before the body.
  _key(t, note, vol, pan, dest = this.bus) {
    const p = this._out(dest, pan);
    const f = hz(note);
    for (const [ratio, gain, life] of dest === this.pit ? STEEL : FELT) {
      const o = this.ctx.createOscillator(), g = this._gain(p);
      o.frequency.value = f * ratio;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol * gain, t + .012);
      g.gain.exponentialRampToValueAtTime(vol * gain * .001, t + life);
      o.connect(g);
      o.start(t);
      o.stop(t + life + .01);
    }
  }

  _skin(t, vol) {
    const o = this.ctx.createOscillator(), g = this._gain(this.chase);
    o.frequency.setValueAtTime(88, t);
    o.frequency.exponentialRampToValueAtTime(58, t + .105);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .014);
    g.gain.exponentialRampToValueAtTime(.0001, t + .49);
    o.connect(g);
    o.start(t);
    o.stop(t + .5);
  }

  get debugState() {
    return {
      ready: !!this.bus, step: this.step, loops: this.loops, scheduled: this.scheduled,
      energy: this.energy, pressure: this.pressure, endless: this.endless, next: +this.next.toFixed(3),
    };
  }
}
