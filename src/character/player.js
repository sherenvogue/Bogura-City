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
    backstory: 'রাফির সবচেয়ে বড় শক্তি ও ভালোবাসা। জলেশ্বরীতলা ও পৌর পার্কে তার সাথে রাফির বহু স্মৃতি।'
  },
  kabir: {
    name: 'Kabir',
    role: 'Rival / Villain',
    backstory: 'বগুড়ার প্রভাবশালী গ্যাং লিডার, যে রাফি ও মোমোর সম্পর্কের মাঝে সবচেয়ে বড় বাধা।'
  }
};

export const STORY_CHAPTERS = [
  {
    id: 1,
    title: 'প্রথম দেখা ও ভালোবাসা (Romantic)',
    location: 'পৌর পার্ক ও জলেশ্বরীতলা',
    summary: 'সাতমাথায় দেখা হওয়ার পর করতোয়া নদীর পাড়ে রাফি ও মোমোর সুন্দর সময় কাটে।'
  },
  {
    id: 2,
    title: 'ষড়যন্ত্র ও বিচ্ছেদ (Sad)',
    location: 'বগুড়া রেলওয়ে স্টেশন',
    summary: 'কবিরের চক্রান্তে রাফিকে ভুল বোঝে মোমো; কান্নাভেজা বিদায়ের পর রাফি একা হয়ে পড়ে।'
  },
  {
    id: 3,
    title: 'শেষ লড়াই (Fight)',
    location: 'মহাস্থানগড়',
    summary: 'মোমোকে বাঁচাতে কবির ও তার দলের সাথে রাফির চূড়ান্ত সংঘর্ষ হয়।'
  },
  {
    id: 4,
    title: 'নতুন শুরু (Happy Ending)',
    location: 'OUR HOUSE (ভাটকান্দি)',
    summary: 'সব বাধা জয় করে রাফি ও মোমো একসাথে নতুন জীবন শুরু করে।'
  }
];

function createHumanMesh(shirtColor, skinColor = 0xd6a57c) {
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.65, 1.4, 4, 8),
    new THREE.MeshLambertMaterial({ color: shirtColor })
  );
  body.position.y = 1.4;
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 10, 10),
    new THREE.MeshLambertMaterial({ color: skinColor })
  );
  head.position.y = 2.6;
  group.add(body, head);
  return group;
}

export class Player {
  constructor(scene) {
    this.scene = scene;
    this.name = STORY_CHARACTERS.rafi.name;
    this.charactersInfo = STORY_CHARACTERS;
    this.chapters = STORY_CHAPTERS;

    // 1. Rafi (Main Player)
    this.mesh = createHumanMesh(0x1d4ed8); // Blue shirt
    this.mesh.position.set(0, 0, 26);
    this.scene.add(this.mesh);

    // 2. Momo (Rafi's GF) - follows near Rafi
    this.momoMesh = createHumanMesh(0xec4899, 0xe2b49a); // Pink dress
    this.momoMesh.position.set(3, 0, 26);
    this.scene.add(this.momoMesh);

    // 3. Kabir (Rival / Villain) - waiting near Mahasthangarh
    this.kabirMesh = createHumanMesh(0x111827, 0xc9966f); // Black jacket
    this.kabirMesh.position.set(-40, 0, -455);
    this.scene.add(this.kabirMesh);

    this.speed = 0.45;
    this.inVehicle = null;
  }

  update(keys, map) {
    if (this.inVehicle) return;
    let dx = 0, dz = 0;
    const moveSpeed = keys['ShiftLeft'] ? this.speed * 1.8 : this.speed;
    if (keys['KeyW']) dz -= moveSpeed;
    if (keys['KeyS']) dz += moveSpeed;
    if (keys['KeyA']) dx -= moveSpeed;
    if (keys['KeyD']) dx += moveSpeed;

    if (dx !== 0 || dz !== 0) {
      this.mesh.position.x += dx;
      this.mesh.position.z += dz;
      this.mesh.rotation.y = Math.atan2(dx, dz);
    }

    // Momo smoothly follows Rafi at a short distance
    const distToRafi = this.momoMesh.position.distanceTo(this.mesh.position);
    if (distToRafi > 4.2) {
      const target = new THREE.Vector3(this.mesh.position.x + 2.5, this.mesh.position.y, this.mesh.position.z + 2.5);
      this.momoMesh.position.lerp(target, 0.06);
      this.momoMesh.lookAt(this.mesh.position.x, this.momoMesh.position.y, this.mesh.position.z);
    }

    const inWater = map.checkWaterAt(this.mesh.position.x, this.mesh.position.z);
    this.mesh.position.y = inWater ? -0.8 : 0;
    return inWater;
  }
}
