import * as THREE from 'three';

export const STORY_CHARACTERS = {
  rafi: {
    name: 'Rafi',
    role: 'Protagonist (Hero)',
    backstory: 'ভাটকান্দি ও বগুড়ার স্বপ্নবাজ তরুণ। ভালোবাসা আর সম্মানের জন্য যেকোনো লড়াইয়ে প্রস্তুত।'
  },
  momo: {
    name: 'Momo',
    role: "Rafi's Girlfriend (GF)",
    backstory: 'বগুড়ার সবচেয়ে স্টাইলিশ ও সাহসী মেয়ে, রাফির ভালোবাসা এবং তার সবচেয়ে বড় শক্তি।'
  },
  kabir: {
    name: 'Kabir',
    role: 'Rival / Villain',
    backstory: 'বগুড়ার প্রভাবশালী গ্যাং লিডার, যে রাফি ও মোমোর সম্পর্কের মাঝে সবচেয়ে বড় বাধা।'
  }
};

export const STORY_CHAPTERS = [
  { id: 1, title: 'প্রথম দেখা ও ভালোবাসা (Romantic)', location: 'পৌর পার্ক ও জলেশ্বরীতলা' },
  { id: 2, title: 'ষড়যন্ত্র ও বিচ্ছেদ (Sad)', location: 'বগুড়া রেলওয়ে স্টেশন' },
  { id: 3, title: 'সাতমাথা ব্যাংক হাইস্ট (Heist)', location: 'সাতমাথা ও ভাটকান্দি ব্রিজ' },
  { id: 4, title: 'শেষ লড়াই ও নতুন শুরু (Fight & Happy Ending)', location: 'মহাস্থানগড় ও OUR HOUSE' }
];

function createCanvasTexture(size, drawFn) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSkinTexture(baseColor, warmTint) {
  return createCanvasTexture(128, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, 0, s);
    grad.addColorStop(0, warmTint);
    grad.addColorStop(0.5, baseColor);
    grad.addColorStop(1, warmTint);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    for (let i = 0; i < 90; i++) {
      const x = (i * 47) % s;
      const y = (i * 73) % s;
      ctx.fillRect(x, y, 2, 2);
    }
  });
}

function createHairTexture(baseColor, highlightColor) {
  return createCanvasTexture(128, (ctx, s) => {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = highlightColor;
    ctx.lineWidth = 2;
    for (let x = 0; x < s; x += 6) {
      ctx.globalAlpha = (x % 12 === 0) ? 0.25 : 0.12;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 2, s);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  });
}

function createPrintedShirtTexture() {
  return createCanvasTexture(256, (ctx) => {
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 208, 208);

    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.arc(128, 128, 56, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(128, 86);
    ctx.lineTo(170, 128);
    ctx.lineTo(128, 170);
    ctx.lineTo(86, 128);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#f3f4f6';
    ctx.fillRect(0, 224, 256, 32);
  });
}

function disposeMeshResources(root) {
  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();

  root.traverse((obj) => {
    if (!obj.isMesh) return;
    if (obj.geometry) geometries.add(obj.geometry);
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        materials.add(m);
        if (m.map) textures.add(m.map);
      });
    }
  });

  textures.forEach((t) => t.dispose());
  materials.forEach((m) => m.dispose());
  geometries.forEach((geo) => geo.dispose());
}

