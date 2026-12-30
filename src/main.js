import * as THREE from 'three';
import { BoguraMap } from './map/map.js';
import { Player } from './character/player.js';
import { VehicleManager } from './vehicles/vehicleManager.js';
import { TrafficManager } from './vehicles/trafficManager.js';
import { InteriorManager } from './world/interiors.js';
import { DayNight } from './environment/dayNight.js';
import { SherenVogueShop } from './shop/sherenvogueShop.js';
import { SoundManager } from './audio/soundManager.js';
import { InputManager } from './controls/InputManager.js';
import { Joystick } from './controls/Joystick.js';
import { TouchCamera } from './controls/TouchCamera.js';
import { ThirdPersonCamera } from './camera/ThirdPersonCamera.js';

const SAVE_KEY = 'bogura_city_sv_save_v2';

// ==================== DEVICE / ANDROID 10+ PERF DETECT ====================
const ua = navigator.userAgent || '';
const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || window.matchMedia?.('(pointer: coarse)').matches;
const isAndroid = /Android/i.test(ua);
const isLowEndDevice = isAndroid && ((navigator.deviceMemory || 4) <= 4 || (navigator.hardwareConcurrency || 4) <= 6);

// Inject touch-safe GTA 6 UI styling once
const styleTag = document.createElement('style');
styleTag.textContent = `
  html, body {
    margin: 0; padding: 0; width: 100%; height: 100%;
    overflow: hidden; background: #09090b;
    overscroll-behavior: none; -webkit-user-select: none; user-select: none;
    -webkit-tap-highlight-color: transparent;
    font-family: system-ui, "Noto Sans Bengali", "Hind Siliguri", sans-serif;
  }
  #game-canvas { display: block; width: 100vw; height: 100vh; touch-action: none; }
  #hud-root { position: fixed; inset: 0; pointer-events: none; z-index: 15; }
  .sv-btn {
    pointer-events: auto; background: rgba(9,9,11,0.86); color: #ffd700;
    border: 1px solid rgba(212,175,55,0.82); border-radius: 999px;
    font-family: inherit; font-weight: 700; touch-action: none; cursor: pointer;
    box-shadow: 0 3px 12px rgba(0,0,0,0.45);
  }
  .sv-btn:active { transform: scale(0.94); background: rgba(212,175,55,0.28); }
  .sv-icon-btn {
    width: 34px; height: 34px; display: inline-flex; align-items: center;
    justify-content: center; font-size: 14px; padding: 0; border-radius: 10px;
  }
  .sv-pedal {
    width: 58px; height: 58px; border-radius: 16px; font-size: 12px;
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
  }
  .sv-modal {
    position: fixed; top: 50%; left: 50%; transform: translate(-50%,-50%);
    width: min(92vw, 450px); max-height: 82vh; overflow-y: auto;
    background: rgba(9,9,11,0.96); color: #f8fafc;
    border: 1.5px solid #d4af37; border-radius: 16px; padding: 14px;
    box-shadow: 0 12px 42px rgba(0,0,0,0.75), 0 0 28px rgba(212,175,55,0.22);
    z-index: 60; pointer-events: auto; display: none;
  }
  @keyframes svWantedFlash {
    0%, 100% { box-shadow: inset 0 0 42px rgba(239,68,68,0.45); }
    50% { box-shadow: inset 0 0 42px rgba(59,130,246,0.45); }
  }
  .sv-wanted-glow { animation: svWantedFlash 0.9s infinite; }
`;
document.head.appendChild(styleTag);

// ==================== SAVE DATA ====================
const saved = (() => {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY) || localStorage.getItem('bogura_city_sv_save_v1') || 'null');
  } catch {
    return null;
  }
})();

let money = typeof saved?.money === 'number' && Number.isFinite(saved.money) ? saved.money : 50000;
let missionStage = typeof saved?.missionStage === 'number' && Number.isFinite(saved.missionStage)
  ? Math.max(0, Math.min(19, Math.floor(saved.missionStage)))
  : 0;
let storyComplete = Boolean(saved?.storyComplete);
let wantedLevel = typeof saved?.wantedLevel === 'number' && Number.isFinite(saved.wantedLevel)
  ? Math.max(0, Math.min(5, Math.floor(saved.wantedLevel)))
  : 0;
let health = typeof saved?.health === 'number' && Number.isFinite(saved.health)
  ? Math.max(0, Math.min(100, saved.health))
  : 100;
let married = Boolean(saved?.married);
let ownedItems = Array.isArray(saved?.ownedItems) ? saved.ownedItems : [];
let currentOutfit = saved?.currentOutfit || '';
let gfxMode = ['auto', 'low', 'med', 'high'].includes(saved?.gfxMode) ? saved.gfxMode : 'auto';
let lock30 = typeof saved?.lock30 === 'boolean' ? saved.lock30 : isLowEndDevice;
let voiceEnabled = saved?.voiceEnabled ?? true;
let lastBankLootAt = Number(saved?.lastBankLootAt || 0);

// ==================== DOM ROOT & LOADING SCREEN ====================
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

const loader = document.createElement('div');
loader.style.cssText = 'position:fixed;inset:0;background:radial-gradient(circle at top,#1c1917,#09090b 65%);color:#ffd700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;z-index:1000;padding:24px;text-align:center;transition:opacity 0.35s ease;';
loader.innerHTML = `
  <div style="font-size:12px;letter-spacing:4px;color:#d4af37;font-weight:700;">SHERENVOGUE PRESENTS</div>
  <div style="font-size:30px;font-weight:900;letter-spacing:1.5px;color:#fff;text-shadow:0 0 24px rgba(212,175,55,0.5);">BOGURA CITY</div>
  <div style="font-size:12px;color:#fde68a;">ভাটকান্দি • সাতমাথা • করতোয়া • মহাস্থানগড় • ক্যান্টনমেন্ট</div>
  <div style="width:min(78vw,280px);height:6px;background:#27272a;border-radius:999px;overflow:hidden;border:1px solid rgba(212,175,55,0.45);">
    <div id="sv-load-bar" style="width:20%;height:100%;background:linear-gradient(90deg,#d4af37,#fef08a);transition:width 0.25s ease;"></div>
  </div>
  <div id="sv-load-msg" style="font-size:12px;color:#94a3b8;">ম্যাপ লোড হচ্ছে...</div>
  <button id="sv-play-btn" class="sv-btn" style="display:none;padding:12px 34px;font-size:15px;background:#d4af37;color:#09090b;">▶ খেলা শুরু করো</button>
`;
document.body.appendChild(loader);
const setLoadProgress = (pct, msg) => {
  const bar = loader.querySelector('#sv-load-bar');
  const txt = loader.querySelector('#sv-load-msg');
  if (bar) bar.style.width = `${pct}%`;
  if (txt) txt.textContent = msg;
};

// ==================== RENDERER & SCENE ====================
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.15, 520);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: !isLowEndDevice && !isMobile,
  powerPreference: isLowEndDevice ? 'low-power' : 'default',
  stencil: false,
  depth: true,
  preserveDrawingBuffer: false
});
renderer.shadowMap.enabled = false;
if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
  renderer.outputColorSpace = THREE.SRGBColorSpace;
}
if (THREE.ACESFilmicToneMapping !== undefined) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
}

const nativeDpr = Math.min(window.devicePixelRatio || 1, 2);
let activePixelRatio = isLowEndDevice ? 0.85 : (isMobile ? 1.0 : Math.min(nativeDpr, 1.5));

function applyPixelRatio(ratio) {
  const r = THREE.MathUtils.clamp(ratio, 0.65, isMobile ? 1.45 : 1.75);
  if (Math.abs(r - activePixelRatio) < 0.03 && renderer.getPixelRatio() === r) return;
  activePixelRatio = r;
  renderer.setPixelRatio(r);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
}

function applyGraphicsMode() {
  if (gfxMode === 'low') applyPixelRatio(0.75);
  else if (gfxMode === 'med') applyPixelRatio(1.0);
  else if (gfxMode === 'high') applyPixelRatio(Math.min(nativeDpr, isMobile ? 1.35 : 1.6));
  else applyPixelRatio(isLowEndDevice ? 0.85 : (isMobile ? 1.0 : 1.35));
}
applyGraphicsMode();
renderer.setPixelRatio(activePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight, false);

// ==================== CORE WORLD MODULES ====================
setLoadProgress(40, 'বগুড়া শহর ও গ্রাম তৈরি হচ্ছে...');
const map = new BoguraMap(scene);
const player = new Player(scene);
if (player.kabirMesh?.position && player.kabirMesh.position.z < -278) {
  player.kabirMesh.position.set(-40, 0, -230);
}
const vehicles = new VehicleManager(scene);

setLoadProgress(65, 'রাস্তার ট্রাফিক ও ১২টি বাড়ির ভেতর সাজানো হচ্ছে...');
const sound = new SoundManager({ enableSubtitles: true, autoUnlock: true });
if (!voiceEnabled && !sound.voiceMuted) sound.toggleVoiceMute?.();

const traffic = new TrafficManager(scene, {
  onHonk: (kind) => sound.playHorn(kind)
});
const interiors = new InteriorManager(scene);
const dayNight = new DayNight(scene);
const shop = new SherenVogueShop(scene, 28, 48);

// Always spawn cleanly outside Bhatkandy OUR HOUSE
const spawnPos = interiors.getSpawnPosition?.();
if (spawnPos) player.mesh.position.copy(spawnPos);
sound.startVillageAmbience(false);

const input = new InputManager();
const joystick = new Joystick(hudRoot, input);
const touchCamera = new TouchCamera(canvas, input);
const thirdPersonCam = new ThirdPersonCamera(camera, input, {
  distance: 8.6,
  pitch: 0.34,
  followSmoothing: 10
});

