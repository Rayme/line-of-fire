/**
 * All sound is synthesized at runtime — no asset downloads, no loading screen.
 * The mix is intentionally dry and percussive, with just enough room delay to
 * make the atrium feel like hard stone. Background music is synthesized by
 * Music (music.js) through its own gain bus on the same master.
 */
import { Music } from './music.js';

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.compressor = null;
    this.delay = null;
    this.delaySend = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.ambient = null;
    this.heartTimer = 0;
    this.ready = false;
    this.bgm = null;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      this.ctx = new AudioCtx();
    } catch {
      return;
    }

    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -18;
    this.compressor.knee.value = 24;
    this.compressor.ratio.value = 5;
    this.compressor.attack.value = 0.003;
    this.compressor.release.value = 0.22;

    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.58;
    this.master.connect(this.compressor);
    this.compressor.connect(this.ctx.destination);

    // A short slap-back gives the atrium its hard-surface signature.
    this.delay = this.ctx.createDelay(1.0);
    this.delay.delayTime.value = 0.13;
    const feedback = this.ctx.createGain();
    feedback.gain.value = 0.22;
    const wet = this.ctx.createGain();
    wet.gain.value = 0.16;
    this.delay.connect(feedback);
    feedback.connect(this.delay);
    this.delay.connect(wet);
    wet.connect(this.master);
    this.delaySend = this.ctx.createGain();
    this.delaySend.gain.value = 1;
    this.delaySend.connect(this.delay);

    this.noiseBuffer = this.buildNoise(2.0);
    this.ready = true;
    this.startAmbient();
    // The score runs on the game loop's look-ahead scheduler. It obeys the
    // same master gain, so M mutes the music together with every sound effect.
    this.bgm = new Music(this);
    this.bgm.start();
  }

  // Only the active run gets the pursuit layers; let the result cues breathe.
  updateMusic(dt, state = 'playing', endless = false) {
    const playing = state === 'playing';
    this.bgm?.update(dt, playing ? 1 : .52, playing && endless);
  }

  buildNoise(seconds) {
    const length = Math.floor(this.ctx.sampleRate * seconds);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  get time() {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  makePan(pan = 0) {
    const p = this.ctx.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, pan));
    return p;
  }

  noise({ dur = 0.12, vol = 0.2, freq = 900, q = 1, type = 'bandpass', pan = 0, when = 0, attack = 0.002, send = 0, rate = 1 }) {
    if (!this.ready) return;
    const t = this.time + when;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.playbackRate.value = rate;
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const panner = this.makePan(pan);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(this.master);
    if (send > 0) {
      const s = this.ctx.createGain();
      s.gain.value = send;
      panner.connect(s);
      s.connect(this.delaySend);
    }
    src.start(t);
    src.stop(t + dur + 0.03);
  }

  tone({ freq = 220, endFreq = null, dur = 0.2, vol = 0.12, type = 'sine', pan = 0, when = 0, attack = 0.003, send = 0 }) {
    if (!this.ready) return;
    const t = this.time + when;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const panner = this.makePan(pan);
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.master);
    if (send > 0) {
      const s = this.ctx.createGain();
      s.gain.value = send;
      panner.connect(s);
      s.connect(this.delaySend);
    }
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  startAmbient() {
    if (!this.ready || this.ambient) return;
    const t = this.time;
    const bus = this.ctx.createGain();
    bus.gain.setValueAtTime(0.0001, t);
    bus.gain.linearRampToValueAtTime(0.14, t + 3.5);
    bus.connect(this.master);

    const drone = this.ctx.createOscillator();
    drone.type = 'sine';
    drone.frequency.value = 46;
    const droneGain = this.ctx.createGain();
    droneGain.gain.value = 0.075;
    drone.connect(droneGain);
    droneGain.connect(bus);

    const fifth = this.ctx.createOscillator();
    fifth.type = 'sine';
    fifth.frequency.value = 69.1;
    fifth.detune.value = 5;
    const fifthGain = this.ctx.createGain();
    fifthGain.gain.value = 0.026;
    fifth.connect(fifthGain);
    fifthGain.connect(bus);

    const air = this.ctx.createBufferSource();
    air.buffer = this.noiseBuffer;
    air.loop = true;
    const airFilter = this.ctx.createBiquadFilter();
    airFilter.type = 'lowpass';
    airFilter.frequency.value = 240;
    const airGain = this.ctx.createGain();
    airGain.gain.value = 0.018;
    air.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(bus);

    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.065;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 0.012;
    lfo.connect(lfoGain);
    lfoGain.connect(droneGain.gain);

    drone.start(t);
    fifth.start(t);
    air.start(t);
    lfo.start(t);
    this.ambient = { bus, drone, fifth, air, lfo };
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      const now = this.time, gain = this.master.gain, level = gain.value;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(level, now);
      gain.linearRampToValueAtTime(muted ? 0 : 0.58, now + 0.08);
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  uiClick() {
    this.tone({ freq: 820, endFreq: 540, dur: 0.045, vol: 0.025, type: 'square' });
  }

  gunshot(player = true, pan = 0, distance = 0) {
    if (!this.ready) return;
    this.bgm?.onShot();
    if (player) {
      this.noise({ dur: 0.16, vol: 0.36, freq: 1100, q: 0.6, type: 'bandpass', send: 0.35, rate: 1.6 });
      this.noise({ dur: 0.055, vol: 0.22, freq: 3100, q: 1.5, type: 'highpass', send: 0.18 });
      this.tone({ freq: 120, endFreq: 42, dur: 0.17, vol: 0.28, type: 'sine' });
      this.tone({ freq: 330, endFreq: 140, dur: 0.055, vol: 0.06, type: 'triangle', send: 0.2 });
      // mechanical slide
      this.noise({ dur: 0.035, vol: 0.055, freq: 2400, q: 2, type: 'bandpass', when: 0.055, pan: 0.25 });
    } else {
      const atten = 1 / (1 + distance * 0.045);
      this.noise({ dur: 0.19, vol: 0.3 * atten, freq: 850, q: 0.55, type: 'bandpass', pan, send: 0.55, rate: 1.2 });
      this.tone({ freq: 90, endFreq: 34, dur: 0.2, vol: 0.16 * atten, type: 'sine', pan, send: 0.3 });
      this.noise({ dur: 0.05, vol: 0.12 * atten, freq: 2800, q: 1.4, type: 'highpass', pan });
    }
  }

  emptyClick() {
    this.noise({ dur: 0.018, vol: 0.09, freq: 4200, q: 4, type: 'bandpass' });
    this.tone({ freq: 760, dur: 0.025, vol: 0.03, type: 'square' });
  }

  reload(cue) {
    if (!this.ready) return;
    // Close, dry mechanical transients. Only schedule within the current
    // animation cue, so interrupting a reload cannot play a later stage.
    const click=(when,freq,vol,dur,pan=.12)=>this.noise({when,freq,vol,dur,pan,q:1.2,attack:.001,send:.06});
    const knock=(when,freq,endFreq,vol,dur)=>this.tone({when,freq,endFreq,vol,dur,type:'triangle',pan:.1,attack:.001});
    if(cue==='start') {
      click(0,1150,.14,.105);                  // glove turning on the frame
      click(.052,2960,.22,.034);
      knock(.055,570,240,.102,.049);
    } else if(cue==='drop') {
      click(0,2100,.26,.038);                  // catch, then magazine sliding free
      knock(.004,392,184,.14,.072);
      click(.026,920,.21,.152,-.04);
      click(.093,3240,.16,.042,-.12);
    } else if(cue==='seat') {
      click(0,830,.31,.076,-.06);              // palm strike and two-part latch
      knock(0,224,89,.22,.105);
      click(.022,2400,.34,.055);
      knock(.029,980,680,.086,.046);
      click(.073,3590,.155,.034);
    } else if(cue==='return') {
      click(0,1380,.2,.074);                  // short metal travel and stop
      click(.046,2870,.26,.048);
      knock(.049,410,167,.13,.059);
    }
  }

  hitmarker(head = false) {
    this.tone({freq:head?125:100,endFreq:head?54:62,dur:head?.13:.09,vol:head?.1:.07,type:'sine'});
    this.noise({dur:head?.08:.055,vol:head?.065:.045,freq:head?440:310,q:.55,type:'lowpass'});
  }

  bodyImpact() {
    this.tone({ freq: 110, endFreq: 65, dur: 0.12, vol: 0.11, type: 'sine' });
    this.noise({ dur: 0.05, vol: 0.055, freq: 500, q: 0.8, type: 'lowpass' });
  }

  neutralized() {
    this.tone({ freq: 76, endFreq: 34, dur: 0.36, vol: 0.14, type: 'sine' });
    this.noise({ dur: 0.25, vol: 0.09, freq: 230, q: 0.5, type: 'lowpass', send: 0.12 });
    this.lowBreath({pitch:78,dur:.35,vol:.045});
  }

  whiz(pan = 0, close = 1) {
    if (!this.ready) return;
    const vol = 0.11 * close;
    this.noise({ dur: 0.16, vol, freq: 3300, q: 0.8, type: 'highpass', pan, rate: 1.3 });
    this.tone({ freq: 1700, endFreq: 420, dur: 0.1, vol: vol * 0.25, type: 'sine', pan });
  }

  hurt(level = 1) {
    if (!this.ready) return;
    this.tone({freq:92,endFreq:38,dur:.3,vol:.3,type:'sine'});
    this.noise({dur:.28,vol:.16,freq:260,q:.5,type:'lowpass',send:.1});
    this.lowBreath({pitch:level>=2?76:88,dur:level>=2?.48:.3,vol:.085,when:.025});
    if(level>=2) this.tone({freq:49,endFreq:35,dur:.75,vol:.13,type:'sine',when:.08});
  }

  lowBreath({pitch=82,dur=.4,vol=.07,when=0}={}) {
    if(!this.ready) return;
    const t=this.time+when, voice=this.ctx.createOscillator();
    voice.type='sawtooth';
    voice.frequency.setValueAtTime(pitch,t);
    voice.frequency.exponentialRampToValueAtTime(pitch*.72,t+dur);
    const filter=this.ctx.createBiquadFilter(); filter.type='lowpass'; filter.Q.value=.45;
    filter.frequency.setValueAtTime(360,t); filter.frequency.exponentialRampToValueAtTime(170,t+dur);
    const gain=this.ctx.createGain();
    gain.gain.setValueAtTime(.0001,t); gain.gain.linearRampToValueAtTime(vol,t+.025);
    gain.gain.exponentialRampToValueAtTime(.0001,t+dur);
    voice.connect(filter); filter.connect(gain); gain.connect(this.master);
    voice.start(t); voice.stop(t+dur+.03);
    this.noise({dur,vol:vol*.7,freq:300,q:.45,type:'lowpass',when,attack:.025,rate:.65});
  }

  heartbeat(intensity = 1) {
    if (!this.ready) return;
    this.tone({ freq: 55, endFreq: 38, dur: 0.16, vol: 0.12 * intensity, type: 'sine' });
    this.tone({ freq: 48, endFreq: 34, dur: 0.2, vol: 0.09 * intensity, type: 'sine', when: 0.18 });
  }

  footstep(speed = 1, pan = 0) {
    this.noise({ dur: 0.055, vol: Math.min(0.055, 0.018 + speed * 0.005), freq: 240 + Math.random() * 140, q: 0.8, type: 'lowpass', pan });
  }

  jump() {
    this.noise({ dur: 0.07, vol: 0.04, freq: 360, q: 0.8, type: 'lowpass' });
  }

  land(hard = false) {
    this.noise({ dur: hard ? 0.13 : 0.075, vol: hard ? 0.11 : 0.055, freq: 210, q: 0.8, type: 'lowpass' });
    this.tone({ freq: 68, endFreq: 42, dur: hard ? 0.18 : 0.1, vol: hard ? 0.1 : 0.04, type: 'sine' });
  }

  enemyAlert() {
    if (!this.ready) return;
    this.tone({ freq: 420, endFreq: 300, dur: 0.12, vol: 0.035, type: 'square', send: 0.5 });
    this.tone({ freq: 310, endFreq: 210, dur: 0.16, vol: 0.03, type: 'square', when: 0.09, send: 0.5 });
  }

  victory() {
    if (!this.ready) return;
    const notes = [110, 164.8, 220, 329.6];
    notes.forEach((f, i) => {
      this.tone({ freq: f, dur: 2.4, vol: 0.055, type: 'sine', when: i * 0.11, send: 0.5, attack: 0.03 });
      this.tone({ freq: f * 2.01, dur: 1.8, vol: 0.014, type: 'triangle', when: i * 0.11, send: 0.4 });
    });
  }

  death() {
    if (!this.ready) return;
    this.tone({freq:62,endFreq:26,dur:1.65,vol:.23,type:'sine',attack:.018,send:.15});
    this.lowBreath({pitch:70,dur:.85,vol:.095});
    this.noise({dur:.85,vol:.12,freq:190,q:.45,type:'lowpass',send:.15});
    this.tone({freq:52,endFreq:30,dur:.42,vol:.12,type:'sine',when:.3,attack:.012});
  }

  updateHeartbeat(dt, level) {
    if (!this.ready || level < 1) return;
    this.heartTimer -= dt;
    if (this.heartTimer <= 0) {
      this.heartbeat(level >= 2 ? 1.45 : 0.8);
      this.heartTimer = level >= 2 ? 0.72 : 1.08;
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
}