function createSculptedHead({
  skinMat,
  hairMat,
  isFemale = false,
  eyeColor = 0x3b2216,
  lipColor = 0x9f5d55,
  expression = 'calm',
  hasBeard = false,
  hasStubble = false,
  hasEarrings = false,
  hasGlasses = false,
  hairStyle = 'quiff'
}) {
  const headGroup = new THREE.Group();
  const r = isFemale ? 0.205 : 0.225;
  const sx = isFemale ? 0.85 : 0.87;
  const sy = isFemale ? 1.03 : 1.05;
  const sz = isFemale ? 0.92 : 0.95;
  const headCY = 0.20;

  const faceZ = (x, y) => {
    const u = x / (r * sx);
    const v = (y - headCY) / (r * sy);
    const rem = 1 - u * u - v * v;
    return r * sz * Math.sqrt(Math.max(0, rem));
  };

  const head = new THREE.Mesh(new THREE.SphereGeometry(r, 22, 18), skinMat);
  head.scale.set(sx, sy, sz);
  head.position.y = headCY;
  headGroup.add(head);

  const jaw = new THREE.Mesh(new THREE.SphereGeometry(r * 0.65, 16, 12), skinMat);
  jaw.scale.set(isFemale ? 0.72 : 0.84, 0.72, 0.80);
  jaw.position.set(0, 0.075, r * sz * 0.22);
  headGroup.add(jaw);

  const innerEarMat = new THREE.MeshStandardMaterial({ color: 0x8f5d47, roughness: 0.8 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.75, roughness: 0.28 });
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.036 : 0.042, 10, 8), skinMat);
    ear.scale.set(0.42, 1.15, 0.78);
    ear.position.set(side * (r * sx * 0.96), 0.19, -0.008);
    headGroup.add(ear);

    const inner = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.02 : 0.023, 8, 6), innerEarMat);
    inner.scale.set(0.32, 0.92, 0.55);
    inner.position.set(side * (r * sx * 0.985), 0.19, -0.004);
    headGroup.add(inner);

    if (hasEarrings) {
      const stud = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), goldMat);
      stud.position.set(side * (r * sx * 0.99), 0.135, 0.0);
      headGroup.add(stud);
    }
  });

  if (isFemale || expression === 'calm') {
    const blushMat = new THREE.MeshBasicMaterial({
      color: isFemale ? 0xf472b6 : 0xc06f5f,
      transparent: true,
      opacity: isFemale ? 0.18 : 0.08,
      depthWrite: false
    });
    [-1, 1].forEach((side) => {
      const cx = side * (isFemale ? 0.095 : 0.105);
      const cy = 0.16;
      const cheek = new THREE.Mesh(new THREE.CircleGeometry(0.038, 12), blushMat);
      cheek.position.set(cx, cy, faceZ(cx, cy) + 0.004);
      cheek.rotation.y = side * 0.45;
      headGroup.add(cheek);
    });
  }

  const scleraMat = new THREE.MeshStandardMaterial({ color: 0xf5f2ef, roughness: 0.25 });
  const irisMat = new THREE.MeshBasicMaterial({ color: eyeColor });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x070709 });
  const shineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const lidMat = new THREE.MeshBasicMaterial({ color: 0x111114 });
  const browMat = new THREE.MeshStandardMaterial({ color: 0x141111, roughness: 0.8 });

  const eyeX = isFemale ? 0.068 : 0.072;
  const eyeY = isFemale ? 0.215 : 0.22;
  const eyeGroups = [];

  [-1, 1].forEach((side) => {
    const eyeGroup = new THREE.Group();
    const ex = side * eyeX;
    eyeGroup.position.set(ex, eyeY, faceZ(ex, eyeY) - 0.008);
    eyeGroup.rotation.y = side * 0.28;

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.033, 12, 10), scleraMat);
    sclera.scale.set(1.05, 0.72, 0.56);
    eyeGroup.add(sclera);

    const iris = new THREE.Mesh(new THREE.CircleGeometry(0.0155, 12), irisMat);
    iris.position.set(0, 0, 0.0195);
    eyeGroup.add(iris);

    const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.008, 10), pupilMat);
    pupil.position.set(0, 0, 0.0205);
    eyeGroup.add(pupil);

    const shine = new THREE.Mesh(new THREE.CircleGeometry(0.0034, 8), shineMat);
    shine.position.set(0.0045, 0.005, 0.0213);
    eyeGroup.add(shine);

    const upperLid = new THREE.Mesh(
      new THREE.TorusGeometry(0.031, isFemale ? 0.0058 : 0.0046, 6, 12, Math.PI),
      lidMat
    );
    upperLid.scale.set(1.08, 0.74, 0.65);
    upperLid.position.set(0, 0.002, 0.010);
    eyeGroup.add(upperLid);

    headGroup.add(eyeGroup);
    eyeGroups.push(eyeGroup);

    const by = eyeY + (isFemale ? 0.044 : 0.046);
    const brow = new THREE.Mesh(
      new THREE.TorusGeometry(isFemale ? 0.038 : 0.041, isFemale ? 0.0055 : 0.0082, 6, 12, Math.PI * 0.82),
      browMat
    );
    brow.position.set(ex, by - 0.018, faceZ(ex, by) + 0.005);
    brow.rotation.y = side * 0.28;
    if (expression === 'stern') {
      brow.rotation.z = Math.PI * 0.09 + side * 0.16;
    } else if (isFemale) {
      brow.rotation.z = Math.PI * 0.09 - side * 0.06;
    } else {
      brow.rotation.z = Math.PI * 0.09 - side * 0.02;
    }
    headGroup.add(brow);
  });

  const noseBridgeY = eyeY - 0.038;
  const noseBridge = new THREE.Mesh(
    new THREE.CapsuleGeometry(isFemale ? 0.013 : 0.016, isFemale ? 0.05 : 0.058, 5, 8),
    skinMat
  );
  noseBridge.position.set(0, noseBridgeY, faceZ(0, noseBridgeY) + 0.009);
  noseBridge.rotation.x = -0.34;
  headGroup.add(noseBridge);

  const noseTipY = eyeY - 0.068;
  const noseTipZ = faceZ(0, noseTipY) + 0.022;
  const noseTip = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.017 : 0.021, 10, 8), skinMat);
  noseTip.scale.set(1.12, 0.85, 1.0);
  noseTip.position.set(0, noseTipY, noseTipZ);
  headGroup.add(noseTip);

  const nostrilMat = new THREE.MeshBasicMaterial({ color: 0x3b221a });
  [-1, 1].forEach((side) => {
    const wing = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.012 : 0.014, 8, 6), skinMat);
    wing.position.set(side * 0.018, noseTipY - 0.004, noseTipZ - 0.012);
    headGroup.add(wing);

    const hole = new THREE.Mesh(new THREE.SphereGeometry(0.0045, 6, 6), nostrilMat);
    hole.position.set(side * 0.011, noseTipY - 0.011, noseTipZ - 0.006);
    headGroup.add(hole);
  });

  const mouthY = isFemale ? 0.102 : 0.105;
  const mouthZ = faceZ(0, mouthY) + 0.005;
  const lipMat = new THREE.MeshStandardMaterial({ color: lipColor, roughness: isFemale ? 0.42 : 0.6 });
  const upperLip = new THREE.Mesh(
    new THREE.CapsuleGeometry(isFemale ? 0.010 : 0.009, isFemale ? 0.044 : 0.052, 5, 8),
    lipMat
  );
  upperLip.rotation.z = Math.PI / 2;
  upperLip.scale.set(0.85, 1, 0.55);
  upperLip.position.set(0, mouthY + 0.008, mouthZ);
  headGroup.add(upperLip);

  const lowerLip = new THREE.Mesh(
    new THREE.CapsuleGeometry(isFemale ? 0.012 : 0.010, isFemale ? 0.040 : 0.048, 5, 8),
    lipMat
  );
  lowerLip.rotation.z = Math.PI / 2;
  lowerLip.scale.set(0.95, 1, 0.62);
  lowerLip.position.set(0, mouthY - 0.007, mouthZ + 0.002);
  headGroup.add(lowerLip);

  const mouthLine = new THREE.Mesh(
    new THREE.TorusGeometry(isFemale ? 0.036 : 0.04, 0.0028, 6, 12, Math.PI * 0.55),
    new THREE.MeshBasicMaterial({ color: 0x3b1a18 })
  );
  if (expression === 'stern') {
    mouthLine.rotation.z = Math.PI * 0.22;
    mouthLine.position.set(0.003, mouthY - 0.034, mouthZ + 0.005);
  } else {
    mouthLine.rotation.z = Math.PI * 1.225;
    mouthLine.position.set(0, mouthY + 0.032, mouthZ + 0.005);
  }
  headGroup.add(mouthLine);

  if (hasStubble) {
    const stubbleMat = new THREE.MeshBasicMaterial({
      color: 0x1c1a1c,
      transparent: true,
      opacity: 0.28,
      depthWrite: false
    });
    const stubbleJaw = new THREE.Mesh(new THREE.SphereGeometry(r * 0.67, 14, 10, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), stubbleMat);
    stubbleJaw.scale.set(0.84, 0.72, 0.82);
    stubbleJaw.position.set(0, 0.072, r * sz * 0.23);
    headGroup.add(stubbleJaw);
  }

  if (hasBeard) {
    const beardMat = new THREE.MeshStandardMaterial({ color: 0x141212, roughness: 0.88 });

    const chinBeard = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), beardMat);
    chinBeard.scale.set(1.18, 0.68, 0.72);
    chinBeard.position.set(0, 0.04, 0.125);
    headGroup.add(chinBeard);

    [-1, 1].forEach((side) => {
      const jawStrip = new THREE.Mesh(new THREE.CapsuleGeometry(0.025, 0.12, 5, 8), beardMat);
      jawStrip.position.set(side * 0.125, 0.095, 0.095);
      jawStrip.rotation.z = side * 0.56;
      jawStrip.rotation.x = 0.32;
      headGroup.add(jawStrip);

      const sideburn = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.11, 0.042), beardMat);
      sideburn.position.set(side * 0.172, 0.175, 0.025);
      headGroup.add(sideburn);
    });

    [-1, 1].forEach((side) => {
      const stache = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.036, 4, 8), beardMat);
      stache.position.set(side * 0.024, mouthY + 0.026, faceZ(side * 0.024, mouthY + 0.026) + 0.005);
      stache.rotation.z = side * 1.24;
      stache.rotation.y = side * 0.25;
      headGroup.add(stache);
    });
  }

  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(r * 1.05, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.60),
    hairMat
  );
  hairCap.scale.set(sx * 1.02, sy * 1.01, sz * 1.03);
  hairCap.position.set(0, headCY + 0.016, -0.026);
  hairCap.rotation.x = -0.26;
  headGroup.add(hairCap);

  if (hairStyle === 'quiff') {
    const quiffMain = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.17, 6, 12), hairMat);
    quiffMain.rotation.z = Math.PI / 2;
    quiffMain.scale.set(0.95, 1.0, 1.22);
    quiffMain.position.set(0, 0.42, 0.095);
    headGroup.add(quiffMain);

    const quiffLeft = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), hairMat);
    quiffLeft.scale.set(1.1, 0.78, 1.15);
    quiffLeft.position.set(-0.085, 0.395, 0.065);
    headGroup.add(quiffLeft);

    const quiffRight = quiffLeft.clone();
    quiffRight.position.x = 0.085;
    headGroup.add(quiffRight);

    const tuft = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.055, 4, 6), hairMat);
    tuft.position.set(0.025, 0.355, 0.175);
    tuft.rotation.z = -0.45;
    tuft.rotation.x = 0.25;
    headGroup.add(tuft);
  } else if (hairStyle === 'long') {
    const hairBack = new THREE.Mesh(new THREE.CapsuleGeometry(0.175, 0.56, 8, 14), hairMat);
    hairBack.scale.set(1.08, 1, 0.72);
    hairBack.position.set(0, -0.05, -0.145);
    headGroup.add(hairBack);

    [-1, 1].forEach((side) => {
      const strand = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.36, 6, 10), hairMat);
      strand.position.set(side * 0.155, 0.075, -0.025);
      strand.rotation.z = side * 0.08;
      headGroup.add(strand);

      const frontBang = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.12, 5, 8), hairMat);
      frontBang.position.set(side * 0.095, 0.325, 0.105);
      frontBang.rotation.z = side * 0.68;
      frontBang.rotation.x = 0.3;
      headGroup.add(frontBang);
    });
  } else if (hairStyle === 'swept') {
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 10), hairMat);
    crown.scale.set(1.42, 0.62, 1.35);
    crown.position.set(0, 0.405, 0.03);
    crown.rotation.x = -0.15;
    headGroup.add(crown);

    [-1, 1].forEach((side) => {
      const sideTrim = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.14, 0.09), hairMat);
      sideTrim.position.set(side * 0.18, 0.24, -0.015);
      headGroup.add(sideTrim);
    });
  }

  if (hasGlasses) {
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x111114, metalness: 0.8, roughness: 0.25 });
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x0b1220,
      roughness: 0.15,
      metalness: 0.65,
      transparent: true,
      opacity: 0.36
    });
    const gz = faceZ(eyeX, eyeY) + 0.028;

    [-1, 1].forEach((side) => {
      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.108, 0.068, 0.008), lensMat);
      lens.position.set(side * eyeX, eyeY, gz);
      lens.rotation.y = side * 0.16;
      headGroup.add(lens);

      const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.116, 0.009, 0.014), frameMat);
      topBar.position.set(side * eyeX, eyeY + 0.035, gz);
      topBar.rotation.y = side * 0.16;
      headGroup.add(topBar);

      const sideArm = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.010, 0.22), frameMat);
      sideArm.position.set(side * (eyeX + 0.065), eyeY + 0.018, gz - 0.11);
      headGroup.add(sideArm);
    });

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.010, 0.014), frameMat);
    bridge.position.set(0, eyeY + 0.018, gz + 0.005);
    headGroup.add(bridge);
  }

  return { headGroup, eyeGroups };
}

