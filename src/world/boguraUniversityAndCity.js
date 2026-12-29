import * as THREE from 'three';

/**
 * Generates crisp procedural CanvasTexture (0 KB network download, 100% offline!)
 */
function makeSignTexture(title, subtitle = '', bg = '#0f172a', fg = '#facc15', border = '#d4af37') {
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
  ctx.font = 'bold 42px system-ui, "Noto Sans Bengali", sans-serif';
  ctx.fillText(title, c.width / 2, subtitle ? 64 : 82);

  if (subtitle) {
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 24px system-ui, "Noto Sans Bengali", sans-serif';
    ctx.fillText(subtitle, c.width / 2, 114);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

function makeAsphaltTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#1f2937';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle asphalt grain
  for (let i = 0; i < 1800; i++) {
    const v = 26 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 6})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }

  // White dashed lane marking
  ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
  ctx.fillRect(122, 18, 12, 70);
  ctx.fillRect(122, 146, 12, 70);

  // Yellow shoulder edge lines
  ctx.fillStyle = 'rgba(250, 204, 21, 0.72)';
  ctx.fillRect(8, 0, 6, 256);
  ctx.fillRect(242, 0, 6, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function addSignboard(group, x, y, z, rotY, title, subtitle, bg, fg) {
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(8.5, 2.5, 0.3),
    [
      new THREE.MeshStandardMaterial({ color: 0x1e293b }),
      new THREE.MeshStandardMaterial({ color: 0x1e293b }),
      new THREE.MeshStandardMaterial({ color: 0x1e293b }),
      new THREE.MeshStandardMaterial({ color: 0x1e293b }),
      new THREE.MeshBasicMaterial({ map: makeSignTexture(title, subtitle, bg, fg) }),
      new THREE.MeshBasicMaterial({ map: makeSignTexture(title, subtitle, bg, fg) })
    ]
  );
  board.position.set(x, y, z);
  board.rotation.y = rotY;
  group.add(board);

  const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5 });
  const pGeo = new THREE.CylinderGeometry(0.16, 0.18, y, 8);
  const pL = new THREE.Mesh(pGeo, poleMat);
  pL.position.set(x - Math.cos(rotY) * 3.1, y * 0.5, z + Math.sin(rotY) * 3.1);
  const pR = new THREE.Mesh(pGeo, poleMat);
  pR.position.set(x + Math.cos(rotY) * 3.1, y * 0.5, z - Math.sin(rotY) * 3.1);
  group.add(pL, pR);
}

export class BoguraEnvironmentEnhancer {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.colliders = [];
    this.asphaltTex = makeAsphaltTexture();

    this._buildRealBoguraRoads();
    this._buildBoguraUniversity();
    this._buildCityShopsAndVillage();
    this._buildDistrictSignboards();

