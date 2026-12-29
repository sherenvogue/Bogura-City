import * as THREE from 'three';

export class DayNight {
  constructor(scene) {
    this.scene = scene;
    this.hour = 10;
    this.weather = 'clear'; // 'clear', 'rain', 'storm'
    this.lightningTimer = 0;

    // আলো (Lights)
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 0.9);
    this.sun = new THREE.DirectionalLight(0xffffff, 0.9);
    this.sun.position.set(100, 200, 100);
    this.lightningFlash = new THREE.PointLight(0xe0f2fe, 0, 800);
    this.lightningFlash.position.set(0, 180, 0);
    scene.add(this.hemi, this.sun, this.lightningFlash);

    // বৃষ্টির ফোঁটা (Rain Particles)
    this.rainCount = 1500;
    const rainGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(this.rainCount * 3);
    for (let i = 0; i < this.rainCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 260;
      positions[i * 3 + 1] = Math.random() * 120;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 260;
    }
    rainGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const rainMat = new THREE.PointsMaterial({
      color: 0xa5f3fc,
      size: 0.55,
      transparent: true,
      opacity: 0.75
    });
    this.rainSystem = new THREE.Points(rainGeo, rainMat);
    this.rainSystem.visible = false;
    scene.add(this.rainSystem);

    this.applyEnvironment();
  }

  advanceHour(delta = 2) {
    this.hour = (this.hour + delta) % 24;
    this.applyEnvironment();
  }

  // আবহাওয়া পরিবর্তন: clear -> rain -> storm
  toggleWeather() {
    if (this.weather === 'clear') {
      this.weather = 'rain';
    } else if (this.weather === 'rain') {
      this.weather = 'storm';
    } else {
      this.weather = 'clear';
    }
    this.applyEnvironment();
    return this.weather;
  }

  setWeather(mode) {
    this.weather = mode;
    this.applyEnvironment();
  }

  applyEnvironment() {
    const isDay = this.hour >= 6 && this.hour <= 18;
    const isRainOrStorm = this.weather === 'rain' || this.weather === 'storm';

    let bgColor = isDay ? 0x87ceeb : 0x0f172a;
    let sunIntensity = isDay ? 0.9 : 0.2;
    let hemiIntensity = isDay ? 0.9 : 0.35;

    if (this.weather === 'rain') {
      bgColor = isDay ? 0x64748b : 0x090f1d;
      sunIntensity = isDay ? 0.45 : 0.12;
      hemiIntensity = isDay ? 0.6 : 0.25;
    } else if (this.weather === 'storm') {
      bgColor = 0x1e293b;
      sunIntensity = 0.22;
      hemiIntensity = 0.3;
    }

    this.scene.background = new THREE.Color(bgColor);
    this.scene.fog = new THREE.Fog(bgColor, isRainOrStorm ? 70 : 180, isRainOrStorm ? 420 : 900);
    this.sun.intensity = sunIntensity;
    this.hemi.intensity = hemiIntensity;
    this.rainSystem.visible = isRainOrStorm;
  }

  // প্রতি ফ্রেমে বৃষ্টি ও ঝড়ের অ্যানিমেশন চালানোর জন্য
  update(targetPos) {
    if (this.weather === 'clear') return;

    // বৃষ্টি প্লেয়ারের চারপাশে থাকবে
    if (targetPos) {
      this.rainSystem.position.set(targetPos.x, 0, targetPos.z);
    }

    const posArr = this.rainSystem.geometry.attributes.position.array;
    const fallSpeed = this.weather === 'storm' ? 3.2 : 1.8;
    const windDrift = this.weather === 'storm' ? 0.85 : 0.08;

    for (let i = 0; i < this.rainCount; i++) {
      posArr[i * 3] += windDrift;
      posArr[i * 3 + 1] -= fallSpeed;

      if (posArr[i * 3 + 1] < 0) {
        posArr[i * 3 + 1] = 110;
        posArr[i * 3] = (Math.random() - 0.5) * 260;
        posArr[i * 3 + 2] = (Math.random() - 0.5) * 260;
      }
    }
    this.rainSystem.geometry.attributes.position.needsUpdate = true;

    // ঝড়ের সময় বজ্রপাতের আলো (Lightning Flash)
    if (this.weather === 'storm') {
      this.lightningTimer--;
      if (this.lightningTimer <= 0) {
        if (Math.random() < 0.015) {
          this.lightningFlash.intensity = 6;
          this.scene.background = new THREE.Color(0xcbd5e1);
          this.lightningTimer = 6;
        } else {
          this.lightningFlash.intensity = 0;
          this.applyEnvironment();
        }
      }
    } else {
      this.lightningFlash.intensity = 0;
    }
  }
}
