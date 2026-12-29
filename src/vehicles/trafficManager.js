import * as THREE from 'three';

const TRAFFIC_MODELS = [
  { kind: 'car', color: 0x2563eb, accent: 0x0f172a, size: [2.05, 1.2, 4.55], speed: 12.5 },
  { kind: 'car', color: 0xe2e8f0, accent: 0x334155, size: [2.02, 1.22, 4.5], speed: 11.8 },
  { kind: 'car', color: 0xdc2626, accent: 0x111827, size: [2.08, 1.15, 4.45], speed: 13.8 },
  { kind: 'car', color: 0x18181b, accent: 0xd4af37, size: [2.12, 1.24, 4.75], speed: 13.2 },
  { kind: 'car', color: 0xeab308, accent: 0x111827, size: [2.02, 1.22, 4.5], speed: 11.2 }, // Taxi
  { kind: 'cng', color: 0x047857, accent: 0xfacc15, size: [1.82, 1.45, 3.25], speed: 9.2 },
  { kind: 'bus', color: 0xea580c, accent: 0xfef3c7, size: [2.62, 2.35, 9.0], speed: 8.6 },
  { kind: 'bike', color: 0xe11d48, accent: 0xf8fafc, size: [0.78, 1.0, 2.15], speed: 14.5 },
  { kind: 'bike', color: 0x0284c7, accent: 0x0f172a, size: [0.78, 1.0, 2.1], speed: 12.8 },
  { kind: 'truck', color: 0x9a3412, accent: 0xfacc15, size: [2.5, 2.2, 7.2], speed: 8.0 },
  { kind: 'police', color: 0x0f172a, accent: 0xf8fafc, size: [2.1, 1.3, 4.7], speed: 13.5 },
  { kind: 'army', color: 0x3f4d2d, accent: 0x1c2115, size: [2.12, 1.5, 4.55], speed: 11.4 }
];

// Clean open Bogura road loops (avoiding parked spawns & enterable building doorways)
const ROAD_LOOPS = [
  {
    name: 'city_ring',
    points: [[-72, -88], [108, -88], [108, 76], [-72, 76]],
    count: 10,
    laneOffset: 3.4,
    allowed: ['car', 'cng', 'bus', 'bike', 'truck', 'police']
  },
  {
    name: 'satmatha_avenue',
    points: [[-76, -4], [112, -4], [112, 4], [-76, 4]],
    count: 6,
    laneOffset: 2.0,
    allowed: ['car', 'cng', 'bike', 'police']
  },
  {
    name: 'north_highway',
    points: [[-34, -205], [48, -205], [48, -94], [-34, -94]],
    count: 6,
    laneOffset: 3.2,
    allowed: ['car', 'bus', 'truck', 'bike', 'cng']
  },
  {
    name: 'bhatkandy_gram_road',
    points: [[-66, 118], [92, 118], [92, 72], [-66, 72]],
    count: 4,
    laneOffset: 2.8,
    allowed: ['cng', 'bike', 'car', 'bus']
  },
  {
    name: 'cantonment_patrol',
    points: [[114, -190], [174, -190], [174, -118], [114, -118]],
    count: 4,
    laneOffset: 2.8,
    allowed: ['army', 'police', 'car']
  }
];

function makeSimpleWheel(r, w) {
  const g = new THREE.CylinderGeometry(r, r, w, 10);
  g.rotateZ(Math.PI / 2);
  return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x0b0b0e, roughness: 0.9 }));
}