function createLimbJoints(parent, shirtMat, skinMat, pantsMat, shoeMat, isFemale = false, shoulderX = null, shoulderY = null) {
  const s = isFemale ? 0.82 : 1.0;
  const sx = shoulderX !== null ? shoulderX : 0.44 * s;
  const sy = shoulderY !== null ? shoulderY : 1.88 * s;

  const makeArm = (side) => {
    const sign = side === 'left' ? -1 : 1;
    const shoulder = new THREE.Group();
    shoulder.position.set(sign * sx, sy, 0);
    parent.add(shoulder);

    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.085 * s, 0.36 * s, 6, 12), shirtMat);
    upper.position.y = -0.24 * s;
    shoulder.add(upper);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.48 * s, 0);
    shoulder.add(elbow);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.072 * s, 0.34 * s, 6, 12), skinMat);
    forearm.position.y = -0.22 * s;
    elbow.add(forearm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.078 * s, 10, 10), skinMat);
    hand.scale.set(0.84, 1.15, 0.7);
    hand.position.set(0, -0.45 * s, 0.02 * s);
    elbow.add(hand);

    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.022 * s, 0.055 * s, 4, 6), skinMat);
    thumb.position.set(-sign * 0.055 * s, -0.43 * s, 0.045 * s);
    thumb.rotation.z = sign * 0.55;
    elbow.add(thumb);

    return { shoulder, elbow };
  };

  const makeLeg = (side) => {
    const sign = side === 'left' ? -1 : 1;
    const hip = new THREE.Group();
    hip.position.set(sign * 0.19 * s, 0.98 * s, 0);
    parent.add(hip);

    const thigh = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.125 * s, 0.42 * s, 6, 12),
      isFemale ? skinMat : pantsMat
    );
    thigh.position.y = -0.28 * s;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.set(0, -0.54 * s, 0);
    hip.add(knee);

    const shin = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.095 * s, 0.42 * s, 6, 12),
      isFemale ? skinMat : pantsMat
    );
    shin.position.y = -0.26 * s;
    knee.add(shin);

    const shoe = new THREE.Mesh(
      new THREE.BoxGeometry(0.19 * s, 0.12 * s, 0.36 * s),
      shoeMat
    );
    shoe.position.set(0, -0.49 * s, 0.07 * s);
    knee.add(shoe);

    return { hip, knee };
  };

  return {
    leftArm: makeArm('left'),
    rightArm: makeArm('right'),
    leftLeg: makeLeg('left'),
    rightLeg: makeLeg('right')
  };
}

