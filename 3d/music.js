// Kleiner Hardgroove-Loop, komplett im Browser synthetisiert (keine Audiodatei).
const BPM = 134;
let ctx, master, comp, analyser, levelBuf, timer, noiseBuf, nextTime = 0, step = 0, playing = false, startTime = 0;

const init = () => {
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14; comp.ratio.value = 4;
  master = ctx.createGain(); master.gain.value = 0;
  analyser = ctx.createAnalyser(); analyser.fftSize = 512; levelBuf = new Float32Array(analyser.fftSize);
  master.connect(comp).connect(ctx.destination);
  comp.connect(analyser);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
};

const env = (g, t, a, peak, dec) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); };

const kick = (t) => {
  const o = ctx.createOscillator(), g = ctx.createGain(), sh = ctx.createWaveShaper();
  const curve = new Float32Array(256); for (let i = 0; i < 256; i++) { const x = i / 128 - 1; curve[i] = Math.tanh(x * 2.5); }
  sh.curve = curve;
  o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.12);
  env(g, t, 0.002, 1, 0.32);
  o.connect(sh).connect(g).connect(master); o.start(t); o.stop(t + 0.4);
  // Rumble: tiefer, gefilterter Nachhall
  const r = ctx.createOscillator(), rg = ctx.createGain(), lp = ctx.createBiquadFilter();
  lp.type = 'lowpass'; lp.frequency.value = 120;
  r.frequency.setValueAtTime(52, t + 0.11); env(rg, t + 0.11, 0.01, 0.35, 0.25);
  r.connect(lp).connect(rg).connect(master); r.start(t + 0.11); r.stop(t + 0.45);
};

const noise = (t, type, freq, q, peak, dec) => {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noiseBuf; f.type = type; f.frequency.value = freq; f.Q.value = q;
  env(g, t, 0.001, peak, dec);
  s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + dec + 0.05);
};

const perc = (t, freq, peak) => {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'triangle'; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(freq * 0.6, t + 0.08);
  env(g, t, 0.001, peak, 0.09);
  o.connect(g).connect(master); o.start(t); o.stop(t + 0.15);
};

// 16 Schritte pro Takt
const PERC = [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1];
const schedule = () => {
  const sixteenth = 60 / BPM / 4;
  while (nextTime < ctx.currentTime + 0.12) {
    const s = step % 16, bar = Math.floor(step / 16) % 4;
    if (s % 4 === 0) kick(nextTime);
    if (s % 4 === 2) noise(nextTime, 'highpass', 7000, 0.7, 0.28, 0.12); // offene Hihat
    noise(nextTime, 'highpass', 9500, 0.8, s % 2 ? 0.05 : 0.09, 0.03); // Shaker
    if (s === 4 || s === 12) noise(nextTime, 'bandpass', 1500, 1.2, 0.35, 0.16); // Clap
    if (PERC[s]) perc(nextTime, bar === 3 && s > 10 ? 420 : 300, 0.22);
    nextTime += sixteenth; step++;
  }
};

export const music = {
  get playing() { return playing; },
  start() {
    // iPhone: auch bei Lautlos-Schalter abspielen (Safari 17+)
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (_) {}
    if (!ctx) init();
    // iOS/Safari: Audio im Klick «entsperren» mit einem stillen Buffer
    const unlock = ctx.createBufferSource(); unlock.buffer = ctx.createBuffer(1, 1, 22050); unlock.connect(ctx.destination); unlock.start(0);
    playing = true;
    const go = () => {
      if (!playing) return;
      step = 0; nextTime = ctx.currentTime + 0.06; startTime = nextTime;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.7, ctx.currentTime, 0.1);
      clearInterval(timer); timer = setInterval(schedule, 25); schedule();
    };
    ctx.state === 'running' ? go() : ctx.resume().then(go).catch(go);
  },
  stop() {
    if (!ctx || !playing) return;
    playing = false;
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
    clearInterval(timer);
  },
  toggle() { this.playing ? this.stop() : this.start(); return this.playing; },
  // Echter Pegel des Signals (0..1)
  level() {
    if (!analyser) return 0;
    analyser.getFloatTimeDomainData(levelBuf);
    let sum = 0; for (let i = 0; i < levelBuf.length; i++) sum += levelBuf[i] * levelBuf[i];
    return Math.sqrt(sum / levelBuf.length);
  },
  // 0..1 Puls im Takt der Kick (für Lautsprecher-Animation)
  beat() {
    if (!playing || !ctx) return 0;
    const beatLen = 60 / BPM; const ph = ((ctx.currentTime - startTime) % beatLen) / beatLen;
    return ph < 0 ? 0 : Math.exp(-ph * 9);
  }
};