function buildTrafficMesh(cfg) {
  const root = new THREE.Group();
  const [w, h, d] = cfg.size;
  const paint = new THREE.MeshStandardMaterial({ color: cfg.color, metalness: 0.52, roughness: 0.34 });
  const accent = new THREE.MeshStandardMaterial({ color: cfg.accent, roughness: 0.45 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.14, metalness: 0.8 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfffbeb, emissiveIntensity: 0.35 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.45 });

  root.userData.wheels = [];
  root.userData.headlights = [];
  root.userData.taillights = [];

  if (cfg.kind === 'bike') {
    const r = 0.33;
    const fW = makeSimpleWheel(r, 0.15);
    fW.position.set(0, r, -d * 0.38);
    const rW = makeSimpleWheel(r, 0.18);
    rW.position.set(0, r, d * 0.38);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, d * 0.62), paint);
    frame.position.set(0, 0.72, 0);
    // Rider silhouette (Bangali skin + bright shirt)
    const riderBody = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.56, 0.28), accent);
    riderBody.position.set(0, 1.24, 0.08);
    const riderHead = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), new THREE.MeshStandardMaterial({ color: 0x111827 }));
    riderHead.position.set(0, 1.66, 0.02);
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.08), headMat);
    hl.position.set(0, 0.94, -d * 0.36);
    root.add(fW, rW, frame, riderBody, riderHead, hl);
    root.userData.wheels.push({ mesh: fW, r }, { mesh: rW, r });
    root.userData.headlights.push(hl);
  } else {
    const r = cfg.kind === 'bus' || cfg.kind === 'truck' ? 0.5 : (cfg.kind === 'cng' ? 0.27 : 0.37);
    const bodyY = r + h * 0.44;
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.68, d), paint);
    body.position.y = bodyY;
    root.add(body);

    const cabLen = cfg.kind === 'bus' ? d * 0.9 : (cfg.kind === 'truck' ? d * 0.28 : (cfg.kind === 'cng' ? d * 0.7 : d * 0.54));
    const cabZ = cfg.kind === 'bus' ? 0 : (cfg.kind === 'truck' ? -d * 0.33 : (cfg.kind === 'cng' ? 0.16 : 0.16));
    const cabH = cfg.kind === 'bus' ? h * 0.7 : h * 0.55;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, cabH, cabLen), cfg.kind === 'bus' || cfg.kind === 'cng' ? accent : paint);
    cab.position.set(0, bodyY + h * 0.34 + cabH * 0.44, cabZ);
    const win = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, cabH * 0.64, cabLen * 0.92), glass);
    win.position.copy(cab.position);
    root.add(cab, win);

    if (cfg.kind === 'truck') {
      const cargo = new THREE.Mesh(new THREE.BoxGeometry(w * 0.96, h * 0.9, d * 0.64), accent);
      cargo.position.set(0, bodyY + h * 0.4, d * 0.16);
      root.add(cargo);
    }

    if (cfg.kind === 'police') {
      const sRed = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.2), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.3 }));
      const sBlu = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.2), new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 1.3 }));
      sRed.position.set(-0.26, bodyY + h * 0.9, 0.12);
      sBlu.position.set(0.26, bodyY + h * 0.9, 0.12);
      root.add(sRed, sBlu);
      root.userData.siren = [sRed, sBlu];
    }

    const xOff = w * 0.47;
    const zOff = d * 0.31;
    const spots = cfg.kind === 'cng' ? [[0, -d * 0.36], [-xOff, zOff], [xOff, zOff]] : [[-xOff, -zOff], [xOff, -zOff], [-xOff, zOff], [xOff, zOff]];
    spots.forEach(([wx, wz]) => {
      const wh = makeSimpleWheel(r, 0.24);
      wh.position.set(wx, r, wz);
      root.add(wh);
      root.userData.wheels.push({ mesh: wh, r });
    });

    const hlL = new THREE.Mesh(new THREE.BoxGeometry(w * 0.22, 0.14, 0.08), headMat);
    hlL.position.set(-w * 0.31, bodyY + 0.08, -d * 0.5 - 0.02);
    const hlR = hlL.clone();
    hlR.position.x = w * 0.31;
    const tlL = new THREE.Mesh(new THREE.BoxGeometry(w * 0.22, 0.12, 0.08), tailMat);
    tlL.position.set(-w * 0.31, bodyY + 0.08, d * 0.5 + 0.02);
    const tlR = tlL.clone();
    tlR.position.x = w * 0.31;
    root.add(hlL, hlR, tlL, tlR);
    root.userData.headlights.push(hlL, hlR);
    root.userData.taillights.push(tlL, tlR);
  }

  return root;
}

export class TrafficManager {
  constructor(scene, { onHonk = null } = {}) {
    this.scene = scene;
    this.onHonk = onHonk;
    this.agents = [];
    this._toPlayer = new THREE.Vector3();
    this._forward = new THREE.Vector3();
    this._spawnAllLoops();
  }

  _spawnAllLoops() {
    ROAD_LOOPS.forEach((loop) => {
      const pool = TRAFFIC_MODELS.filter((m) => loop.allowed.includes(m.kind));
      const pts = loop.points;

      for (let i = 0; i < loop.count; i++) {
        const cfg = pool[i % pool.length];
        const dir = i % 2 === 0 ? 1 : -1;
        const segIdx = i % pts.length;
        const nextIdx = (segIdx + dir + pts.length) % pts.length;
        const t = (Math.floor(i / 2) * 0.33 + 0.15) % 0.9;

        const [x0, z0] = pts[segIdx];
        const [x1, z1] = pts[nextIdx];
        const dx = x1 - x0;
        const dz = z1 - z0;
        const len = Math.hypot(dx, dz) || 1;
        const nx = -dz / len;
        const nz = dx / len;

        const mesh = buildTrafficMesh(cfg);
        mesh.position.set(
          x0 + dx * t + nx * loop.laneOffset,
          0,
          z0 + dz * t + nz * loop.laneOffset
        );
        mesh.rotation.y = Math.atan2(-dx, -dz);
        this.scene.add(mesh);

        this.agents.push({
          cfg,
          mesh,
          loop,
          dir,
          targetIdx: nextIdx,
          curSpeed: cfg.speed,
          baseSpeed: cfg.speed * (0.88 + Math.random() * 0.24),
          honkCooldown: 0
        });
      }
    });
  }

