export const RADIO_STATIONS = [
  { id: 'folk', name: 'FM 98.4 • বগুড়া লোকগীতি ও ভাটিয়ালি', bpm: 108, mode: 'folk', notes: [261.6, 293.7, 329.6, 392.0, 440.0, 392.0, 329.6, 293.7] },
  { id: 'runway', name: 'FM 102.0 • SherenVogue Luxury', bpm: 120, mode: 'runway', notes: [220.0, 261.6, 329.6, 392.0, 329.6, 261.6, 293.7, 220.0] },
  { id: 'club', name: 'FM 104.5 • সাতমাথা ড্যান্স ক্লাব', bpm: 128, mode: 'club', notes: [146.8, 174.6, 220.0, 261.6, 293.7, 261.6, 220.0, 174.6] },
  { id: 'romantic', name: 'FM 107.2 • করতোয়া রোমান্টিক', bpm: 84, mode: 'romantic', notes: [293.7, 329.6, 392.0, 440.0, 493.9, 440.0, 392.0, 329.6] }
];

export class SoundManager {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.unlocked = false;

    this.engineOsc = null;
    this.engineFilter = null;
    this.engineGain = null;
    this.engineActive = false;

    // Backward-compatible aliases with old SoundManager
    this.radioTimer = null;
    this.romanticTimer = null;
    this.musicTimer = null;
    this.mode = 'none'; // 'none', 'radio', 'romantic', 'club', 'custom'
    this.musicMode = 'off';