function createRafiMesh(outfit = 'suit') {
  const g = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: createSkinTexture('#d4a079', '#be8661'),
    roughness: 0.62,
    metalness: 0.02
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: createHairTexture('#121011', '#2c2627'),
    roughness: 0.72,
    metalness: 0.08
  });

  let torsoMat, legMat, shoeMat, collarMat, buttonMat;
  if (outfit === 'panjabi') {
    torsoMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 });
    legMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.88 });
    shoeMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.5 });
    collarMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.82 });
    buttonMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.7, roughness: 0.3 });
  } else if (outfit === 'printed') {
    torsoMat = new THREE.MeshStandardMaterial({ map: createPrintedShirtTexture(), roughness: 0.8 });
    legMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.86 });
    shoeMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45 });
    collarMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.8 });
    buttonMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 });
  } else if (outfit === 'pink') {
    torsoMat = new THREE.MeshStandardMaterial({ color: 0xfce7f3, roughness: 0.82 });
    legMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.86 });
    shoeMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5 });
    collarMat = new THREE.MeshStandardMaterial({ color: 0xfbcfe8, roughness: 0.8 });
    buttonMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 });
  } else {
    torsoMat = new THREE.MeshStandardMaterial({ color: 0x3b82a6, roughness: 0.72 });
    legMat = new THREE.MeshStandardMaterial({ color: 0x2c6e8f, roughness: 0.78 });
    shoeMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.45 });
    collarMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.76 });
    buttonMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 });
  }

  const rig = new THREE.Group();
  rig.position.y = 0.11;
  g.add(rig);

  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.24, 0.24, 16), legMat);
  pelvis.position.y = 1.02;
  rig.add(pelvis);

  const spine = new THREE.Group();
  spine.position.set(0, 1.12, 0);
  rig.add(spine);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.48, 8, 16), torsoMat);
  torso.scale.set(1.22, 1, 0.74);
  torso.position.y = 0.38;
  spine.add(torso);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.032, 8, 18), collarMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.74, 0.015);
  spine.add(collar);

  for (let i = 0; i < 3; i++) {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), buttonMat);
    btn.position.set(0, 0.56 - i * 0.14, 0.195);
    spine.add(btn);
  }

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 0.22, 12), skinMat);
  neck.position.y = 0.85;
  spine.add(neck);

  const { headGroup, eyeGroups } = createSculptedHead({
    skinMat,
    hairMat,
    isFemale: false,
    eyeColor: 0x3b2216,
    lipColor: 0x9b5a52,
    expression: 'calm',
    hasBeard: true,
    hairStyle: 'quiff'
  });
  headGroup.position.set(0, 0.94, 0.02);
  spine.add(headGroup);

  const limbs = createLimbJoints(rig, torsoMat, skinMat, legMat, shoeMat, false, 0.42, 1.88);

  g.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  g.userData = {
    rig,
    spine,
    headGroup,
    eyeGroups,
    ...limbs,
    baseY: 0.11,
    idleTime: 0,
    walkCycle: 0,
    blinkTimer: 2.2
  };
  return g;
}