  getCount() {
    return this.agents.length;
  }

  update(dt, playerPos = null, isNight = false) {
    const nowSec = performance.now() * 0.001;

    for (let i = 0; i < this.agents.length; i++) {
      const a = this.agents[i];
      const pts = a.loop.points;
      const prevIdx = (a.targetIdx - a.dir + pts.length) % pts.length;
      const [px, pz] = pts[prevIdx];
      const [tx, tz] = pts[a.targetIdx];

      const segDx = tx - px;
      const segDz = tz - pz;
      const segLen = Math.hypot(segDx, segDz) || 1;
      const laneNx = -segDz / segLen;
      const laneNz = segDx / segLen;

      const goalX = tx + laneNx * a.loop.laneOffset;
      const goalZ = tz + laneNz * a.loop.laneOffset;
      const toX = goalX - a.mesh.position.x;
      const toZ = goalZ - a.mesh.position.z;
      const distGoal = Math.hypot(toX, toZ);

      if (distGoal < 3.6) {
        a.targetIdx = (a.targetIdx + a.dir + pts.length) % pts.length;
      }

      // Check player proximity so AI traffic brakes smoothly & honks instead of running player over
      let blocked = false;
      if (a.honkCooldown > 0) a.honkCooldown -= dt;

      if (playerPos) {
        const pdx = playerPos.x - a.mesh.position.x;
        const pdz = playerPos.z - a.mesh.position.z;
        const pDistSq = pdx * pdx + pdz * pdz;

        if (pDistSq < 110 && playerPos.y < 3.2) {
          const pDist = Math.sqrt(pDistSq) || 1;
          this._forward.set(-Math.sin(a.mesh.rotation.y), 0, -Math.cos(a.mesh.rotation.y));
          this._toPlayer.set(pdx / pDist, 0, pdz / pDist);
          const dot = this._forward.dot(this._toPlayer);
          if (dot > 0.7 && pDist < 9.2) {
            blocked = true;
            if (pDist < 6.8 && a.honkCooldown <= 0 && typeof this.onHonk === 'function') {
              a.honkCooldown = 3.5;
              this.onHonk(a.cfg.kind);
            }
          }
        }

        // Light wheel/siren optimization for distant vehicles
        if (pDistSq < 18000) {
          if (a.mesh.userData.wheels.length) {
            for (const w of a.mesh.userData.wheels) {
              w.mesh.rotation.x -= (a.curSpeed * dt) / w.r;
            }
          }
          if (a.mesh.userData.siren) {
            const flash = Math.floor(nowSec * 6 + i) % 2 === 0;
            a.mesh.userData.siren[0].material.emissiveIntensity = flash ? 1.8 : 0.1;
            a.mesh.userData.siren[1].material.emissiveIntensity = flash ? 0.1 : 1.8;
          }
          const hEm = isNight ? 1.7 : 0.3;
          a.mesh.userData.headlights.forEach((hl) => { hl.material.emissiveIntensity = hEm; });
        }
      }

      const desiredSpeed = blocked ? 0 : a.baseSpeed;
      a.curSpeed = THREE.MathUtils.lerp(a.curSpeed, desiredSpeed, Math.min(1, dt * (blocked ? 7 : 3)));

      const desiredYaw = Math.atan2(-toX, -toZ);
      let diff = desiredYaw - a.mesh.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      a.mesh.rotation.y += diff * Math.min(1, dt * 4.5);

      a.mesh.position.x -= Math.sin(a.mesh.rotation.y) * a.curSpeed * dt;
      a.mesh.position.z -= Math.cos(a.mesh.rotation.y) * a.curSpeed * dt;

      if (a.mesh.userData.taillights?.length) {
        const bEm = blocked ? 2.1 : (isNight ? 1.0 : 0.4);
        a.mesh.userData.taillights.forEach((tl) => { tl.material.emissiveIntensity = bEm; });
      }
    }
  }
}