    this.stationIndex = 0;
    this.musicStep = 0;
    this.ambientTimer = null;
    this.ambientIsNight = false;
    this.customAudio = null;
    this.lastFootstep = 0;
    this.lastRotorThump = 0;
  }

  unlock() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.72;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (!this.engineOsc) {
        this.setupEngine();
      }
      this.unlocked = true;
    } catch {}
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.04);
    }
    if (this.customAudio) this.customAudio.muted = this.muted;
    return this.muted;
  }

  setupEngine() {
    if (!this.ctx || !this.master || this.engineOsc) return;
    try {
      this.engineOsc = this.ctx.createOscillator();
      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineGain = this.ctx.createGain();

      this.engineOsc.type = 'sawtooth';
      this.engineOsc.frequency.value = 55;
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 240;
      this.engineGain.gain.value = 0.0;

      this.engineOsc.connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.master);
      this.engineOsc.start();
    } catch {}
  }

  _noise(duration, vol = 0.12, filterFreq = 800, filterType = 'bandpass') {
    if (!this.ctx || !this.master || this.muted || this.ctx.state !== 'running') return;
    try {
      const len = Math.max(1, Math.floor(this.ctx.sampleRate * duration));
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.45));
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.value = filterFreq;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(vol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      src.start();
    } catch {}
  }

  // Backward-compatible helper (routes through master so mute works)
  playNote(freq, duration = 0.25, volume = 0.08, type = 'sine', slideTo = null) {
    if (!this.ctx || !this.master || this.muted || this.ctx.state !== 'running') return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {}
  }

  // গাড়ি/বাইক/বাস/হেলিকপ্টারের গতি অনুযায়ী বাস্তবসম্মত ইঞ্জিন সাউন্ড
  updateEngine(isDriving, speed = 0, kind = 'car') {
    if (!this.ctx || this.ctx.state !== 'running') return;
    if (!this.engineOsc || !this.engineGain || !this.engineFilter) {
      if (isDriving) this.setupEngine();
      else return;
    }

    if (!isDriving) {
      if (this.engineActive) {
        this.engineGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.12);
        this.engineActive = false;
      }
      return;
    }

    this.engineActive = true;
    const clampedSpeed = Math.min(45, Math.abs(speed));
    const baseFreq = kind === 'bike' ? 88 : (kind === 'helicopter' ? 32 : (kind === 'bus' || kind === 'truck' ? 46 : (kind === 'cng' ? 74 : 56)));
    const cutoff = kind === 'bike' ? 420 : (kind === 'helicopter' ? 170 : (kind === 'bus' || kind === 'truck' ? 200 : 260));

    this.engineOsc.type = kind === 'helicopter' ? 'triangle' : 'sawtooth';
    this.engineFilter.frequency.setTargetAtTime(cutoff + clampedSpeed * 3, this.ctx.currentTime, 0.08);
    const targetFreq = baseFreq + clampedSpeed * (kind === 'bike' ? 2.8 : 1.9);
    const targetVol = this.muted ? 0.0 : (kind === 'helicopter' ? 0.08 : 0.036 + Math.min(0.035, clampedSpeed * 0.001));

    this.engineOsc.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.08);
    this.engineGain.gain.setTargetAtTime(targetVol, this.ctx.currentTime, 0.1);

    // Helicopter rotor chop synced smoothly by interval
    if (kind === 'helicopter') {
      const now = performance.now();
      const gap = Math.max(78, 165 - clampedSpeed * 2.2);
      if (now - this.lastRotorThump > gap) {
        this.lastRotorThump = now;
        this._noise(0.075, 0.09, 130, 'lowpass');
      }
    }
  }

  // গাড়ির হর্ন (H বাটন) — বাহন অনুযায়ী আলাদা টোন
  playHorn(kind = 'car') {
    this.unlock();
    if (kind === 'bus' || kind === 'truck') {
      this.playNote(210, 0.3, 0.12, 'sawtooth');
      this.playNote(265, 0.3, 0.11, 'sawtooth');
    } else if (kind === 'cng' || kind === 'bike') {
      this.playNote(490, 0.17, 0.09, 'square');
    } else {
      this.playNote(340, 0.25, 0.09, 'triangle');
      this.playNote(425, 0.25, 0.08, 'triangle');
    }
  }

  // ফাইট / পাঞ্চ সাউন্ড (F বাটন)
  playPunch() {
    this.unlock();
    this._noise(0.11, 0.22, 340);
    this.playNote(150, 0.14, 0.2, 'sine', 40);
  }

  // বজ্রপাতের শব্দ
  playThunder() {
    if (!this.ctx) return;
    this._noise(1.2, 0.24, 280, 'lowpass');
  }

  playDoor() {
    this.unlock();
    this.playNote(440, 0.08, 0.07, 'triangle', 580);
  }

  playCash() {
    this.unlock();
    this.playNote(784, 0.09, 0.08, 'sine');
    setTimeout(() => this.playNote(1046.5, 0.16, 0.09, 'sine'), 80);
  }

  playFootstep() {
    const now = performance.now();
    if (now - this.lastFootstep < 340) return;
    this.lastFootstep = now;
    this._noise(0.045, 0.032, 420);
  }

  getRadioStationName() {
    return RADIO_STATIONS[this.stationIndex]?.name || 'Radio Off';
  }

  stopMusic() {
    if (this.musicTimer) clearInterval(this.musicTimer);
    if (this.radioTimer) clearInterval(this.radioTimer);
    if (this.romanticTimer) clearInterval(this.romanticTimer);
    this.musicTimer = null;
    this.radioTimer = null;
    this.romanticTimer = null;
    if (this.customAudio) {
      try { this.customAudio.pause(); this.customAudio = null; } catch {}
    }
    this.mode = 'none';
    this.musicMode = 'off';
  }

  _startStationLoop(station, modeTag) {
    this.stopMusic();
    this.mode = modeTag;
    this.musicMode = modeTag;
    this.musicStep = 0;
    const stepMs = Math.max(190, Math.round((60000 / station.bpm) / 2));

    const timer = setInterval(() => {
      if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
      const i = this.musicStep % station.notes.length;
      const note = station.notes[i];

      if (station.mode === 'club') {
        if (this.musicStep % 2 === 0) this.playNote(115, 0.13, 0.11, 'sine', 42);
        this.playNote(note, 0.16, 0.045, 'sawtooth');
        if (this.musicStep % 2 === 1) this._noise(0.04, 0.035, 5200);
      } else if (station.mode === 'runway') {
        if (this.musicStep % 2 === 0) this.playNote(96, 0.14, 0.085, 'sine', 48);
        this.playNote(note, 0.2, 0.035, 'triangle');
        this._noise(0.035, 0.025, 4200);
      } else if (station.mode === 'folk') {
        if (this.musicStep % 4 === 0) this.playNote(130.8, 0.34, 0.06, 'triangle', 110);
        if (i !== 3 && i !== 6) this.playNote(note * 1.5, 0.28, 0.04, 'sine');
      } else {
        if (this.musicStep % 2 === 0) this.playNote(note, 0.55, 0.038, 'sine');
        if (this.musicStep % 4 === 0) this.playNote(note * 0.5, 0.72, 0.03, 'triangle');
      }
      this.musicStep += 1;
    }, stepMs);

    this.musicTimer = timer;
    if (modeTag === 'radio') this.radioTimer = timer;
    if (modeTag === 'romantic') this.romanticTimer = timer;
  }

  // গাড়ি চালানোর সময় GTA-স্টাইল রেডিও (৪টি স্টেশন)
  startCarRadio() {
    if (this.mode === 'radio' || this.mode === 'custom') return;
    this._startStationLoop(RADIO_STATIONS[this.stationIndex], 'radio');
  }

  nextRadioStation() {
    this.unlock();
    this.stationIndex = (this.stationIndex + 1) % RADIO_STATIONS.length;
    this._startStationLoop(RADIO_STATIONS[this.stationIndex], 'radio');
    return RADIO_STATIONS[this.stationIndex].name;
  }

  // মোমোর সাথে পার্কে বা হোটেলে গেলে রোমান্টিক মেলোডি
  startRomanticMusic() {
    if (this.mode === 'romantic' || this.mode === 'radio') return;
    this._startStationLoop(RADIO_STATIONS[3], 'romantic');
  }

  // বগুড়া ড্যান্স ক্লাব ও বারের মিউজিক
  startClubMusic() {
    if (this.mode === 'club') return;
    this._startStationLoop(RADIO_STATIONS[2], 'club');
  }

  // ভাটকান্দি গ্রামের সকাল (পাখি) / রাত (ঝিঁঝিঁ)
  startVillageAmbience(isNight = false) {
    this.ambientIsNight = Boolean(isNight);
    if (this.ambientTimer) return;
    this.ambientTimer = setInterval(() => {
      if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
      if (this.ambientIsNight) {
        this.playNote(3600 + Math.random() * 400, 0.06, 0.012, 'sine');
      } else if (Math.random() < 0.45) {
        const f = 1850 + Math.random() * 750;
        this.playNote(f, 0.09, 0.015, 'sine', f + 240);
      }
    }, 2400);
  }

  // নিজের .mp3 গান চালাতে (public/audio/ ফোল্ডারে ফাইল রেখে)
  playCustomMp3(url) {
    this.stopMusic();
    try {
      this.customAudio = new Audio(url);
      this.customAudio.loop = true;
      this.customAudio.volume = 0.65;
      this.customAudio.muted = this.muted;
      this.customAudio.play().catch(() => {});
      this.mode = 'custom';
      this.musicMode = 'custom';
    } catch {}
  }

  dispose() {
    this.stopMusic();
    if (this.ambientTimer) {
      clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
    try { this.engineOsc?.stop(); } catch {}
    try { this.ctx?.close(); } catch {}
  }
}
