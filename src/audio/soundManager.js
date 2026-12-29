export class SoundManager {
  constructor() {
    this.ctx = null;
    this.unlocked = false;
    this.engineOsc = null;
    this.engineGain = null;
    this.radioTimer = null;
    this.romanticTimer = null;
    this.mode = 'none'; // 'none', 'radio', 'romantic'
  }

  unlock() {
    if (this.unlocked) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.unlocked = true;
    this.setupEngine();
  }

  setupEngine() {
    if (!this.ctx) return;
    this.engineOsc = this.ctx.createOscillator();
    this.engineGain = this.ctx.createGain();
    this.engineOsc.type = 'sawtooth';
    this.engineOsc.frequency.value = 55;
    this.engineGain.gain.value = 0.0;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 220;

    this.engineOsc.connect(filter);
    filter.connect(this.engineGain);
    this.engineGain.connect(this.ctx.destination);
    this.engineOsc.start();
  }

  // গাড়ির গতি অনুযায়ী ইঞ্জিনের সাউন্ড
  updateEngine(isDriving, speed = 0) {
    if (!this.ctx || !this.engineGain || !this.engineOsc) return;
    if (isDriving) {
      const targetFreq = 55 + Math.abs(speed) * 95;
      this.engineOsc.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.08);
      this.engineGain.gain.setTargetAtTime(0.06, this.ctx.currentTime, 0.1);
    } else {
      this.engineGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.15);
    }
  }

  // গাড়ির হর্ন (H বাটন)
  playHorn() {
    this.unlock();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  // ফাইট / পাঞ্চ সাউন্ড (F বাটন)
  playPunch() {
    this.unlock();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.14);
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  // বজ্রপাতের শব্দ
  playThunder() {
    if (!this.ctx) return;
    const bufferSize = this.ctx.sampleRate * 1.2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 300;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.22;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();
  }

  // ছোট নোট বাজানোর হেল্পার
  playNote(freq, duration = 0.25, volume = 0.08, type = 'sine') {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  stopMusic() {
    clearInterval(this.radioTimer);
    clearInterval(this.romanticTimer);
    this.radioTimer = null;
    this.romanticTimer = null;
    this.mode = 'none';
  }

  // গাড়ি চালানোর সময় GTA-স্টাইল রেডিও বিট
  startCarRadio() {
    if (this.mode === 'radio') return;
    this.stopMusic();
    this.mode = 'radio';
    const bassLine = [110, 110, 130.8, 146.8, 110, 98, 130.8, 146.8];
    let step = 0;
    this.radioTimer = setInterval(() => {
      if (!this.ctx) return;
      this.playNote(bassLine[step % bassLine.length], 0.22, 0.09, 'sawtooth');
      if (step % 2 === 0) {
        this.playNote(60, 0.12, 0.18, 'sine'); // Kick beat
      }
      step++;
    }, 280);
  }

  // মোমোর সাথে পার্কে গেলে রোমান্টিক গান/মেলোডি
  startRomanticMusic() {
    if (this.mode === 'romantic') return;
    this.stopMusic();
    this.mode = 'romantic';
    const melody = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 349.23];
    let step = 0;
    this.romanticTimer = setInterval(() => {
      if (!this.ctx) return;
      this.playNote(melody[step % melody.length], 0.85, 0.07, 'sine');
      step++;
    }, 750);
  }
}