// ==================== 20 LINKED MISSIONS (SYNCED WITH soundManager.js) ====================
const MISSIONS = [
  { id: 1, text: 'বগুড়া দই ঘর থেকে খাঁটি সরা দই নাও', x: -22, z: -16, radius: 14, reward: 15000, doorId: 'doi_ghar' },
  { id: 2, text: 'পৌর পার্কে মোমোর সাথে দেখা করো', x: 34, z: -46, radius: 15, reward: 20000 },
  { id: 3, text: 'SherenVogue শপে রয়্যাল স্যুট দেখো', x: 28, z: 48, radius: 14, reward: 25000, doorId: 'sherenvogue_shop', outfitHint: 'royal_suit' },
  { id: 4, text: 'হোটেল নাজ গার্ডেনে ডিনারে যাও', x: 68, z: -32, radius: 16, reward: 30000, doorId: 'naz_garden' },
  { id: 5, text: 'ভাটকান্দিতে কমনা ভাইয়ের কুত্তা মার্কা প্রচারণা', x: -14, z: 42, radius: 18, reward: 35000 },
  { id: 6, text: 'মম ইন পার্ক ও ৫-স্টার হোটেলে বিয়ের প্রস্তাব', x: 0, z: -140, radius: 18, reward: 40000, doorId: 'momo_inn' },
  { id: 7, text: 'কাজী অফিসে শুভ বিবাহ সম্পন্ন করো', x: -42, z: 42, radius: 15, reward: 50000, doorId: 'kazi_office', outfitHint: 'wedding_pack' },
  { id: 8, text: 'করতোয়া নদীতে স্পিডবোট এস্কেপ', x: -95, z: -40, radius: 22, reward: 55000 },
  { id: 9, text: 'মহাস্থানগড়ে পুণ্ড্রনগর ইতিহাস ও সূত্র খোঁজো', x: -40, z: -230, radius: 20, reward: 60000 },
  { id: 10, text: 'বগুড়া ড্যান্স ক্লাবে ইনফরমারের সাথে দেখা করো', x: 82, z: 30, radius: 16, reward: 70000, doorId: 'dance_club', outfitHint: 'club_gold' },
  { id: 11, text: 'স্টেশন রোডে ট্রাকে সরঞ্জাম তোলো', x: -75, z: 95, radius: 18, reward: 75000 },
  { id: 12, text: 'সাতমাথা ব্যাংক থেকে আসল দলিল উদ্ধার করো', x: 0, z: 0, radius: 18, reward: 120000, doorId: 'satmatha_bank' },
  { id: 13, text: 'বগুড়া থানায় মোমোর জামিনে মুক্ত হও', x: -58, z: -18, radius: 16, reward: 50000, doorId: 'bogura_thana' },
  { id: 14, text: 'শেরপুর রোডে হাই-স্পিড এস্কেপ', x: -18, z: 175, radius: 20, reward: 95000 },
  { id: 15, text: 'ক্যান্টনমেন্ট গেটে রেকি করো', x: 122, z: -148, radius: 18, reward: 100000, outfitHint: 'tactical_stealth' },
  { id: 16, text: 'ক্যান্টনমেন্ট হ্যাঙ্গারে চুপিচুপি ঢোকো', x: 138, z: -162, radius: 14, reward: 125000, doorId: 'cantonment_hangar' },
  { id: 17, text: 'হেলিপ্যাড থেকে হেলিকপ্টার উড়াও (৫★)', x: 145, z: -165, radius: 14, reward: 150000, setWanted: 5 },
  { id: 18, text: 'বড়গোলা থেকে মোমো ও কমনা ভাইকে উদ্ধার করো', x: 120, z: -110, radius: 22, reward: 180000 },
  { id: 19, text: 'মহাস্থানগড় দুর্গে কবিরকে পরাজিত করো', x: -40, z: -230, radius: 18, reward: 500000 },
  { id: 20, text: 'ভাটকান্দি OUR HOUSE-এ বিজয় উৎসব!', x: 0, z: 26, radius: 16, reward: 1000000, doorId: 'bhatkandy_house' }
];

const FAST_TRAVEL_POINTS = [
  { name: 'ভাটকান্দি OUR HOUSE', x: 0, z: 16.5, color: '#fde047' },
  { name: 'সাতমাথা ব্যাংক', x: 14, z: -13.5, color: '#facc15' },
  { name: 'SherenVogue শপ', x: 28, z: 38.2, color: '#d4af37' },
  { name: 'পৌর পার্ক', x: 34, z: -42, color: '#4ade80' },
  { name: 'হোটেল নাজ গার্ডেন', x: 68, z: -22, color: '#fb7185' },
  { name: 'মম ইন পার্ক', x: 0, z: -129, color: '#fda4af' },
  { name: 'বগুড়া দই ঘর', x: -22, z: -9, color: '#fdba74' },
  { name: 'ড্যান্স ক্লাব ও বার', x: 82, z: 20.5, color: '#e879f9' },
  { name: 'কাজী অফিস', x: -42, z: 33.8, color: '#86efac' },
  { name: 'বগুড়া থানা', x: -58, z: -9.8, color: '#60a5fa' },
  { name: 'করতোয়া নদী', x: -92, z: -38, color: '#38bdf8' },
  { name: 'মহাস্থানগড় দুর্গ', x: -40, z: -226, color: '#f59e0b' },
  { name: 'ক্যান্টনমেন্ট গেট', x: 120, z: -146, color: '#a3e635' },
  { name: 'বড়গোলা', x: 118, z: -108, color: '#cbd5e1' }
];

const MAP_ROADS = [
  [[-72, -88], [108, -88], [108, 76], [-72, 76], [-72, -88]],
  [[-76, 0], [112, 0]],
  [[-34, -205], [48, -205], [48, -94], [-34, -94], [-34, -205]],
  [[-66, 118], [92, 118], [92, 72], [-66, 72]],
  [[114, -190], [174, -190], [174, -118], [114, -118], [114, -190]]
];

// Glowing 3D Golden Mission Waypoint Beacon
const beaconGroup = new THREE.Group();
const beaconRing = new THREE.Mesh(
  new THREE.RingGeometry(2.6, 3.6, 20),
  new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.78 })
);
beaconRing.rotation.x = -Math.PI / 2;
beaconRing.position.y = 0.14;
const beaconBeam = new THREE.Mesh(
  new THREE.CylinderGeometry(1.1, 2.2, 42, 12, 1, true),
  new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.16, depthWrite: false })
);
beaconBeam.position.y = 21;
beaconGroup.add(beaconRing, beaconBeam);
scene.add(beaconGroup);

function syncMissionBeacon() {
  const m = MISSIONS[missionStage];
  if (!m || storyComplete || interiors.isInside()) {
    beaconGroup.visible = false;
    return;
  }
  beaconGroup.visible = true;
  beaconGroup.position.set(m.x, 0, m.z);
}
syncMissionBeacon();

// ==================== HELPERS & INPUT MERGE ====================
const colliders = Array.isArray(map?.colliders) ? map.colliders : [];
const physicalKeys = {};
const virtualHold = { gas: false, brake: false, up: false, down: false, sprint: false };
const keys = {};
const moveForwardVec = new THREE.Vector3();
const moveRightVec = new THREE.Vector3();
const desiredMove = new THREE.Vector3();
const momoMeetPos = new THREE.Vector3(34, 0, -44);
const currentTargetPos = player.mesh.position.clone();
const interiorBgColor = new THREE.Color(0x0c0c10);

let savedExteriorBg = scene.background;
let savedExteriorFog = scene.fog;
let wasInWater = false;
let cameraShake = 0;
let heliWarnAt = 0;
let gameStarted = false;
let gamePaused = false;
let shopOpen = false;
let menuOpen = false;
let bigMapOpen = false;
let activeCharTab = 'rafi';
let activeMenuTab = 'missions';
let contextSig = '';
let pedalSig = '';
let wantedDecayTimer = 0;
let fpsFrames = 0;
let fpsAccum = 0;
let currentFps = 60;
let hudTimer = 0;
let minimapTimer = 0;
let lastFrameTime = performance.now();
let rafId = 0;
let contextLost = false;

function saveProgress() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      money,
      missionStage,
      storyComplete,
      wantedLevel,
      health: Math.round(health),
      married,
      ownedItems,
      currentOutfit,
      gfxMode,
      lock30,
      voiceEnabled,
      lastBankLootAt
    }));
  } catch {}
}

function getVehicleKind(v) {
  const s = `${v?.kind || ''} ${v?.type || ''} ${v?.name || ''}`.toLowerCase();
  if (s.includes('heli') || s.includes('chopper')) return 'helicopter';
  if (s.includes('bike') || s.includes('moto') || s.includes('yamaha') || s.includes('r15')) return 'bike';
  if (s.includes('bus')) return 'bus';
  if (s.includes('truck')) return 'truck';
  if (s.includes('cng') || s.includes('auto')) return 'cng';
  if (s.includes('boat') || s.includes('ship')) return 'boat';
  return 'car';
}

function getVehicleLabel(v) {
  return v?.name || v?.type || v?.kind || 'গাড়ি';
}

function getNearestVehicle() {
  if (interiors.isInside() || !player?.mesh) return null;
  if (typeof vehicles?.getNearest === 'function') return vehicles.getNearest(player.mesh.position);
  const pool = vehicles?.list || vehicles?.vehicles || [];
  let best = null;
  let bestDist = 7.8;
  for (const v of pool) {
    if (!v?.mesh?.position) continue;
    const d = v.mesh.position.distanceTo(player.mesh.position);
    if (d < bestDist) {
      bestDist = d;
      best = v;
    }
  }
  return best;
}

