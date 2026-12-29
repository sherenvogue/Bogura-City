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

const SAVE_KEY = 'bogura_city_sv_save_v1';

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
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

const map = new BoguraMap(scene);
const player = new Player(scene);
const vehicles = new VehicleManager(scene);
const dayNight = new DayNight(scene);
const shop = new SherenVogueShop(scene, 28, 48);
const sound = new SoundManager();

const input = new InputManager();
const joystick = new Joystick(hudRoot, input);
const touchCamera = new TouchCamera(canvas, input);
const thirdPersonCam = new ThirdPersonCamera(camera, input, {
  distance: 9,
  pitch: 0.34,
  followSmoothing: 10
});

const keys = {};
const moveForwardVec = new THREE.Vector3();
const moveRightVec = new THREE.Vector3();
const desiredMove = new THREE.Vector3();
const colliders = Array.isArray(map?.colliders) ? map.colliders : [];

const saved = (() => {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
  } catch {
    return null;
  }
})();

let money = typeof saved?.money === 'number' ? saved.money : 50000;
let missionStage = typeof saved?.missionStage === 'number' ? saved.missionStage : 0;
let wantedLevel = typeof saved?.wantedLevel === 'number' ? saved.wantedLevel : 0;
let voiceEnabled = saved?.voiceEnabled ?? true;
let cameraShake = 0;
let lastSpokenStage = -1;

const missions = [
  { text: 'চ্যাপ্টার ১: সাতমাথায় মোমোর সাথে দেখা করো', x: 16, z: -24, radius: 16, reward: 25000, voice: 'সাতমাথায় মোমো অপেক্ষা করছে।' },
  { text: 'চ্যাপ্টার ২: শেরেনভোগ শপে লুক আপডেট করো', x: 28, z: 48, radius: 16, reward: 30000, voice: 'শেরেনভোগ শপে গিয়ে নতুন লুক নাও।' },
  { text: 'চ্যাপ্টার ৩: গাড়িতে উঠে মম ইন পার্কে যাও', x: 0, z: -140, radius: 18, reward: 45000, voice: 'মম ইন পার্কে চলো, সাবধানে ড্রাইভ করো।' },
  { text: 'চ্যাপ্টার ৪: করতোয়া নদীর ধারে পৌঁছাও', x: -95, z: -40, radius: 18, reward: 40000, voice: 'করতোয়া নদীর ধারে পৌঁছে যাও।' },
  { text: 'চ্যাপ্টার ৫: রাজা বাজারে সাপ্লাই পিকআপ করো', x: 95, z: 18, radius: 18, reward: 55000, voice: 'রাজা বাজারে সাপ্লাই পয়েন্টে যাও।' },
  { text: 'চ্যাপ্টার ৬: স্টেশন রোডে গোপন মিটিংয়ে যাও', x: -75, z: 95, radius: 18, reward: 65000, voice: 'স্টেশন রোডে কবিরের লোকজন আছে।' },
  { text: 'চ্যাপ্টার ৭: বড়গোলা চেকপয়েন্ট ক্লিয়ার করো', x: 120, z: -110, radius: 18, reward: 80000, voice: 'বড়গোলা জোন ক্লিয়ার করো।' },
  { text: 'চ্যাপ্টার ৮: শেরপুর রোডে হাই-স্পিড ড্রাইভ করো', x: -18, z: 175, radius: 18, reward: 95000, voice: 'শেরপুর রোড ধরে দ্রুত এগিয়ে যাও।' },
  { text: 'চ্যাপ্টার ৯: মহাস্থানগড়ে কবিরকে পরাজিত করো', x: -40, z: -230, radius: 18, reward: 500000, voice: 'মহাস্থানগড়ে কবির সামনে, ফাইট বাটন চাপো!' },
  { text: 'চ্যাপ্টার ১০: ভাটকান্দি OUR HOUSE-এ ফিরে যাও', x: 0, z: 26, radius: 15, reward: 250000, voice: 'মিশন শেষের পথে, ভাটকান্দি OUR HOUSE-এ ফেরো।' }
];

