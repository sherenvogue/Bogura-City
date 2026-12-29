import * as THREE from 'three';
import { BoguraMap } from './map/map.js';
import { Player } from './character/player.js';
import { VehicleManager } from './vehicles/vehicleManager.js';
import { DayNight } from './environment/dayNight.js';
import { SherenVogueShop } from './shop/sherenvogueShop.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1500);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const map = new BoguraMap(scene);
const player = new Player(scene);
const vehicles = new VehicleManager(scene);
const dayNight = new DayNight(scene);
const shop = new SherenVogueShop(scene, 28, 48);

const keys = {};
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;

  if (e.code === 'KeyE') {
    if (player.inVehicle) {
      player.inVehicle = null;
      player.mesh.visible = true;
    } else {
      const near = vehicles.getNearest(player.mesh.position);
      if (near) {
        player.inVehicle = near;
        player.mesh.visible = false;
      }
    }
  }

  if (e.code === 'KeyO') {
    const outfit = player.switchOutfit();
    showToast(`রাফির নতুন ড্রেস: ${outfit.toUpperCase()}`);
  }

  if (e.code === 'KeyR') {
    const weather = dayNight.toggleWeather();
    showToast(`আবহাওয়া: ${weather.toUpperCase()}`);
  }

  if (e.code === 'KeyT') {
    dayNight.advanceHour(3);
    showToast(`সময়: ${dayNight.hour}:00`);
  }

  if (e.code === 'KeyB') {
    toggleShopUI();
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// HUD ও SherenVogue Luxury Shop UI
let activeCharTab = 'rafi';
let shopOpen = false;

const hud = document.createElement('div');
hud.style.cssText = 'position:fixed;top:12px;left:12px;color:#ffd700;background:rgba(0,0,0,0.72);padding:10px 14px;border:1px solid #d4af37;border-radius:10px;font-family:sans-serif;font-size:13px;z-index:20;';
hud.innerHTML = '<b>BOGURA CITY</b><br>WASD: হাঁটা/গাড়ি | E: গাড়ি | O: ড্রেস | R: ঝড়-বৃষ্টি | T: সময় | B: SherenVogue শপ';
document.body.appendChild(hud);

const toast = document.createElement('div');
toast.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#000;color:#ffd700;border:1px solid #d4af37;padding:8px 18px;border-radius:20px;font-family:sans-serif;font-size:14px;display:none;z-index:30;';
document.body.appendChild(toast);

function showToast(msg) {
  toast.textContent = msg;
  toast.style.display = 'block';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.display = 'none'; }, 2200);
}

const shopPanel = document.createElement('div');
shopPanel.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:92%;max-width:440px;max-height:80vh;overflow-y:auto;background:#09090b;color:#f8fafc;border:2px solid #d4af37;border-radius:14px;padding:16px;font-family:sans-serif;display:none;z-index:50;box-shadow:0 0 30px rgba(212,175,55,0.35);';
document.body.appendChild(shopPanel);

function renderShop() {
  const items = shop.getCatalogFor(activeCharTab);
  const tabBtn = (key, label) =>
    `<button data-tab="${key}" style="flex:1;padding:8px;border:1px solid #d4af37;border-radius:8px;background:${activeCharTab === key ? '#d4af37' : '#18181b'};color:${activeCharTab === key ? '#000' : '#ffd700'};font-weight:bold;cursor:pointer;">${label}</button>`;

  shopPanel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <h3 style="margin:0;color:#ffd700;">SHERENVOGUE LUXURY</h3>
      <button id="sv-close" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:5px 10px;cursor:pointer;">X</button>
    </div>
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
          <button data-buy="${item.id}" data-name="${item.name}" style="background:#d4af37;color:#000;border:none;border-radius:6px;padding:6px 12px;font-weight:bold;cursor:pointer;">Buy</button>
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
      const name = btn.dataset.name;
      if (activeCharTab === 'rafi') {
        shop.buyOutfitForRafi(player, id);
      }
      showToast(`${activeCharTab.toUpperCase()} কিনেছে: ${name}`);
    };
  });
}

function toggleShopUI() {
  shopOpen = !shopOpen;
  shopPanel.style.display = shopOpen ? 'block' : 'none';
  if (shopOpen) renderShop();
}

function animate() {
  requestAnimationFrame(animate);

  let targetPos;
  if (player.inVehicle) {
    vehicles.drive(player.inVehicle, keys);
    targetPos = player.inVehicle.mesh.position;
    player.mesh.position.copy(targetPos);
  } else {
    player.update(keys, map);
    targetPos = player.mesh.position;
  }

  dayNight.update(targetPos);

  camera.position.lerp(new THREE.Vector3(targetPos.x, targetPos.y + 10, targetPos.z + 18), 0.1);
  camera.lookAt(targetPos.x, targetPos.y + 2, targetPos.z);

  renderer.render(scene, camera);
}

animate();