function createMomoMesh(dressColor = 0xe11d48) {
  const g = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: createSkinTexture('#ecc2a3', '#d7a887'),
    roughness: 0.62
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: createHairTexture('#1a1210', '#38241f'),
    roughness: 0.72
  });
  const dressMat = new THREE.MeshStandardMaterial({ color: dressColor, roughness: 0.58 });
  const heelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.4 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.75, roughness: 0.28 });

  const rig = new THREE.Group();
  rig.position.y = 0.09;
  g.add(rig);

  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.48, 0.62, 18), dressMat);
  skirt.position.y = 0.90;
  rig.add(skirt);

  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.024, 8, 24), goldMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 1.18;
  rig.add(belt);

  const spine = new THREE.Group();
  spine.position.set(0, 1.14, 0);
  rig.add(spine);

  const upperBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.36, 8, 16), dressMat);
  upperBody.scale.set(1.15, 1, 0.72);
  upperBody.position.y = 0.32;
  spine.add(upperBody);

  const necklace = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.01, 6, 18), goldMat);
  necklace.rotation.x = Math.PI * 0.44;
  necklace.position.set(0, 0.62, 0.035);
  spine.add(necklace);

  const pendant = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), goldMat);
  pendant.position.set(0, 0.57, 0.145);
  spine.add(pendant);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.105, 0.18, 12), skinMat);
  neck.position.y = 0.68;
  spine.add(neck);

  const { headGroup, eyeGroups } = createSculptedHead({
    skinMat,
    hairMat,
    isFemale: true,
    eyeColor: 0x2f1c14,
    lipColor: 0xd14b72,
    expression: 'calm',
    hasEarrings: true,
    hairStyle: 'long'
  });
  headGroup.position.set(0, 0.74, 0.015);
  spine.add(headGroup);

  const limbs = createLimbJoints(rig, dressMat, skinMat, skinMat, heelMat, true, 0.36, 1.66);

  g.traverse((obj) => {
    if (obj.isMesh) obj.castShadow = true;
  });

  g.userData = {
    rig,
    spine,
    headGroup,
    eyeGroups,
    ...limbs,
    baseY: 0.09,
    idleTime: 1.2,
    walkCycle: 0,
    blinkTimer: 3.1
  };
  return g;
}