function saveProgress() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ money, missionStage, wantedLevel, voiceEnabled }));
  } catch {}
}

function speakBangla(text) {
  if (!voiceEnabled || !('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'bn-BD';
    utter.rate = 1.02;
    speechSynthesis.speak(utter);
  } catch {}
}

function syncLegacyKeysFromInput() {
  const { x, y, sprint } = input.getCombinedMove();
  keys.KeyW = y > 0.2;
  keys.KeyS = y < -0.2;
  keys.KeyA = x < -0.2;
  keys.KeyD = x > 0.2;
  keys.ShiftLeft = sprint;
}

const unlockAudio = () => sound.unlock();
window.addEventListener('pointerdown', unlockAudio, { once: true });
window.addEventListener('keydown', unlockAudio, { once: true });

function getNearestVehicle() {
  if (!player?.mesh) return null;
  if (typeof vehicles?.getNearest === 'function') return vehicles.getNearest(player.mesh.position);
  if (Array.isArray(vehicles?.list)) {
    return vehicles.list.find((v) => v?.mesh?.position?.distanceTo(player.mesh.position) < 7.5) || null;
  }
  return null;
}

function getNearestShopDistance() {
  if (!player?.mesh) return Infinity;
  if (shop?.position?.distanceTo) return player.mesh.position.distanceTo(shop.position);
  if (typeof shop?.x === 'number' && typeof shop?.z === 'number') {
    return Math.hypot(player.mesh.position.x - shop.x, player.mesh.position.z - shop.z);
  }
  return Infinity;
}

function getZoneName(pos) {
  if (!pos) return 'বগুড়া';
  const distSatmatha = Math.hypot(pos.x, pos.z);
  if (distSatmatha < 26) return 'সাতমাথা';
  if (pos.x < -78) return 'করতোয়া পাড়';
  if (pos.z < -190) return 'মহাস্থানগড়';
  if (pos.z < -115) return 'মম ইন পার্ক';
  if (pos.z > 15 && pos.z < 42 && Math.abs(pos.x) < 25) return 'ভাটকান্দি';
  return 'বগুড়া সিটি';
}

function toggleVehicle() {
  if (player.inVehicle) {
    const exitPos = player.inVehicle.mesh.position.clone().add(new THREE.Vector3(3.2, 0, 0));
    player.mesh.position.copy(exitPos);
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
      speakBangla(`${near.type || 'গাড়ি'} চলছে।`);
      showToast(`ড্রাইভিং: ${near.type || 'গাড়ি'}`);
    } else {
      showToast('কাছে কোনো গাড়ি বা CNG নেই');
    }
  }
}

function triggerFight() {
  sound.unlock();
  sound.playPunch();
  if (typeof player.triggerPunch === 'function') player.triggerPunch();
  cameraShake = 0.22;

  const kabirPos = player?.kabirMesh?.position;
  const distKabir = kabirPos ? player.mesh.position.distanceTo(kabirPos) : Infinity;
  if (distKabir < 8.5) {
    money += 500000;
    wantedLevel = Math.min(5, wantedLevel + 1);
    missionStage = Math.min(missionStage + 1, missions.length - 1);
    saveProgress();
    updateHUD();
    speakBangla('কবিরকে পরাজিত করেছো! বোনাস পেয়েছো।');
    showToast('কবিরকে পরাজিত করেছো! +৳500,000 বোনাস');
  } else {
    showToast('ফাইট / পাঞ্চ!');
  }
}

function handleAction(code) {
  sound.unlock();
  if (code === 'KeyE') toggleVehicle();
  if (code === 'KeyF') triggerFight();
  if (code === 'KeyH') {
    sound.playHorn();
    cameraShake = 0.06;
  }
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
    updateHUD();
    showToast(`সময়: ${dayNight.hour}:00`);
  }
  if (code === 'KeyB') toggleShopUI();
  if (code === 'KeyV') {
    voiceEnabled = !voiceEnabled;
    saveProgress();
    showToast(voiceEnabled ? 'বাংলা ভয়েস চালু' : 'বাংলা ভয়েস বন্ধ');
  }
  if (code === 'KeyM') {
    missionStage = (missionStage + 1) % missions.length;
    saveProgress();
    updateHUD();
    showToast(`মিশন: ${missions[missionStage].text}`);
  }
}

