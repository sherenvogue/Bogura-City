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

// রাফির প্রিন্টেড শার্টের টেক্সচার
function createPrintedShirtTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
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

// 1. রাফি (Rafi) — ৪টি আউটফিট স্টাইলসহ
function createRafiMesh(outfit = 'suit') {
  const g = new THREE.Group();
  const skinMat = new THREE.MeshLambertMaterial({ color: 0xcf9b76 });
  const hairMat = new THREE.MeshLambertMaterial({ color: 0x111111 });

  let torsoMat, legMat, shoeMat;
  if (outfit === 'panjabi') {
    torsoMat = new THREE.MeshLambertMaterial({ color: 0xf8fafc });
    legMat = new THREE.MeshLambertMaterial({ color: 0xf1f5f9 });
    shoeMat = new THREE.MeshLambertMaterial({ color: 0x27272a });
  } else if (outfit === 'printed') {
    torsoMat = new THREE.MeshLambertMaterial({ map: createPrintedShirtTexture() });
    legMat = new THREE.MeshLambertMaterial({ color: 0x18181b });
    shoeMat = new THREE.MeshLambertMaterial({ color: 0xfacc15 });
  } else if (outfit === 'pink') {
    torsoMat = new THREE.MeshLambertMaterial({ color: 0xfce7f3 });
    legMat = new THREE.MeshLambertMaterial({ color: 0x1f2937 });
    shoeMat = new THREE.MeshLambertMaterial({ color: 0x111827 });
  } else {
    torsoMat = new THREE.MeshLambertMaterial({ color: 0x3b82a6 });
    legMat = new THREE.MeshLambertMaterial({ color: 0x2c6e8f });
    shoeMat = new THREE.MeshLambertMaterial({ color: 0x111827 });
  }

  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.0, 0.34), legMat);
  leftLeg.position.set(-0.22, 0.5, 0);
  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.0, 0.34), legMat);
  rightLeg.position.set(0.22, 0.5, 0);
  const leftShoe = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.48), shoeMat);
  leftShoe.position.set(-0.22, 0.08, 0.06);
  const rightShoe = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.48), shoeMat);
  rightShoe.position.set(0.22, 0.08, 0.06);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.05, 0.48), torsoMat);
  torso.position.y = 1.52;
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.9, 0.28), torsoMat);
  leftArm.position.set(-0.6, 1.5, 0);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.9, 0.28), torsoMat);
  rightArm.position.set(0.6, 1.5, 0);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.2, 8), skinMat);
  neck.position.y = 2.12;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.62, 0.54), skinMat);
  head.position.y = 2.48;

  const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.22, 0.58), hairMat);
  hairTop.position.set(0, 2.8, -0.02);
  const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.34, 0.18), hairMat);
  hairBack.position.set(0, 2.6, -0.22);

  const beard = new THREE.Mesh(new THREE.BoxGeometry(0.57, 0.22, 0.32), hairMat);
  beard.position.set(0, 2.26, 0.14);
  const mustache = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.08), hairMat);
  mustache.position.set(0, 2.38, 0.28);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.04), eyeMat);
  leftEye.position.set(-0.13, 2.52, 0.28);
  const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.04), eyeMat);
  rightEye.position.set(0.13, 2.52, 0.28);

  g.add(leftLeg, rightLeg, leftShoe, rightShoe, torso, leftArm, rightArm, neck, head, hairTop, hairBack, beard, mustache, leftEye, rightEye);
  g.userData = { leftLeg, rightLeg, leftArm, rightArm };
  return g;
}

