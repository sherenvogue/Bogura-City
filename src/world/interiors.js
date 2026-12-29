import * as THREE from 'three';

const INTERIOR_SPECS = [
  { id: 'bhatkandy_house', name: 'ভাটকান্দি OUR HOUSE', type: 'home', door: [0, 20.5], exit: [0, 17.2], w: 14, d: 12, h: 4.4, wallCol: 0xfef3c7, floorCol: 0x92400e, music: 'village' },
  { id: 'village_home_1', name: 'রহিম চাচার টিনের বাড়ি', type: 'village', door: [-20, 30.2], exit: [-20, 27.2], w: 10, d: 8.5, h: 3.6, wallCol: 0xd6bfa2, floorCol: 0x7c5a3b, music: 'village' },
  { id: 'village_home_2', name: 'সালমা আপার বাড়ি', type: 'village', door: [22, 32.2], exit: [22, 29.2], w: 10, d: 8.5, h: 3.6, wallCol: 0xe6ccb2, floorCol: 0x6b4c35, music: 'village' },
  { id: 'sherenvogue_shop', name: 'SherenVogue Showroom', type: 'shop', door: [28, 42.0], exit: [28, 38.6], w: 16, d: 14, h: 5.0, wallCol: 0x111114, floorCol: 0x18181b, music: 'runway' },
  { id: 'naz_garden', name: 'হোটেল নাজ গার্ডেন', type: 'hotel', door: [68, -26.0], exit: [68, -22.5], w: 16, d: 13, h: 5.2, wallCol: 0x3b2f2f, floorCol: 0x7f1d1d, music: 'romantic' },
  { id: 'momo_inn', name: 'মম ইন ৫-স্টার হোটেল', type: 'suite', door: [0, -133.5], exit: [0, -130.0], w: 15, d: 12, h: 4.8, wallCol: 0xf8fafc, floorCol: 0x334155, music: 'romantic' },
  { id: 'doi_ghar', name: 'বগুড়া দই ঘর', type: 'doi', door: [-22, -12.5], exit: [-22, -9.5], w: 11, d: 9, h: 3.8, wallCol: 0xfde68a, floorCol: 0xb45309, music: 'village' },
  { id: 'dance_club', name: 'বগুড়া ড্যান্স ক্লাব ও বার', type: 'club', door: [82, 24.5], exit: [82, 21.0], w: 18, d: 15, h: 5.4, wallCol: 0x1e1033, floorCol: 0x09090b, music: 'club' },
  { id: 'kazi_office', name: 'কাজী অফিস', type: 'kazi', door: [-42, 37.5], exit: [-42, 34.2], w: 11, d: 9.5, h: 4.0, wallCol: 0xf0fdf4, floorCol: 0xb91c1c, music: 'romantic' },
  { id: 'bogura_thana', name: 'বগুড়া থানা', type: 'police', door: [-58, -13.5], exit: [-58, -10.2], w: 14, d: 11, h: 4.4, wallCol: 0xdbeafe, floorCol: 0x475569, music: 'off' },
  { id: 'satmatha_bank', name: 'সাতমাথা ব্যাংক', type: 'bank', door: [14, -17.5], exit: [14, -14.0], w: 16, d: 14, h: 5.2, wallCol: 0xe2e8f0, floorCol: 0x1e293b, music: 'runway' },
  { id: 'cantonment_hangar', name: 'ক্যান্টনমেন্ট হ্যাঙ্গার', type: 'army', door: [138, -156.5], exit: [138, -153.0], w: 20, d: 18, h: 6.4, wallCol: 0x374151, floorCol: 0x1f2937, music: 'off' }
];

function createLabelSprite(text, bg = '#09090b', color = '#ffd700') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 112;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(6, 12, 500, 88);
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 12, 500, 88);
  ctx.fillStyle = color;
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 56);
  const tex = new THREE.CanvasTexture(c);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sp.scale.set(4.8, 1.05, 1);
  return sp;
}