function getNearestShopDistance() {
  if (interiors.getCurrent()?.type === 'shop') return 0;
  if (interiors.isInside() || !player?.mesh) return Infinity;
  if (shop?.position?.distanceTo) return player.mesh.position.distanceTo(shop.position);
  if (typeof shop?.x === 'number' && typeof shop?.z === 'number') {
    return Math.hypot(player.mesh.position.x - shop.x, player.mesh.position.z - shop.z);
  }
  return Infinity;
}

function getWorldPosForHUD() {
  const cur = interiors.getCurrent();
  if (cur) return { x: cur.door[0], z: cur.door[1] };
  return { x: currentTargetPos.x, z: currentTargetPos.z };
}

function getZoneName(pos) {
  const cur = interiors.getCurrent();
  if (cur) return cur.name;
  if (!pos) return 'বগুড়া';
  if (Math.hypot(pos.x, pos.z) < 28) return 'সাতমাথা';
  if (pos.x < -78) return 'করতোয়া নদী';
  if (pos.z < -190) return 'মহাস্থানগড়';
  if (pos.z < -118 && Math.abs(pos.x) < 42) return 'মম ইন পার্ক';
  if (pos.x > 105 && pos.z < -115) return 'ক্যান্টনমেন্ট';
  if (pos.z > 8 && pos.z < 64 && Math.abs(pos.x) < 40) return 'ভাটকান্দি';
  if (pos.z > 135) return 'শেরপুর রোড';
  if (pos.x > 65 && pos.z > 10) return 'ড্যান্স ক্লাব';
  return 'বগুড়া সিটি';
}

function resolveSimpleColliders(pos, radius = 0.72) {
  if (!colliders.length || pos.y > 4) return;
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (!c) continue;
    let minX, maxX, minZ, maxZ;
    if (c.min && c.max) {
      minX = c.min.x; maxX = c.max.x; minZ = c.min.z; maxZ = c.max.z;
    } else if (typeof c.minX === 'number') {
      minX = c.minX; maxX = c.maxX; minZ = c.minZ; maxZ = c.maxZ;
    } else if (typeof c.x === 'number' && typeof c.z === 'number' && typeof c.w === 'number' && typeof c.d === 'number') {
      minX = c.x - c.w * 0.5; maxX = c.x + c.w * 0.5;
      minZ = c.z - c.d * 0.5; maxZ = c.z + c.d * 0.5;
    } else continue;

    if (pos.x > minX - radius && pos.x < maxX + radius && pos.z > minZ - radius && pos.z < maxZ + radius) {
      const dxL = Math.abs(pos.x - (minX - radius));
      const dxR = Math.abs((maxX + radius) - pos.x);
      const dzF = Math.abs(pos.z - (minZ - radius));
      const dzB = Math.abs((maxZ + radius) - pos.z);
      const m = Math.min(dxL, dxR, dzF, dzB);
      if (m === dxL) pos.x = minX - radius;
      else if (m === dxR) pos.x = maxX + radius;
      else if (m === dzF) pos.z = minZ - radius;
      else pos.z = maxZ + radius;
    }
  }
}

function clearHeldInputs() {
  Object.keys(physicalKeys).forEach((k) => { physicalKeys[k] = false; });
  Object.keys(virtualHold).forEach((k) => { virtualHold[k] = false; });
}

function syncLegacyKeysFromInput() {
  const move = input.getCombinedMove();
  keys.KeyW = move.y > 0.2 || Boolean(physicalKeys.KeyW || physicalKeys.ArrowUp || virtualHold.gas);
  keys.KeyS = move.y < -0.2 || Boolean(physicalKeys.KeyS || physicalKeys.ArrowDown || virtualHold.brake);
  keys.KeyA = move.x < -0.2 || Boolean(physicalKeys.KeyA || physicalKeys.ArrowLeft);
  keys.KeyD = move.x > 0.2 || Boolean(physicalKeys.KeyD || physicalKeys.ArrowRight);
  keys.ShiftLeft = Boolean(move.sprint || physicalKeys.ShiftLeft || virtualHold.sprint);
  keys.Space = Boolean(physicalKeys.Space || virtualHold.up);
  keys.ControlLeft = Boolean(physicalKeys.ControlLeft || virtualHold.down);
}

// ==================== UI: MINIMAP, HUD, EFFECTS, TOAST ====================
// Wanted flash overlay
const wantedOverlay = document.createElement('div');
wantedOverlay.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:12;opacity:0;transition:opacity 0.3s ease;';
hudRoot.appendChild(wantedOverlay);

// Hit damage vignette
const damageFlash = document.createElement('div');
damageFlash.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:13;background:radial-gradient(circle,transparent 48%,rgba(220,38,38,0.65) 100%);opacity:0;transition:opacity 0.18s ease;';
hudRoot.appendChild(damageFlash);

function flashDamage() {
  damageFlash.style.opacity = '1';
  clearTimeout(damageFlash._t);
  damageFlash._t = setTimeout(() => { damageFlash.style.opacity = '0'; }, 240);
}

// Circular GTA 6 Minimap Radar (top-left)
const minimapWrap = document.createElement('div');
minimapWrap.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);left:calc(env(safe-area-inset-left,0px) + 10px);display:flex;flex-direction:column;align-items:flex-start;gap:4px;pointer-events:auto;z-index:22;';
minimapWrap.innerHTML = `
  <div style="position:relative;width:104px;height:104px;border-radius:50%;border:2px solid #d4af37;overflow:hidden;background:#09090b;box-shadow:0 4px 18px rgba(0,0,0,0.65);">
    <canvas id="sv-minimap" width="104" height="104" style="display:block;width:104px;height:104px;cursor:pointer;"></canvas>
  </div>
  <div style="width:104px;background:rgba(9,9,11,0.82);border:1px solid rgba(212,175,55,0.55);border-radius:999px;padding:2px 6px;display:flex;align-items:center;gap:4px;">
    <span style="font-size:10px;color:#4ade80;">♥</span>
    <div style="flex:1;height:5px;background:#27272a;border-radius:999px;overflow:hidden;">
      <div id="sv-hp-bar" style="width:100%;height:100%;background:linear-gradient(90deg,#22c55e,#86efac);"></div>
    </div>
  </div>
  <div id="sv-zone-pill" style="font-size:10px;font-weight:700;color:#fde68a;background:rgba(9,9,11,0.8);border:1px solid rgba(212,175,55,0.45);border-radius:999px;padding:2px 8px;max-width:128px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">ভাটকান্দি</div>
`;
hudRoot.appendChild(minimapWrap);
const minimapCanvas = minimapWrap.querySelector('#sv-minimap');
const minimapCtx = minimapCanvas.getContext('2d');
const hpBarEl = minimapWrap.querySelector('#sv-hp-bar');
const zonePillEl = minimapWrap.querySelector('#sv-zone-pill');
minimapCanvas.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  e.stopPropagation();
  toggleBigMap();
});

// Top-right Compact GTA 6 HUD (Money, Stars, Time, FPS, Quick Icons)
const topRight = document.createElement('div');
topRight.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);right:calc(env(safe-area-inset-right,0px) + 10px);display:flex;flex-direction:column;align-items:flex-end;gap:5px;z-index:22;max-width:min(62vw,260px);';
topRight.innerHTML = `
  <div style="background:rgba(9,9,11,0.82);border:1px solid rgba(212,175,55,0.72);border-radius:12px;padding:6px 10px;text-align:right;box-shadow:0 4px 16px rgba(0,0,0,0.5);">
    <div id="sv-stars" style="font-size:12px;letter-spacing:1.5px;color:#facc15;line-height:1.1;">☆☆☆☆☆</div>
    <div id="sv-money" style="font-size:14px;font-weight:800;color:#4ade80;margin-top:2px;">৳50,000</div>
    <div id="sv-meta" style="font-size:10px;color:#cbd5e1;">🕒 10:00 · 60 FPS</div>
  </div>
  <div id="sv-mission-chip" style="background:rgba(9,9,11,0.82);border:1px solid rgba(212,175,55,0.5);border-radius:10px;padding:4px 9px;font-size:11px;color:#fde68a;text-align:right;line-height:1.3;">🎯 লোড হচ্ছে...</div>
  <div style="display:flex;gap:5px;pointer-events:auto;">
    <button id="sv-btn-audio" class="sv-btn sv-icon-btn" title="সাউন্ড">🔊</button>
    <button id="sv-btn-voice" class="sv-btn sv-icon-btn" title="বাংলা ভয়েস">🗣️</button>
    <button id="sv-btn-map" class="sv-btn sv-icon-btn" title="ম্যাপ">🗺️</button>
    <button id="sv-btn-menu" class="sv-btn sv-icon-btn" title="মেনু">☰</button>
  </div>
`;
hudRoot.appendChild(topRight);

const starsEl = topRight.querySelector('#sv-stars');
const moneyEl = topRight.querySelector('#sv-money');
const metaEl = topRight.querySelector('#sv-meta');
const missionChipEl = topRight.querySelector('#sv-mission-chip');
const btnAudio = topRight.querySelector('#sv-btn-audio');
const btnVoice = topRight.querySelector('#sv-btn-voice');

// Vehicle Speedometer & Radio Bar (bottom-center while driving)
const speedBar = document.createElement('div');
speedBar.style.cssText = 'position:fixed;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);left:50%;transform:translateX(-50%);background:rgba(9,9,11,0.86);border:1px solid rgba(212,175,55,0.78);border-radius:12px;padding:6px 14px;color:#f8fafc;display:none;align-items:center;gap:12px;z-index:20;white-space:nowrap;';
speedBar.innerHTML = `
  <div>
    <div id="sv-spd-num" style="font-size:20px;font-weight:900;color:#ffd700;line-height:1;">0</div>
    <div style="font-size:9px;color:#94a3b8;text-align:center;">KM/H</div>
  </div>
  <div style="border-left:1px solid #3f3f46;padding-left:10px;">
    <div id="sv-veh-name" style="font-size:11px;font-weight:700;color:#fff;">গাড়ি</div>
    <div id="sv-radio-name" style="font-size:10px;color:#fde68a;">📻 FM 98.4</div>
  </div>
`;
hudRoot.appendChild(speedBar);
const spdNumEl = speedBar.querySelector('#sv-spd-num');
const vehNameEl = speedBar.querySelector('#sv-veh-name');
const radioNameEl = speedBar.querySelector('#sv-radio-name');