function createKabirMesh() {
  const g = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: createSkinTexture('#c4906a', '#aa7653'),
    roughness: 0.66
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: createHairTexture('#101012', '#26262a'),
    roughness: 0.74
  });
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55 });
  const innerShirtMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.78 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.82 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.4 });

  const rig = new THREE.Group();
  rig.position.y = 0.11;
  g.add(rig);

  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.24, 16), pantsMat);
  pelvis.position.y = 1.02;
  rig.add(pelvis);

  const spine = new THREE.Group();
  spine.position.set(0, 1.12, 0);
  rig.add(spine);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.29, 0.5, 8, 16), jacketMat);
  torso.scale.set(1.28, 1, 0.78);
  torso.position.y = 0.4;
  spine.add(torso);

  const innerStripe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.56, 0.04), innerShirtMat);
  innerStripe.position.set(0, 0.44, 0.215);
  spine.add(innerStripe);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.135, 0.22, 12), skinMat);
  neck.position.y = 0.89;
  spine.add(neck);

  const { headGroup, eyeGroups } = createSculptedHead({
    skinMat,
    hairMat,
    isFemale: false,
    eyeColor: 0x241914,
    lipColor: 0x8d524c,
    expression: 'stern',
    hasStubble: true,
    hasGlasses: true,
    hairStyle: 'swept'
  });
  headGroup.position.set(0, 0.97, 0.02);
  spine.add(headGroup);

  const limbs = createLimbJoints(rig, jacketMat, skinMat, pantsMat, shoeMat, false, 0.46, 1.88);

  g.traverse((obj) => {
    if (obj.isMesh) obj.castShadow = true;
  });

  g.userData = {
    rig,
    spine,
    headGroup,
    eyeGroups,
    ...limbs,
    baseY: 0.11,
    idleTime: 2.5,
    walkCycle: 0,
    blinkTimer: 4.0
  };
  return g;
}