function buildInteriorProps(group, spec) {
  const { w, d, h, type } = spec;
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.25 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.55 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x713f12, roughness: 0.8 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });

  // Ceiling fan (animated in update)
  const fan = new THREE.Group();
  fan.position.set(0, h - 0.35, 0);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 8), darkMat);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 12), goldMat);
  hub.position.y = -0.25;
  const blade1 = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.04, 0.24), whiteMat);
  blade1.position.y = -0.25;
  const blade2 = blade1.clone();
  blade2.rotation.y = Math.PI / 2;
  fan.add(rod, hub, blade1, blade2);
  if (type !== 'club' && type !== 'army') {
    group.add(fan);
    group.userData.fan = fan;
  }

  if (type === 'home') {
    // Bhatkandy OUR HOUSE (Bed, Wardrobe, Sofa, TV, Dining Table, SherenVogue Frame)
    const bed = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.55, 3.0), woodMat);
    bed.position.set(-w * 0.32, 0.28, -d * 0.28);
    const quilt = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.22, 2.3), new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.85 }));
    quilt.position.set(-w * 0.32, 0.62, -d * 0.24);
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.18, 0.5), whiteMat);
    pillow.position.set(-w * 0.32, 0.65, -d * 0.37);
    const wardrobe = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.6, 0.9), darkMat);
    wardrobe.position.set(w * 0.36, 1.3, -d * 0.36);
    const sofa = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.78, 1.15), new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.8 }));
    sofa.position.set(0.8, 0.39, 1.4);
    const tvStand = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.6, 0.6), darkMat);
    tvStand.position.set(0.8, 0.3, -d * 0.43);
    const tv = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.25, 0.08), new THREE.MeshStandardMaterial({ color: 0x09090b, emissive: 0x1e3a8a, emissiveIntensity: 0.45 }));
    tv.position.set(0.8, 1.45, -d * 0.44);
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.2), new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.95 }));
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0.8, 0.03, 0.2);
    const poster = createLabelSprite('SHERENVOGUE • OUR HOUSE', '#09090b', '#ffd700');
    poster.position.set(-w * 0.32, 2.4, -d * 0.47);
    poster.scale.set(3.8, 0.85, 1);
    group.add(bed, quilt, pillow, wardrobe, sofa, tvStand, tv, rug, poster);
  } else if (type === 'shop') {
    // Black & Gold Luxury SherenVogue Showroom
    const runway = new THREE.Mesh(new THREE.PlaneGeometry(3.2, d - 2), goldMat);
    runway.rotation.x = -Math.PI / 2;
    runway.position.set(0, 0.03, 0);
    const counter = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.15, 1.2), darkMat);
    counter.position.set(0, 0.58, -d * 0.34);
    const counterTrim = new THREE.Mesh(new THREE.BoxGeometry(4.7, 0.14, 1.26), goldMat);
    counterTrim.position.set(0, 1.14, -d * 0.34);
    group.add(runway, counter, counterTrim);

    // Colorful Couture Dress Racks
    const gownCols = [0xe11d48, 0xd4af37, 0x3b82f6, 0x9333ea, 0x10b981, 0xf8fafc];
    gownCols.forEach((col, idx) => {
      const side = idx < 3 ? -1 : 1;
      const z = -3.2 + (idx % 3) * 3.0;
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.1, 1.8), goldMat);
      stand.position.set(side * (w * 0.36), 1.05, z);
      const gown = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.65, 10), new THREE.MeshStandardMaterial({ color: col, roughness: 0.4 }));
      gown.position.set(side * (w * 0.36), 1.05, z);
      group.add(stand, gown);
    });
    const sign = createLabelSprite('SHERENVOGUE LUXURY', '#09090b', '#ffd700');
    sign.position.set(0, 3.2, -d * 0.46);
    group.add(sign);
  } else if (type === 'club') {
    // Neon Dancefloor & DJ Booth
    const tiles = [];
    for (let ix = -2; ix <= 2; ix++) {
      for (let iz = -2; iz <= 2; iz++) {
        const tm = new THREE.Mesh(
          new THREE.PlaneGeometry(1.75, 1.75),
          new THREE.MeshStandardMaterial({ color: 0x09090b, emissive: (ix + iz) % 2 === 0 ? 0xd946ef : 0x06b6d4, emissiveIntensity: 0.9 })
        );
        tm.rotation.x = -Math.PI / 2;
        tm.position.set(ix * 1.9, 0.03, iz * 1.9);
        group.add(tm);
        tiles.push(tm);
      }
    }
    const djDesk = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.25, 1.2), new THREE.MeshStandardMaterial({ color: 0x111827, emissive: 0x7c3aed, emissiveIntensity: 0.35 }));
    djDesk.position.set(0, 0.63, -d * 0.38);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.15, 7.2), darkMat);
    bar.position.set(w * 0.38, 0.58, 0);
    group.add(djDesk, bar);
    group.userData.discoTiles = tiles;
  } else if (type === 'bank') {
    const desk = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 1.15, 0.9), whiteMat);
    desk.position.set(0, 0.58, 0.8);
    const vaultFrame = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.2, 0.6), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.85, roughness: 0.25 }));
    vaultFrame.position.set(0, 1.6, -d * 0.46);
    const cashMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.7 });
    for (let i = 0; i < 6; i++) {
      const bundle = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 0.65), i % 2 === 0 ? goldMat : cashMat);
      bundle.position.set(-1.5 + (i % 3) * 1.5, 0.2 + Math.floor(i / 3) * 0.36, -d * 0.32);
      group.add(bundle);
    }
    group.add(desk, vaultFrame);
  } else if (type === 'police') {
    const ocDesk = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.95, 1.3), woodMat);
    ocDesk.position.set(-w * 0.25, 0.48, -d * 0.32);
    for (let bx = 0.8; bx <= w * 0.42; bx += 0.65) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, h - 0.5, 8), darkMat);
      bar.position.set(bx, (h - 0.5) / 2, -1.6);
      group.add(bar);
    }
    group.add(ocDesk);
  } else if (type === 'kazi') {
    const backdrop = new THREE.Mesh(new THREE.BoxGeometry(6.5, 3.0, 0.35), new THREE.MeshStandardMaterial({ color: 0xbe123c, roughness: 0.75 }));
    backdrop.position.set(0, 1.5, -d * 0.44);
    const desk = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.9, 1.4), whiteMat);
    desk.position.set(0, 0.45, -1.5);
    const sign = createLabelSprite('শুভ বিবাহ • কাজী অফিস', '#7f1d1d', '#fde047');
    sign.position.set(0, 2.7, -d * 0.4);
    group.add(backdrop, desk, sign);
  } else if (type === 'doi') {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(w * 0.75, 2.6, 0.8), woodMat);
    shelf.position.set(0, 1.3, -d * 0.42);
    const potMat = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.75 });
    for (let px = -3; px <= 3; px += 1.2) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.22, 10), potMat);
      pot.position.set(px, 1.45, -d * 0.35);
      const pot2 = pot.clone();
      pot2.position.y = 2.1;
      group.add(pot, pot2);
    }
    const counter = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.05, 1.0), whiteMat);
    counter.position.set(0, 0.52, -0.6);
    group.add(shelf, counter);
  } else if (type === 'army') {
    const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.2, 1.4), darkMat);
    consoleBox.position.set(-w * 0.28, 0.6, -d * 0.34);
    const radar = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.6, 0.1), new THREE.MeshStandardMaterial({ color: 0x052e16, emissive: 0x22c55e, emissiveIntensity: 0.85 }));
    radar.position.set(-w * 0.28, 2.1, -d * 0.38);
    const crateMat = new THREE.MeshStandardMaterial({ color: 0x3f4d2d, roughness: 0.88 });
    [[-3, 1], [3.5, -2.5], [5.2, -2.5]].forEach(([cx, cz]) => {
      const c = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 1.6), crateMat);
      c.position.set(cx, 0.6, cz);
      group.add(c);
    });
    group.add(consoleBox, radar);
  } else if (type === 'hotel' || type === 'suite') {
    const bed = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.65, 3.2), whiteMat);
    bed.position.set(0, 0.33, -d * 0.28);
    const cover = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.2, 2.2), new THREE.MeshStandardMaterial({ color: type === 'suite' ? 0xd4af37 : 0xbe123c, roughness: 0.6 }));
    cover.position.set(0, 0.72, -d * 0.22);
    const lampL = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.15, 0.8, 10), goldMat);
    lampL.position.set(-2.3, 0.9, -d * 0.34);
    const lampR = lampL.clone();
    lampR.position.x = 2.3;
    group.add(bed, cover, lampL, lampR);
  } else {
    // Gram Bangla tin houses
    const chowki = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.55, 2.0), woodMat);
    chowki.position.set(-w * 0.26, 0.28, -d * 0.22);
    const mat = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.8), new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.95 }));
    mat.rotation.x = -Math.PI / 2;
    mat.position.set(w * 0.18, 0.03, -0.4);
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 1.5 }));
    lantern.position.set(w * 0.18, 1.0, -0.4);
    group.add(chowki, mat, lantern);
  }
}

