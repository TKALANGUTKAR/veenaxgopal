// Pure Web Audio API synthesizer for soft ceremonial chime & ambient instrumental music

class AmbientAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.loopTimer = null;
    this.noteIndex = 0;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Play a delicate crystalline arpeggio when opening the envelope
  playOpenChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // D major 9 lush harp/celesta notes
    const notes = [293.66, 369.99, 440.0, 554.37, 659.25, 880.0];

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.11;
      this.triggerBellNote(freq, start, 2.4, 0.055);
    });
  }

  triggerBellNote(freq, startTime, duration = 2.8, peakGain = 0.035) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, startTime);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1900, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + duration + 0.05);
    harmonic.stop(startTime + duration + 0.05);
  }

  startAmbient() {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return;

    this.isPlaying = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.65, now + 1.8);

    // Serene pentatonic-classical harp progression
    const phrase = [
      293.66, 440.0, 554.37, 659.25, 440.0, 587.33,
      369.99, 440.0, 587.33, 659.25, 493.88, 369.99,
      329.63, 440.0, 554.37, 659.25, 587.33, 440.0,
      293.66, 369.99, 440.0, 587.33, 440.0, 369.99,
    ];

    const scheduleNext = () => {
      if (!this.isPlaying || !this.ctx) return;
      const t = this.ctx.currentTime + 0.05;
      const freq = phrase[this.noteIndex % phrase.length];

      // Play soft melody harp note
      this.triggerBellNote(freq, t, 3.2, 0.032);

      // Every 6 notes, add a warm bass drone chord undertone
      if (this.noteIndex % 6 === 0) {
        this.triggerBellNote(freq / 2, t, 4.8, 0.024);
      }

      this.noteIndex += 1;
      this.loopTimer = window.setTimeout(scheduleNext, 850);
    };

    scheduleNext();
  }

  stopAmbient() {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.9);
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stopAmbient();
      return false;
    }
    this.startAmbient();
    return true;
  }
}

export const ambientAudio = new AmbientAudioEngine();