export class Player {
  constructor(scene) {
    this.scene = scene;
    this.name = STORY_CHARACTERS.rafi.name;
    this.charactersInfo = STORY_CHARACTERS;
    this.chapters = STORY_CHAPTERS;

    this.outfits = ['suit', 'panjabi', 'printed', 'pink'];
    this.currentOutfitIndex = 0;

    this.mesh = createRafiMesh(this.outfits[0]);
    this.mesh.position.set(0, 0, 26);
    this.scene.add(this.mesh);

    this.momoMesh = createMomoMesh(0xe11d48);
    this.momoMesh.position.set(3, 0, 26);
    this.scene.add(this.momoMesh);

    this.kabirMesh = createKabirMesh();
    this.kabirMesh.position.set(-40, 0, -455);
    this.scene.add(this.kabirMesh);

    this.speed = 0.45;
    this.inVehicle = null;
    this.walkCycle = 0;
    this.idleTime = 0;
    this.punchTimer = 0;
    this.punchCombo = 0;
    this._momoTarget = new THREE.Vector3();
  }

  triggerPunch() {
    this.punchTimer = 0.34;
    this.punchCombo = (this.punchCombo + 1) % 2;
  }

  switchOutfit() {
    const pos = this.mesh.position.clone();
    const rotY = this.mesh.rotation.y;
    const prevWalk = this.mesh.userData.walkCycle || 0;
    const prevIdle = this.mesh.userData.idleTime || 0;

    this.scene.remove(this.mesh);
    disposeMeshResources(this.mesh);

    this.currentOutfitIndex = (this.currentOutfitIndex + 1) % this.outfits.length;
    const nextOutfit = this.outfits[this.currentOutfitIndex];
    this.mesh = createRafiMesh(nextOutfit);
    this.mesh.position.copy(pos);
    this.mesh.rotation.y = rotY;
    this.mesh.userData.walkCycle = prevWalk;
    this.mesh.userData.idleTime = prevIdle;
    this.scene.add(this.mesh);
    return nextOutfit;
  }

  _animateRig(rigMesh, speedFactor, dt, isPunching = false) {
    const u = rigMesh?.userData;
    if (!u || !u.leftLeg) return;

    const safeDt = Math.min(Math.max(Number(dt) || 1 / 60, 0), 0.05);
    const lerpAlpha = Math.min(1, safeDt * 12);
    const baseY = u.baseY || 0;

    u.idleTime = (u.idleTime || 0) + safeDt;
    const breath = Math.sin(u.idleTime * 2.4) * 0.025;
    u.spine.rotation.x = THREE.MathUtils.lerp(u.spine.rotation.x, speedFactor * 0.24 + breath, lerpAlpha);

    if (u.eyeGroups && u.eyeGroups.length > 0) {
      u.blinkTimer = (u.blinkTimer !== undefined ? u.blinkTimer : 3.0) - safeDt;
      let eyeScaleY = 1;
      if (u.blinkTimer <= 0 && u.blinkTimer > -0.14) {
        eyeScaleY = 0.08;
      } else if (u.blinkTimer <= -0.14) {
        u.blinkTimer = 3.2 + (Math.sin(u.idleTime * 7.3) + 1) * 1.1;
      }
      u.eyeGroups.forEach((eg) => {
        eg.scale.y = eyeScaleY;
      });
    }

    if (speedFactor > 0.05) {
      const freq = speedFactor > 1.2 ? 14 : 9.5;
      u.walkCycle = (u.walkCycle || 0) + safeDt * freq;
      const swing = Math.sin(u.walkCycle) * (speedFactor > 1.2 ? 0.95 : 0.62);
      const kneeBend = Math.max(0, Math.cos(u.walkCycle)) * 0.72;

      u.leftLeg.hip.rotation.x = swing;
      u.rightLeg.hip.rotation.x = -swing;
      u.leftLeg.knee.rotation.x = -kneeBend * 0.6;
      u.rightLeg.knee.rotation.x = -Math.max(0, -Math.cos(u.walkCycle)) * 0.45;

      u.leftArm.shoulder.rotation.x = -swing * 0.78;
      u.rightArm.shoulder.rotation.x = swing * 0.78;
      u.leftArm.elbow.rotation.x = -0.45;
      u.rightArm.elbow.rotation.x = -0.45;
      u.rig.position.y = baseY + Math.abs(Math.sin(u.walkCycle)) * 0.08 * speedFactor;
      u.headGroup.rotation.y = THREE.MathUtils.lerp(u.headGroup.rotation.y, 0, lerpAlpha);
    } else {
      u.leftLeg.hip.rotation.x = THREE.MathUtils.lerp(u.leftLeg.hip.rotation.x, 0, lerpAlpha);
      u.rightLeg.hip.rotation.x = THREE.MathUtils.lerp(u.rightLeg.hip.rotation.x, 0, lerpAlpha);
      u.leftLeg.knee.rotation.x = THREE.MathUtils.lerp(u.leftLeg.knee.rotation.x, 0, lerpAlpha);
      u.rightLeg.knee.rotation.x = THREE.MathUtils.lerp(u.rightLeg.knee.rotation.x, 0, lerpAlpha);
      u.leftArm.shoulder.rotation.x = THREE.MathUtils.lerp(u.leftArm.shoulder.x, 0.08, lerpAlpha);
      u.rightArm.shoulder.rotation.x = THREE.MathUtils.lerp(u.rightArm.shoulder.x, 0.08, lerpAlpha);
      u.leftArm.elbow.rotation.x = THREE.MathUtils.lerp(u.leftArm.elbow.x, -0.25, lerpAlpha);
      u.rightArm.elbow.rotation.x = THREE.MathUtils.lerp(u.rightArm.elbow.x, -0.25, lerpAlpha);
      u.rig.position.y = THREE.MathUtils.lerp(u.rig.position.y, baseY + breath, lerpAlpha);
      u.headGroup.rotation.y = Math.sin(u.idleTime * 0.7) * 0.14;
    }

    if (isPunching) {
      const punchArm = this.punchCombo === 0 ? u.rightArm : u.leftArm;
      punchArm.shoulder.rotation.x = -1.45;
      punchArm.elbow.rotation.x = -0.2;
      u.spine.rotation.y = this.punchCombo === 0 ? -0.35 : 0.35;
    } else {
      u.spine.rotation.y = THREE.MathUtils.lerp(u.spine.rotation.y, 0, lerpAlpha);
    }

    if (rigMesh === this.mesh) {
      this.idleTime = u.idleTime;
      this.walkCycle = u.walkCycle;
    }
  }