// 2. মোমো (Momo) — গ্ল্যামারাস ও স্টাইলিশ ফুল-বডি মডেল
function createMomoMesh(dressColor = 0xe11d48) {
  const g = new THREE.Group();
  const skinMat = new THREE.MeshLambertMaterial({ color: 0xe9bfa0 });
  const hairMat = new THREE.MeshLambertMaterial({ color: 0x1c1210 });
  const dressMat = new THREE.MeshLambertMaterial({ color: dressColor });
  const heelMat = new THREE.MeshLambertMaterial({ color: 0x111827 });
  const lipMat = new THREE.MeshBasicMaterial({ color: 0xbe123c });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.7, roughness: 0.3 });

  // পা ও হাই-হিল জুতা
  const leftLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.95, 10), skinMat);
  leftLeg.position.set(-0.16, 0.5, 0);
  const rightLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.95, 10), skinMat);
  rightLeg.position.set(0.16, 0.5, 0);
  const leftShoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.34), heelMat);
  leftShoe.position.set(-0.16, 0.06, 0.05);
  const rightShoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.34), heelMat);
  rightShoe.position.set(0.16, 0.06, 0.05);

  // স্টাইলিশ ফিটেড ড্রেস ও স্কার্ট
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.48, 0.52, 16), dressMat);
  skirt.position.y = 1.02;
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.32, 16), dressMat);
  waist.position.y = 1.4;
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.025, 8, 24), goldMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 1.28;
  const upperBody = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.46, 16), dressMat);
  upperBody.position.y = 1.72;

  // হাত
  const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.065, 0.78, 8), skinMat);
  leftArm.position.set(-0.38, 1.56, 0);
  leftArm.rotation.z = 0.1;
  const rightArm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.065, 0.78, 8), skinMat);
  rightArm.position.set(0.38, 1.56, 0);
  rightArm.rotation.z = -0.1;

  // মাথা, ফেস ও লম্বা চুল
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.18, 8), skinMat);
  neck.position.y = 2.02;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 16), skinMat);
  head.position.y = 2.28;
  head.scale.set(0.92, 1.05, 0.96);

  // লম্বা ঢেউখেলানো চুল
  const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.285, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
  hairTop.position.set(0, 2.34, -0.02);
  const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.95, 0.22), hairMat);
  hairBack.position.set(0, 1.92, -0.18);

  // চোখ ও লাল লিপস্টিক
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.04, 0.03), eyeMat);
  leftEye.position.set(-0.09, 2.32, 0.25);
  const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.04, 0.03), eyeMat);
  rightEye.position.set(0.09, 2.32, 0.25);
  const lips = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.035, 0.03), lipMat);
  lips.position.set(0, 2.18, 0.25);

  g.add(leftLeg, rightLeg, leftShoe, rightShoe, skirt, waist, belt, upperBody, leftArm, rightArm, neck, head, hairTop, hairBack, leftEye, rightEye, lips);
  g.userData = { leftLeg, rightLeg, leftArm, rightArm };
  return g;
}

