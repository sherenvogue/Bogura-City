import * as THREE from 'three';
import { BoguraMap } from './map/map.js';
import { Player } from './character/player.js';
import { VehicleManager } from './vehicles/vehicleManager.js';
import { DayNight } from './environment/dayNight.js';
import { SherenVogueShop } from './shop/sherenvogueShop.js';
import { SoundManager } from './audio/soundManager.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1500);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// গেম মডিউলগুলো লোড করা
const map = new BoguraMap(scene);
const player = new Player(scene);
const vehicles = new VehicleManager(scene);
const dayNight = new DayNight(scene);
const shop = new SherenVogueShop(scene, 28, 48);
const sound = new SoundManager();

// অডিও আনলক (প্রথম ক্লিক বা কি-প্রেসে)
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

const keys = {};

function toggleVehicle() {
  if (player.inVehicle) {
    player.inVehicle = null;
    player.mesh.visible = true;
    sound.updateEngine(false, 0);
    sound.stopMusic();
    showToast('গাড়ি থেকে নেমেছো');
  } else {
    const near = vehicles.getNearest(player.mesh.position);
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
  const distKabir = player.mesh.position.distanceTo(player.kabirMesh.position);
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

window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  handleAction(e.code);
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// HUD (বাম পাশের টপ প্যানেল)
const hud = document.createElement('div');
hud.style.cssText = 'position:fixed;top:12px;left:12px;color:#ffd700;background:rgba(0,0,0,0.78);padding:10px 14px;border:1px solid #d4af37;border-radius:10px;font-family:sans-serif;font-size:12px;z-index:20;max-width:290px;line-height:1.5;';
document.body.appendChild(hud);

function updateHUD() {
  hud.innerHTML = `
    <div style="font-size:14px;font-weight:bold;color:#fff;">BOGURA CITY 3D</div>
    <div>💰 টাকা: <b style="color:#4ade80;">৳${money.toLocaleString()}</b></div>
    <div>🎯 ${missions[missionStage]}</div>
    <div style="font-size:11px;color:#cbd5e1;margin-top:4px;">WASD: হাঁটা/গাড়ি | E: গাড়ি | F: ফাইট | H: হর্ন | O: ড্রেস | R: ঝড় | T: সময় | B: শপ | M: মিশন</div>
  `;
}
updateHUD();

// মোবাইল ও কুইক অ্যাকশন বাটন (নিচে ডান পাশে)
const btnBar = document.createElement('div');
btnBar.style.cssText = 'position:fixed;bottom:14px;right:14px;display:flex;flex-wrap:wrap;gap:6px;max-width:220px;justify-content:flex-end;z-index:25;';
[
  { code: 'KeyE', label: '🚗 গাড়ি' },
  { code: 'KeyF', label: '🥊 ফাইট' },
  { code: 'KeyH', label: '📢 হর্ন' },
  { code: 'KeyO', label: '👔 ড্রেস' },
  { code: 'KeyR', label: '⛈️ ঝড়' },
  { code: 'KeyB', label: '🛍️ শপ' }
].forEach(b => {
  const el = document.createElement('button');
  el.textContent = b.label;
  el.style.cssText = 'background:rgba(9,9,11,0.85);color:#ffd700;border:1px solid #d4af37;border-radius:8px;padding:7px 10px;font-size:12px;font-weight:bold;cursor:pointer;';
  el.onclick = () => handleAction(b.code);
  btnBar.appendChild(el);
});
document.body.appendChild(btnBar);

// Toast নোটিফিকেশন
const toast = document.createElement('div');
toast.style.cssText = 'position:fixed;bottom:76px;left:50%;transform:translateX(-50%);background:#000;color:#ffd700;border:1px solid #d4af37;padding:8px 18px;border-radius:20px;font-family:sans-serif;font-size:13px;display:none;z-index:30;text-align:center;';
document.body.appendChild(toast);

function showToast(msg) {
  toast.textContent = msg;
  toast.style.display = 'block';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.display = 'none'; }, 2400);
}

// SherenVogue Luxury Shop UI
let activeCharTab = 'rafi';
let shopOpen = false;

const shopPanel = document.createElement('div');
shopPanel.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:92%;max-width:440px;max-height:80vh;overflow-y:auto;background:#09090b;color:#f8fafc;border:2px solid #d4af37;border-radius:14px;padding:16px;font-family:sans-serif;display:none;z-index:50;box-shadow:0 0 30px rgba(212,175,55,0.35);';
document.body.appendChild(shopPanel);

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

// মেইন গেম লুপ
function animate() {
  requestAnimationFrame(animate);

  let targetPos;
  if (player.inVehicle) {
    vehicles.drive(player.inVehicle, keys);
    targetPos = player.inVehicle.mesh.position;
    player.mesh.position.copy(targetPos);
    sound.updateEngine(true, player.inVehicle.speed);
    sound.startCarRadio();
  } else {
    player.update(keys, map);
    targetPos = player.mesh.position;
    sound.updateEngine(false, 0);

    // মোমোর সাথে পার্কে গেলে রোমান্টিক মিউজিক
    const nearPark = targetPos.z < -260 && targetPos.z > -350;
    if (nearPark) sound.startRomanticMusic();
    else sound.stopMusic();
  }

  dayNight.update(targetPos);

  camera.position.lerp(new THREE.Vector3(targetPos.x, targetPos.y + 10, targetPos.z + 18), 0.1);
  camera.lookAt(targetPos.x, targetPos.y + 2, targetPos.z);

  renderer.render(scene, camera);
}

animate();
