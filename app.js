/**
 * FOR YOU, IN 2027 — Upgraded Poetic New Year's Digital Gift
 * - Silky atmospheric sky: twinkling depth stars, occasional shooting stars, champagne motes,
 *   rising quiet lanterns, AND realistic physics-driven midnight fireworks on "Step Into 2027"
 * - Poetic Web Audio API Soundtrack: stereo cathedral reverb, lush warm strings, evolving felt-piano
 *   melody (starts automatically when "Open Your Letter" is clicked, swells richer in 2027 finale)
 * - Authentic synthesized Firework SFX: launch whoosh, deep resonant distant booms, delicate gold crackle
 */

(() => {
  "use strict";

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==========================================================================
     CURATED 2027 NEW YEAR'S WISHES
     ========================================================================== */
  const WISHES = [
    {
      theme: "On Quiet Courage",
      text: "May 2027 reward the quiet risks you take when nobody is watching, and remind you how capable you have always been.",
      blessing: "Here is to trusting your own timing."
    },
    {
      theme: "On Unhurried Mornings",
      text: "May your mornings arrive gently this year, with warm light on the wall and nowhere you have to pretend to be.",
      blessing: "May peace feel like home, not a rare holiday."
    },
    {
      theme: "On Unexpected Kindness",
      text: "May you cross paths with people who listen without interrupting, celebrate you without hesitation, and make ordinary days feel lighter.",
      blessing: "You deserve the warmth you give so freely."
    },
    {
      theme: "On Soft Beginnings",
      text: "You do not have to carry everything from last year across the threshold. May 2027 give you permission to set down what was never yours to hold.",
      blessing: "Lighter shoulders, clearer skies."
    },
    {
      theme: "On Small Wonders",
      text: "May this year surprise you with late-night laughter, songs that find you at the exact right moment, and little reasons to smile on ordinary Tuesdays.",
      blessing: "May joy find you in the unscripted places."
    },
    {
      theme: "On Becoming",
      text: "May you outgrow old fears with grace and step into rooms you once only imagined standing inside.",
      blessing: "The version of you waiting ahead is worth meeting."
    },
    {
      theme: "On Rest",
      text: "May you never confuse exhaustion with worthiness. This year, may rest arrive before you have to beg for it.",
      blessing: "Breathe deeply—you are already enough."
    },
    {
      theme: "On Open Doors",
      text: "May the things meant for you stop feeling like an uphill climb and begin arriving with unmistakable clarity.",
      blessing: "Right place, right season, right heart."
    },
    {
      theme: "On Resilience",
      text: "Look how many hard days you have already survived with your kindness intact. May 2027 be far gentler than what came before.",
      blessing: "You have already proven your strength; now may you enjoy your peace."
    },
    {
      theme: "On Belonging",
      text: "May every table you sit at this year have room for your whole self—your laughter, your quietness, and your wildest dreams.",
      blessing: "May you always feel warmly met."
    },
    {
      theme: "On Curiosity",
      text: "May 2027 hand you new places to wander, questions worth asking, and creative sparks that keep you wonderfully awake.",
      blessing: "Never lose your sense of wonder."
    },
    {
      theme: "On Healing",
      text: "May the tender parts of last year slowly turn into wisdom, leaving behind more room for hope than hurt.",
      blessing: "Time is on your side this year."
    },
    {
      theme: "On Golden Hours",
      text: "May you pause often enough to notice the good days while you are still inside them.",
      blessing: "Some of your favorite memories haven't happened yet."
    },
    {
      theme: "On Self-Belief",
      text: "May the voice inside your head grow kinder in 2027—speaking to you the way you would speak to someone you love.",
      blessing: "Root for yourself the way I'm rooting for you."
    },
    {
      theme: "On Quiet Pride",
      text: "May you look back twelve months from tonight and feel a calm, unmistakable pride in how honestly you lived.",
      blessing: "One steady, meaningful step at a time."
    },
    {
      theme: "On Good News",
      text: "May the messages you have been hoping for finally arrive, and may the answers be sweeter than you dared expect.",
      blessing: "Good things are quietly making their way to you."
    },
    {
      theme: "On Friendship",
      text: "May the friendships that nourish you deepen, and may you always know that your presence matters more than you realize.",
      blessing: "Thank you for being someone worth knowing."
    },
    {
      theme: "On Clarity",
      text: "Where last year felt foggy, may 2027 bring calm focus, steady ground beneath your feet, and a quiet certainty about what matters most.",
      blessing: "Clear eyes, unhurried heart."
    }
  ];

  /* ==========================================================================
     POETIC ORCHESTRAL SOUNDTRACK & REALISTIC FIREWORK SFX ENGINE (Web Audio API)
     ========================================================================== */
  class PoeticAudioEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.musicBus = null;
      this.sfxBus = null;
      this.reverb = null;
      this.padFilter = null;
      this.noiseBuffer = null;

      this.enabled = false;
      this.userMuted = false;
      this.celebrationMode = false;
      this.barTimer = null;
      this.barIndex = 0;

      // Poetic nostalgic progression in D Major (Dmaj9 -> Bm9 -> Gmaj9 -> Asus4/A)
      this.progression = [
        { bass: 73.42, pad: [146.83, 220.00, 277.18, 329.63, 369.99], arp: [293.66, 369.99, 440.00, 554.37, 659.25, 554.37, 440.00, 369.99] },
        { bass: 61.74, pad: [123.47, 185.00, 220.00, 277.18, 293.66], arp: [246.94, 293.66, 369.99, 440.00, 587.33, 440.00, 369.99, 329.63] },
        { bass: 98.00, pad: [146.83, 196.00, 246.94, 293.66, 369.99], arp: [293.66, 369.99, 493.88, 587.33, 739.99, 587.33, 493.88, 440.00] },
        { bass: 110.00, pad: [164.81, 220.00, 277.18, 329.63, 440.00], arp: [277.18, 329.63, 440.00, 554.37, 659.25, 587.33, 554.37, 440.00] }
      ];
    }

    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      // Master safety compressor so music + fireworks sound full, rich, and never clip
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -10;
      comp.knee.value = 18;
      comp.ratio.value = 3.5;
      comp.attack.value = 0.008;
      comp.release.value = 0.25;

      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;

      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = 0.68;

      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 0.82;

      // Lush 3.4s stereo algorithmic hall reverb for cinema depth
      this.reverb = this.ctx.createConvolver();
      this.reverb.buffer = this._createReverbImpulse(3.4, 2.6);

      const reverbSend = this.ctx.createGain();
      reverbSend.gain.value = 0.46;

      this.padFilter = this.ctx.createBiquadFilter();
      this.padFilter.type = "lowpass";
      this.padFilter.frequency.value = 1350;
      this.padFilter.Q.value = 0.65;

      // Routing: music -> dry + stereo reverb -> master -> compressor -> speakers
      this.padFilter.connect(this.musicBus);
      this.musicBus.connect(this.master);
      this.musicBus.connect(reverbSend);
      reverbSend.connect(this.reverb);
      this.reverb.connect(this.master);

      this.sfxBus.connect(this.master);
      const sfxVerb = this.ctx.createGain();
      sfxVerb.gain.value = 0.34;
      this.sfxBus.connect(sfxVerb);
      sfxVerb.connect(this.reverb);

      this.master.connect(comp);
      comp.connect(this.ctx.destination);

      // Shared white-noise buffer for realistic firework whooshes, booms & crackles
      const sr = this.ctx.sampleRate;
      this.noiseBuffer = this.ctx.createBuffer(1, sr * 2.0, sr);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }

    _createReverbImpulse(duration, decay) {
      const sr = this.ctx.sampleRate;
      const length = Math.floor(sr * duration);
      const impulse = this.ctx.createBuffer(2, length, sr);
      for (let ch = 0; ch < 2; ch++) {
        const buf = impulse.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < length; i++) {
          const env = Math.pow(1 - i / length, decay);
          const white = (Math.random() * 2 - 1) * env;
          // Warm dark-hall low-pass damping
          lp = lp * 0.62 + white * 0.38;
          buf[i] = lp;
        }
      }
      return impulse;
    }

    start(force = false) {
      if (this.userMuted && !force) return false;
      this.init();
      if (!this.ctx) return false;
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      if (this.enabled) return true;

      this.enabled = true;
      this.userMuted = false;
      const now = this.ctx.currentTime;
      const targetGain = this.celebrationMode ? 0.62 : 0.44;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(targetGain, now, 1.1);

      this._playBar();
      this.barTimer = window.setInterval(() => this._playBar(), 4800);
      return true;
    }

    stop() {
      if (!this.ctx) return false;
      this.enabled = false;
      this.userMuted = true;
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.0001, now, 0.45);
      if (this.barTimer) {
        clearInterval(this.barTimer);
        this.barTimer = null;
      }
      return false;
    }

    toggle() {
      return this.enabled ? this.stop() : this.start(true);
    }

    setCelebrationMode(active) {
      this.celebrationMode = active;
      if (!this.ctx || !this.enabled) return;
      const now = this.ctx.currentTime;
      // Richer volume & shimmering high-string filter opening when stepping into 2027!
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(active ? 0.64 : 0.44, now, 1.4);
      this.padFilter.frequency.cancelScheduledValues(now);
      this.padFilter.frequency.setTargetAtTime(active ? 2600 : 1350, now, 1.6);
    }

    _playFeltPianoNote(freq, startTime, velocity = 0.14, duration = 2.6) {
      if (!this.ctx) return;
      // Soft hammer attack + warm fundamental + subtle 2nd & 3rd overtone decay
      const out = this.ctx.createGain();
      out.gain.setValueAtTime(0.0001, startTime);
      out.gain.exponentialRampToValueAtTime(velocity, startTime + 0.022);
      out.gain.exponentialRampToValueAtTime(velocity * 0.32, startTime + 0.55);
      out.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(Math.min(4200, freq * 5.5), startTime);
      lp.frequency.exponentialRampToValueAtTime(Math.max(450, freq * 1.6), startTime + duration * 0.75);

      const osc1 = this.ctx.createOscillator();
      osc1.type = "triangle";
      osc1.frequency.setValueAtTime(freq, startTime);

      const osc2 = this.ctx.createOscillator();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(freq * 2, startTime);
      const g2 = this.ctx.createGain();
      g2.gain.value = 0.24;

      osc1.connect(lp);
      osc2.connect(g2);
      g2.connect(lp);
      lp.connect(out);
      out.connect(this.musicBus);

      osc1.start(startTime);
      osc2.start(startTime);
      osc1.stop(startTime + duration + 0.05);
      osc2.stop(startTime + duration + 0.05);
    }

    _playBar() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime + 0.04;
      const chord = this.progression[this.barIndex % this.progression.length];
      const phraseNum = this.barIndex;
      this.barIndex++;

      const intensity = this.celebrationMode ? 1.32 : 1.0;

      // 1. Deep warm cello bass drone
      const bassOsc = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      bassOsc.type = "sine";
      bassOsc.frequency.setValueAtTime(chord.bass, now);
      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.exponentialRampToValueAtTime(0.24 * intensity, now + 1.3);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 5.2);
      bassOsc.connect(bassGain);
      bassGain.connect(this.padFilter);
      bassOsc.start(now);
      bassOsc.stop(now + 5.4);

      // 2. Lush detuned warm string ensemble pad
      chord.pad.forEach((freq, idx) => {
        [-4.5, 4.5].forEach((cents) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = idx < 2 ? "sawtooth" : "triangle";
          osc.frequency.setValueAtTime(freq, now);
          osc.detune.setValueAtTime(cents, now);

          const peak = (idx < 2 ? 0.045 : 0.036) * intensity;
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(peak, now + 1.7);
          gain.gain.exponentialRampToValueAtTime(peak * 0.72, now + 3.8);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.3);

          osc.connect(gain);
          gain.connect(this.padFilter);
          osc.start(now);
          osc.stop(now + 5.5);
        });
      });

      // 3. Poetic expressive felt-piano arpeggio & soaring high-octave melody
      const stepSec = 0.6;
      chord.arp.forEach((note, i) => {
        // Gentle human rubato micro-timing & velocity breathing
        const humanOffset = (i % 2 === 1 ? 0.025 : 0) + (Math.random() - 0.5) * 0.014;
        const vel = (i === 0 || i === 4 ? 0.145 : 0.095) * intensity;
        this._playFeltPianoNote(note, now + i * stepSec + humanOffset, vel, 2.7);

        // Sparkling high poetic celesta/octave bell during celebration or every other phrase
        if ((this.celebrationMode && (i === 0 || i === 3 || i === 5)) || (phraseNum % 2 === 1 && i === 4)) {
          this._playFeltPianoNote(note * 2, now + i * stepSec + 0.06, 0.065 * intensity, 3.4);
        }
      });
    }

    playChime(pitchMult = 1.0) {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const scale = [587.33, 659.25, 739.99, 880.00, 987.77, 1174.66]; // D major pentatonic
      const note = scale[Math.floor(Math.random() * scale.length)] * pitchMult;
      this._playFeltPianoNote(note, now, 0.11, 2.8);
    }

    /* --- REALISTIC FIREWORK SOUND EFFECTS --- */
    playFireworkLaunch() {
      if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 3.2;
      bp.frequency.setValueAtTime(620, now);
      bp.frequency.exponentialRampToValueAtTime(2400, now + 0.72);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.78);

      src.connect(bp);
      bp.connect(gain);
      gain.connect(this.sfxBus);
      src.start(now);
      src.stop(now + 0.82);
    }

    playFireworkBoom(size = 1.0, hasCrackle = true) {
      if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;
      const vol = 0.75 + size * 0.35;

      // 1. Deep resonant sub-thump (authentic midnight distance chest-punch)
      const sub = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(96 + Math.random() * 18, now);
      sub.frequency.exponentialRampToValueAtTime(28, now + 0.42);
      subGain.gain.setValueAtTime(0.0001, now);
      subGain.gain.exponentialRampToValueAtTime(0.32 * vol, now + 0.015);
      subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
      sub.connect(subGain);
      subGain.connect(this.sfxBus);
      sub.start(now);
      sub.stop(now + 0.65);

      // 2. Shell explosion crack + low-mid air blast body
      const blast = this.ctx.createBufferSource();
      blast.buffer = this.noiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(1450, now);
      lp.frequency.exponentialRampToValueAtTime(190, now + 0.95);
      const bGain = this.ctx.createGain();
      bGain.gain.setValueAtTime(0.0001, now);
      bGain.gain.exponentialRampToValueAtTime(0.36 * vol, now + 0.012);
      bGain.gain.exponentialRampToValueAtTime(0.08 * vol, now + 0.28);
      bGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
      blast.connect(lp);
      lp.connect(bGain);
      bGain.connect(this.sfxBus);
      blast.start(now);
      blast.stop(now + 1.2);

      // 3. Delicate realistic shimmering gold crackle tail (0.28s–1.1s after burst)
      if (hasCrackle) {
        const crackleCount = 6 + Math.floor(Math.random() * 7);
        for (let i = 0; i < crackleCount; i++) {
          const delay = 0.26 + Math.random() * 0.82;
          const t = now + delay;
          const cSrc = this.ctx.createBufferSource();
          cSrc.buffer = this.noiseBuffer;
          const hp = this.ctx.createBiquadFilter();
          hp.type = "bandpass";
          hp.frequency.setValueAtTime(2800 + Math.random() * 3400, t);
          hp.Q.value = 4.5;
          const cGain = this.ctx.createGain();
          cGain.gain.setValueAtTime(0.0001, t);
          cGain.gain.exponentialRampToValueAtTime(0.045 * vol, t + 0.004);
          cGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
          cSrc.connect(hp);
          hp.connect(cGain);
          cGain.connect(this.sfxBus);
          cSrc.start(t, Math.random() * 1.2, 0.06);
        }
      }
    }
  }

  /* ==========================================================================
     ATMOSPHERIC SKY + REALISTIC PHYSICS FIREWORKS CANVAS
     ========================================================================== */
  class SkyCanvas {
    constructor(canvas, audio) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.audio = audio;
      this.width = 0;
      this.height = 0;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.stars = [];
      this.motes = [];
      this.shootingStars = [];
      this.lanterns = [];
      this.sparks = [];
      this.rockets = [];
      this.embers = [];
      this.flashes = [];

      this.pointerX = 0;
      this.pointerY = 0;
      this.smoothX = 0;
      this.smoothY = 0;

      this.fireworksActive = false;
      this.nextFireworkAt = 0;
      this.nextShootAt = performance.now() + 4500;

      // Curated luxury firework palettes harmonizing with Midnight Navy, Lavender & Champagne Gold
      this.fireworkPalettes = [
        // Warm Champagne Willow
        { type: "willow", primary: [248, 224, 168], secondary: [219, 174, 98], flash: "242, 206, 138" },
        // Soft Ivory & Rose-Gold Chrysanthemum
        { type: "chrysanthemum", primary: [255, 244, 224], secondary: [232, 176, 152], flash: "245, 210, 186" },
        // Muted Lavender & Silver Starburst
        { type: "double", primary: [212, 198, 245], secondary: [245, 228, 184], flash: "194, 176, 232" },
        // Amber-Gold Brocade Crown
        { type: "willow", primary: [252, 210, 132], secondary: [235, 155, 92], flash: "245, 190, 120" },
        // Starlight Silver & Pale Twilight Blue Peony
        { type: "chrysanthemum", primary: [235, 242, 255], secondary: [176, 204, 245], flash: "184, 208, 245" }
      ];

      this.resize();
      this.seed();
      window.addEventListener("resize", () => {
        this.resize();
        this.seed();
      });

      if (!REDUCED_MOTION) {
        window.addEventListener("pointermove", (e) => {
          this.pointerX = (e.clientX / Math.max(1, this.width) - 0.5) * 18;
          this.pointerY = (e.clientY / Math.max(1, this.height) - 0.5) * 14;
        }, { passive: true });
      }

      this.drawFrame = this.drawFrame.bind(this);
      if (REDUCED_MOTION) {
        this.renderStatic();
      } else {
        requestAnimationFrame(this.drawFrame);
      }
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    seed() {
      const area = this.width * this.height;
      const starCount = Math.min(155, Math.max(58, Math.floor(area / 10800)));
      this.stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * this.width,
        y: Math.random() * this.height * 0.92,
        r: 0.45 + Math.random() * 1.4,
        depth: 0.2 + Math.random() * 0.85,
        alpha: 0.18 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        speed: 0.004 + Math.random() * 0.011,
        tint: Math.random() > 0.70 ? "226,201,148" : (Math.random() > 0.48 ? "188,176,220" : "247,242,232")
      }));

      const moteCount = Math.min(30, Math.max(12, Math.floor(this.width / 50)));
      this.motes = Array.from({ length: moteCount }, () => ({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: 0.75 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -(0.07 + Math.random() * 0.16),
        alpha: 0.06 + Math.random() * 0.18,
        phase: Math.random() * Math.PI * 2
      }));
    }

    setFireworks(active) {
      this.fireworksActive = active;
      if (active && !REDUCED_MOTION) {
        // Immediate poetic opening salvo of 3 staggered realistic shells!
        this.launchFirework(this.width * 0.26, this.height * 0.28);
        window.setTimeout(() => {
          if (this.fireworksActive) this.launchFirework(this.width * 0.74, this.height * 0.24);
        }, 580);
        window.setTimeout(() => {
          if (this.fireworksActive) this.launchFirework(this.width * 0.52, this.height * 0.20);
        }, 1220);
        this.nextFireworkAt = performance.now() + 2350;
      }
    }

    launchFirework(targetX = null, targetY = null) {
      if (REDUCED_MOTION) return;
      const tx = targetX !== null ? targetX : this.width * (0.14 + Math.random() * 0.72);
      const ty = targetY !== null ? Math.min(targetY, this.height * 0.62) : this.height * (0.14 + Math.random() * 0.34);
      const startX = tx + (Math.random() - 0.5) * 110;
      const startY = this.height + 16;

      // Exact ballistic flight time (~52–70 frames) with gentle gravity deceleration
      const frames = 50 + Math.random() * 18;
      const grav = 0.055;
      const vx = (tx - startX) / frames;
      const vy = (ty - startY - 0.5 * grav * frames * frames) / frames;

      const palette = this.fireworkPalettes[Math.floor(Math.random() * this.fireworkPalettes.length)];
      this.rockets.push({
        x: startX,
        y: startY,
        vx,
        vy,
        grav,
        targetY: ty,
        life: 0,
        maxFrames: frames,
        trail: [],
        palette
      });
      this.audio.playFireworkLaunch();
    }

    _detonateRocket(r) {
      const pal = r.palette;
      const isWillow = pal.type === "willow";
      const isDouble = pal.type === "double";
      const count = isWillow ? 88 : (isDouble ? 96 : 82);
      const scale = Math.min(1.15, Math.max(0.72, this.width / 1150));

      // Realistic sky flash aura right behind the burst
      this.flashes.push({
        x: r.x,
        y: r.y,
        r: (140 + Math.random() * 90) * scale,
        color: pal.flash,
        alpha: 0.34
      });

      this.audio.playFireworkBoom(scale, true);

      for (let i = 0; i < count; i++) {
        // Fibonacci-ish 3D sphere projection for genuinely realistic spherical firework depth!
        const theta = Math.random() * Math.PI * 2;
        const cosPhi = Math.random() * 2 - 1;
        const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));
        const depth = 0.55 + 0.45 * (cosPhi * 0.5 + 0.5);

        const isInnerRing = isDouble && i % 3 === 0;
        const baseSpeed = isInnerRing
          ? (1.7 + Math.random() * 0.5) * scale
          : (isWillow ? (2.6 + Math.random() * 1.9) : (2.9 + Math.random() * 2.2)) * scale;

        const vx = Math.cos(theta) * sinPhi * baseSpeed;
        const vy = Math.sin(theta) * sinPhi * baseSpeed * 0.92;
        const col = isInnerRing ? pal.secondary : (Math.random() > 0.28 ? pal.primary : pal.secondary);

        this.embers.push({
          x: r.x,
          y: r.y,
          vx,
          vy,
          drag: isWillow ? 0.968 : 0.962,
          grav: isWillow ? 0.044 : 0.028,
          life: 0,
          maxLife: (isWillow ? 105 : 78) + Math.random() * 44,
          size: (isWillow ? 1.55 : 1.75) * depth,
          color: col,
          twinkle: Math.random() > 0.42,
          twinklePhase: Math.random() * Math.PI * 2,
          trailLen: isWillow ? 15 : 10,
          trail: []
        });
      }
    }

    releaseLantern(x, y) {
      if (REDUCED_MOTION) return;
      this.lanterns.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(0.52 + Math.random() * 0.42),
        r: 2.2 + Math.random() * 1.7,
        life: 0,
        maxLife: 220 + Math.random() * 100,
        swayPhase: Math.random() * Math.PI * 2
      });
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + Math.random() * 0.4;
        const spd = 0.35 + Math.random() * 0.85;
        this.sparks.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.16,
          r: 0.75 + Math.random() * 1.15,
          life: 0,
          maxLife: 50 + Math.random() * 30
        });
      }
    }

    burstGold(x, y) {
      if (REDUCED_MOTION) return;
      for (let i = 0; i < 32; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 0.5 + Math.random() * 2.3;
        this.sparks.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.35,
          r: 0.9 + Math.random() * 1.7,
          life: 0,
          maxLife: 65 + Math.random() * 44
        });
      }
    }

    _spawnShootingStar() {
      const x = this.width * (0.15 + Math.random() * 0.75);
      const y = this.height * (0.05 + Math.random() * 0.25);
      const dir = Math.random() > 0.5 ? 1 : -1;
      this.shootingStars.push({
        x,
        y,
        vx: dir * (7.5 + Math.random() * 4.5),
        vy: 2.2 + Math.random() * 1.8,
        life: 0,
        maxLife: 34 + Math.random() * 16
      });
    }

    renderStatic() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);
      for (const s of this.stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${s.alpha * 0.85})`;
        ctx.fill();
      }
    }

    drawFrame(now) {
      // Schedule next frame first so the sky loop can never hang
      requestAnimationFrame(this.drawFrame);

      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      this.smoothX += (this.pointerX - this.smoothX) * 0.032;
      this.smoothY += (this.pointerY - this.smoothY) * 0.032;

      // Occasional poetic shooting star in quiet night sky
      if (now > this.nextShootAt) {
        this._spawnShootingStar();
        this.nextShootAt = now + 7000 + Math.random() * 9000;
      }

      // Autonomous poetic midnight fireworks rhythm during Closing scene
      if (this.fireworksActive && now > this.nextFireworkAt) {
        this.launchFirework();
        if (Math.random() > 0.58) {
          window.setTimeout(() => {
            if (this.fireworksActive) this.launchFirework();
          }, 340 + Math.random() * 320);
        }
        this.nextFireworkAt = now + 1500 + Math.random() * 1650;
      }

      // 1. Atmospheric Sky Flashes behind exploding fireworks
      for (let i = this.flashes.length - 1; i >= 0; i--) {
        const f = this.flashes[i];
        f.alpha *= 0.90;
        if (f.alpha < 0.006 || f.r <= 4) {
          this.flashes.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(f.x, f.y, 4, f.x, f.y, f.r);
        grad.addColorStop(0, `rgba(${f.color}, ${f.alpha.toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(${f.color}, ${(f.alpha * 0.35).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${f.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Subtle twinkling night stars
      for (const s of this.stars) {
        s.phase += s.speed;
        const tw = 0.62 + 0.38 * Math.sin(s.phase);
        const sx = s.x - this.smoothX * s.depth;
        const sy = s.y - this.smoothY * s.depth;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.2, s.r), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${(s.alpha * tw).toFixed(3)})`;
        ctx.fill();
      }

      // 3. Shooting stars
      for (let i = this.shootingStars.length - 1; i >= 0; i--) {
        const st = this.shootingStars[i];
        st.life++;
        if (st.life >= st.maxLife) {
          this.shootingStars.splice(i, 1);
          continue;
        }
        st.x += st.vx;
        st.y += st.vy;
        const prog = st.life / st.maxLife;
        const a = Math.max(0, Math.sin(prog * Math.PI) * 0.72);
        const tailX = st.x - st.vx * 5.5;
        const tailY = st.y - st.vy * 5.5;
        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 250, 238, ${a.toFixed(3)})`);
        grad.addColorStop(1, "rgba(226, 201, 148, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      // 4. Slow-drifting champagne dust motes
      for (const m of this.motes) {
        m.x += m.vx + Math.sin(m.phase) * 0.055;
        m.y += m.vy;
        m.phase += 0.011;
        if (m.y < -12) {
          m.y = this.height + 12;
          m.x = Math.random() * this.width;
        }
        const a = m.alpha * (0.62 + 0.38 * Math.sin(m.phase));
        ctx.beginPath();
        ctx.arc(m.x, m.y, Math.max(0.2, m.r), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 201, 148, ${a.toFixed(3)})`;
        ctx.fill();
      }

      // Switch to additive luminescence for rockets, embers, lanterns & gold sparks
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // 5. Rising Firework Mortar Rockets
      for (let i = this.rockets.length - 1; i >= 0; i--) {
        const r = this.rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 14) r.trail.shift();

        r.life++;
        r.x += r.vx;
        r.y += r.vy;
        r.vy += r.grav;

        for (let t = 1; t < r.trail.length; t++) {
          const frac = t / r.trail.length;
          ctx.strokeStyle = `rgba(252, 224, 162, ${(frac * 0.72).toFixed(3)})`;
          ctx.lineWidth = 0.6 + frac * 1.9;
          ctx.beginPath();
          ctx.moveTo(r.trail[t - 1].x, r.trail[t - 1].y);
          ctx.lineTo(r.trail[t].x, r.trail[t].y);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 250, 236, 0.96)";
        ctx.fill();

        if (r.life >= r.maxFrames || r.vy >= -0.4) {
          this._detonateRocket(r);
          this.rockets.splice(i, 1);
        }
      }

      // 6. Realistic Physics Firework Embers
      for (let i = this.embers.length - 1; i >= 0; i--) {
        const e = this.embers[i];
        e.life++;
        if (e.life >= e.maxLife) {
          this.embers.splice(i, 1);
          continue;
        }
        e.trail.push({ x: e.x, y: e.y });
        if (e.trail.length > e.trailLen) e.trail.shift();

        e.vx *= e.drag;
        e.vy = e.vy * e.drag + e.grav;
        e.x += e.vx;
        e.y += e.vy;

        const prog = Math.min(1, e.life / e.maxLife);
        let alpha = Math.pow(Math.max(0, 1 - prog), 1.35);

        if (e.twinkle && prog > 0.45) {
          e.twinklePhase += 0.52;
          alpha *= 0.45 + 0.55 * Math.abs(Math.sin(e.twinklePhase));
        }

        const [cr, cg, cb] = e.color;

        if (e.trail.length > 1) {
          for (let t = 1; t < e.trail.length; t++) {
            const frac = t / e.trail.length;
            const segA = alpha * frac * 0.68;
            if (segA < 0.01) continue;
            ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${segA.toFixed(3)})`;
            ctx.lineWidth = Math.max(0.45, e.size * frac * 1.1);
            ctx.beginPath();
            ctx.moveTo(e.trail[t - 1].x, e.trail[t - 1].y);
            ctx.lineTo(e.trail[t].x, e.trail[t].y);
            ctx.stroke();
          }
        }

        if (alpha > 0.02) {
          const coreR = Math.max(0.35, e.size * (1 - prog * 0.45));
          ctx.beginPath();
          ctx.arc(e.x, e.y, coreR, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 250, 240, ${(alpha * 0.92).toFixed(3)})`;
          ctx.fill();
        }
      }

      // 7. Rising quiet starlight lanterns
      for (let i = this.lanterns.length - 1; i >= 0; i--) {
        const l = this.lanterns[i];
        l.life++;
        if (l.life >= l.maxLife || l.y < -30) {
          this.lanterns.splice(i, 1);
          continue;
        }
        l.swayPhase += 0.032;
        l.x += l.vx + Math.sin(l.swayPhase) * 0.24;
        l.y += l.vy;
        const prog = Math.min(1, l.life / l.maxLife);
        const fade = Math.max(0, Math.min(1, prog < 0.12 ? prog / 0.12 : (prog > 0.72 ? (1 - prog) / 0.28 : 1)));

        const auraR = Math.max(2, l.r * 8);
        const grad = ctx.createRadialGradient(l.x, l.y, 0.5, l.x, l.y, auraR);
        grad.addColorStop(0, `rgba(250, 238, 206, ${(0.88 * fade).toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(226, 201, 148, ${(0.34 * fade).toFixed(3)})`);
        grad.addColorStop(1, "rgba(226, 201, 148, 0)");
        ctx.beginPath();
        ctx.arc(l.x, l.y, auraR, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        const coreR = Math.max(0.4, l.r * 0.85);
        ctx.beginPath();
        ctx.arc(l.x, l.y, coreR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 252, 242, ${(0.95 * fade).toFixed(3)})`;
        ctx.fill();
      }

      // 8. Delicate envelope & sky-tap champagne sparks
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const p = this.sparks[i];
        p.life++;
        if (p.life >= p.maxLife) {
          this.sparks.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy *= 0.985;
        const fade = Math.max(0, 1 - p.life / p.maxLife);
        const sparkR = Math.max(0.15, p.r * fade);
        ctx.beginPath();
        ctx.arc(p.x, p.y, sparkR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 230, 196, ${(fade * 0.85).toFixed(3)})`;
        ctx.fill();
      }

      ctx.restore();
    }
  }

  /* ==========================================================================
     HIGH-RESOLUTION KEEPSAKE PNG GENERATOR (1080 x 1350 Downloadable Card)
     ========================================================================== */
  function wrapTextLines(ctx, text, maxWidth) {
    const words = text.split(" ");
    const lines = [];
    let current = "";
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function downloadKeepsakeCard(wish) {
    const W = 1080;
    const H = 1350;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");

    const bg = ctx.createRadialGradient(W * 0.5, H * 1.02, 40, W * 0.5, H * 0.65, H * 0.95);
    bg.addColorStop(0, "#242c52");
    bg.addColorStop(0.45, "#0e152b");
    bg.addColorStop(1, "#060913");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const halo = ctx.createRadialGradient(W * 0.5, H * 0.94, 10, W * 0.5, H * 0.94, 520);
    halo.addColorStop(0, "rgba(226, 201, 148, 0.24)");
    halo.addColorStop(0.48, "rgba(168, 156, 198, 0.14)");
    halo.addColorStop(1, "rgba(6, 9, 19, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < 120; i++) {
      const sx = ((i * 197.3) % 1) * W;
      const sy = ((i * 83.7) % 1) * H * 0.85;
      const sr = 0.7 + ((i * 17) % 10) * 0.14;
      const sa = 0.2 + ((i * 29) % 10) * 0.06;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? `rgba(226, 201, 148, ${sa})` : `rgba(247, 242, 232, ${sa})`;
      ctx.fill();
    }

    ctx.strokeStyle = "rgba(226, 201, 148, 0.36)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(54, 54, W - 108, H - 108);
    ctx.strokeStyle = "rgba(226, 201, 148, 0.15)";
    ctx.lineWidth = 1;
    ctx.strokeRect(72, 72, W - 144, H - 144);

    ctx.textAlign = "center";
    ctx.fillStyle = "#e2c994";
    ctx.font = '400 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("A   W I S H   F O R   T H E   Y E A R   A H E A D", W / 2, 168);

    const yearGrad = ctx.createLinearGradient(0, 210, 0, 360);
    yearGrad.addColorStop(0, "#faf5eb");
    yearGrad.addColorStop(1, "#c8ac77");
    ctx.fillStyle = yearGrad;
    ctx.font = '300 164px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("2027", W / 2, 342);

    ctx.strokeStyle = "rgba(226, 201, 148, 0.48)";
    ctx.beginPath();
    ctx.moveTo(W / 2 - 120, 405);
    ctx.lineTo(W / 2 + 120, 405);
    ctx.stroke();
    ctx.save();
    ctx.translate(W / 2, 405);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = "#e2c994";
    ctx.fillRect(-5, -5, 10, 10);
    ctx.restore();

    ctx.fillStyle = "#b8acd4";
    ctx.font = '400 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(wish.theme.toUpperCase().split("").join(" "), W / 2, 505);

    ctx.fillStyle = "#f7f2e8";
    ctx.font = '400 50px "Cormorant Garamond", Georgia, serif';
    const lines = wrapTextLines(ctx, `“${wish.text}”`, W - 240);
    let y = 595;
    for (const line of lines) {
      ctx.fillText(line, W / 2, y);
      y += 68;
    }

    ctx.fillStyle = "#e2c994";
    ctx.font = 'italic 400 36px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(wish.blessing, W / 2, y + 48);

    ctx.fillStyle = "rgba(247, 242, 232, 0.74)";
    ctx.font = 'italic 400 34px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Happy New Year, friend.", W / 2, H - 150);

    const link = document.createElement("a");
    link.download = "happy-new-year-2027-wish.png";
    link.href = c.toDataURL("image/png");
    link.click();
  }

  /* ==========================================================================
     EXPERIENCE CONTROLLER
     ========================================================================== */
  const sound = new PoeticAudioEngine();
  const sky = new SkyCanvas(document.getElementById("sky-canvas"), sound);

  const scenes = {
    opening: document.getElementById("scene-opening"),
    letter: document.getElementById("scene-letter"),
    gift: document.getElementById("scene-gift"),
    closing: document.getElementById("scene-closing"),
  };
  const sceneOrder = ["opening", "letter", "gift", "closing"];
  const progressDots = Array.from(document.querySelectorAll(".progress-dot"));

  const audioBtn = document.getElementById("audio-toggle");
  const audioLabel = audioBtn.querySelector(".audio-label");
  const btnBegin = document.getElementById("btn-begin");
  const btnToGift = document.getElementById("btn-to-gift");
  const btnToClosing = document.getElementById("btn-to-closing");
  const btnAnotherWish = document.getElementById("btn-another-wish");
  const btnReleaseLantern = document.getElementById("btn-release-lantern");
  const btnSaveCard = document.getElementById("btn-save-card");
  const btnShare = document.getElementById("btn-share-greeting");
  const btnReplay = document.getElementById("btn-replay");

  const envelopeBtn = document.getElementById("envelope-trigger");
  const wishCard = document.getElementById("wish-card");
  const giftControls = document.getElementById("gift-controls");
  const wishNumberEl = document.getElementById("wish-number");
  const wishThemeEl = document.getElementById("wish-theme");
  const wishTextEl = document.getElementById("wish-text");
  const wishBlessingEl = document.getElementById("wish-blessing");
  const recapQuoteEl = document.getElementById("recap-quote");
  const lanternCounterEl = document.getElementById("lantern-counter");
  const toastEl = document.getElementById("toast");

  let currentScene = "opening";
  let isTransitioning = false;
  let envelopeOpened = false;
  let wishPool = [];
  let currentWish = WISHES[0];
  let wishDrawCount = 0;
  let lanternCount = 0;
  let toastTimer = null;

  scenes.opening.classList.add("is-mounted", "is-active");

  function syncAudioUI(isOn) {
    audioBtn.setAttribute("aria-pressed", String(isOn));
    audioLabel.textContent = isOn ? "Sound On" : "Sound Off";
    audioBtn.setAttribute("aria-label", isOn ? "Mute ambient music" : "Enable gentle ambient music");
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    requestAnimationFrame(() => toastEl.classList.add("is-shown"));
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-shown");
      window.setTimeout(() => {
        toastEl.hidden = true;
      }, 450);
    }, 2900);
  }

  function nextRandomWish() {
    if (wishPool.length === 0) {
      wishPool = WISHES.map((_, idx) => idx);
      for (let i = wishPool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [wishPool[i], wishPool[j]] = [wishPool[j], wishPool[i]];
      }
      if (WISHES[wishPool[wishPool.length - 1]] === currentWish && wishPool.length > 1) {
        [wishPool[0], wishPool[wishPool.length - 1]] = [wishPool[wishPool.length - 1], wishPool[0]];
      }
    }
    const idx = wishPool.pop();
    wishDrawCount++;
    currentWish = WISHES[idx];
    return currentWish;
  }

  function renderWish(wish) {
    wishNumberEl.textContent = `Wish No. ${String(wishDrawCount).padStart(2, "0")}`;
    wishThemeEl.textContent = wish.theme;
    wishTextEl.textContent = `“${wish.text}”`;
    wishBlessingEl.textContent = wish.blessing;
    recapQuoteEl.textContent = `“${wish.text}”`;
  }

  function goToScene(name) {
    if (!scenes[name] || name === currentScene || isTransitioning) return;
    isTransitioning = true;

    const prev = scenes[currentScene];
    const next = scenes[name];

    prev.classList.remove("is-active");
    prev.setAttribute("aria-hidden", "true");

    const fadeMs = REDUCED_MOTION ? 40 : 540;
    window.setTimeout(() => {
      prev.classList.remove("is-mounted");

      next.classList.add("is-mounted");
      next.setAttribute("aria-hidden", "false");
      window.scrollTo({ top: 0, behavior: "auto" });

      if (name === "closing" && !recapQuoteEl.textContent) {
        renderWish(nextRandomWish());
      }

      currentScene = name;
      const isClosing = name === "closing";
      document.body.classList.toggle("is-closing", isClosing);

      // Swell music poetically & launch realistic midnight fireworks on "Step Into 2027"!
      sound.setCelebrationMode(isClosing);
      sky.setFireworks(isClosing);

      const activeIdx = sceneOrder.indexOf(name);
      progressDots.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === activeIdx);
        dot.classList.toggle("is-visited", idx < activeIdx);
      });

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          next.classList.add("is-active");
          next.focus({ preventScroll: true });
          sound.playChime(isClosing ? 1.25 : 1.0);
          isTransitioning = false;
        });
      });
    }, fadeMs);
  }

  function unsealEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;
    envelopeBtn.setAttribute("aria-expanded", "true");
    envelopeBtn.classList.add("is-opening");

    const rect = envelopeBtn.getBoundingClientRect();
    sky.burstGold(rect.left + rect.width / 2, rect.top + rect.height * 0.48);
    sound.playChime(1.25);

    const wish = nextRandomWish();
    renderWish(wish);

    const delay = REDUCED_MOTION ? 60 : 760;
    window.setTimeout(() => {
      envelopeBtn.classList.add("is-opened");
      envelopeBtn.hidden = true;
      wishCard.hidden = false;
      giftControls.hidden = false;

      requestAnimationFrame(() => {
        wishCard.classList.add("is-visible");
        window.setTimeout(() => {
          giftControls.classList.add("is-visible");
        }, REDUCED_MOTION ? 0 : 280);
      });
    }, delay);
  }

  function drawAnotherWish() {
    wishCard.classList.add("is-swapping");
    sound.playChime(1.12);
    const rect = wishCard.getBoundingClientRect();
    sky.burstGold(rect.left + rect.width / 2, rect.top + rect.height * 0.5);

    window.setTimeout(() => {
      renderWish(nextRandomWish());
      wishCard.classList.remove("is-swapping");
    }, REDUCED_MOTION ? 40 : 340);
  }

  function addSkyLantern(x, y) {
    sky.releaseLantern(x, y);
    lanternCount++;
    sound.playChime(1.5);
    lanternCounterEl.textContent =
      lanternCount === 1
        ? "1 quiet light drifting into 2027"
        : `${lanternCount} quiet lights drifting into 2027`;
  }

  function resetExperience() {
    envelopeOpened = false;
    wishDrawCount = 0;
    lanternCount = 0;
    lanternCounterEl.textContent = "";

    envelopeBtn.hidden = false;
    envelopeBtn.classList.remove("is-opening", "is-opened");
    envelopeBtn.setAttribute("aria-expanded", "false");

    wishCard.classList.remove("is-visible", "is-swapping");
    wishCard.hidden = true;
    giftControls.classList.remove("is-visible");
    giftControls.hidden = true;

    sky.setFireworks(false);
    sound.setCelebrationMode(false);
    goToScene("opening");
    showToast("Starting fresh for 2027");
  }

  /* ==========================================================================
     EVENT LISTENERS
     ========================================================================== */

  audioBtn.addEventListener("click", () => {
    const on = sound.toggle();
    syncAudioUI(on);
  });

  // Start the poetic orchestral soundtrack seamlessly the moment "Open Your Letter" is clicked!
  btnBegin.addEventListener("click", () => {
    const started = sound.start(false);
    if (started) syncAudioUI(true);
    goToScene("letter");
  });

  btnToGift.addEventListener("click", () => goToScene("gift"));

  btnToClosing.addEventListener("click", () => {
    // Ensure celebration soundtrack is alive if user didn't explicitly mute
    if (!sound.enabled && !sound.userMuted) {
      const started = sound.start(false);
      if (started) syncAudioUI(true);
    }
    goToScene("closing");
  });

  envelopeBtn.addEventListener("click", unsealEnvelope);
  btnAnotherWish.addEventListener("click", drawAnotherWish);

  btnReleaseLantern.addEventListener("click", () => {
    const x = window.innerWidth * (0.28 + Math.random() * 0.44);
    const y = window.innerHeight * 0.72;
    addSkyLantern(x, y);
  });

  btnSaveCard.addEventListener("click", () => {
    downloadKeepsakeCard(currentWish);
    sound.playChime(1.25);
    showToast("Your 2027 keepsake card has been saved");
  });

  btnShare.addEventListener("click", async () => {
    const shareText = `Happy New Year 2027, friend. “${currentWish.text}”`;
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "For You, in 2027 — A New Year's Letter",
          text: shareText,
          url: shareUrl
        });
        return;
      } catch (_) {
        // Fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      showToast("Greeting copied — ready to share");
    } catch (_) {
      showToast("Happy New Year 2027 — share this page with a friend");
    }
  });

  btnReplay.addEventListener("click", resetExperience);

  progressDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = dot.getAttribute("data-goto");
      if (target) goToScene(target);
    });
  });

  // Interactive sky: quiet lanterns in Chapters 1-3, realistic celebratory fireworks on tap in Chapter 4!
  document.addEventListener("click", (e) => {
    if (e.target.closest("button, a, .wish-card, .letter-inner, .closing-wish-recap")) return;
    if (currentScene === "closing") {
      sky.launchFirework(e.clientX, e.clientY);
    } else {
      addSkyLantern(e.clientX, e.clientY);
    }
  });
})();