// 3. কবির (Kabir) — গ্যাং লিডার / ভিলেন লুক (ব্ল্যাক জ্যাকেট ও সানগ্লাস)
function createKabirMesh() {
  const g = new THREE.Group();
  const skinMat = new THREE.MeshLambertMaterial({ color: 0xc28f68 });
  const jacketMat = new THREE.MeshLambertMaterial({ color: 0x111827 });
  const pantsMat = new THREE.MeshLambertMaterial({ color: 0x1f2937 });
  const hairMat = new THREE.MeshLambertMaterial({ color: 0x09090b });
  const glassesMat = new THREE.MeshBasicMaterial({ color: 0x000000 });

  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.02, 0.36), pantsMat);
  leftLeg.position.set(-0.23, 0.51, 0);
  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.02, 0.36), pantsMat);
  rightLeg.position.set(0.23, 0.51, 0);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.1, 0.52), jacketMat);
  torso.position.y = 1.56;
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.92, 0.3), jacketMat);
  leftArm.position.set(-0.64, 1.52, 0);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.92, 0.3), jacketMat);
  rightArm.position.set(0.64, 1.52, 0);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.62, 0.54), skinMat);
  head.position.y = 2.48;
  const hair = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.2, 0.56), hairMat);
  hair.position.set(0, 2.8, -0.02);
  const sunglasses = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.11, 0.08), glassesMat);
  sunglasses.position.set(0, 2.52, 0.28);

  g.add(leftLeg, rightLeg, torso, leftArm, rightArm, head, hair, sunglasses);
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

    // 1. Rafi
    this.mesh = createRafiMesh(this.outfits[0]);
    this.mesh.position.set(0, 0, 26);
    this.scene.add(this.mesh);

    // 2. Momo (Rafi's GF)
    this.momoMesh = createMomoMesh(0xe11d48);
    this.momoMesh.position.set(3, 0, 26);
    this.scene.add(this.momoMesh);

    // 3. Kabir (Rival / Villain)
    this.kabirMesh = createKabirMesh();
    this.kabirMesh.position.set(-40, 0, -455);
    this.scene.add(this.kabirMesh);

    this.speed = 0.45;
    this.inVehicle = null;
    this.walkCycle = 0;
  }

  switchOutfit() {
    const pos = this.mesh.position.clone();
    const rotY = this.mesh.rotation.y;
    this.scene.remove(this.mesh);

    this.currentOutfitIndex = (this.currentOutfitIndex + 1) % this.outfits.length;
    const nextOutfit = this.outfits[this.currentOutfitIndex];
    this.mesh = createRafiMesh(nextOutfit);
    this.mesh.position.copy(pos);
    this.mesh.rotation.y = rotY;
    this.scene.add(this.mesh);
    return nextOutfit;
  }

  update(keys, map) {
    if (this.inVehicle) return;
    let dx = 0, dz = 0;
    const moveSpeed = keys['ShiftLeft'] ? this.speed * 1.8 : this.speed;
    if (keys['KeyW']) dz -= moveSpeed;
    if (keys['KeyS']) dz += moveSpeed;
    if (keys['KeyA']) dx -= moveSpeed;
    if (keys['KeyD']) dx += moveSpeed;

    const moving = dx !== 0 || dz !== 0;
    if (moving) {
      this.mesh.position.x += dx;
      this.mesh.position.z += dz;
      this.mesh.rotation.y = Math.atan2(dx, dz);

      this.walkCycle += keys['ShiftLeft'] ? 0.25 : 0.14;
      const swing = Math.sin(this.walkCycle) * 0.55;
      const parts = this.mesh.userData;
      if (parts.leftLeg) {
        parts.leftLeg.rotation.x = swing;
        parts.rightLeg.rotation.x = -swing;
        parts.leftArm.rotation.x = -swing * 0.8;
        parts.rightArm.rotation.x = swing * 0.8;
      }
    }

    // মোমো হাঁটার সময় রাফিকে অনুসরণ করবে ও হাত-পা নাড়বে
    const distToRafi = this.momoMesh.position.distanceTo(this.mesh.position);
    if (distToRafi > 4.2) {
      const target = new THREE.Vector3(this.mesh.position.x + 2.5, this.mesh.position.y, this.mesh.position.z + 2.5);
      this.momoMesh.position.lerp(target, 0.06);
      this.momoMesh.lookAt(this.mesh.position.x, this.momoMesh.position.y, this.mesh.position.z);

      const mSwing = Math.sin(this.walkCycle * 1.1) * 0.4;
      const mParts = this.momoMesh.userData;
      if (mParts.leftLeg) {
        mParts.leftLeg.rotation.x = mSwing;
        mParts.rightLeg.rotation.x = -mSwing;
        mParts.leftArm.rotation.x = -mSwing * 0.7;
        mParts.rightArm.rotation.x = mSwing * 0.7;
      }
    }

    const inWater = map.checkWaterAt(this.mesh.position.x, this.mesh.position.z);
    this.mesh.position.y = inWater ? -0.8 : 0;
    return inWater;
  }
}
