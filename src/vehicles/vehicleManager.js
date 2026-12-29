import * as THREE from 'three';

export class VehicleManager {
  constructor(scene) {
    this.scene = scene;
    this.vehicles = [];
    this.spawnCNG(10, 28);
    this.spawnCar(250, -25);
    this.spawnHeistCar(-12, 12); // ব্যাংক ডাকাতির গেটঅ্যাওয়ে কার (সাতমাথার কাছে)
  }

  spawnCNG(x, z) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.8, 3.6), new THREE.MeshLambertMaterial({ color: 0x166534 }));
    body.position.y = 1.1;
    g.add(body);
    g.position.set(x, 0, z);
    this.scene.add(g);
    this.vehicles.push({ type: 'CNG অটোরিকশা', mesh: g, speed: 0, maxSpeed: 0.95 });
  }

  spawnCar(x, z) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.5, 5.2), new THREE.MeshLambertMaterial({ color: 0xdc2626 }));
    body.position.y = 1.0;
    g.add(body);
    g.position.set(x, 0, z);
    this.scene.add(g);
    this.vehicles.push({ type: 'প্রাইভেট কার', mesh: g, speed: 0, maxSpeed: 1.45 });
  }

  spawnHeistCar(x, z) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.5, 5.4), new THREE.MeshLambertMaterial({ color: 0x111827 }));
    body.position.y = 1.0;
    g.add(body);
    g.position.set(x, 0, z);
    this.scene.add(g);
    this.vehicles.push({ type: 'ব্ল্যাক গেটঅ্যাওয়ে কার', mesh: g, speed: 0, maxSpeed: 1.75 });
  }

  getNearest(pos, maxDist = 6) {
    return this.vehicles.find(v => v.mesh.position.distanceTo(pos) < maxDist) || null;
  }

  drive(vehicle, keys) {
    if (keys['KeyW']) vehicle.speed = Math.min(vehicle.maxSpeed, vehicle.speed + 0.04);
    else if (keys['KeyS']) vehicle.speed = Math.max(-0.5, vehicle.speed - 0.04);
    else vehicle.speed *= 0.95;

    if (Math.abs(vehicle.speed) > 0.02) {
      const dir = vehicle.speed > 0 ? 1 : -1;
      if (keys['KeyA']) vehicle.mesh.rotation.y += 0.04 * dir;
      if (keys['KeyD']) vehicle.mesh.rotation.y -= 0.04 * dir;
    }
    vehicle.mesh.position.x -= Math.sin(vehicle.mesh.rotation.y) * vehicle.speed;
    vehicle.mesh.position.z -= Math.cos(vehicle.mesh.rotation.y) * vehicle.speed;
  }
}
