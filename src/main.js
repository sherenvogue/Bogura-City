import * as THREE from 'three';
import { BoguraMap } from './map/map.js';
import { Player } from './character/player.js';
import { VehicleManager } from './vehicles/vehicleManager.js';
import { DayNight } from './environment/dayNight.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 180, 900);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.5, 1600);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const dayNight = new DayNight(scene);
const map = new BoguraMap(scene);
const player = new Player(scene);
const vehicleMgr = new VehicleManager(scene);

const keys = {};
let joystickVector = { x: 0, y: 0 };
let isSprinting = false;

// Free Fire Joystick Logic
const joystickContainer = document.getElementById('joystick-container');
const joystickKnob = document.getElementById('joystick-knob');
let touchId = null;

joystickContainer.addEventListener('touchstart', e => {
  if (touchId !== null) return;
  const touch = e.changedTouches[0];
  touchId = touch.identifier;
});

window.addEventListener('touchmove', e => {
  for (let i = 0; i < e.touches.length; i++) {
    const t = e.touches[i];
    if (t.identifier === touchId) {
      const rect = joystickContainer.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      let dx = t.clientX - centerX;
      let dy = t.clientY - centerY;
      const dist = Math.hypot(dx, dy);
      const maxDist = rect.width / 2;

      if (dist > maxDist) {
        dx = (dx / dist) * maxDist;
        dy = (dy / dist) * maxDist;
      }
      joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
      joystickVector.x = dx / maxDist;
      joystickVector.y = dy / maxDist;
    }
  }
});

window.addEventListener('touchend', e => {
  for (let i = 0; i < e.changedTouches.length; i++) {
    if (e.changedTouches[i].identifier === touchId) {
      touchId = null;
      joystickKnob.style.transform = 'translate(0px, 0px)';
      joystickVector = { x: 0, y: 0 };
    }
  }
});

// Touch Action Button Events
document.getElementById('btn-sprint').addEventListener('touchstart', () => {
  isSprinting = !isSprinting;
  document.getElementById('btn-sprint').style.borderColor = isSprinting ? '#00ffcc' : 'rgba(255, 204, 0, 0.8)';
});
document.getElementById('btn-jump').addEventListener('touchstart', () => { keys['Space'] = true; });
document.getElementById('btn-jump').addEventListener('touchend', () => { keys['Space'] = false; });
document.getElementById('btn-drive').addEventListener('touchstart', toggleVehicle);
document.getElementById('btn-interact').addEventListener('touchstart', interactWithBuilding);
document.getElementById('btn-crouch').addEventListener('touchstart', () => { keys['KeyC'] = !keys['KeyC']; });

function toggleVehicle() {
  if (player.inVehicle) {
    player.mesh.visible = true;
    player.mesh.position.copy(player.inVehicle.mesh.position).x += 3.5;
    player.inVehicle = null;
  } else {
    const v = vehicleMgr.getNearest(player.mesh.position);
    if (v) {
      player.inVehicle = v;
      player.mesh.visible = false;
    }
  }
}

function interactWithBuilding() {
  const targetPos = player.mesh.position;
  const inBld = map.checkBuildingAt(targetPos.x, targetPos.z);
  if (inBld) {
    alert(`আপনি প্রবেশ করেছেন: ${inBld.name}`);
  }
}

// PC Controls (Fallback)
window.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.code === 'KeyE') toggleVehicle();
  if (e.code === 'KeyF') interactWithBuilding();
  if (e.code === 'KeyT') dayNight.advanceHour(3);
});
window.addEventListener('keyup', e => (keys[e.code] = false));

const statusEl = document.getElementById('status');
const promptEl = document.getElementById('prompt');

function animate() {
  requestAnimationFrame(animate);
  let targetPos;

  // Movement update using Joystick or Keyboard
  if (player.inVehicle) {
    const vKeys = { ...keys };
    if (joystickVector.y < -0.3) vKeys['KeyW'] = true;
    if (joystickVector.y > 0.3) vKeys['KeyS'] = true;
    if (joystickVector.x < -0.3) vKeys['KeyA'] = true;
    if (joystickVector.x > 0.3) vKeys['KeyD'] = true;

    vehicleMgr.drive(player.inVehicle, vKeys);
    targetPos = player.inVehicle.mesh.position;
    promptEl.style.display = 'none';
  } else {
    // Player Joystick handling
    let dx = joystickVector.x;
    let dz = joystickVector.y;
    const speedMultiplier = isSprinting ? 0.9 : 0.45;

    if (keys['KeyW']) dz = -1;
    if (keys['KeyS']) dz = 1;
    if (keys['KeyA']) dx = -1;
    if (keys['KeyD']) dx = 1;

    if (dx !== 0 || dz !== 0) {
      player.mesh.position.x += dx * speedMultiplier;
      player.mesh.position.z += dz * speedMultiplier;
      player.mesh.rotation.y = Math.atan2(dx, dz);
    }

    const inWater = map.checkWaterAt(player.mesh.position.x, player.mesh.position.z);
    player.mesh.position.y = inWater ? -0.7 : (keys['Space'] ? 1.5 : 0);
    targetPos = player.mesh.position;

    const nearV = vehicleMgr.getNearest(targetPos);
    const inBld = map.checkBuildingAt(targetPos.x, targetPos.z);

    if (nearV) {
      promptEl.style.display = 'block';
      promptEl.textContent = `[E] ${nearV.type}-এ উঠুন`;
    } else if (inBld) {
      promptEl.style.display = 'block';
      promptEl.textContent = `দরজা: ${inBld.name} [F]`;
    } else if (inWater) {
      promptEl.style.display = 'block';
      promptEl.textContent = `সাঁতার: ${inWater.name}`;
    } else {
      promptEl.style.display = 'none';
    }
  }

  // Follow Camera
  camera.position.lerp(new THREE.Vector3(targetPos.x, targetPos.y + 14, targetPos.z + 20), 0.1);
  camera.lookAt(targetPos);

  statusEl.textContent = `X ${Math.round(targetPos.x)}, Z ${Math.round(targetPos.z)} | সময়: ${String(dayNight.hour).padStart(2, '0')}:০০`;
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
