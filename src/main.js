import * as THREE from 'three';
import { BoguraMap } from './map/map.js';
import { Player } from './character/player.js';
import { VehicleManager } from './vehicles/vehicleManager.js';
import { DayNight } from './environment/dayNight.js';
import { SherenVogueShop } from './shop/sherenvogueShop.js';
import { SoundManager } from './audio/soundManager.js';
import { InputManager } from './controls/InputManager.js';
import { Joystick } from './controls/Joystick.js';
import { TouchCamera } from './controls/TouchCamera.js';
import { ThirdPersonCamera } from './camera/ThirdPersonCamera.js';

const canvas = document.getElementById('game-canvas') || (() => {
  const el = document.createElement('canvas');
  el.id = 'game-canvas';
  document.body.appendChild(el);
  return el;
})();

const hudRoot = document.getElementById('hud-root') || (() => {
  const el = document.createElement('div');
  el.id = 'hud-root';
  document.body.appendChild(el);
  return el;
})();

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1500);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

// গেম মডিউলগুলো লোড করা (তোমার আগের কাঠামো অক্ষত)
const map = new BoguraMap(scene);
const player = new Player(scene);
const vehicles = new VehicleManager(scene);
const dayNight = new DayNight(scene);
const shop = new SherenVogueShop(scene, 28, 48);
const sound = new SoundManager();

// নতুন মোবাইল/থার্ড-পার্সন কন্ট্রোল (পুরনো ডুপ্লিকেট HUD ও btnBar বাদ)
const input = new InputManager();
const joystick = new Joystick(hudRoot, input);
const touchCamera = new TouchCamera(canvas, input);
const thirdPersonCam = new ThirdPersonCamera(camera, input, {
  distance: 9,
  pitch: 0.34,
  followSmoothing: 10
});

// তোমার আগের player.update(keys, map) ও vehicles.drive(..., keys) এর সাথে ব্রিজ
const keys = {};
const moveForwardVec = new THREE.Vector3();
const moveRightVec = new THREE.Vector3();
const desiredMove = new THREE.Vector3();
const colliders = Array.isArray(map?.colliders) ? map.colliders : [];

function syncLegacyKeysFromInput() {
  const { x, y, sprint } = input.getCombinedMove();
  keys.KeyW = y > 0.2;
  keys.KeyS = y < -0.2;
  keys.KeyA = x < -0.2;
  keys.KeyD = x > 0.2;
  keys.ShiftLeft = sprint;
}

// অডিও আনলক
window.addEventListener('pointerdown', () => sound.unlock(), { once: true });
window.addEventListener('keydown', () => sound.unlock(), { once: true });

// গেম স্টেট (টাকা ও মিশন)
let money = 50000;
let missionStage = 0;
const missions = [
  'চ্যাপ্টার ১: মোমোর সাথে মম ইন পার্কে যাও',
  'চ্যাপ্টার ২: সাতমাথা ব্যাংক হাইস্ট শুরু করো (ব্ল্যাক কারে ওঠো)',
  'চ্যাপ্টার ৩: ভাটকান্দি OUR HOUSE-এ ফিরে যাও',
  'চ্যাপ্টার ৪: মহাস্থানগড়ে কবিরকে পরাজিত করো (F চাপো)'
];

function getNearestVehicle() {
  if (!player?.mesh) return null;
  return vehicles?.getNearest ? vehicles.getNearest(player.mesh.position) : null;
}

function getNearestShopDistance() {
  if (!player?.mesh || !shop?.position) return Infinity;
  return player.mesh.position.distanceTo(shop.position);
}

function toggleVehicle() {
  if (player.inVehicle) {
    player.inVehicle = null;
    player.mesh.visible = true;
    sound.updateEngine(false, 0);
    sound.stopMusic();
    showToast('গাড়ি থেকে নেমেছো');
  } else {
    const near = getNearestVehicle();
    if (near) {
      player.inVehicle = near;
      player.mesh.visible = false;
      showToast(`ড্রাইভিং: ${near.type}`);
    } else {
      showToast('কাছে কোনো গাড়ি বা CNG নেই');
    }
  }
}

function triggerFight() {
  sound.unlock();
  sound.playPunch();
  const kabirPos = player?.kabirMesh?.position;
  const distKabir = kabirPos ? player.mesh.position.distanceTo(kabirPos) : Infinity;
  if (distKabir < 8) {
    money += 500000;
    missionStage = Math.min(missionStage + 1, missions.length - 1);
    updateHUD();
    showToast('কবিরকে পরাজিত করেছো! +৳500,000 বোনাস');
  } else {
    showToast('ফাইট / পাঞ্চ!');
  }
}

