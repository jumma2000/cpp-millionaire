/* ==========================================
   محرك الصوت - Web Audio API
   مؤثرات مولّدة برمجياً (بدون ملفات خارجية)
   ========================================== */

const Sound = (() => {
  let ctx = null;
  let master = null;
  let muted = false;

  function init() {
    if (ctx) {
      if (ctx.state === "suspended") ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
  }

  function tone(freq, dur, { type = "sine", vol = 0.15, delay = 0, attack = 0.01, release = 0.08 } = {}) {
    if (!ctx || muted) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);

    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + release);

    osc.connect(g);
    g.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + release + 0.02);
  }

  function slide(freqStart, freqEnd, dur, { type = "sine", vol = 0.12, delay = 0 } = {}) {
    if (!ctx || muted) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t0);
    osc.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);

    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(g);
    g.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function noise(dur, { vol = 0.12, delay = 0, filterFreq = 1200 } = {}) {
    if (!ctx || muted) return;
    const t0 = ctx.currentTime + delay;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = filterFreq;
    filter.Q.value = 0.8;

    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    src.connect(filter);
    filter.connect(g);
    g.connect(master);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  }

  return {
    init,
    isMuted: () => muted,
    setMuted(v) { muted = !!v; if (master) master.gain.value = muted ? 0 : 0.9; },
    toggleMute() { this.setMuted(!muted); return muted; },

    select() { init(); slide(520, 760, 0.09, { type: "triangle", vol: 0.1 }); },

    correct() {
      init();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, i) => tone(f, 0.18, { type: "sine", vol: 0.16, delay: i * 0.11 }));
      tone(1046.5, 0.5, { type: "triangle", vol: 0.1, delay: 0.44 });
    },

    wrong() {
      init();
      tone(196, 0.28, { type: "sawtooth", vol: 0.18 });
      tone(146.83, 0.45, { type: "sawtooth", vol: 0.18, delay: 0.22 });
      noise(0.3, { vol: 0.08, delay: 0.05, filterFreq: 400 });
    },

    lifeline() {
      init();
      tone(587.33, 0.1, { type: "triangle", vol: 0.12 });
      tone(880, 0.16, { type: "triangle", vol: 0.12, delay: 0.09 });
    },

    fifty() {
      init();
      slide(1200, 300, 0.25, { type: "sine", vol: 0.1 });
      noise(0.18, { vol: 0.05, delay: 0.05, filterFreq: 2000 });
    },

    friend() {
      init();
      tone(880, 0.12, { type: "sine", vol: 0.12 });
      tone(1108.7, 0.12, { type: "sine", vol: 0.12, delay: 0.13 });
      tone(880, 0.2, { type: "sine", vol: 0.1, delay: 0.26 });
    },

    audience() {
      init();
      noise(0.7, { vol: 0.07, filterFreq: 900 });
      noise(0.5, { vol: 0.05, delay: 0.2, filterFreq: 1500 });
    },

    skip() { init(); slide(700, 1200, 0.18, { type: "triangle", vol: 0.12 }); },

    tick() { init(); tone(1000, 0.04, { type: "square", vol: 0.05, attack: 0.001, release: 0.02 }); },

    tickWarning() { init(); tone(1200, 0.06, { type: "square", vol: 0.09, attack: 0.001, release: 0.03 }); },

    timeout() {
      init();
      tone(300, 0.2, { type: "sawtooth", vol: 0.15 });
      tone(200, 0.35, { type: "sawtooth", vol: 0.15, delay: 0.18 });
    },

    win() {
      init();
      const melody = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      melody.forEach((f, i) => tone(f, 0.22, { type: "sine", vol: 0.16, delay: i * 0.13 }));
      tone(1046.5, 0.7, { type: "triangle", vol: 0.12, delay: 0.65 });
    },

    lose() {
      init();
      tone(392, 0.25, { type: "sine", vol: 0.15 });
      tone(329.63, 0.25, { type: "sine", vol: 0.15, delay: 0.22 });
      tone(261.63, 0.5, { type: "sine", vol: 0.15, delay: 0.44 });
    },

    start() {
      init();
      tone(392, 0.12, { type: "triangle", vol: 0.13 });
      tone(523.25, 0.12, { type: "triangle", vol: 0.13, delay: 0.12 });
      tone(659.25, 0.2, { type: "triangle", vol: 0.13, delay: 0.24 });
    },
  };
})();

document.addEventListener("visibilitychange", () => {
  if (document.hidden) Sound.setMuted(true);
  else Sound.setMuted(false);
});
