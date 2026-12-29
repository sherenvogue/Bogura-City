import * as THREE from 'three';

function makeBoardTexture(title, subtitle = '', bg = '#0f172a', fg = '#facc15', border = '#d4af37') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d');

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = border;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, c.width - 16, c.height - 16);

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 40px system-ui, "Noto Sans Bengali", sans-serif';
  ctx.fillText(title, c.width / 2, subtitle ? 62 : 80);

  if (subtitle) {
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 23px system-ui, "Noto Sans Bengali", sans-serif';
    ctx.fillText(subtitle, c.width / 2, 114);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

function createSign(group, x, y, z, rotY, title, subtitle, bg, fg) {
  const tex = makeBoardTexture(title, subtitle, bg, fg);
  const sideMat = new THREE.MeshStandardMaterial({ color: 0x1e293b });
  const faceMat = new THREE.MeshBasicMaterial({ map: tex });
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(9.2, 2.5, 0.32),
    [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]
  );
  board.position.set(x, y, z);
  board.rotation.y = rotY;
  group.add(board);

  const poleGeo = new THREE.CylinderGeometry(0.16, 0.18, y, 8);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5 });
  const pL = new THREE.Mesh(poleGeo, poleMat);
  const pR = new THREE.Mesh(poleGeo, poleMat);
  pL.position.set(x - Math.cos(rotY) * 3.4, y * 0.5, z + Math.sin(rotY) * 3.4);
  pR.position.set(x + Math.cos(rotY) * 3.4, y * 0.5, z - Math.sin(rotY) * 3.4);
  group.add(pL, pR);
}

export class BoguraTransportHubs {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.colliders = [];

    // Train state (boardable & drivable along Bogura rail loop)
    this.trainGroup = new THREE.Group();
    this.trainCars = [];
    this.trainSpeed = 0;
    this.trainMaxSpeed = 26;
    this.trainDistance = 0;
    this.playerOnTrain = false;
    this.trainSpawnPos = new THREE.Vector3(-126, 0.65, 18);

    // Closed rail loop around West/South Bogura & Station
    this.railPoints = [
      new THREE.Vector3(-126, 0.35, -180),
      new THREE.Vector3(-126, 0.35, 120),
      new THREE.Vector3(-40, 0.35, 148),
      new THREE.Vector3(78, 0.35, 148),
      new THREE.Vector3(78, 0.35, 120),
      new THREE.Vector3(-126, 0.35, 120)
    ];
    this.railCurve = new THREE.CatmullRomCurve3(this.railPoints, true);

    this._buildAirport();
    this._buildCantonmentZone();
    this._buildRailStationAndTrack();
    this._buildTrain();