function handleAction(code) {
  sound.unlock();
  if (code === 'KeyE') toggleVehicle();
  if (code === 'KeyF') triggerFight();
  if (code === 'KeyH') sound.playHorn();
  if (code === 'KeyO') {
    const outfit = player.switchOutfit();
    showToast(`রাফির নতুন ড্রেস: ${outfit.toUpperCase()}`);
  }
  if (code === 'KeyR') {
    const weather = dayNight.toggleWeather();
    if (weather === 'storm') sound.playThunder();
    showToast(`আবহাওয়া: ${weather.toUpperCase()}`);
  }
  if (code === 'KeyT') {
    dayNight.advanceHour(3);
    showToast(`সময়: ${dayNight.hour}:00`);
  }
  if (code === 'KeyB') toggleShopUI();
  if (code === 'KeyM') {
    missionStage = (missionStage + 1) % missions.length;
    updateHUD();
    showToast(`মিশন: ${missions[missionStage]}`);
  }
}

input.on('action', ({ code }) => handleAction(code));

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ক্লিন মিনিমাল HUD (বাম ওপরে)
const hud = document.createElement('div');
hud.style.cssText = 'position:fixed;top:calc(var(--safe-top,0px) + 10px);left:calc(var(--safe-left,0px) + 10px);color:#ffd700;background:rgba(9,9,11,0.72);padding:8px 12px;border:1px solid rgba(212,175,55,0.7);border-radius:10px;font-size:12px;z-index:20;max-width:260px;line-height:1.45;pointer-events:none;';
hudRoot.appendChild(hud);

function updateHUD() {
  hud.innerHTML = `
    <div style="font-size:13px;font-weight:700;color:#fff;">BOGURA CITY · SHERENVOGUE</div>
    <div>💰 ৳${money.toLocaleString()} · 🕒 ${dayNight.hour ?? 10}:00</div>
    <div style="color:#e2e8f0;">🎯 ${missions[missionStage]}</div>
  `;
}
updateHUD();

// কনটেক্সট-ভিত্তিক অটো বাটন (শুধু কাছের কাজের বাটন দেখাবে)
const contextBar = document.createElement('div');
contextBar.style.cssText = 'position:fixed;right:calc(var(--safe-right,0px) + 16px);bottom:calc(var(--safe-bottom,0px) + 28px);display:flex;flex-direction:column;gap:8px;z-index:25;pointer-events:auto;';
hudRoot.appendChild(contextBar);

const contextButtons = new Map();
function setContextActions(actions) {
  const keysWanted = actions.map(a => a.code).join('|');
  if (contextBar.dataset.signature === keysWanted) return;
  contextBar.dataset.signature = keysWanted;
  contextBar.innerHTML = '';
  contextButtons.clear();

  actions.forEach(({ code, label }) => {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.style.cssText = 'background:rgba(9,9,11,0.82);color:#ffd700;border:1px solid #d4af37;border-radius:999px;padding:10px 14px;font-size:12px;font-weight:700;touch-action:none;';
    btn.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      handleAction(code);
    });
    contextBar.appendChild(btn);
    contextButtons.set(code, btn);
  });
}

function updateContextButtons(targetPos) {
  if (player.inVehicle) {
    setContextActions([
      { code: 'KeyE', label: '🚗 নামো' },
      { code: 'KeyH', label: '📢 হর্ন' },
      { code: 'KeyR', label: '⛈️ আবহাওয়া' }
    ]);
    return;
  }

  const actions = [];
  if (getNearestVehicle()) actions.push({ code: 'KeyE', label: '🚗 গাড়িতে ওঠো' });
  if (getNearestShopDistance() < 12) actions.push({ code: 'KeyB', label: '🛍️ শপ' });
  if (player?.kabirMesh && targetPos.distanceTo(player.kabirMesh.position) < 9) {
    actions.push({ code: 'KeyF', label: '🥊 ফাইট' });
  }
  actions.push({ code: 'KeyO', label: '👔 ড্রেস' });
  setContextActions(actions);
}

// Toast নোটিফিকেশন
const toast = document.createElement('div');
toast.style.cssText = 'position:fixed;bottom:calc(var(--safe-bottom,0px) + 124px);left:50%;transform:translateX(-50%);background:rgba(9,9,11,0.92);color:#ffd700;border:1px solid #d4af37;padding:7px 16px;border-radius:999px;font-size:12px;display:none;z-index:30;text-align:center;pointer-events:none;';
hudRoot.appendChild(toast);

function showToast(msg) {
  toast.textContent = msg;
  toast.style.display = 'block';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.display = 'none'; }, 2200);
}

// SherenVogue Luxury Shop UI (আগের মতোই সচল)
let activeCharTab = 'rafi';
let shopOpen = false;