    this.scene.add(this.group);
  }

  _buildRealBoguraRoads() {
    const roadMat = new THREE.MeshStandardMaterial({ map: this.asphaltTex, roughness: 0.88 });
    const curbRed = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.7 });
    const curbWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });

    const segments = [
      { x: 18, z: 0, w: 190, d: 14, ry: 0 },        // Satmatha Avenue
      { x: 18, z: -88, w: 182, d: 12, ry: 0 },      // North City Ring
      { x: 18, z: 76, w: 182, d: 12, ry: 0 },       // South City Ring / Bhatkandy Link
      { x: -72, z: -6, w: 12, d: 168, ry: 0 },      // West Ring
      { x: 108, z: -6, w: 12, d: 168, ry: 0 },      // East Ring
      { x: 7, z: -148, w: 12, d: 118, ry: 0 },      // Highway to Mahasthangarh & Univ
      { x: 88, z: -154, w: 96, d: 11, ry: 0 }       // University & Cantonment Link
    ];

    segments.forEach((s) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(s.w, 0.08, s.d), roadMat);
      mesh.position.set(s.x, 0.02, s.z);
      mesh.rotation.y = s.ry;
      this.group.add(mesh);

      // Red-White Bogura Curb blocks along edges
      const isHoriz = s.w > s.d;
      const len = isHoriz ? s.w : s.d;
      const steps = Math.min(28, Math.floor(len / 8));
      const cGeo = new THREE.BoxGeometry(isHoriz ? 3.5 : 0.45, 0.24, isHoriz ? 0.45 : 3.5);
      for (let i = 0; i < steps; i++) {
        const offset = -len / 2 + i * (len / steps) + 2;
        const mat = i % 2 === 0 ? curbRed : curbWhite;
        const c1 = new THREE.Mesh(cGeo, mat);
        const c2 = new THREE.Mesh(cGeo, mat);
        if (isHoriz) {
          c1.position.set(s.x + offset, 0.14, s.z - s.d / 2 - 0.2);
          c2.position.set(s.x + offset, 0.14, s.z + s.d / 2 + 0.2);
        } else {
          c1.position.set(s.x - s.w / 2 - 0.2, 0.14, s.z + offset);
          c2.position.set(s.x + s.w / 2 + 0.2, 0.14, s.z + offset);
        }
        this.group.add(c1, c2);
      }
    });
  }

  /**
   * NEW LANDMARK: Bogura University Campus (x: 68, z: -158)
   * Includes Main Gate, Academic Building, Library, Field & University Bus
   */
  _buildBoguraUniversity() {
    const ux = 68;
    const uz = -158;
    const uni = new THREE.Group();
    uni.position.set(ux, 0, uz);

    // Campus Lawn
    const lawn = new THREE.Mesh(
      new THREE.PlaneGeometry(54, 42),
      new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.95 })
    );
    lawn.rotation.x = -Math.PI / 2;
    lawn.position.y = 0.03;
    uni.add(lawn);

    // Main Academic Building (White & Gold/Blue architecture)
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.65 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.5 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.75, roughness: 0.2 });

    const mainBldg = new THREE.Mesh(new THREE.BoxGeometry(28, 12, 12), wallMat);
    mainBldg.position.set(0, 6, -10);
    const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(29.2, 1.2, 13.2), trimMat);
    roofTrim.position.set(0, 12.2, -10);
    uni.add(mainBldg, roofTrim);
    this.colliders.push({ x: ux, z: uz - 10, w: 28, d: 12 });

    // Classroom Windows
    for (let r = 0; r < 2; r++) {
      for (let c = -3; c <= 3; c++) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.2, 0.2), glassMat);
        win.position.set(c * 3.4, 4.2 + r * 4.2, -3.9);
        uni.add(win);
      }
    }

    // Grand University Gate (facing south toward road)
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.55 });
    const pGeo = new THREE.BoxGeometry(1.8, 7.5, 1.8);
    const gL = new THREE.Mesh(pGeo, pillarMat);
    gL.position.set(-7, 3.75, 17);
    const gR = new THREE.Mesh(pGeo, pillarMat);
    gR.position.set(7, 3.75, 17);
    uni.add(gL, gR);

    addSignboard(
      uni, 0, 7.6, 17, 0,
      'বগুড়া ইউনিভার্সিটি',
      'জ্ঞান • দক্ষতা • ভবিষ্যৎ | ক্যাম্পাস জোন',
      '#1e3a8a', '#facc15'
    );

    // Campus Pathway
    const path = new THREE.Mesh(
      new THREE.BoxGeometry(9, 0.06, 26),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.9 })
    );
    path.position.set(0, 0.04, 4);
    uni.add(path);

    // Campus Flagpole
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.12, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.6 })
    );
    pole.position.set(-14, 5, 4);
    const flag = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 1.6, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x006a4e })
    );
    flag.position.set(-12.5, 9.0, 4);
    const sunDot = new THREE.Mesh(
      new THREE.CircleGeometry(0.45, 12),
      new THREE.MeshBasicMaterial({ color: 0xf42a41, side: THREE.DoubleSide })
    );
    sunDot.position.set(-12.6, 9.0, 4.06);
    uni.add(pole, flag, sunDot);

    this.group.add(uni);
  }

  _buildCityShopsAndVillage() {
    // Authentic Bogura Shopfronts along Satmatha & Bhatkandy
    const shops = [
      { x: -34, z: -14, t: 'বগুড়া দই ঘর', s: 'আসল সরা দই ও মিষ্টি', bg: '#7c2d12', fg: '#fde047' },
      { x: 42, z: -14, t: 'শেরপুর মিষ্টান্ন', s: 'সাতমাথা শাখা', bg: '#065f46', fg: '#fef08a' },
      { x: 24, z: 16, t: 'চায়ের দোকান', s: 'ভাটকান্দি বাজার মোড়', bg: '#3f3f46', fg: '#facc15' },
      { x: -24, z: 58, t: 'রহিম স্টোর', s: 'মুদি ও নিত্যপণ্য', bg: '#1e293b', fg: '#4ade80' }
    ];

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.8 });
    shops.forEach((sh) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(9, 4.8, 7), bodyMat);
      b.position.set(sh.x, 2.4, sh.z);
      this.group.add(b);
      this.colliders.push({ x: sh.x, z: sh.z, w: 9, d: 7 });
      addSignboard(this.group, sh.x, 5.2, sh.z + 3.65, 0, sh.t, sh.s, sh.bg, sh.fg);
    });
  }

  _buildDistrictSignboards() {
    const signs = [
      { x: 0, z: -16, ry: 0, t: 'সাতমাথা গোলচত্বর', s: 'বগুড়া শহরের প্রাণকেন্দ্র', bg: '#09090b', fg: '#ffd700' },
      { x: -40, z: -214, ry: 0, t: 'মহাস্থানগড়', s: 'প্রাচীন পুণ্ড্রনগর দুর্গ', bg: '#78350f', fg: '#fef08a' },
      { x: 0, z: 18, ry: Math.PI, t: 'ভাটকান্দি গ্রাম', s: 'স্বাগতম • OUR HOUSE জোন', bg: '#14532d', fg: '#fde047' },
      { x: -86, z: -38, ry: Math.PI / 2, t: 'করতোয়া নদী', s: 'নৌকা ও স্পিডবোট ঘাট', bg: '#0c4a6e', fg: '#bae6fd' },
      { x: 118, z: -140, ry: 0, t: 'বগুড়া ক্যান্টনমেন্ট', s: 'সংরক্ষিত এলাকা • অনুমতি সাপেক্ষে প্রবেশ', bg: '#365314', fg: '#ecfccb' }
    ];
    signs.forEach((s) => addSignboard(this.group, s.x, 4.8, s.z, s.ry, s.t, s.s, s.bg, s.fg));
  }
}