  update(keys = {}, map = null, dt = 1 / 60) {
    if (this.inVehicle) return false;

    const input = keys || {};
    const safeDt = Math.min(Math.max(Number(dt) || 1 / 60, 0), 0.05);
    const frameScale = safeDt * 60;

    const sprinting = Boolean(input['ShiftLeft'] || input['ShiftRight']);
    let dx = 0;
    let dz = 0;
    const moveSpeed = (sprinting ? this.speed * 1.8 : this.speed) * frameScale;

    if (input['KeyW']) dz -= moveSpeed;
    if (input['KeyS']) dz += moveSpeed;
    if (input['KeyA']) dx -= moveSpeed;
    if (input['KeyD']) dx += moveSpeed;

    const moving = dx !== 0 || dz !== 0;
    if (moving) {
      this.mesh.position.x += dx;
      this.mesh.position.z += dz;
      this.mesh.rotation.y = Math.atan2(dx, dz);
    }

    if (this.punchTimer > 0) {
      this.punchTimer = Math.max(0, this.punchTimer - safeDt);
    }

    const speedFactor = moving ? (sprinting ? 1.55 : 1.0) : 0;
    this._animateRig(this.mesh, speedFactor, safeDt, this.punchTimer > 0);

    const distToRafi = this.momoMesh.position.distanceTo(this.mesh.position);
    if (distToRafi > 4.2) {
      this._momoTarget.set(
        this.mesh.position.x + 2.5,
        this.mesh.position.y,
        this.mesh.position.z + 2.5
      );
      const followAlpha = 1 - Math.exp(-3.7 * safeDt);
      this.momoMesh.position.lerp(this._momoTarget, followAlpha);
      this.momoMesh.lookAt(this.mesh.position.x, this.momoMesh.position.y, this.mesh.position.z);
      this._animateRig(this.momoMesh, 0.9, safeDt, false);
    } else {
      this._animateRig(this.momoMesh, 0, safeDt, false);
    }

    this._animateRig(this.kabirMesh, 0, safeDt, false);

    const inWater = map?.checkWaterAt ? map.checkWaterAt(this.mesh.position.x, this.mesh.position.z) : false;
    this.mesh.position.y = inWater ? -0.8 : 0;
    return inWater;
  }
}