const shopPanel = document.createElement('div');
shopPanel.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:92%;max-width:440px;max-height:80vh;overflow-y:auto;background:#09090b;color:#f8fafc;border:2px solid #d4af37;border-radius:14px;padding:16px;display:none;z-index:50;pointer-events:auto;box-shadow:0 0 30px rgba(212,175,55,0.35);';
hudRoot.appendChild(shopPanel);

function renderShop() {
  const items = shop.getCatalogFor(activeCharTab);
  const tabBtn = (key, label) =>
    `<button data-tab="${key}" style="flex:1;padding:8px;border:1px solid #d4af37;border-radius:8px;background:${activeCharTab === key ? '#d4af37' : '#18181b'};color:${activeCharTab === key ? '#000' : '#ffd700'};font-weight:bold;cursor:pointer;">${label}</button>`;

  shopPanel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <h3 style="margin:0;color:#ffd700;">SHERENVOGUE LUXURY</h3>
      <button id="sv-close" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:5px 10px;cursor:pointer;">X</button>
    </div>
    <div style="font-size:12px;color:#4ade80;margin-bottom:10px;">তোমার ব্যালেন্স: ৳${money.toLocaleString()}</div>
    <div style="display:flex;gap:8px;margin-bottom:14px;">
      ${tabBtn('rafi', 'Rafi')}
      ${tabBtn('momo', 'Momo')}
      ${tabBtn('kabir', 'Kabir')}
    </div>
    <div style="display:grid;gap:8px;">
      ${items.map(item => `
        <div style="display:flex;justify-content:space-between;align-items:center;background:#18181b;padding:10px;border:1px solid #27272a;border-radius:8px;">
          <div>
            <div style="font-size:14px;font-weight:bold;color:#facc15;">${item.name}</div>
            <div style="font-size:12px;color:#94a3b8;">${item.category} • ৳${item.price.toLocaleString()}</div>
          </div>
          <button data-buy="${item.id}" data-price="${item.price}" data-name="${item.name}" style="background:#d4af37;color:#000;border:none;border-radius:6px;padding:6px 12px;font-weight:bold;cursor:pointer;">Buy</button>
        </div>
      `).join('')}
    </div>
  `;

  shopPanel.querySelector('#sv-close').onclick = toggleShopUI;
  shopPanel.querySelectorAll('[data-tab]').forEach(btn => {
    btn.onclick = () => {
      activeCharTab = btn.dataset.tab;
      renderShop();
    };
  });
  shopPanel.querySelectorAll('[data-buy]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.buy;
      const price = Number(btn.dataset.price);
      const name = btn.dataset.name;

      if (money < price) {
        showToast('পর্যাপ্ত টাকা নেই! মিশন করে টাকা আয় করো');
        return;
      }

      money -= price;
      updateHUD();
      if (activeCharTab === 'rafi') {
        shop.buyOutfitForRafi(player, id);
      }
      renderShop();
      showToast(`${activeCharTab.toUpperCase()} কিনেছে: ${name}`);
    };
  });
}

function toggleShopUI() {
  shopOpen = !shopOpen;
  shopPanel.style.display = shopOpen ? 'block' : 'none';
  if (shopOpen) renderShop();
}

// একক ডেল্টা-টাইম গেম লুপ
let lastTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  syncLegacyKeysFromInput();

  let targetPos;
  if (player.inVehicle) {
    vehicles.drive(player.inVehicle, keys);
    targetPos = player.inVehicle.mesh.position;
    player.mesh.position.copy(targetPos);
    sound.updateEngine(true, player.inVehicle.speed);
    sound.startCarRadio();
    thirdPersonCam.setModeDistance('vehicle');
  } else {
    const { x, y, sprint } = input.getCombinedMove();
    const yaw = thirdPersonCam.getYaw();

    moveForwardVec.set(-Math.sin(yaw), 0, -Math.cos(yaw));
    moveRightVec.set(Math.cos(yaw), 0, -Math.sin(yaw));
    desiredMove.set(0, 0, 0).addScaledVector(moveForwardVec, y).addScaledVector(moveRightVec, x);

    if (desiredMove.lengthSq() > 0.0001) {
      desiredMove.normalize();
      const speed = sprint ? 9.5 : 5.2;
      player.mesh.position.addScaledVector(desiredMove, speed * dt);
      player.mesh.rotation.y = Math.atan2(desiredMove.x, desiredMove.z);
    }

    if (typeof player.update === 'function') {
      player.update(keys, map);
    }

    targetPos = player.mesh.position;
    sound.updateEngine(false, 0);
    thirdPersonCam.setModeDistance('foot');

    const nearPark = targetPos.z < -260 && targetPos.z > -350;
    if (nearPark) sound.startRomanticMusic();
    else sound.stopMusic();
  }

  dayNight.update(targetPos);
  updateContextButtons(targetPos);
  thirdPersonCam.update(dt, targetPos, colliders);

  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