export class InteriorManager {
  constructor(scene) {
    this.scene = scene;
    this.current = null;
    this.interiors = [];
    this.doorMarkers = [];
    this._buildAll();
  }

  _buildAll() {
    INTERIOR_SPECS.forEach((spec, idx) => {
      // 1. Exterior glowing doorway marker + Bangla label
      const doorGroup = new THREE.Group();
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.85, 1.25, 20),
        new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.08;
      const arch = new THREE.Mesh(
        new THREE.CylinderGeometry(0.9, 0.9, 2.6, 12, 1, true),
        new THREE.MeshBasicMaterial({ color: spec.type === 'club' ? 0xd946ef : 0xd4af37, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
      );
      arch.position.y = 1.3;
      const label = createLabelSprite(`🚪 ${spec.name}`);
      label.position.y = 3.2;
      doorGroup.add(ring, arch, label);
      doorGroup.position.set(spec.door[0], 0, spec.door[1]);
      this.scene.add(doorGroup);
      this.doorMarkers.push({ spec, mesh: doorGroup, ring });

      // 2. Isolated interior pocket far from city (hidden until player enters -> high FPS!)
      const centerX = 2000 + idx * 70;
      const centerZ = 0;
      const room = new THREE.Group();
      room.position.set(centerX, 0, centerZ);
      room.visible = false;

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(spec.w, spec.d), new THREE.MeshStandardMaterial({ color: spec.floorCol, roughness: 0.72 }));
      floor.rotation.x = -Math.PI / 2;
      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(spec.w, spec.d), new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.9 }));
      ceil.rotation.x = Math.PI / 2;
      ceil.position.y = spec.h;
      const wallMat = new THREE.MeshStandardMaterial({ color: spec.wallCol, roughness: 0.84, side: THREE.DoubleSide });