const onAction = ({ code }) => handleAction(code);
input.on('action', onAction);

const onResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
};
window.addEventListener('resize', onResize);

// GTA-স্টাইল মিনিমাল HUD (টাকা, ওয়ান্টেড স্টার, GPS দূরত্ব, মিশন)
const hud = document.createElement('div');
hud.style.cssText = 'position:fixed;top:calc(var(--safe-top,0px) + 10px);left:calc(var(--safe-left,0px) + 10px);color:#ffd700;background:rgba(9,9,11,0.78);padding:8px 12px;border:1px solid rgba(212,175,55,0.75);border-radius:10px;font-size:12px;z-index:20;max-width:290px;line-height:1.45;pointer-events:none;';
hudRoot.appendChild(hud);

let currentTargetPos = player?.mesh?.position?.clone() || new THREE.Vector3();

function updateHUD(distMeters = null) {
  const m = missions[missionStage] || missions[0];
  const stars = '★'.repeat(wantedLevel) + '☆'.repeat(Math.max(0, 5 - wantedLevel));
  const distText = typeof distMeters === 'number' ? ` · ${Math.round(distMeters)}m` : '';
  const zone = getZoneName(currentTargetPos);

  hud.innerHTML = `
    <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
      <span style="font-size:12px;font-weight:800;color:#fff;">BOGURA CITY · ${zone}</span>
      <span style="color:#facc15;font-size:11px;letter-spacing:1px;">${stars}</span>
    </div>
    <div>💰 ৳${money.toLocaleString()} · 🕒 ${dayNight.hour ?? 10}:00${distText}</div>
    <div style="color:#fde68a;">🎯 ${m.text}</div>
  `;
}
updateHUD();

// কনটেক্সট-ভিত্তিক অটো বাটন (শুধু প্রয়োজনীয় বাটন দেখাবে)
const contextBar = document.createElement('div');
contextBar.style.cssText = 'position:fixed;right:calc(var(--safe-right,0px) + 16px);bottom:calc(var(--safe-bottom,0px) + 28px);display:flex;flex-direction:column;gap:8px;z-index:25;pointer-events:auto;';
hudRoot.appendChild(contextBar);

function setContextActions(actions) {
  const signature = actions.map((a) => a.code).join('|');
  if (contextBar.dataset.signature === signature) return;
  contextBar.dataset.signature = signature;
  contextBar.innerHTML = '';

  actions.forEach(({ code, label }) => {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.style.cssText = 'background:rgba(9,9,11,0.88);color:#ffd700;border:1px solid #d4af37;border-radius:999px;padding:10px 14px;font-size:12px;font-weight:700;touch-action:none;';
    btn.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      handleAction(code);
    });
    contextBar.appendChild(btn);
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
  if (typeof map?.checkWaterAt === 'function' && map.checkWaterAt(targetPos.x, targetPos.z)) {
    actions.push({ code: 'KeyV', label: voiceEnabled ? '🔊 ভয়েস অন' : '🔇 ভয়েস অফ' });
  }
  actions.push({ code: 'KeyO', label: '👔 ড্রেস' });
  setContextActions(actions);
}

// Toast নোটিফিকেশন
const toast = document.createElement('div');
toast.style.cssText = 'position:fixed;bottom:calc(var(--safe-bottom,0px) + 124px);left:50%;transform:translateX(-50%);background:rgba(9,9,11,0.94);color:#ffd700;border:1px solid #d4af37;padding:7px 16px;border-radius:999px;font-size:12px;display:none;z-index:30;text-align:center;pointer-events:none;';
hudRoot.appendChild(toast);

