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

function createPrintedShirtTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (!ctx) return null;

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
  return new THREE.CanvasTexture(c);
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

function createLimbJoints(parent, shirtMat, skinMat, pantsMat, shoeMat, isFemale = false) {
  const s = isFemale ? 0.82 : 1.0;

  const makeArm = (side) => {
    const sign = side === 'left' ? -1 : 1;
    const shoulder = new THREE.Group();
    shoulder.position.set(sign * 0.44 * s, 1.88 * s, 0);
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

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.082 * s, 10, 10), skinMat);
    hand.scale.set(0.85, 1.15, 0.72);
    hand.position.set(0, -0.45 * s, 0.02 * s);
    elbow.add(hand);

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
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xcf9b76, roughness: 0.65, metalness: 0.03 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.75, metalness: 0.08 });

  let torsoMat, legMat, shoeMat;
  if (outfit === 'panjabi') {
    torsoMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 });
    legMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.88 });
    shoeMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.5 });
  } else if (outfit === 'printed') {
    torsoMat = new THREE.MeshStandardMaterial({ map: createPrintedShirtTexture(), roughness: 0.8 });
    legMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.86 });
    shoeMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45 });
  } else if (outfit === 'pink') {
    torsoMat = new THREE.MeshStandardMaterial({ color: 0xfce7f3, roughness: 0.82 });
    legMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.86 });
    shoeMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5 });
  } else {
    torsoMat = new THREE.MeshStandardMaterial({ color: 0x3b82a6, roughness: 0.72 });
    legMat = new THREE.MeshStandardMaterial({ color: 0x2c6e8f, roughness: 0.78 });
    shoeMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.45 });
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

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.2, 12), skinMat);
  neck.position.y = 0.82;
  spine.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.94, 0.03);
  spine.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 20, 18), skinMat);
  head.scale.set(0.88, 1.08, 0.95);
  head.position.y = 0.18;
  headGroup.add(head);

  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.245, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  hairCap.position.set(0, 0.22, -0.02);
  hairCap.rotation.x = -0.15;
  headGroup.add(hairCap);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.09, 8), skinMat);
  nose.rotation.x = Math.PI * 0.46;
  nose.position.set(0, 0.16, 0.23);
  headGroup.add(nose);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), eyeMat);
  const rightEye = leftEye.clone();
  leftEye.position.set(-0.075, 0.2, 0.205);
  rightEye.position.set(0.075, 0.2, 0.205);
  headGroup.add(leftEye, rightEye);

  const beard = new THREE.Mesh(
    new THREE.CylinderGeometry(0.17, 0.12, 0.18, 14, 1, false, -Math.PI * 0.55, Math.PI * 1.1),
    hairMat
  );
  beard.position.set(0, 0.04, 0.05);
  headGroup.add(beard);

  const limbs = createLimbJoints(rig, torsoMat, skinMat, legMat, shoeMat, false);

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
    ...limbs,
    baseY: 0.11,
    idleTime: 0,
    walkCycle: 0
  };
  return g;
}

function createMomoMesh(dressColor = 0xe11d48) {
  const g = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe9bfa0, roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1c1210, roughness: 0.72 });
  const dressMat = new THREE.MeshStandardMaterial({ color: dressColor, roughness: 0.6 });
  const heelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.4 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.7, roughness: 0.3 });

  const rig = new THREE.Group();
  rig.position.y = 0.09;
  g.add(rig);

  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.46, 0.62, 18), dressMat);
  skirt.position.y = 0.94;
  rig.add(skirt);

  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.024, 8, 24), goldMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 1.2;
  rig.add(belt);

  const spine = new THREE.Group();
  spine.position.set(0, 1.2, 0);
  rig.add(spine);

  const upperBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.36, 8, 16), dressMat);
  upperBody.scale.set(1.15, 1, 0.72);
  upperBody.position.y = 0.32;
  spine.add(upperBody);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.72, 0.02);
  spine.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 16), skinMat);
  head.scale.set(0.9, 1.06, 0.94);
  head.position.y = 0.16;
  headGroup.add(head);

  const hairBack = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.56, 6, 12), hairMat);
  hairBack.position.set(0, -0.04, -0.14);
  headGroup.add(hairBack);

  const limbs = createLimbJoints(rig, dressMat, skinMat, skinMat, heelMat, true);

  g.traverse((obj) => {
    if (obj.isMesh) obj.castShadow = true;
  });

  g.userData = {
    rig,
    spine,
    headGroup,
    ...limbs,
    baseY: 0.09,
    idleTime: 1.2,
    walkCycle: 0
  };
  return g;
}

function createKabirMesh() {
  const g = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xc28f68, roughness: 0.68 });
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.82 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.4 });
  const glassesMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.2, metalness: 0.8 });

  const rig = new THREE.Group();
  rig.position.y = 0.11;
  g.add(rig);

  const spine = new THREE.Group();
  spine.position.set(0, 1.12, 0);
  rig.add(spine);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.29, 0.5, 8, 16), jacketMat);
  torso.scale.set(1.28, 1, 0.78);
  torso.position.y = 0.4;
  spine.add(torso);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.94, 0.03);
  spine.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 18, 16), skinMat);
  head.scale.set(0.9, 1.06, 0.95);
  head.position.y = 0.18;
  headGroup.add(head);

  const glasses = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.07), glassesMat);
  glasses.position.set(0, 0.21, 0.21);
  headGroup.add(glasses);

  const limbs = createLimbJoints(rig, jacketMat, skinMat, pantsMat, shoeMat, false);

  g.traverse((obj) => {
    if (obj.isMesh) obj.castShadow = true;
  });

  g.userData = {
    rig,
    spine,
    headGroup,
    ...limbs,
    baseY: 0.11,
    idleTime: 2.5,
    walkCycle: 0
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
    } else {
      u.leftLeg.hip.rotation.x = THREE.MathUtils.lerp(u.leftLeg.hip.rotation.x, 0, lerpAlpha);
      u.rightLeg.hip.rotation.x = THREE.MathUtils.lerp(u.rightLeg.hip.rotation.x, 0, lerpAlpha);
      u.leftLeg.knee.rotation.x = THREE.MathUtils.lerp(u.leftLeg.knee.rotation.x, 0, lerpAlpha);
      u.rightLeg.knee.rotation.x = THREE.MathUtils.lerp(u.rightLeg.knee.rotation.x, 0, lerpAlpha);
      u.leftArm.shoulder.rotation.x = THREE.MathUtils.lerp(u.leftArm.shoulder.rotation.x, 0.08, lerpAlpha);
      u.rightArm.shoulder.rotation.x = THREE.MathUtils.lerp(u.rightArm.shoulder.rotation.x, 0.08, lerpAlpha);
      u.leftArm.elbow.rotation.x = THREE.MathUtils.lerp(u.leftArm.elbow.rotation.x, -0.25, lerpAlpha);
      u.rightArm.elbow.rotation.x = THREE.MathUtils.lerp(u.rightArm.elbow.rotation.x, -0.25, lerpAlpha);
      u.rig.position.y = THREE.MathUtils.lerp(u.rig.position.y, baseY + breath, lerpAlpha);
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