      const wBack = new THREE.Mesh(new THREE.PlaneGeometry(spec.w, spec.h), wallMat);
      wBack.position.set(0, spec.h / 2, -spec.d / 2);
      const wFront = new THREE.Mesh(new THREE.PlaneGeometry(spec.w, spec.h), wallMat);
      wFront.rotation.y = Math.PI;
      wFront.position.set(0, spec.h / 2, spec.d / 2);
      const wLeft = new THREE.Mesh(new THREE.PlaneGeometry(spec.d, spec.h), wallMat);
      wLeft.rotation.y = Math.PI / 2;
      wLeft.position.set(-spec.w / 2, spec.h / 2, 0);
      const wRight = new THREE.Mesh(new THREE.PlaneGeometry(spec.d, spec.h), wallMat);
      wRight.rotation.y = -Math.PI / 2;
      wRight.position.set(spec.w / 2, spec.h / 2, 0);

      // Exit portal marker inside the room (+Z wall)
      const exitRing = new THREE.Mesh(
        new THREE.RingGeometry(0.75, 1.15, 20),
        new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide })
      );
      exitRing.rotation.x = -Math.PI / 2;
      exitRing.position.set(0, 0.06, spec.d / 2 - 1.4);

      const roomLight = new THREE.PointLight(spec.type === 'club' ? 0xe879f9 : 0xfff7ed, 2.2, 26);
      roomLight.position.set(0, spec.h - 0.6, 0);

      room.add(floor, ceil, wBack, wFront, wLeft, wRight, exitRing, roomLight);
      buildInteriorProps(room, spec);

      this.scene.add(room);
      this.interiors.push({
        ...spec,
        centerX,
        centerZ,
        room,
        exitDoorWorld: new THREE.Vector3(centerX, 0, centerZ + spec.d / 2 - 1.4)
      });
    });
  }

  getSpawnPosition() {
    // Player always starts right outside Bhatkandy Main House (OUR HOUSE)
    return new THREE.Vector3(0, 0, 16.5);
  }

  isInside() {
    return this.current !== null;
  }

  getCurrent() {
    return this.current;
  }

  getNearbyDoor(pos, maxDist = 4.6) {
    if (!pos) return null;
    if (this.current) {
      const distExit = Math.hypot(pos.x - this.current.exitDoorWorld.x, pos.z - this.current.exitDoorWorld.z);
      if (distExit < maxDist) {
        return { ...this.current, isExit: true };
      }
      return null;
    }

    for (const item of this.interiors) {
      const d = Math.hypot(pos.x - item.door[0], pos.z - item.door[1]);
      if (d < maxDist) {
        return { ...item, isExit: false };
      }
    }
    return null;
  }

  enter(id, playerMesh) {
    const target = this.interiors.find((it) => it.id === id);
    if (!target || !playerMesh) return { ok: false };
    this.interiors.forEach((it) => { it.room.visible = (it.id === id); });
    this.current = target;
    playerMesh.position.set(target.centerX, 0, target.centerZ + target.d / 2 - 2.4);
    playerMesh.rotation.y = 0; // Face inside toward -Z
    return { ok: true, interior: target };
  }

  exit(playerMesh) {
    if (!this.current || !playerMesh) return { ok: false };
    const exited = this.current;
    exited.room.visible = false;
    this.current = null;
    playerMesh.position.set(exited.exit[0], 0, exited.exit[1]);
    playerMesh.rotation.y = 0;
    return { ok: true, interior: exited };
  }

  clampPlayer(pos) {
    if (!this.current || !pos) return;
    const hw = this.current.w / 2 - 0.9;
    const hd = this.current.d / 2 - 0.9;
    pos.x = THREE.MathUtils.clamp(pos.x, this.current.centerX - hw, this.current.centerX + hw);
    pos.z = THREE.MathUtils.clamp(pos.z, this.current.centerZ - hd, this.current.centerZ + hd);
  }

  update(dt, playerPos = null) {
    const t = performance.now() * 0.001;
    // Pulse nearby exterior door markers
    if (!this.current) {
      for (const m of this.doorMarkers) {
        const s = 1 + Math.sin(t * 3.5) * 0.1;
        m.ring.scale.set(s, s, 1);
      }
    } else {
      const r = this.current.room;
      if (r.userData.fan) r.userData.fan.rotation.y += dt * 7.5;
      if (r.userData.discoTiles) {
        r.userData.discoTiles.forEach((tile, i) => {
          tile.material.emissiveIntensity = 0.5 + 0.9 * Math.abs(Math.sin(t * 4.2 + i * 0.6));
        });
      }
    }
  }
}