    this.scene.add(this.group);
    this.scene.add(this.trainGroup);
  }

  _buildAirport() {
    const ax = 165;
    const az = -45;
    const hub = new THREE.Group();
    hub.position.set(ax, 0, az);

    // Runway strip
    const runway = new THREE.Mesh(
      new THREE.BoxGeometry(18, 0.08, 120),
      new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.9 })
    );
    runway.position.set(22, 0.04, 0);
    hub.add(runway);

    // Runway center dashes
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    for (let z = -50; z <= 50; z += 14) {
      const d = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.04, 6), dashMat);
      d.position.set(22, 0.09, z);
      hub.add(d);
    }

    // Terminal building
    const term = new THREE.Mesh(
      new THREE.BoxGeometry(26, 8.5, 14),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6 })
    );
    term.position.set(-10, 4.25, -18);
    hub.add(term);
    this.colliders.push({ x: ax - 10, z: az - 18, w: 26, d: 14 });

    // Control tower
    const towerBase = new THREE.Mesh(
      new THREE.BoxGeometry(5, 18, 5),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.65 })
    );
    towerBase.position.set(-14, 9, 10);
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(8.5, 4.2, 8.5),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.2 })
    );
    cabin.position.set(-14, 19.5, 10);
    hub.add(towerBase, cabin);
    this.colliders.push({ x: ax - 14, z: az + 10, w: 6, d: 6 });

    // Parked showcase aircraft
    const plane = new THREE.Group();
    const fuselage = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 1.4, 18, 12),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.4, roughness: 0.3 })
    );
    fuselage.rotation.x = Math.PI / 2;
    fuselage.position.y = 2.2;
    const wing = new THREE.Mesh(
      new THREE.BoxGeometry(20, 0.35, 3.8),
      new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.45 })
    );
    wing.position.set(0, 2.2, 0.5);
    const tail = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 4.5, 3.2),
      new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.6 })
    );
    tail.position.set(0, 4.2, 7.2);
    plane.add(fuselage, wing, tail);
    plane.position.set(22, 0, -24);
    hub.add(plane);

    createSign(
      hub, -10, 10.2, -10.5, 0,
      'বগুড়া এয়ারপোর্ট',
      'টার্মিনাল • রানওয়ে • এভিয়েশন জোন',
      '#0f172a', '#38bdf8'
    );

    this.group.add(hub);
  }

  _buildCantonmentZone() {
    const cx = 142;
    const cz = -156;
    const cant = new THREE.Group();
    cant.position.set(cx, 0, cz);

    // Perimeter guard posts & hangar
    const oliveMat = new THREE.MeshStandardMaterial({ color: 0x3f4d2d, roughness: 0.78 });
    const hangar = new THREE.Mesh(new THREE.BoxGeometry(24, 9.5, 18), oliveMat);
    hangar.position.set(10, 4.75, -10);
    cant.add(hangar);
    this.colliders.push({ x: cx + 10, z: cz - 10, w: 24, d: 18 });

    const gateL = new THREE.Mesh(new THREE.BoxGeometry(2.2, 6.5, 2.2), oliveMat);
    const gateR = new THREE.Mesh(new THREE.BoxGeometry(2.2, 6.5, 2.2), oliveMat);
    gateL.position.set(-14, 3.25, 14);
    gateR.position.set(-4, 3.25, 14);
    cant.add(gateL, gateR);

    createSign(
      cant, -9, 7.6, 14, 0,
      'বগুড়া ক্যান্টনমেন্ট',
      'সংরক্ষিত এলাকা • ৫★ অ্যালার্ট জোন',
      '#1a2e05', '#bef264'
    );

    this.group.add(cant);
  }

  _buildRailStationAndTrack() {
    // Track bed & rails
    const samples = 90;
    const railMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.35 });
    const sleeperMat = new THREE.MeshStandardMaterial({ color: 0x3f2e21, roughness: 0.95 });

    for (let i = 0; i < samples; i++) {
      const t0 = i / samples;
      const t1 = (i + 1) / samples;
      const p0 = this.railCurve.getPointAt(t0);
      const p1 = this.railCurve.getPointAt(t1);
      const mid = p0.clone().add(p1).multiplyScalar(0.5);
      const segLen = p0.distanceTo(p1);
      const angle = Math.atan2(p1.x - p0.x, p1.z - p0.z);

      const sleeper = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 0.45), sleeperMat);
      sleeper.position.set(mid.x, 0.08, mid.z);
      sleeper.rotation.y = angle;
      this.group.add(sleeper);

      if (i % 2 === 0) {
        const seg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, segLen + 0.1), railMat);
        const railL = seg.clone();
        const railR = seg.clone();
        const perpX = Math.cos(angle) * 0.85;
        const perpZ = -Math.sin(angle) * 0.85;
        railL.position.set(mid.x - perpX, 0.2, mid.z - perpZ);
        railR.position.set(mid.x + perpX, 0.2, mid.z + perpZ);
        railL.rotation.y = angle;
        railR.rotation.y = angle;
        this.group.add(railL, railR);
      }
    }

    // Bogura Rail Station platform & canopy
    const platform = new THREE.Mesh(
      new THREE.BoxGeometry(8.5, 1.1, 44),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.8 })
    );
    platform.position.set(-116, 0.55, 14);
    this.group.add(platform);
    this.colliders.push({ x: -116, z: 14, w: 8.5, d: 44 });

    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(10.5, 0.6, 36),
      new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.6 })
    );
    roof.position.set(-116, 5.4, 14);
    this.group.add(roof);

    createSign(
      this.group, -116, 7.6, 14, Math.PI / 2,
      'বগুড়া রেল স্টেশন',
      'ট্রেনে উঠতে E/উঠো চাপো • বাংলাদেশ রেলওয়ে',
      '#064e3b', '#fde047'
    );
  }

  _buildTrain() {
    const locoMat = new THREE.MeshStandardMaterial({ color: 0x047857, metalness: 0.45, roughness: 0.35 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 });
    const coachMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.35, roughness: 0.42 });
    const winMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15 });

    const makeCar = (isLoco) => {
      const car = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.7, 2.7, 10.5), isLoco ? locoMat : coachMat);
      body.position.y = 1.85;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.78, 0.45, 10.55), stripeMat);
      stripe.position.y = 1.25;
      const win = new THREE.Mesh(new THREE.BoxGeometry(2.76, 0.9, 8.2), winMat);
      win.position.y = 2.45;
      car.add(body, stripe, win);
      return car;
    };

    const loco = makeCar(true);
    const c1 = makeCar(false);
    const c2 = makeCar(false);
    this.trainGroup.add(loco, c1, c2);
    this.trainCars = [loco, c1, c2];
  }

  getStationSpawn() {
    return new THREE.Vector3(-121.5, 0, 14);
  }

  getAirportSpawn() {
    return new THREE.Vector3(155, 0, -24);
  }

  getCantonmentSpawn() {
    return new THREE.Vector3(128, 0, -140);
  }

  isNearTrain(pos, maxDist = 9.5) {
    const locoPos = this.trainCars[0]?.position;
    if (!locoPos) return false;
    return pos.distanceTo(locoPos) <= maxDist;
  }

  toggleBoardTrain(playerPos) {
    if (this.playerOnTrain) {
      this.playerOnTrain = false;
      this.trainSpeed = 0;
      return { boarded: false, exitPos: new THREE.Vector3(-121.5, 0, this.trainCars[0].position.z) };
    }
    if (this.isNearTrain(playerPos, 11)) {
      this.playerOnTrain = true;
      return { boarded: true };
    }
    return null;
  }

  driveTrain(keys, dt) {
    if (!this.playerOnTrain) return;
    let throttle = 0;
    if (keys.KeyW || keys.ArrowUp) throttle += 1;
    if (keys.KeyS || keys.ArrowDown) throttle -= 1;

    if (throttle !== 0) {
      this.trainSpeed = THREE.MathUtils.clamp(
        this.trainSpeed + throttle * 16 * dt,
        -8,
        this.trainMaxSpeed
      );
    } else {
      this.trainSpeed = THREE.MathUtils.lerp(this.trainSpeed, 0, Math.min(1, dt * 1.4));
    }
  }

  update(dt, playerPos = null) {
    const totalLen = this.railCurve.getLength() || 1;
    const speed = this.playerOnTrain ? this.trainSpeed : 6.5;
    this.trainDistance = (this.trainDistance + speed * dt + totalLen * 4) % totalLen;

    const spacing = 12.2;
    const lookAhead = new THREE.Vector3();

    this.trainCars.forEach((car, idx) => {
      const d = (this.trainDistance - idx * spacing + totalLen * 4) % totalLen;
      const u = d / totalLen;
      const pos = this.railCurve.getPointAt(u);
      const nextU = (u + 0.01) % 1;
      this.railCurve.getPointAt(nextU, lookAhead);

      car.position.set(pos.x, 0.55, pos.z);
      car.lookAt(lookAhead.x, 0.55, lookAhead.z);
    });

    if (playerPos && this.playerOnTrain && this.trainCars[0]) {
      playerPos.copy(this.trainCars[0].position);
      playerPos.y = 3.35;
    }
  }
}
