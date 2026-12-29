import * as THREE from 'three';
import landmarksData from '../data/landmarks.json';
import { createSignTexture, createAsphaltTexture, createBrickTexture } from './textures.js';

export class BoguraMap {
  constructor(scene) {
    this.scene = scene;
    this.landmarks = landmarksData;
    this.buildings = [];
    this.waterZones = [];
    this.asphaltTex = createAsphaltTexture();
    this.brickTex = createBrickTexture();
    this.init();
  }

  init() {
    this.createGround();
    this.createRoads();
    this.createKaratoyaRiver();
    this.createSatmathaRoundabout();
    this.createBoguraRailwayStation();
    this.createMahasthangarh();
    this.createEnterableBuildings();
    this.createOurHouse();
    this.createTrees();
  }

  createGround() {
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(1600, 1600),
      new THREE.MeshLambertMaterial({ color: 0x3b6e3c })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);
  }

  addRoad(x, z, w, l, rotZ = 0) {
    const mat = new THREE.MeshLambertMaterial({ map: this.asphaltTex });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, l), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.rotation.z = rotZ;
    mesh.position.set(x, 0.08, z);
    this.scene.add(mesh);
  }

  createRoads() {
    this.addRoad(0, -80, 18, 920, 0);
    this.addRoad(140, -15, 14, 300, Math.PI / 2);
    this.addRoad(300, 120, 12, 320, -0.35);
    this.addRoad(-190, -85, 14, 420, Math.PI / 2 - 0.35);
    this.addRoad(-55, 280, 14, 150, Math.PI / 3);
  }

  createSatmathaRoundabout() {
    const g = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(16, 17, 1.0, 32),
      new THREE.MeshLambertMaterial({ color: 0xd1d5db })
    );
    base.position.y = 0.5;
    g.add(base);

    const innerGrass = new THREE.Mesh(
      new THREE.CylinderGeometry(13.5, 13.5, 1.05, 32),
      new THREE.MeshLambertMaterial({ color: 0x4b6e3b })
    );
    innerGrass.position.y = 0.52;
    g.add(innerGrass);

    const rail = new THREE.Mesh(
      new THREE.TorusGeometry(15.2, 0.18, 8, 48),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.7, roughness: 0.3 })
    );
    rail.rotation.x = Math.PI / 2;
    rail.position.y = 1.9;
    g.add(rail);

    const pillar = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 10, 3.2),
      new THREE.MeshLambertMaterial({ color: 0x2f3136 })
    );
    pillar.position.y = 5.5;
    const topBowl = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 1.8, 1.8, 8),
      new THREE.MeshLambertMaterial({ color: 0xe5e7eb })
    );
    topBowl.position.y = 11.2;
    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(0.9, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    globe.position.y = 12.8;
    g.add(pillar, topBowl, globe);

    const billMat = new THREE.MeshBasicMaterial({
      map: createSignTexture('স্বাগতম সাতমাথা • বগুড়া', '#1e3a8a', '#ffd700')
    });
    const bill = new THREE.Mesh(new THREE.BoxGeometry(16, 4.5, 0.4), billMat);
    bill.position.set(22, 10, -24);
    bill.rotation.y = -0.6;
    g.add(bill);

    this.scene.add(g);
  }

  createKaratoyaRiver() {
    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(58, 1150),
      new THREE.MeshLambertMaterial({ color: 0x2c6e7f, transparent: true, opacity: 0.88 })
    );
    water.rotation.x = -Math.PI / 2;
    water.rotation.z = -0.12;
    water.position.set(185, 0.06, 40);
    this.scene.add(water);
    this.waterZones.push({ name: 'করতোয়া নদী', x: 185, z: 40, w: 58, d: 1150 });

    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(78, 2.2, 16),
      new THREE.MeshLambertMaterial({ color: 0x9aa0a6 })
    );
    bridge.position.set(185, 1.3, -20);
    this.scene.add(bridge);

    const boat = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.8, 9),
      new THREE.MeshLambertMaterial({ color: 0x5d4037 })
    );
    boat.position.set(170, 0.45, 12);
    this.scene.add(boat);
  }

  createBoguraRailwayStation() {
    const x = -145, z = -40;
    const g = new THREE.Group();
    const platform = new THREE.Mesh(
      new THREE.BoxGeometry(12, 1.1, 60),
      new THREE.MeshLambertMaterial({ color: 0xbdbdbd })
    );
    platform.position.y = 0.55;
    const shedRoof = new THREE.Mesh(
      new THREE.BoxGeometry(10, 0.4, 52),
      new THREE.MeshLambertMaterial({ color: 0x4e342e })
    );
    shedRoof.position.y = 6.2;
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(10, 2.2, 0.4),
      new THREE.MeshBasicMaterial({ map: createSignTexture('বগুড়া রেলওয়ে স্টেশন', '#7f1d1d', '#ffffff', '#f59e0b') })
    );
    sign.position.set(0, 5.2, 26.2);
    g.add(platform, shedRoof, sign);
    g.position.set(x, 0, z);
    this.scene.add(g);

    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(3.5, 0.25, 900),
      new THREE.MeshLambertMaterial({ color: 0x5d4037 })
    );
    rail.position.set(-160, 0.14, 0);
    this.scene.add(rail);
  }

  createMahasthangarh() {
    const x = -40, z = -475;
    const brickMat = new THREE.MeshLambertMaterial({ map: this.brickTex });
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(10, 9, 60), brickMat);
    leftWall.position.set(x - 28, 4.5, z);
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(10, 9, 60), brickMat);
    rightWall.position.set(x + 28, 4.5, z);
    const gateArch = new THREE.Mesh(new THREE.BoxGeometry(16, 10, 3), brickMat);
    gateArch.position.set(x, 5, z + 30);
    this.scene.add(leftWall, rightWall, gateArch);
    this.buildings.push({ name: 'মহাস্থানগড়', x, z, w: 50, d: 60, entryX: x, entryZ: z + 35 });
  }

  createEnterableBuilding(x, z, w, h, d, color, name) {
    const g = new THREE.Group();
    const wallMat = new THREE.MeshLambertMaterial({ color });
    const t = 0.8;

    const floor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.3, d), new THREE.MeshLambertMaterial({ color: 0xe7dfd5 }));
    floor.position.y = 0.15;
    const back = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), wallMat);
    back.position.set(0, h / 2, -d / 2 + t / 2);
    const left = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), wallMat);
    left.position.set(-w / 2 + t / 2, h / 2, 0);
    const right = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), wallMat);
    right.position.set(w / 2 - t / 2, h / 2, 0);
    const sideW = (w - 5) / 2;
    const fL = new THREE.Mesh(new THREE.BoxGeometry(sideW, h, t), wallMat);
    fL.position.set(-w / 2 + sideW / 2, h / 2, d / 2 - t / 2);
    const fR = new THREE.Mesh(new THREE.BoxGeometry(sideW, h, t), wallMat);
    fR.position.set(w / 2 - sideW / 2, h / 2, d / 2 - t / 2);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 1, 0.6, d + 1), wallMat);
    roof.position.y = h + 0.3;

    const bed = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.0, 4.5), new THREE.MeshLambertMaterial({ color: 0xffffff }));
    bed.position.set(-w / 4, 0.8, -d / 4);
    const head = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 0.4), new THREE.MeshLambertMaterial({ color: 0x8d4f28 }));
    head.position.set(-w / 4, 1.4, -d / 4 - 2.3);

    g.add(floor, back, left, right, fL, fR, roof, bed, head);
    g.position.set(x, 0, z);
    this.scene.add(g);
    this.buildings.push({ name, x, z, w, d, entryX: x, entryZ: z + d / 2 + 2 });
  }

  createEnterableBuildings() {
    this.createEnterableBuilding(-28, -65, 22, 14, 18, 0xe5e7eb, 'আকবরিয়া গ্র্যান্ড হোটেল');
    this.createEnterableBuilding(58, 115, 18, 12, 16, 0xffcc80, 'হিলিয়াম রেস্টুরেন্ট');
    this.createEnterableBuilding(22, 168, 20, 10, 14, 0xc62828, 'রেড চিলিজ রেস্টুরেন্ট');
    this.createEnterableBuilding(-115, 240, 48, 16, 32, 0xd7ccc8, 'শহীদ জিয়াউর রহমান মেডিকেল কলেজ');
    this.createEnterableBuilding(-335, -175, 28, 11, 18, 0xb0bec5, 'বগুড়া বিমানবন্দর টার্মিনাল');
    this.createEnterableBuilding(42, -310, 34, 24, 22, 0xfafafa, 'মম ইন হোটেল ও পার্ক');
    this.createEnterableBuilding(345, 255, 22, 8, 16, 0xbcaaa4, 'বাগবাড়ী বাজার');
    this.createEnterableBuilding(320, 310, 20, 9, 16, 0xffffff, 'জিয়াউর রহমানের বাসভবন');
  }

  createOurHouse() {
    const x = 255, z = -48;
    const g = new THREE.Group();
    const white = new THREE.MeshLambertMaterial({ color: 0xfafafa });
    const gold = new THREE.MeshLambertMaterial({ color: 0xd4af37 });
    const yard = new THREE.Mesh(new THREE.BoxGeometry(66, 0.3, 58), new THREE.MeshLambertMaterial({ color: 0x4caf50 }));
    yard.position.y = 0.15;
    const mansion = new THREE.Mesh(new THREE.BoxGeometry(30, 14, 22), white);
    mansion.position.y = 7;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(32, 0.8, 24), gold);
    roof.position.y = 14.4;
    const pool = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 12),
      new THREE.MeshLambertMaterial({ color: 0x00b0ff, transparent: true, opacity: 0.85 })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(0, 0.38, 19);
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(16, 4, 0.5),
      new THREE.MeshBasicMaterial({ map: createSignTexture('OUR HOUSE', '#000000', '#ffd700') })
    );
    sign.position.set(0, 17, 12);
    const beacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.4, 0.4, 90, 8),
      new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.22 })
    );
    beacon.position.set(0, 45, 12);
    g.add(yard, mansion, roof, pool, sign, beacon);
    g.position.set(x, 0, z);
    this.scene.add(g);

    this.buildings.push({ name: 'OUR HOUSE (ভাটকান্দি)', x, z, w: 30, d: 22, entryX: x, entryZ: z + 12 });
    this.waterZones.push({ name: 'OUR HOUSE সুইমিং পুল', x, z: z + 19, w: 20, d: 12 });
  }

  createTrees() {
    const trunkMat = new THREE.MeshLambertMaterial({ color: 0x4e342e });
    const leafMat = new THREE.MeshLambertMaterial({ color: 0x1b5e20 });
    for (let i = 0; i < 80; i++) {
      const tx = (Math.random() - 0.5) * 900;
      const tz = (Math.random() - 0.5) * 900;
      if (Math.abs(tx) < 28) continue;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 5, 5), trunkMat);
      trunk.position.set(tx, 2.5, tz);
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(3.5, 7, 6), leafMat);
      leaf.position.set(tx, 7.5, tz);
      this.scene.add(trunk, leaf);
    }
  }

  checkWaterAt(px, pz) {
    return this.waterZones.find(z => Math.abs(px - z.x) < z.w / 2 && Math.abs(pz - z.z) < z.d / 2) || null;
  }

  checkBuildingAt(px, pz) {
    return this.buildings.find(b => Math.abs(px - b.x) < b.w / 2 && Math.abs(pz - b.z) < b.d / 2) || null;
  }
}