function showToast(msg) {
  toast.textContent = msg;
  toast.style.display = 'block';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.display = 'none'; }, 2200);
}

// SherenVogue Luxury Shop UI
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
      ${items.map((item) => `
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
  shopPanel.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.onclick = () => {
      activeCharTab = btn.dataset.tab;
      renderShop();
    };
  });
  shopPanel.querySelectorAll('[data-buy]').forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.buy;
      const price = Number(btn.dataset.price);
      const name = btn.dataset.name;

      if (money < price) {
        showToast('পর্যাপ্ত টাকা নেই! মিশন করে টাকা আয় করো');
        return;
      }

      money -= price;
      saveProgress();
      updateHUD();
      if (activeCharTab === 'rafi' && typeof shop.buyOutfitForRafi === 'function') {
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

function checkMissionProgress(pos) {
  const m = missions[missionStage];
  if (!m) return;

  if (lastSpokenStage !== missionStage) {
    lastSpokenStage = missionStage;
    speakBangla(m.voice);
  }

  const dist = Math.hypot(pos.x - m.x, pos.z - m.z);
  updateHUD(dist);

  if (dist <= m.radius && missionStage < missions.length - 1) {
    money += m.reward;
    missionStage += 1;
    saveProgress();
    updateHUD();
    speakBangla(`মিশন সম্পন্ন! ${m.reward} টাকা বোনাস।`);
    showToast(`মিশন সম্পন্ন! +৳${m.reward.toLocaleString()}`);
  }
}

let lastTime = performance.now();
let rafId = 0;
let wantedDecayTimer = 0;

function animate(now) {
  rafId = requestAnimationFrame(animate);
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  syncLegacyKeysFromInput();

  let targetPos;
  let desiredFov = 65;

  if (player.inVehicle) {
    vehicles.drive(player.inVehicle, keys);
    targetPos = player.inVehicle.mesh.position;
    player.mesh.position.copy(targetPos);
    const spd = Math.abs(player.inVehicle.speed || 0);
    desiredFov = Math.min(78, 65 + spd * 0.45);
    sound.updateEngine(true, spd);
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
      desiredFov = sprint ? 71 : 65;
      player.mesh.position.addScaledVector(desiredMove, speed * dt);
      player.mesh.rotation.y = Math.atan2(desiredMove.x, desiredMove.z);
    }

    if (typeof player.update === 'function') {
      player.update(keys, map, dt);
    }

    targetPos = player.mesh.position;
    sound.updateEngine(false, 0);
    thirdPersonCam.setModeDistance('foot');

    const nearPark = targetPos.z < -120 && targetPos.z > -170;
    if (nearPark) sound.startRomanticMusic();
    else sound.stopMusic();
  }

  currentTargetPos.copy(targetPos);
  camera.fov = THREE.MathUtils.lerp(camera.fov, desiredFov, 1 - Math.exp(-6 * dt));
  camera.updateProjectionMatrix();

  if (wantedLevel > 0) {
    wantedDecayTimer += dt;
    if (wantedDecayTimer > 28) {
      wantedDecayTimer = 0;
      wantedLevel = Math.max(0, wantedLevel - 1);
      saveProgress();
    }
  }

  dayNight.update(targetPos);
  checkMissionProgress(targetPos);
  updateContextButtons(targetPos);
  thirdPersonCam.update(dt, targetPos, colliders);

  if (cameraShake > 0.001) {
    camera.position.x += (Math.random() - 0.5) * cameraShake;
    camera.position.y += (Math.random() - 0.5) * cameraShake;
    cameraShake = Math.max(0, cameraShake - dt * 0.9);
  }

  renderer.render(scene, camera);
}

window.addEventListener('pagehide', () => {
  saveProgress();
  cancelAnimationFrame(rafId);
  window.removeEventListener('resize', onResize);
  input.off?.('action', onAction);
  joystick.dispose?.();
  touchCamera.dispose?.();
  input.dispose?.();
}, { once: true });

rafId = requestAnimationFrame(animate);