// Toast Notification
const toast = document.createElement('div');
toast.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top,0px) + 128px);left:50%;transform:translateX(-50%);background:rgba(9,9,11,0.94);color:#ffd700;border:1px solid #d4af37;padding:7px 16px;border-radius:999px;font-size:12px;font-weight:600;display:none;z-index:45;text-align:center;max-width:88vw;pointer-events:none;box-shadow:0 4px 18px rgba(0,0,0,0.55);';
hudRoot.appendChild(toast);

function showToast(msg, ms = 2200) {
  toast.textContent = msg;
  toast.style.display = 'block';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.display = 'none'; }, ms);
}

// Right-side Context Action Buttons + Vehicle Pedals
const contextBar = document.createElement('div');
contextBar.style.cssText = 'position:fixed;right:calc(env(safe-area-inset-right,0px) + 14px);bottom:calc(env(safe-area-inset-bottom,0px) + 148px);display:flex;flex-direction:column;align-items:flex-end;gap:7px;z-index:25;';
hudRoot.appendChild(contextBar);

const pedalPad = document.createElement('div');
pedalPad.style.cssText = 'position:fixed;right:calc(env(safe-area-inset-right,0px) + 14px);bottom:calc(env(safe-area-inset-bottom,0px) + 20px);display:none;gap:8px;align-items:flex-end;z-index:26;';
hudRoot.appendChild(pedalPad);

function bindHoldButton(btn, holdKey) {
  const down = (e) => {
    e.preventDefault();
    e.stopPropagation();
    sound.unlock();
    virtualHold[holdKey] = true;
    btn.style.background = 'rgba(212,175,55,0.45)';
    try { btn.setPointerCapture(e.pointerId); } catch {}
  };
  const up = (e) => {
    e.preventDefault();
    e.stopPropagation();
    virtualHold[holdKey] = false;
    btn.style.background = 'rgba(9,9,11,0.86)';
  };
  btn.addEventListener('pointerdown', down);
  btn.addEventListener('pointerup', up);
  btn.addEventListener('pointercancel', up);
  btn.addEventListener('pointerleave', up);
}

function updatePedalPad(inVehicle, vKind) {
  const sig = inVehicle ? vKind : 'foot';
  if (pedalSig === sig) return;
  pedalSig = sig;
  pedalPad.innerHTML = '';

  if (!inVehicle) {
    pedalPad.style.display = 'flex';
    const sprintBtn = document.createElement('button');
    sprintBtn.className = 'sv-btn sv-pedal';
    sprintBtn.innerHTML = '<span style="font-size:18px;">🏃</span><span style="font-size:9px;">দৌড়</span>';
    bindHoldButton(sprintBtn, 'sprint');
    const fightBtn = document.createElement('button');
    fightBtn.className = 'sv-btn sv-pedal';
    fightBtn.innerHTML = '<span style="font-size:18px;">🥊</span><span style="font-size:9px;">ফাইট</span>';
    fightBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation(); handleAction('KeyF');
    });
    pedalPad.append(fightBtn, sprintBtn);
    return;
  }

  pedalPad.style.display = 'flex';
  if (vKind === 'helicopter') {
    const downBtn = document.createElement('button');
    downBtn.className = 'sv-btn sv-pedal';
    downBtn.innerHTML = '<span style="font-size:17px;">⬇️</span><span style="font-size:9px;">নিচে</span>';
    bindHoldButton(downBtn, 'down');
    const upBtn = document.createElement('button');
    upBtn.className = 'sv-btn sv-pedal';
    upBtn.innerHTML = '<span style="font-size:17px;">⬆️</span><span style="font-size:9px;">ওপরে</span>';
    bindHoldButton(upBtn, 'up');
    pedalPad.append(downBtn, upBtn);
    return;
  }

  const brakeBtn = document.createElement('button');
  brakeBtn.className = 'sv-btn sv-pedal';
  brakeBtn.style.borderColor = '#ef4444';
  brakeBtn.style.color = '#fca5a5';
  brakeBtn.innerHTML = '<span style="font-size:16px;">🛑</span><span style="font-size:9px;">ব্রেক</span>';
  bindHoldButton(brakeBtn, 'brake');

  const gasBtn = document.createElement('button');
  gasBtn.className = 'sv-btn sv-pedal';
  gasBtn.style.borderColor = '#22c55e';
  gasBtn.style.color = '#86efac';
  gasBtn.innerHTML = '<span style="font-size:16px;">⚡</span><span style="font-size:9px;">গ্যাস</span>';
  bindHoldButton(gasBtn, 'gas');

  pedalPad.append(brakeBtn, gasBtn);
}

function setContextActions(actions) {
  const sig = actions.map((a) => `${a.code}:${a.label}`).join('|');
  if (contextSig === sig) return;
  contextSig = sig;
  contextBar.innerHTML = '';

  actions.forEach(({ code, label }) => {
    const btn = document.createElement('button');
    btn.className = 'sv-btn';
    btn.textContent = label;
    btn.style.cssText += 'padding:9px 14px;font-size:12px;';
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      handleAction(code);
    });
    contextBar.appendChild(btn);
  });
}

function updateContextButtons(targetPos) {
  if (player.inVehicle) {
    setContextActions([
      { code: 'KeyE', label: '🚪 নামো' },
      { code: 'KeyN', label: '📻 রেডিও' },
      { code: 'KeyH', label: '📢 হর্ন' }
    ]);
    return;
  }

  const actions = [];
  const door = interiors.getNearbyDoor(targetPos);
  if (door) {
    actions.push({ code: 'KeyG', label: door.isExit ? '🚪 বের হও' : `🚪 ${door.name.slice(0, 14)}` });
  }

  const cur = interiors.getCurrent();
  if (cur?.type === 'home') actions.push({ code: 'KeyU', label: '🛏️ বিশ্রাম/সেভ' });
  else if (cur?.type === 'bank') actions.push({ code: 'KeyU', label: '💰 ভল্ট' });
  else if (cur?.type === 'hotel' || cur?.type === 'suite') actions.push({ code: 'KeyU', label: '❤️ রেস্ট/রোমান্স' });
  else if (cur?.type === 'doi') actions.push({ code: 'KeyU', label: '🥣 সরা দই (৳200)' });
  else if (cur?.type === 'kazi') actions.push({ code: 'KeyU', label: married ? '💍 বিবাহিত' : '💍 শুভ বিবাহ' });
  else if (cur?.type === 'police' && wantedLevel > 0) actions.push({ code: 'KeyU', label: '📝 জামিন (৳5,000)' });
  else if (cur?.type === 'club') actions.push({ code: 'KeyU', label: '💃 ড্যান্স' });

  if (!cur && getNearestVehicle()) actions.push({ code: 'KeyE', label: '🚗 গাড়িতে ওঠো' });
  if (getNearestShopDistance() < 12) actions.push({ code: 'KeyB', label: '🛍️ শপ' });
  if (!cur && actions.length < 3) actions.push({ code: 'KeyO', label: '👔 ড্রেস' });
  setContextActions(actions);
}

// ==================== HUD & MINIMAP DRAWING (THROTTLED) ====================
function updateHUD(distMeters = null) {
  const m = MISSIONS[missionStage];
  const worldPos = getWorldPosForHUD();
  starsEl.textContent = '★'.repeat(wantedLevel) + '☆'.repeat(Math.max(0, 5 - wantedLevel));
  starsEl.style.color = wantedLevel >= 4 ? '#f87171' : '#facc15';
  moneyEl.textContent = `৳${money.toLocaleString()}`;
  metaEl.textContent = `🕒 ${String(dayNight.hour ?? 10).padStart(2, '0')}:00 · ${Math.round(currentFps)} FPS`;
  zonePillEl.textContent = getZoneName(worldPos);
  hpBarEl.style.width = `${Math.max(0, Math.min(100, health))}%`;
  hpBarEl.style.background = health < 35 ? '#ef4444' : 'linear-gradient(90deg,#22c55e,#86efac)';

  if (storyComplete) {
    missionChipEl.textContent = '🏆 সব ২০টি মিশন সম্পন্ন! ফ্রি-রোম চালু';
  } else if (m) {
    const distTxt = typeof distMeters === 'number' ? ` · ${Math.round(distMeters)}m` : '';
    missionChipEl.textContent = `🎯 [${m.id}/20] ${m.text}${distTxt}`;
  }

  wantedOverlay.className = wantedLevel >= 4 ? 'sv-wanted-glow' : '';
  wantedOverlay.style.opacity = wantedLevel >= 4 ? '1' : '0';

  if (player.inVehicle) {
    speedBar.style.display = 'flex';
    const kmh = Math.round(Math.abs(player.inVehicle.speed || 0) * 3.6);
    spdNumEl.textContent = String(kmh);
    vehNameEl.textContent = getVehicleLabel(player.inVehicle);
    radioNameEl.textContent = `📻 ${sound.getRadioStationName()}`;
  } else {
    speedBar.style.display = 'none';
  }
}

function drawMinimap() {
  if (!minimapCtx) return;
  const ctx = minimapCtx;
  const size = 104;
  const half = size / 2;
  const scale = 0.34;
  const wp = getWorldPosForHUD();

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 0, size, size);

  const tx = (wx) => half + (wx - wp.x) * scale;
  const ty = (wz) => half + (wz - wp.z) * scale;

  // Korotoya river hint
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(tx(-98), ty(-250));
  ctx.bezierCurveTo(tx(-90), ty(-80), tx(-106), ty(50), tx(-88), ty(220));
  ctx.stroke();

  // Bogura roads
  ctx.strokeStyle = '#374151';
  ctx.lineWidth = 3;
  MAP_ROADS.forEach((loop) => {
    ctx.beginPath();
    loop.forEach(([x, z], i) => {
      if (i === 0) ctx.moveTo(tx(x), ty(z));
      else ctx.lineTo(tx(x), ty(z));
    });
    ctx.stroke();
  });

  // Satmatha roundabout
  ctx.fillStyle = '#d4af37';
  ctx.beginPath();
  ctx.arc(tx(0), ty(0), 2.8, 0, Math.PI * 2);
  ctx.fill();

  // Enterable house markers
  ctx.fillStyle = 'rgba(250,204,21,0.75)';
  for (const d of (interiors?.interiors || [])) {
    if (!d?.door) continue;
    const mx = tx(d.door[0]);
    const my = ty(d.door[1]);
    if (mx > -4 && mx < size + 4 && my > -4 && my < size + 4) {
      ctx.fillRect(mx - 1.5, my - 1.5, 3, 3);
    }
  }

  // Live traffic vehicle dots
  const agents = traffic?.agents || [];
  ctx.fillStyle = 'rgba(226,232,240,0.75)';
  for (let i = 0; i < agents.length; i++) {
    const p = agents[i]?.mesh?.position;
    if (!p) continue;
    const mx = tx(p.x);
    const my = ty(p.z);
    if (mx > 0 && mx < size && my > 0 && my < size) {
      ctx.fillRect(mx - 1, my - 1, 2, 2);
    }
  }

  // Active Mission target (clamped to radar rim if far)
  const m = MISSIONS[missionStage];
  if (m && !storyComplete) {
    let dx = (m.x - wp.x) * scale;
    let dy = (m.z - wp.z) * scale;
    const dist = Math.hypot(dx, dy);
    if (dist > half - 7) {
      dx = (dx / dist) * (half - 7);
      dy = (dy / dist) * (half - 7);
    }
    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(half + dx, half + dy, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Center player heading arrow
  const yaw = thirdPersonCam.getYaw();
  ctx.save();
  ctx.translate(half, half);
  ctx.rotate(-yaw);
  ctx.fillStyle = '#ffd700';
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.lineTo(4.2, 4.5);
  ctx.lineTo(0, 2.2);
  ctx.lineTo(-4.2, 4.5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// ==================== SHOP, BIG MAP & PAUSE/SETTINGS MODALS ====================
const shopPanel = document.createElement('div');
shopPanel.className = 'sv-modal';
hudRoot.appendChild(shopPanel);

function renderShop() {
  const items = shop.getCatalogFor?.(activeCharTab) || [];
  const tabBtn = (key, label) =>
    `<button data-tab="${key}" style="flex:1;padding:8px;border:1px solid #d4af37;border-radius:8px;background:${activeCharTab === key ? '#d4af37' : '#18181b'};color:${activeCharTab === key ? '#000' : '#ffd700'};font-weight:700;cursor:pointer;">${label}</button>`;

  shopPanel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <h3 style="margin:0;color:#ffd700;font-size:16px;">SHERENVOGUE LUXURY</h3>
      <button id="sv-shop-close" class="sv-btn" style="padding:4px 10px;background:#dc2626;border-color:#dc2626;color:#fff;">✕</button>
    </div>
    <div style="font-size:12px;color:#4ade80;margin-bottom:10px;">তোমার ব্যালেন্স: ৳${money.toLocaleString()}</div>
    <div style="display:flex;gap:8px;margin-bottom:12px;">
      ${tabBtn('rafi', 'Rafi')}
      ${tabBtn('momo', 'Momo')}
      ${tabBtn('kabir', 'Kabir')}
    </div>
    <div style="display:grid;gap:8px;">
      ${items.length ? items.map((item) => {
        const owned = ownedItems.includes(item.id);
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;background:#18181b;padding:10px;border:1px solid ${owned ? '#d4af37' : '#27272a'};border-radius:10px;">
            <div>
              <div style="font-size:13px;font-weight:700;color:#facc15;">${item.name}</div>
              <div style="font-size:11px;color:#94a3b8;">${item.category} • ৳${item.price.toLocaleString()}</div>
            </div>
            <button data-buy="${item.id}" data-price="${item.price}" data-name="${item.name}" style="background:${owned ? '#22c55e' : '#d4af37'};color:#000;border:none;border-radius:8px;padding:6px 12px;font-weight:700;cursor:pointer;">${owned ? 'পরা' : 'কেনো'}</button>
          </div>
        `;
      }).join('') : '<div style="font-size:12px;color:#94a3b8;text-align:center;">এই সেকশনে আইটেম পাওয়া যায়নি</div>'}
    </div>
  `;

  shopPanel.querySelector('#sv-shop-close').onclick = toggleShopUI;
  shopPanel.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.onclick = () => { activeCharTab = btn.dataset.tab; renderShop(); };
  });
  shopPanel.querySelectorAll('[data-buy]').forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.buy;
      const price = Number(btn.dataset.price);
      const name = btn.dataset.name;
      const alreadyOwned = ownedItems.includes(id);

      if (!alreadyOwned) {
        if (money < price) {
          showToast('পর্যাপ্ত টাকা নেই! মিশন করে আয় করো');
          return;
        }
        money -= price;
        ownedItems.push(id);
        sound.playCash();
      }
      if (activeCharTab === 'rafi') {
        currentOutfit = id;
        shop.buyOutfitForRafi?.(player, id);
      }
      saveProgress();
      updateHUD();
      renderShop();
      showToast(`${activeCharTab.toUpperCase()}: ${name} ${alreadyOwned ? 'পরিহিত' : 'কেনা হয়েছে!'}`);
    };
  });
}

function toggleShopUI() {
  closeOverlays('shop');
  shopOpen = !shopOpen;
  shopPanel.style.display = shopOpen ? 'block' : 'none';
  if (shopOpen) renderShop();
}

// Big Bangla Map & Fast Travel
const mapPanel = document.createElement('div');
mapPanel.className = 'sv-modal';
hudRoot.appendChild(mapPanel);

function renderBigMap() {
  const m = MISSIONS[missionStage];
  mapPanel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <h3 style="margin:0;color:#ffd700;font-size:15px;">🗺️ বগুড়া সিটি ম্যাপ ও ফাস্ট ট্রাভেল</h3>
      <button id="sv-map-close" class="sv-btn" style="padding:4px 10px;background:#dc2626;border-color:#dc2626;color:#fff;">✕</button>
    </div>
    <div style="font-size:11px;color:#fde68a;margin-bottom:10px;">
      ${storyComplete || !m ? '🏆 সব মিশন সম্পন্ন!' : `🎯 বর্তমান মিশন [${m.id}/20]: ${m.text}`}
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">
      ${FAST_TRAVEL_POINTS.map((p, idx) => `
        <button data-ft="${idx}" style="text-align:left;padding:8px 10px;background:#18181b;border:1px solid #3f3f46;border-left:4px solid ${p.color};border-radius:8px;color:#f8fafc;font-size:11.5px;font-weight:600;cursor:pointer;">📍 ${p.name}</button>
      `).join('')}
    </div>
  `;
  mapPanel.querySelector('#sv-map-close').onclick = toggleBigMap;
  mapPanel.querySelectorAll('[data-ft]').forEach((btn) => {
    btn.onclick = () => {
      const p = FAST_TRAVEL_POINTS[Number(btn.dataset.ft)];
      if (!p) return;
      if (interiors.isInside()) {
        interiors.exit(player.mesh);
        restoreExteriorEnvironment();
      }
      if (player.inVehicle) {
        player.inVehicle.mesh.position.set(p.x, 0.2, p.z);
        if (player.inVehicle.speed !== undefined) player.inVehicle.speed = 0;
      }
      player.mesh.position.set(p.x, 0, p.z);
      syncMissionBeacon();
      toggleBigMap();
      showToast(`পৌঁছে গেছো: ${p.name}`);
      sound.playDoor();
    };
  });
}

function toggleBigMap() {
  closeOverlays('map');
  bigMapOpen = !bigMapOpen;
  mapPanel.style.display = bigMapOpen ? 'block' : 'none';
  if (bigMapOpen) renderBigMap();
}

// Pause / 20 Missions / Android 10 Settings Menu
const menuPanel = document.createElement('div');
menuPanel.className = 'sv-modal';
hudRoot.appendChild(menuPanel);

function renderMenu() {
  const tabStyle = (t) => `flex:1;padding:7px;border:1px solid #d4af37;border-radius:8px;background:${activeMenuTab === t ? '#d4af37' : '#18181b'};color:${activeMenuTab === t ? '#000' : '#ffd700'};font-weight:700;font-size:12px;cursor:pointer;`;
  let body = '';

  if (activeMenuTab === 'missions') {
    body = `<div style="display:grid;gap:6px;">` + MISSIONS.map((m, i) => {
      const done = storyComplete || i < missionStage;
      const cur = !storyComplete && i === missionStage;
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;background:${cur ? 'rgba(212,175,55,0.16)' : '#18181b'};border:1px solid ${cur ? '#d4af37' : '#27272a'};border-radius:8px;padding:7px 9px;">
          <div style="font-size:11.5px;color:${done ? '#86efac' : (cur ? '#ffd700' : '#cbd5e1')};">
            ${done ? '✅' : (cur ? '🎯' : '•')} <b>${m.id}.</b> ${m.text}
            <div style="font-size:10px;color:#94a3b8;">পুরস্কার: ৳${m.reward.toLocaleString()}</div>
          </div>
          <button data-jump-m="${i}" style="background:#27272a;color:#ffd700;border:1px solid #d4af37;border-radius:6px;padding:4px 8px;font-size:11px;cursor:pointer;">চালু</button>
        </div>
      `;
    }).join('') + `</div>`;
  } else if (activeMenuTab === 'settings') {
    const gBtn = (id, lbl) => `<button data-gfx="${id}" style="flex:1;padding:6px;border-radius:8px;border:1px solid #d4af37;background:${gfxMode === id ? '#d4af37' : '#18181b'};color:${gfxMode === id ? '#000' : '#ffd700'};font-size:11px;font-weight:700;cursor:pointer;">${lbl}</button>`;
    const vi = sound.getVoiceInfo?.() || { lang: 'bn-BD', femaleVoice: '-', maleVoice: '-' };
    body = `
      <div style="display:grid;gap:10px;font-size:12px;">
        <div>
          <div style="color:#fde68a;margin-bottom:5px;font-weight:700;">গ্রাফিক্স কোয়ালিটি (Android 10+ Smooth)</div>
          <div style="display:flex;gap:6px;">
            ${gBtn('auto', 'AUTO')}
            ${gBtn('low', 'LOW')}
            ${gBtn('med', 'MED')}
            ${gBtn('high', 'HIGH')}
          </div>
        </div>
        <button id="sv-set-30fps" class="sv-btn" style="padding:9px;border-radius:10px;width:100%;">30 FPS স্মুথ লক: ${lock30 ? 'চালু ✅' : 'বন্ধ'}</button>
        <button id="sv-set-weather" class="sv-btn" style="padding:9px;border-radius:10px;width:100%;">⛈️ আবহাওয়া বদলাও / +৩ ঘণ্টা সময়</button>
        <button id="sv-set-radio" class="sv-btn" style="padding:9px;border-radius:10px;width:100%;">📻 রেডিও বদলাও: ${sound.getRadioStationName()}</button>
        <div style="background:#18181b;padding:8px 10px;border-radius:8px;font-size:10.5px;color:#94a3b8;">
          ভয়েস স্ট্যাটাস: <b style="color:#fde68a;">${vi.lang}</b><br/>
          মেয়ে ভয়েস (মোমো): ${vi.femaleVoice}<br/>
          ছেলে ভয়েস (রাফি): ${vi.maleVoice}
        </div>
        <button id="sv-set-reset" style="padding:9px;border-radius:10px;background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;font-weight:700;cursor:pointer;">সেভ রিসেট করো</button>
      </div>
    `;
  } else {
    body = `
      <div style="font-size:12px;line-height:1.65;color:#e2e8f0;">
        <div><b>📱 মোবাইল:</b> বাম জয়স্টিক (চলা/গাড়ি) • স্ক্রিনে সোয়াইপ (ক্যামেরা) • ডানে গ্যাস/ব্রেক/ফাইট/দরজা বাটন</div>
        <div style="margin-top:6px;"><b>💻 পিসি:</b> WASD/Arrow (চলা) • Shift (দৌড়) • <b>E</b> (গাড়ি) • <b>G</b> (বাড়িতে ঢোকা) • <b>U</b> (বিশ্রাম/ভল্ট) • <b>F</b> (ফাইট) • <b>H</b> (হর্ন) • <b>N</b> (রেডিও) • <b>B</b> (শপ) • <b>Space/Ctrl</b> (হেলিকপ্টার ওপরে/নিচে) • <b>M</b> (ম্যাপ) • <b>P</b> (মেনু)</div>
      </div>
    `;
  }

  menuPanel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <h3 style="margin:0;color:#ffd700;font-size:15px;">BOGURA CITY • মেনু</h3>
      <button id="sv-menu-close" class="sv-btn" style="padding:4px 10px;background:#22c55e;border-color:#22c55e;color:#052e16;">চালিয়ে যাও</button>
    </div>
    <div style="display:flex;gap:6px;margin-bottom:10px;">
      <button data-mtab="missions" style="${tabStyle('missions')}">২০ মিশন</button>
      <button data-mtab="settings" style="${tabStyle('settings')}">সেটিংস</button>
      <button data-mtab="controls" style="${tabStyle('controls')}">কন্ট্রোল</button>
    </div>
    ${body}
  `;

  menuPanel.querySelector('#sv-menu-close').onclick = toggleMenu;
  menuPanel.querySelectorAll('[data-mtab]').forEach((b) => {
    b.onclick = () => { activeMenuTab = b.dataset.mtab; renderMenu(); };
  });
  menuPanel.querySelectorAll('[data-jump-m]').forEach((b) => {
    b.onclick = () => {
      missionStage = Number(b.dataset.jumpM);
      storyComplete = false;
      syncMissionBeacon();
      saveProgress();
      updateHUD();
      toggleMenu();
      sound.playMissionStart(missionStage + 1);
      showToast(`মিশন ${missionStage + 1} চালু!`);
    };
  });
  menuPanel.querySelectorAll('[data-gfx]').forEach((b) => {
    b.onclick = () => {
      gfxMode = b.dataset.gfx;
      applyGraphicsMode();
      saveProgress();
      renderMenu();
      showToast(`গ্রাফিক্স: ${gfxMode.toUpperCase()}`);
    };
  });
  menuPanel.querySelector('#sv-set-30fps')?.addEventListener('click', () => {
    lock30 = !lock30; saveProgress(); renderMenu();
  });
  menuPanel.querySelector('#sv-set-weather')?.addEventListener('click', () => {
    const w = dayNight.toggleWeather();
    dayNight.advanceHour(3);
    if (w === 'storm') sound.playThunder();
    showToast(`আবহাওয়া: ${w} · ${dayNight.hour}:00`);
  });
  menuPanel.querySelector('#sv-set-radio')?.addEventListener('click', () => {
    const name = sound.nextRadioStation();
    showToast(`📻 ${name}`);
    renderMenu();
  });
  menuPanel.querySelector('#sv-set-reset')?.addEventListener('click', () => {
    localStorage.removeItem(SAVE_KEY);
    localStorage.removeItem('bogura_city_sv_save_v1');
    money = 50000; missionStage = 0; storyComplete = false; wantedLevel = 0; health = 100; married = false; ownedItems = []; currentOutfit = ''; lastBankLootAt = 0;
    saveProgress(); syncMissionBeacon(); updateHUD(); toggleMenu();
    showToast('নতুন করে গেম শুরু হয়েছে!');
  });
}

function toggleMenu() {
  closeOverlays('menu');
  menuOpen = !menuOpen;
  gamePaused = menuOpen;
  menuPanel.style.display = menuOpen ? 'block' : 'none';
  if (menuOpen) {
    clearHeldInputs();
    renderMenu();
  }
}

function closeOverlays(except = '') {
  if (except !== 'shop') { shopOpen = false; shopPanel.style.display = 'none'; }
  if (except !== 'map') { bigMapOpen = false; mapPanel.style.display = 'none'; }
  if (except !== 'menu') { menuOpen = false; gamePaused = false; menuPanel.style.display = 'none'; }
}

// Top-right quick buttons
btnAudio.addEventListener('pointerdown', (e) => {
  e.preventDefault(); e.stopPropagation(); sound.unlock();
  const m = sound.toggleMute();
  btnAudio.textContent = m ? '🔇' : '🔊';
  showToast(m ? 'সাউন্ড বন্ধ' : 'সাউন্ড চালু');
});
btnVoice.addEventListener('pointerdown', (e) => {
  e.preventDefault(); e.stopPropagation(); handleAction('KeyV');
});
topRight.querySelector('#sv-btn-map').addEventListener('pointerdown', (e) => {
  e.preventDefault(); e.stopPropagation(); toggleBigMap();
});
topRight.querySelector('#sv-btn-menu').addEventListener('pointerdown', (e) => {
  e.preventDefault(); e.stopPropagation(); toggleMenu();
});

// ==================== GAME ACTIONS ====================
function restoreExteriorEnvironment() {
  scene.background = savedExteriorBg;
  scene.fog = savedExteriorFog;
}

function completeCurrentMission(bonusExtra = 0) {
  const m = MISSIONS[missionStage];
  if (!m || storyComplete) return;
  const reward = m.reward + bonusExtra;
  money += reward;
  if (m.setWanted) wantedLevel = Math.max(wantedLevel, m.setWanted);
  if (m.id === 13) wantedLevel = 0; // Momo bail clears police stars!
  if (m.id === 7) married = true;

  sound.playMissionComplete(m.id);
  showToast(`🏆 মিশন ${m.id} সম্পন্ন! +৳${reward.toLocaleString()}`, 3200);

  if (missionStage >= MISSIONS.length - 1) {
    storyComplete = true;
  } else {
    missionStage += 1;
  }
  syncMissionBeacon();
  saveProgress();
  updateHUD();
}

function toggleVehicle() {
  if (interiors.isInside()) {
    showToast('ভেতরে গাড়ি নেই, আগে বাইরে বের হও');
    return;
  }
  if (player.inVehicle) {
    const v = player.inVehicle;
    const vKind = getVehicleKind(v);
    if (vKind === 'helicopter' && v.mesh.position.y > 4.5 && performance.now() - heliWarnAt > 2000) {
      heliWarnAt = performance.now();
      showToast('হেলিকপ্টার উড়ছে! আগে নিচে (⬇️) নামো, বা আবার চাপো');
      return;
    }
    const right = new THREE.Vector3(Math.cos(v.mesh.rotation.y), 0, -Math.sin(v.mesh.rotation.y));
    const exitPos = v.mesh.position.clone().addScaledVector(right, 3.0);
    exitPos.y = 0;
    player.mesh.position.copy(exitPos);
    player.inVehicle = null;
    player.mesh.visible = true;
    clearHeldInputs();
    sound.updateEngine(false, 0);
    sound.stopMusic();
    showToast(`${getVehicleLabel(v)} থেকে নেমেছো`);
  } else {
    const near = getNearestVehicle();
    if (!near) {
      showToast('কাছে কোনো গাড়ি, বাইক বা CNG নেই');
      return;
    }
    player.inVehicle = near;
    player.mesh.visible = false;
    sound.startCarRadio();
    const label = getVehicleLabel(near);
    showToast(`ড্রাইভিং: ${label} · 📻 ${sound.getRadioStationName()}`);
    if (getVehicleKind(near) === 'helicopter' && near.mesh.position.x > 110 && near.mesh.position.z < -120) {
      wantedLevel = 5;
      sound.playAlarm();
      saveProgress();
    }
  }
  updatePedalPad(Boolean(player.inVehicle), player.inVehicle ? getVehicleKind(player.inVehicle) : 'foot');
  updateHUD();
}

function handleDoorToggle() {
  if (player.inVehicle) return;
  const door = interiors.getNearbyDoor(player.mesh.position);
  if (!door) return;
  sound.playDoor();

  if (door.isExit) {
    interiors.exit(player.mesh);
    restoreExteriorEnvironment();
    sound.stopMusic();
    syncMissionBeacon();
    showToast(`${door.name} থেকে বের হয়েছো`);
  } else {
    savedExteriorBg = scene.background;
    savedExteriorFog = scene.fog;
    interiors.enter(door.id, player.mesh);
    scene.background = interiorBgColor;
    scene.fog = null;
    beaconGroup.visible = false;
    if (door.music === 'club') sound.startClubMusic();
    else if (door.music === 'romantic') sound.startRomanticMusic();
    else if (door.music === 'runway') sound.startCarRadio();
    else sound.stopMusic();
    showToast(`ভেতরে ঢুকেছো: ${door.name}`);

    // Completing interior-based mission immediately on entry
    const m = MISSIONS[missionStage];
    if (m && !storyComplete && m.doorId === door.id) {
      completeCurrentMission();
    }
  }
  updateHUD();
}

function handleInteriorSpecial() {
  const cur = interiors.getCurrent();
  if (!cur) return;
  if (cur.type === 'home') {
    health = 100;
    wantedLevel = Math.max(0, wantedLevel - 1);
    saveProgress();
    sound.playCash();
    showToast('OUR HOUSE-এ বিশ্রাম সম্পন্ন! হেলথ ১০০% ও গেম সেভ');
  } else if (cur.type === 'bank') {
    const now = Date.now();
    if (now - lastBankLootAt < 180000) {
      showToast('ভল্ট খালি! একটু পরে আবার চেষ্টা করো');
      return;
    }
    lastBankLootAt = now;
    money += 50000;
    wantedLevel = Math.min(5, wantedLevel + 2);
    sound.playAlarm();
    sound.playCash();
    saveProgress();
    showToast('💰 ভল্ট থেকে +৳50,000! পুলিশ অ্যালার্ট!');
    sound.speakCharacter('পুলিশ রেডিও', 'সাতমাথা ব্যাংকের ভল্ট অ্যালার্ম বেজেছে! সব গাড়ি এদিকে যাও!', { location: 'বগুড়া পুলিশ', clearPrev: true });
  } else if (cur.type === 'hotel' || cur.type === 'suite') {
    health = 100;
    sound.playKiss();
    sound.startRomanticMusic();
    saveProgress();
    showToast('❤️ মোমোর সাথে দারুণ সময়! হেলথ ১০০%');
  } else if (cur.type === 'doi') {
    if (money < 200) { showToast('দইয়ের দাম ৳200'); return; }
    money -= 200;
    health = Math.min(100, health + 35);
    sound.playCash();
    saveProgress();
    showToast('🥣 বগুড়ার খাঁটি সরা দই! হেলথ +35%');
  } else if (cur.type === 'kazi') {
    if (married) { showToast('💍 রাফি ও মোমো ইতোমধ্যেই বিবাহিত!'); return; }
    married = true;
    sound.playMissionPass();
    saveProgress();
    sound.speakCharacter('কাজী সাহেব', 'মাশাআল্লাহ! রাফি ও মোমোর শুভ বিবাহ সম্পন্ন হলো। আল্লাহ আপনাদের সুখী করুক।', { location: 'কাজী অফিস', clearPrev: true });
    showToast('💍 শুভ বিবাহ মোবারক!');
  } else if (cur.type === 'police') {
    if (wantedLevel <= 0) { showToast('তোমার নামে কোনো কেস নেই'); return; }
    if (money < 5000) { showToast('জামিনের জন্য ৳5,000 দরকার'); return; }
    money -= 5000;
    wantedLevel = 0;
    sound.playCash();
    saveProgress();
    sound.speakCharacter('পুলিশ ওসি', 'ঠিক আছে, জামিন মঞ্জুর হলো। আর ঝামেলা কইরেন না।', { location: 'বগুড়া থানা', clearPrev: true });
    showToast('📝 মোমোর জামিনে মুক্ত! ওয়ান্টেড ক্লিয়ার');
  } else if (cur.type === 'club') {
    sound.startClubMusic();
    sound.playKiss();
    showToast('💃 বগুড়া ড্যান্স ক্লাবে পার্টি চলছে!');
  }
  updateHUD();
}

function triggerFight() {
  sound.unlock();
  sound.playPunch();
  player.triggerPunch?.();
  cameraShake = 0.22;

  const kabirPos = player?.kabirMesh?.position;
  const distKabir = kabirPos ? player.mesh.position.distanceTo(kabirPos) : Infinity;
  if (distKabir < 8.5 && !interiors.isInside()) {
    wantedLevel = Math.min(5, wantedLevel + 1);
    const m = MISSIONS[missionStage];
    if (m?.id === 19) {
      completeCurrentMission();
    } else {
      money += 50000;
      saveProgress();
      sound.speakCharacter('রাফি', 'কবিরকে ধাক্কা দিয়েছি! বোনাস পেয়েছি।', { clearPrev: true });
      showToast('কবিরকে পরাজিত! +৳50,000');
    }
    updateHUD();
  } else {
    showToast('ফাইট / পাঞ্চ!');
  }
}

function handleAction(code) {
  sound.unlock();
  if (code === 'KeyE') toggleVehicle();
  else if (code === 'KeyG') handleDoorToggle();
  else if (code === 'KeyU') handleInteriorSpecial();
  else if (code === 'KeyF') triggerFight();
  else if (code === 'KeyH') {
    sound.playHorn(player.inVehicle ? getVehicleKind(player.inVehicle) : 'car');
    cameraShake = 0.06;
  } else if (code === 'KeyN') {
    const st = sound.nextRadioStation();
    showToast(`📻 ${st}`);
    radioNameEl.textContent = `📻 ${st}`;
  } else if (code === 'KeyO') {
    const outfit = player.switchOutfit?.();
    if (outfit) { currentOutfit = outfit; saveProgress(); showToast(`রাফির নতুন ড্রেস: ${outfit.toUpperCase()}`); }
  } else if (code === 'KeyR') {
    const weather = dayNight.toggleWeather();
    if (weather === 'storm') sound.playThunder();
    showToast(`আবহাওয়া: ${weather.toUpperCase()}`);
  } else if (code === 'KeyT') {
    dayNight.advanceHour(3);
    updateHUD();
    showToast(`সময়: ${dayNight.hour}:00`);
  } else if (code === 'KeyB') toggleShopUI();
  else if (code === 'KeyM') toggleBigMap();
  else if (code === 'KeyP' || code === 'Escape') toggleMenu();
  else if (code === 'KeyV') {
    const muted = sound.toggleVoiceMute();
    voiceEnabled = !muted;
    btnVoice.textContent = voiceEnabled ? '🗣️' : '🔕';
    saveProgress();
    showToast(voiceEnabled ? 'বাংলা ভয়েস চালু' : 'বাংলা ভয়েস বন্ধ (সাবটাইটেল থাকবে)');
  }
}

const onAction = ({ code }) => handleAction(code);
input.on('action', onAction);

const onKeyDown = (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  physicalKeys[e.code] = true;
};
const onKeyUp = (e) => { physicalKeys[e.code] = false; };
window.addEventListener('keydown', onKeyDown, { passive: false });
window.addEventListener('keyup', onKeyUp);

const onResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(activePixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
};
window.addEventListener('resize', onResize);

const onVisibilityChange = () => {
  if (document.hidden) {
    clearHeldInputs();
    saveProgress();
    sound.updateEngine(false, 0);
  } else {
    lastFrameTime = performance.now();
  }
};
document.addEventListener('visibilitychange', onVisibilityChange);

const onContextLost = (e) => {
  e.preventDefault();
  contextLost = true;
  showToast('গ্রাফিক্স পুনরায় চালু হচ্ছে...', 3000);
};
const onContextRestored = () => {
  contextLost = false;
  lastFrameTime = performance.now();
  showToast('গেম পুনরায় রেডি!');
};
canvas.addEventListener('webglcontextlost', onContextLost, false);
canvas.addEventListener('webglcontextrestored', onContextRestored, false);

// ==================== MISSION CHECK ====================
function checkMissionProgress(pos) {
  const m = MISSIONS[missionStage];
  if (!m || storyComplete) return null;
  const dist = Math.hypot(pos.x - m.x, pos.z - m.z);
  if (dist <= m.radius) {
    // Allow completing smoothly; bonus if wearing recommended SherenVogue outfit
    const bonus = m.outfitHint && ownedItems.includes(m.outfitHint) ? 10000 : 0;
    completeCurrentMission(bonus);
  }
  return dist;
}

// ==================== MAIN GAME LOOP (ADAPTIVE FPS) ====================
function animate(now) {
  rafId = requestAnimationFrame(animate);
  if (contextLost || document.hidden) return;

  // Optional 30 FPS smooth frame-pacing for budget Android 10 phones
  const minFrameMs = lock30 ? 31.5 : 0;
  const rawElapsed = now - lastFrameTime;
  if (minFrameMs > 0 && rawElapsed < minFrameMs) return;

  const dt = Math.min(rawElapsed / 1000, 0.05);
  lastFrameTime = now;

  // FPS measurement & AUTO Dynamic Resolution Scaling
  fpsFrames += 1;
  fpsAccum += Math.max(0.001, rawElapsed / 1000);
  if (fpsAccum >= 1.25) {
    currentFps = fpsFrames / fpsAccum;
    fpsFrames = 0;
    fpsAccum = 0;
    if (gfxMode === 'auto' && gameStarted && !gamePaused) {
      if (currentFps < (lock30 ? 22 : 27) && activePixelRatio > 0.72) {
        applyPixelRatio(activePixelRatio - 0.12);
      } else if (currentFps > (lock30 ? 28.5 : 50) && activePixelRatio < (isMobile ? 1.15 : 1.5)) {
        applyPixelRatio(activePixelRatio + 0.08);
      }
    }
  }

  if (gamePaused) {
    renderer.render(scene, camera);
    return;
  }

  syncLegacyKeysFromInput();

  const inside = interiors.isInside();
  const hour = dayNight.hour ?? 10;
  const isNight = hour >= 18 || hour < 6;
  let targetPos = player.mesh.position;
  let desiredFov = 64;

  if (player.inVehicle && !inside) {
    const v = player.inVehicle;
    const vKind = getVehicleKind(v);
    vehicles.drive(v, keys, dt);
    targetPos = v.mesh.position;
    player.mesh.position.copy(targetPos);

    // World bounds keep vehicles inside Bogura City
    v.mesh.position.x = THREE.MathUtils.clamp(v.mesh.position.x, -238, 238);
    v.mesh.position.z = THREE.MathUtils.clamp(v.mesh.position.z, -278, 238);

    const spd = Math.abs(v.speed || 0);
    desiredFov = Math.min(78, 64 + spd * 0.4);
    sound.updateEngine(true, spd, vKind);
    thirdPersonCam.setModeDistance('vehicle');
  } else {
    const move = input.getCombinedMove();
    const moveX = move.x || ((keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0));
    const moveY = move.y || ((keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0));
    const sprint = Boolean(keys.ShiftLeft);
    const yaw = thirdPersonCam.getYaw();

    moveForwardVec.set(-Math.sin(yaw), 0, -Math.cos(yaw));
    moveRightVec.set(Math.cos(yaw), 0, -Math.sin(yaw));
    desiredMove.set(0, 0, 0).addScaledVector(moveForwardVec, moveY).addScaledVector(moveRightVec, moveX);

    if (desiredMove.lengthSq() > 0.0001) {
      desiredMove.normalize();
      const speed = sprint ? 9.4 : 5.2;
      desiredFov = sprint ? 70 : 64;
      player.mesh.position.addScaledVector(desiredMove, speed * dt);
      player.mesh.rotation.y = Math.atan2(desiredMove.x, desiredMove.z);
      if (!inside) sound.playFootstep();
    }

    if (inside) {
      player.mesh.position.y = 0;
      interiors.clampPlayer(player.mesh.position);
    } else {
      resolveSimpleColliders(player.mesh.position);
      player.mesh.position.x = THREE.MathUtils.clamp(player.mesh.position.x, -238, 238);
      player.mesh.position.z = THREE.MathUtils.clamp(player.mesh.position.z, -278, 238);
    }

    // Call player.update for animations/swimming without letting it double-translate X/Z
    const preX = player.mesh.position.x;
    const preZ = player.mesh.position.z;
    if (typeof player.update === 'function') {
      player.update(keys, map, dt);
    }
    if (Math.abs(player.mesh.position.x - preX) > 0.0005 || Math.abs(player.mesh.position.z - preZ) > 0.0005) {
      player.mesh.position.x = preX;
      player.mesh.position.z = preZ;
    }
    if (inside) player.mesh.position.y = 0;

    // Water splash SFX outdoors
    if (!inside && typeof map?.checkWaterAt === 'function') {
      const inWater = Boolean(map.checkWaterAt(player.mesh.position.x, player.mesh.position.z));
      if (inWater && !wasInWater) sound.playSplash();
      wasInWater = inWater;
    } else {
      wasInWater = false;
    }

    targetPos = player.mesh.position;
    sound.updateEngine(false, 0);
    thirdPersonCam.setModeDistance('foot');

    if (!inside && targetPos.z < -120 && targetPos.z > -170) {
      sound.startRomanticMusic();
    }
  }

  currentTargetPos.copy(targetPos);

  // Only recompute projection matrix when FOV meaningfully changes
  const nextFov = THREE.MathUtils.lerp(camera.fov, desiredFov, 1 - Math.exp(-6 * dt));
  if (Math.abs(nextFov - camera.fov) > 0.05) {
    camera.fov = nextFov;
    camera.updateProjectionMatrix();
  }

  // World & Interior updates
  if (inside) {
    interiors.update(dt, targetPos);
  } else {
    dayNight.update(targetPos);
    vehicles.update?.(dt, targetPos, isNight);
    traffic.update(dt, targetPos, isNight);
    interiors.update(dt, targetPos);
    if (beaconGroup.visible) {
      beaconRing.rotation.z += dt * 1.4;
      const pulse = 1 + Math.sin(now * 0.005) * 0.14;
      beaconRing.scale.set(pulse, pulse, 1);
    }
  }

  // Wanted decay over time
  if (wantedLevel > 0) {
    wantedDecayTimer += dt;
    if (wantedDecayTimer > 30) {
      wantedDecayTimer = 0;
      wantedLevel = Math.max(0, wantedLevel - 1);
      saveProgress();
    }
  }

  // Auto Bangladeshi Bangla voice (Girl Momo / Boy Rafi + all NPCs + Missions)
  if (gameStarted) {
    sound.updateAutoVoice(targetPos, {
      stage: missionStage,
      insideId: interiors.getCurrent()?.id || null,
      inVehicle: Boolean(player.inVehicle),
      vehicleKind: player.inVehicle ? getVehicleKind(player.inVehicle) : '',
      speed: player.inVehicle?.speed || 0,
      wantedStars: wantedLevel,
      isNight,
      nearMomo: targetPos.distanceTo(momoMeetPos) < 18
    });
  }

  // Camera follow + Interior wall clamp so camera never clips outside rooms
  thirdPersonCam.update(dt, targetPos, inside ? [] : colliders);
  if (inside) {
    const cur = interiors.getCurrent();
    if (cur) {
      camera.position.x = THREE.MathUtils.clamp(camera.position.x, cur.centerX - cur.w / 2 + 0.55, cur.centerX + cur.w / 2 - 0.55);
      camera.position.z = THREE.MathUtils.clamp(camera.position.z, cur.centerZ - cur.d / 2 + 0.55, cur.centerZ + cur.d / 2 - 0.55);
      camera.position.y = THREE.MathUtils.clamp(camera.position.y, 1.35, cur.h - 0.45);
      camera.lookAt(targetPos.x, targetPos.y + 1.45, targetPos.z);
    }
  }

  if (cameraShake > 0.001) {
    camera.position.x += (Math.random() - 0.5) * cameraShake;
    camera.position.y += (Math.random() - 0.5) * cameraShake;
    cameraShake = Math.max(0, cameraShake - dt * 0.9);
  }

  // Throttled HUD, Context Buttons & Minimap updates (big win on Android 10!)
  const worldPos = getWorldPosForHUD();
  const dist = checkMissionProgress(worldPos);
  hudTimer += dt;
  if (hudTimer >= 0.22) {
    hudTimer = 0;
    updateHUD(dist);
    updateContextButtons(targetPos);
  }
  minimapTimer += dt;
  if (minimapTimer >= 0.12) {
    minimapTimer = 0;
    drawMinimap();
  }

  renderer.render(scene, camera);
}

// ==================== INITIALIZE & SHOW PLAY BUTTON ====================
updatePedalPad(false, 'foot');
updateHUD();
drawMinimap();
setLoadProgress(100, 'বগুড়া সিটি রেডি!');
btnVoice.textContent = voiceEnabled ? '🗣️' : '🔕';

const playBtn = loader.querySelector('#sv-play-btn');
playBtn.style.display = 'inline-flex';
playBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  sound.unlock();
  gameStarted = true;
  loader.style.opacity = '0';
  setTimeout(() => loader.remove(), 380);
  sound.playMissionStart(missionStage + 1);
  showToast('স্বাগতম ভাটকান্দি OUR HOUSE-এ! 🚪 ঘরে ঢুকো বা 🚗 গাড়িতে ওঠো', 3000);
}, { once: true });

window.addEventListener('pagehide', () => {
  saveProgress();
  cancelAnimationFrame(rafId);
  window.removeEventListener('resize', onResize);
  window.removeEventListener('keydown', onKeyDown);
  window.removeEventListener('keyup', onKeyUp);
  document.removeEventListener('visibilitychange', onVisibilityChange);
  canvas.removeEventListener('webglcontextlost', onContextLost);
  canvas.removeEventListener('webglcontextrestored', onContextRestored);
  input.off?.('action', onAction);
  joystick.dispose?.();
  touchCamera.dispose?.();
  input.dispose?.();
  sound.dispose?.();
  renderer.dispose?.();
}, { once: true });

rafId = requestAnimationFrame(animate);
