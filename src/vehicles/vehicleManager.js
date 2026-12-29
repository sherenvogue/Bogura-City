import * as THREE from 'three';

/**
 * 20 Connected GTA 6-Style Missions for BOGURA CITY: SHERENVOGUE
 * Act I  (1-5):   Bhatkandy Gram Bangla, Doi, Pouro Park, Naz Garden, Komna Bhai Election
 * Act II (6-10):  Momo Inn, Kazi Marriage, Korotoya Ship, Mahasthangarh History, Dance Club
 * Act III(11-15): Supply Run, Satmatha Heist, Police Arrest & Momo Bailout, Chase, Recon
 * Act IV (16-20): Cantonment Infiltration, Helicopter Heist, Rescue, Final Boss, Village Gala
 */
export const STORY_MISSIONS = [
  {
    id: 1, act: 1, chapter: 'চ্যাপ্টার ১',
    title: 'ভাটকান্দির ভোর ও বগুড়া দই',
    location: 'বগুড়া দই ঘর',
    x: -22, z: -16, radius: 14, reward: 20000, wantedDelta: 0,
    recommendedVehicle: 'Bogura Street Bike',
    requiresOutfit: null, isRomantic: false, hasHistory: false,
    voice: 'ভাটকান্দি গ্রাম বাংলার ভোর। বাইক নিয়ে বগুড়া দই ঘর থেকে মোমোর জন্য দই আনো।'
  },
  {
    id: 2, act: 1, chapter: 'চ্যাপ্টার ২',
    title: 'পৌর পার্কে প্রথম দেখা',
    location: 'পৌর পার্ক',
    x: 34, z: -46, radius: 15, reward: 25000, wantedDelta: 0,
    recommendedVehicle: 'Bogura Street Bike',
    requiresOutfit: null, isRomantic: true, hasHistory: false,
    voice: 'দই নিয়ে পৌর পার্কে যাও। মোমো গাছের ছায়ায় অপেক্ষা করছে।'
  },
  {
    id: 3, act: 1, chapter: 'চ্যাপ্টার ৩',
    title: 'শেরেনভোগে প্রথম শপিং',
    location: 'SherenVogue Showroom',
    x: 28, z: 48, radius: 14, reward: 30000, wantedDelta: 0,
    recommendedVehicle: 'Padma Sedan',
    requiresOutfit: 'royal_suit', isRomantic: true, hasHistory: false,
    voice: 'হোটেল নাজ গার্ডেনের ডিনারের জন্য শেরেনভোগ শোরুম থেকে রয়্যাল স্যুট কিনো।'
  },
  {
    id: 4, act: 1, chapter: 'চ্যাপ্টার ৪',
    title: 'হোটেল নাজ গার্ডেনে ডিনার ও ষড়যন্ত্র',
    location: 'হোটেল নাজ গার্ডেন',
    x: 68, z: -32, radius: 16, reward: 40000, wantedDelta: 0,
    recommendedVehicle: 'Padma Sedan',
    requiresOutfit: 'royal_suit', isRomantic: true, hasHistory: false,
    voice: 'রয়্যাল স্যুট পরে হোটেল নাজ গার্ডেনে চলো। কবির এখানে ভাটকান্দি নিয়ে ষড়যন্ত্র করছে।'
  },
  {
    id: 5, act: 1, chapter: 'চ্যাপ্টার ৫',
    title: 'কমনা ভাইয়ের কুত্তা মার্কা প্রচারণা',
    location: 'ভাটকান্দি গ্রাম',
    x: -14, z: 42, radius: 18, reward: 45000, wantedDelta: 1,
    recommendedVehicle: 'CNG অটোরিকশা',
    requiresOutfit: null, isRomantic: false, hasHistory: false,
    voice: 'ভাটকান্দি ফিরে কমনা ভাইয়ের কুত্তা মার্কা প্রতীকের বাড়ি বাড়ি প্রচারণা চালাও।'
  },
  {
    id: 6, act: 2, chapter: 'চ্যাপ্টার ৬',
    title: 'মম ইন পার্ক ও ৫-স্টার হোটেল',
    location: 'মম ইন পার্ক',
    x: 0, z: -140, radius: 18, reward: 55000, wantedDelta: 0,
    recommendedVehicle: 'BMW M-Series Style',
    requiresOutfit: null, isRomantic: true, hasHistory: false,
    voice: 'বিএমডব্লিউ নিয়ে মোমোকে মম ইন পার্ক ও ৫-স্টার হোটেলে নিয়ে যাও।'
  },
  {
    id: 7, act: 2, chapter: 'চ্যাপ্টার ৭',
    title: 'কাজী অফিসে শুভ বিবাহ',
    location: 'কাজী অফিস',
    x: -42, z: 42, radius: 15, reward: 80000, wantedDelta: 0,
    recommendedVehicle: 'SherenVogue Royal Limo',
    requiresOutfit: 'wedding_pack', isRomantic: true, hasHistory: false,
    voice: 'শেরেনভোগ থেকে বিয়ের পোশাক নিয়ে লিমুজিনে কাজী অফিসে চলো। আজ শুভ বিবাহ!'
  },
  {
    id: 8, act: 2, chapter: 'চ্যাপ্টার ৮',
    title: 'করতোয়া নদীতে নৌকা বিহার ও জাহাজে পলায়ন',
    location: 'করতোয়া নদী',
    x: -95, z: -40, radius: 22, reward: 70000, wantedDelta: 1,
    recommendedVehicle: 'Korotoya Speedboat',
    requiresOutfit: null, isRomantic: true, hasHistory: false,
    voice: 'করতোয়া নদীতে কবিরের হামলা হয়েছে! সাঁতার কেটে বড় জাহাজে উঠে মোমোকে বাঁচাও।'
  },
  {
    id: 9, act: 2, chapter: 'চ্যাপ্টার ৯',
    title: 'পুণ্ড্রনগরের ইতিহাস ও আসল দলিল',
    location: 'মহাস্থানগড়',
    x: -40, z: -230, radius: 20, reward: 85000, wantedDelta: 0,
    recommendedVehicle: 'Toyota GR Supra Style',
    requiresOutfit: null, isRomantic: true, hasHistory: true,
    historyNote: 'মহাস্থানগড় হলো প্রাচীন পুণ্ড্রনগরের রাজধানী—প্রায় ২,৩০০ বছরের পুরনো দুর্গপ্রাচীর, গোবিন্দ ভিটা ও করতোয়া নদীপথ ছিল বাংলার বাণিজ্যের কেন্দ্র।',
    voice: 'মহাস্থানগড়ের প্রাচীন পুণ্ড্রনগরে ইতিহাস জানো এবং ভাটকান্দির আসল জমির দলিলের সূত্র খোঁজো।'
  },
  {
    id: 10, act: 2, chapter: 'চ্যাপ্টার ১০',
    title: 'বগুড়া ড্যান্স ক্লাব ও বার ইন্টেল',
    location: 'বগুড়া ড্যান্স ক্লাব ও বার',
    x: 82, z: 30, radius: 16, reward: 95000, wantedDelta: 1,
    recommendedVehicle: 'Jamuna SUV',
    requiresOutfit: 'club_gold', isRomantic: true, hasHistory: false,
    voice: 'ব্ল্যাক অ্যান্ড গোল্ড জ্যাকেট পরে ড্যান্স ক্লাব ও বারে যাও। সেখান থেকে ভল্টের নকশা মিলবে।'
  },
  {
    id: 11, act: 3, chapter: 'চ্যাপ্টার ১১',
    title: 'রাজা বাজার ও স্টেশন রোড সাপ্লাই',
    location: 'স্টেশন রোড',
    x: -75, z: 95, radius: 18, reward: 90000, wantedDelta: 1,
    recommendedVehicle: 'Barind Heavy Truck',
    requiresOutfit: null, isRomantic: false, hasHistory: false,
    voice: 'রাজা বাজার থেকে ট্রাক নিয়ে স্টেশন রোডে সাপ্লাই পিকআপ করো।'
  },
  {
    id: 12, act: 3, chapter: 'চ্যাপ্টার ১২',
    title: 'সাতমাথা ব্যাংক হাইস্ট',
    location: 'সাতমাথা',
    x: 0, z: 0, radius: 18, reward: 220000, wantedDelta: 3,
    recommendedVehicle: 'ব্ল্যাক গেটঅ্যাওয়ে কার',
    requiresOutfit: null, isRomantic: false, hasHistory: false,
    voice: 'ব্ল্যাক গেটঅ্যাওয়ে কার নিয়ে সাতমাথা ব্যাংকে ঢোকো। গ্রামবাসীর লুট হওয়া টাকা উদ্ধার করো।'
  },
  {
    id: 13, act: 3, chapter: 'চ্যাপ্টার ১৩',
    title: 'থানা অ্যারেস্ট ও মোমোর জামিন',
    location: 'বগুড়া থানা',
    x: -58, z: -18, radius: 16, reward: 60000, wantedDelta: -3,
    recommendedVehicle: 'Audi RS Style',
    requiresOutfit: null, isRomantic: true, hasHistory: false,
    voice: 'পুলিশ ব্লকে ধরা পড়েছো! মোমো অডি নিয়ে থানায় আসছে আসল প্রমাণ দিয়ে জামিন করাতে।'
  },
  {
    id: 14, act: 3, chapter: 'চ্যাপ্টার ১৪',
    title: 'শেরপুর রোডে হাই-স্পিড ধাওয়া',
    location: 'শেরপুর রোড',
    x: -18, z: 175, radius: 20, reward: 110000, wantedDelta: 2,
    recommendedVehicle: 'Porsche 911 GT Style',
    requiresOutfit: null, isRomantic: false, hasHistory: false,
    voice: 'জামিনের পরই কবিরের হামলা! স্পোর্টস বাইক বা পোরশে নিয়ে শেরপুর রোডে ফুল স্পিডে পালাও।'
  },
  {
    id: 15, act: 3, chapter: 'চ্যাপ্টার ১৫',
    title: 'ক্যান্টনমেন্ট নজরদারি (রেকন)',
    location: 'বগুড়া ক্যান্টনমেন্ট গেট',
    x: 122, z: -148, radius: 18, reward: 125000, wantedDelta: 2,
    recommendedVehicle: 'Lexus LX SUV Style',
    requiresOutfit: 'tactical_stealth', isRomantic: false, hasHistory: false,
    voice: 'ট্যাকটিক্যাল ড্রেস পরে বগুড়া ক্যান্টনমেন্টের গেট ও গার্ডদের গতিবিধি দেখে নাও।'
  },
  {
    id: 16, act: 4, chapter: 'চ্যাপ্টার ১৬',
    title: 'ক্যান্টনমেন্টে গোপন অনুপ্রবেশ',
    location: 'ক্যান্টনমেন্ট হ্যাঙ্গার',
    x: 138, z: -162, radius: 14, reward: 150000, wantedDelta: 3,
    recommendedVehicle: 'Cantonment Patrol Jeep',
    requiresOutfit: 'tactical_stealth', isRomantic: false, hasHistory: false,
    voice: 'শব্দ না করে আর্মি গার্ডদের চোখ ফাঁকি দিয়ে হেলিপ্যাড হ্যাঙ্গারে ঢোকো!'
  },
  {
    id: 17, act: 4, chapter: 'চ্যাপ্টার ১৭',
    title: 'ক্যান্টনমেন্ট থেকে হেলিকপ্টার চুরি!',
    location: 'ক্যান্টনমেন্ট হেলিপ্যাড',
    x: 145, z: -165, radius: 14, reward: 350000, wantedDelta: 5,
    recommendedVehicle: 'Cantonment Stealth Heli',
    requiresOutfit: 'tactical_stealth', isRomantic: false, hasHistory: false,
    voice: 'হেলিকপ্টারে উঠে আকাশে উড়ে পড়ো! পাঁচ স্টার ওয়ান্টেড—করতোয়ার ওপর দিয়ে পালাও!'
  },
  {
    id: 18, act: 4, chapter: 'চ্যাপ্টার ১৮',
    title: 'বড়গোলা এয়ারড্রপ ও রেসকিউ',
    location: 'বড়গোলা',
    x: 120, z: -110, radius: 22, reward: 180000, wantedDelta: 2,
    recommendedVehicle: 'Cantonment Stealth Heli',
    requiresOutfit: null, isRomantic: true, hasHistory: false,
    voice: 'হেলিকপ্টার নিয়ে বড়গোলায় আটকে পড়া মোমো ও কমনা ভাইকে উদ্ধার করো!'
  },
  {
    id: 19, act: 4, chapter: 'চ্যাপ্টার ১৯',
    title: 'মহাস্থানগড়ে শেষ যুদ্ধ (কবিরের পতন)',
    location: 'মহাস্থানগড় দুর্গ',
    x: -40, z: -230, radius: 18, reward: 500000, wantedDelta: -5,
    recommendedVehicle: 'Cantonment Stealth Heli',
    requiresOutfit: null, isRomantic: false, hasHistory: true,
    voice: 'ঐতিহাসিক মহাস্থানগড়ের প্রাচীরে কবির সামনে! ফাইট বাটন চেপে শেষ লড়াই জিতে নাও!'
  },
  {
    id: 20, act: 4, chapter: 'চ্যাপ্টার ২০',
    title: 'ভাটকান্দি উৎসব ও শেরেনভোগ ফ্যাশন গালা',
    location: 'ভাটকান্দি OUR HOUSE',
    x: 0, z: 26, radius: 16, reward: 750000, wantedDelta: 0,
    recommendedVehicle: 'Mercedes S-Class Style',
    requiresOutfit: 'club_gold', isRomantic: true, hasHistory: false,
    voice: 'ভাটকান্দি স্বাধীন! OUR HOUSE-এ উৎসব শেষে মোমোকে নিয়ে শেরেনভোগ ফ্যাশন গালায় চলো।'
  }
];

/**
 * 24 Vivid, Realistic Vehicles (Front faces -Z to match drive() movement)
 */
const VEHICLE_SPECS = [
  // Core Story Vehicles
  { id: 'cng_1', type: 'CNG অটোরিকশা', kind: 'cng', color: 0x047857, accent: 0xfacc15, size: [1.85, 1.48, 3.35], pos: [10, 0, 28], maxSpeed: 22 },
  { id: 'heist_car', type: 'ব্ল্যাক গেটঅ্যাওয়ে কার', kind: 'car', style: 'muscle', color: 0x0b0f17, accent: 0xd4af37, size: [2.15, 1.24, 4.9], pos: [-12, 0, 12], maxSpeed: 39 },
  { id: 'car_red', type: 'প্রাইভেট কার', kind: 'car', style: 'sedan', color: 0xdc2626, accent: 0xe2e8f0, size: [2.08, 1.24, 4.7], pos: [250, 0, -25], maxSpeed: 31 },

  // Bikes
  { id: 'bike_sport', type: 'Bengal Sport Bike', kind: 'bike', color: 0xe11d48, accent: 0xf8fafc, size: [0.82, 1.02, 2.25], pos: [6, 0, 18], maxSpeed: 40, isBike: true },
  { id: 'bike_street', type: 'Bogura Street Bike', kind: 'bike', color: 0x0284c7, accent: 0x1e293b, size: [0.8, 1.0, 2.12], pos: [-6, 0, 19], maxSpeed: 32, isBike: true },

  // 12+ Luxury & City Private Cars (unique non-overlapping spawns)
  { id: 'bmw_m', type: 'BMW M-Series Style', kind: 'car', style: 'bmw', color: 0x1d4ed8, accent: 0x0f172a, size: [2.12, 1.18, 4.72], pos: [14, 0, 8], maxSpeed: 40 },
  { id: 'audi_rs', type: 'Audi RS Style', kind: 'car', style: 'audi', color: 0xdbeafe, accent: 0x111827, size: [2.14, 1.16, 4.76], pos: [22, 0, 10], maxSpeed: 39 },
  { id: 'benz_s', type: 'Mercedes S-Class Style', kind: 'car', style: 'benz', color: 0x18181b, accent: 0xe2e8f0, size: [2.18, 1.28, 5.18], pos: [62, 0, -26], maxSpeed: 36 },
  { id: 'porsche_911', type: 'Porsche 911 GT Style', kind: 'car', style: 'porsche', color: 0xb91c1c, accent: 0xfef08a, size: [2.08, 1.04, 4.52], pos: [10, 0, -132], maxSpeed: 44 },
  { id: 'toyota_gr', type: 'Toyota GR Supra Style', kind: 'car', style: 'sport', color: 0xf59e0b, accent: 0x111827, size: [2.06, 1.08, 4.38], pos: [-18, 0, 6], maxSpeed: 38 },
  { id: 'lexus_lx', type: 'Lexus LX SUV Style', kind: 'car', style: 'suv', color: 0x334155, accent: 0xd4af37, size: [2.32, 1.62, 5.05], pos: [-26, 0, -24], maxSpeed: 32 },
  { id: 'padma_sedan', type: 'Padma Sedan', kind: 'car', style: 'sedan', color: 0xe2e8f0, accent: 0x475569, size: [2.05, 1.24, 4.68], pos: [36, 0, 38], maxSpeed: 30 },
  { id: 'jamuna_suv', type: 'Jamuna SUV', kind: 'car', style: 'suv', color: 0x0f766e, accent: 0x1e293b, size: [2.34, 1.62, 5.0], pos: [76, 0, 24], maxSpeed: 29 },
  { id: 'korotoya_coupe', type: 'Korotoya Coupe', kind: 'car', style: 'sport', color: 0xd4af37, accent: 0x09090b, size: [2.12, 1.1, 4.44], pos: [26, 0, -38], maxSpeed: 39 },
  { id: 'varendra_wagon', type: 'Varendra Wagon', kind: 'car', style: 'sedan', color: 0x475569, accent: 0xf8fafc, size: [2.1, 1.38, 4.82], pos: [-34, 0, 36], maxSpeed: 27 },
  { id: 'taxi_satmatha', type: 'Satmatha Taxi', kind: 'car', style: 'taxi', color: 0xeab308, accent: 0x111827, size: [2.04, 1.26, 4.6], pos: [-16, 0, -8], maxSpeed: 29 },
  { id: 'police_cruiser', type: 'Bogura Police Cruiser', kind: 'car', style: 'police', color: 0x0f172a, accent: 0xf8fafc, size: [2.16, 1.34, 4.86], pos: [-50, 0, -16], maxSpeed: 36 },
  { id: 'sheren_limo', type: 'SherenVogue Royal Limo', kind: 'car', style: 'limo', color: 0x09090b, accent: 0xd4af37, size: [2.2, 1.34, 6.8], pos: [36, 0, 52], maxSpeed: 28 },

  // Utility, Heavy & Bus
  { id: 'barind_truck', type: 'Barind Heavy Truck', kind: 'truck', color: 0x9a3412, accent: 0xfacc15, size: [2.58, 2.25, 7.6], pos: [98, 0, 26], maxSpeed: 22 },
  { id: 'delta_pickup', type: 'Delta Pickup', kind: 'pickup', color: 0x3b82f6, accent: 0x1e293b, size: [2.22, 1.48, 5.15], pos: [-68, 0, 90], maxSpeed: 27 },
  { id: 'bogura_bus', type: 'Bogura City Bus', kind: 'bus', color: 0xea580c, accent: 0xfef3c7, size: [2.7, 2.45, 9.4], pos: [24, 0, -14], maxSpeed: 22 },

  // Water: Speedboat + Large River Ship
  { id: 'korotoya_boat', type: 'Korotoya Speedboat', kind: 'boat', color: 0xf8fafc, accent: 0x0284c7, size: [2.4, 0.92, 6.4], pos: [-95, 0.1, 20], maxSpeed: 22, isWater: true },
  { id: 'korotoya_ship', type: 'Korotoya River Ship', kind: 'ship', color: 0x1e3a8a, accent: 0xd97706, size: [4.8, 2.2, 14.8], pos: [-95, 0.15, -55], maxSpeed: 14, isWater: true },

  // Cantonment Military Vehicles
  { id: 'army_jeep', type: 'Cantonment Patrol Jeep', kind: 'car', style: 'army', color: 0x3f4d2d, accent: 0x1c2115, size: [2.18, 1.55, 4.65], pos: [130, 0, -155], maxSpeed: 31 },
  { id: 'heli_cantonment', type: 'Cantonment Stealth Heli', kind: 'helicopter', color: 0x334155, accent: 0x3f4d2d, size: [2.45, 1.75, 7.2], pos: [145, 0.2, -165], maxSpeed: 42, isAir: true }
];

/**
 * Realistic, Anatomically Proportioned Bangali Characters & Story Cast
 * Skin tones cover authentic South Asian warm/olive/wheat/deep-brown variations.
 */
const CHARACTER_SPECS = [
  // Core Story Cast
  { id: 'momo', name: 'মোমো (Momo)', role: 'wife', gender: 'f', skin: 0xd8a178, top: 0xe11d48, bottom: 0xfda4af, accent: 0xfacc15, hair: 0x160f0d, outfit: 'saree', bindi: true, pos: [34, 0, -44], walkRadius: 3.5 },
  { id: 'kabir', name: 'কবির (Kabir)', role: 'boss', gender: 'm', skin: 0xb17950, top: 0x111827, bottom: 0x1f2937, accent: 0xdc2626, hair: 0x0a0a0a, outfit: 'suit', beard: true, sunglasses: true, pos: [-40, 0, -230], walkRadius: 2.2 },
  { id: 'komna_bhai', name: 'কমনা ভাই', role: 'candidate', gender: 'm', skin: 0xbc8257, top: 0xf8fafc, bottom: 0x0f172a, accent: 0x16a34a, hair: 0x262626, outfit: 'panjabi', beard: true, mustache: true, pos: [-14, 0, 42], walkRadius: 4.5 },
  { id: 'kazi_shaheb', name: 'কাজী সাহেব', role: 'kazi', gender: 'm', skin: 0xb88159, top: 0xf1f5f9, bottom: 0xe2e8f0, accent: 0x15803d, hair: 0x4b5563, outfit: 'panjabi', beard: true, topi: true, pos: [-42, 0, 42], walkRadius: 1.2 },
  { id: 'sv_stylist', name: 'শেরেনভোগ স্টাইলিস্ট', role: 'shop', gender: 'f', skin: 0xcf976e, top: 0x18181b, bottom: 0x09090b, accent: 0xd4af37, hair: 0x140d0a, outfit: 'salwar', pos: [28, 0, 44], walkRadius: 2.0 },
  { id: 'historian', name: 'ইতিহাসবিদ (মহাস্থানগড়)', role: 'guide', gender: 'm', skin: 0xaa734b, top: 0x92400e, bottom: 0x3f3f46, accent: 0xfef3c7, hair: 0x52525b, outfit: 'panjabi', glasses: true, pos: [-30, 0, -220], walkRadius: 3.0 },
  { id: 'club_informant', name: 'ইনফরমার (বার)', role: 'intel', gender: 'm', skin: 0xc2895f, top: 0x581c87, bottom: 0x09090b, accent: 0xf43f5e, hair: 0x0d0d0d, outfit: 'suit', sunglasses: true, pos: [80, 0, 28], walkRadius: 2.5 },

  // Bhatkandy Gram Bangla Villagers (authentic lungi/saree/panjabi/colors)
  { id: 'villager_1', name: 'রহিম চাচা', role: 'villager', gender: 'm', skin: 0x9d6741, top: 0xfef3c7, bottom: 0x0369a1, hair: 0x3f3f46, outfit: 'lungi', mustache: true, pos: [-16, 0, 32], walkRadius: 5.5 },
  { id: 'villager_2', name: 'সালমা আপা', role: 'villager', gender: 'f', skin: 0xc68e66, top: 0x16a34a, bottom: 0xfde047, accent: 0xdc2626, hair: 0x140d0a, outfit: 'saree', bindi: true, pos: [16, 0, 38], walkRadius: 4.0 },
  { id: 'villager_3', name: 'করিম কৃষক', role: 'villager', gender: 'm', skin: 0x945f3a, top: 0x0284c7, bottom: 0x15803d, hair: 0x171717, outfit: 'lungi', beard: true, pos: [-22, 0, 52], walkRadius: 6.0 },
  { id: 'villager_4', name: 'নাজমা ভাবী', role: 'villager', gender: 'f', skin: 0xcf9a73, top: 0xea580c, bottom: 0x7c2d12, accent: 0xfacc15, hair: 0x110c0a, outfit: 'saree', bindi: true, pos: [18, 0, 56], walkRadius: 3.8 },

  // Satmatha & City Crowd (Colorful, realistic attire)
  { id: 'city_1', name: 'বগুড়া যুবক', role: 'crowd', gender: 'm', skin: 0xc48b61, top: 0x2563eb, bottom: 0x1e293b, hair: 0x111111, outfit: 'shirt', pos: [8, 0, -6], walkRadius: 6.5 },
  { id: 'city_2', name: 'কলেজ ছাত্রী', role: 'crowd', gender: 'f', skin: 0xd49c74, top: 0x9333ea, bottom: 0xfce7f3, accent: 0xfacc15, hair: 0x160f0d, outfit: 'salwar', bindi: true, pos: [-10, 0, -14], walkRadius: 5.5 },
  { id: 'doi_seller', name: 'দই বিক্রেতা', role: 'shop', gender: 'm', skin: 0xb67e55, top: 0xf8fafc, bottom: 0x9a3412, hair: 0x1f2937, outfit: 'panjabi', mustache: true, pos: [-22, 0, -18], walkRadius: 1.5 },

  // Pouro Park & Dance Club Couples
  { id: 'park_m1', name: 'পার্ক প্রেমিক', role: 'couple', gender: 'm', skin: 0xc89066, top: 0x0ea5e9, bottom: 0x1e293b, hair: 0x0f0f0f, outfit: 'shirt', pos: [38, 0, -49], walkRadius: 1.0, faceYaw: Math.PI * 0.5 },
  { id: 'park_f1', name: 'পার্ক প্রেমিকা', role: 'couple', gender: 'f', skin: 0xda9f78, top: 0xf43f5e, bottom: 0xfff1f2, accent: 0xfde047, hair: 0x140d0a, outfit: 'salwar', bindi: true, pos: [39.1, 0, -49], walkRadius: 1.0, faceYaw: -Math.PI * 0.5 },
  { id: 'bar_m1', name: 'ক্লাব গেস্ট', role: 'couple', gender: 'm', skin: 0xc1865c, top: 0x18181b, bottom: 0x09090b, accent: 0xd4af37, hair: 0x0a0a0a, outfit: 'suit', pos: [85, 0, 32], walkRadius: 1.2, faceYaw: Math.PI * 0.5 },
  { id: 'bar_f1', name: 'ক্লাব সঙ্গী', role: 'couple', gender: 'f', skin: 0xd79f77, top: 0xd946ef, bottom: 0x4a044e, accent: 0xfacc15, hair: 0x170e0b, outfit: 'saree', pos: [86.0, 0, 32], walkRadius: 1.2, faceYaw: -Math.PI * 0.5 },

  // Bogura Police Officers
  { id: 'police_1', name: 'বগুড়া পুলিশ অফিসার', role: 'police', gender: 'm', skin: 0xae764f, top: 0x1e3a5f, bottom: 0x0f253c, accent: 0xfacc15, hair: 0x111111, outfit: 'police', mustache: true, pos: [-54, 0, -18], walkRadius: 4.0 },
  { id: 'police_2', name: 'ট্রাফিক সার্জেন্ট', role: 'police', gender: 'm', skin: 0xb88058, top: 0x38bdf8, bottom: 0x0f172a, accent: 0xf8fafc, hair: 0x171717, outfit: 'police', sunglasses: true, pos: [4, 0, -10], walkRadius: 3.0 },

  // Bogura Cantonment Army Guards
  { id: 'army_1', name: 'ক্যান্টনমেন্ট গার্ড ১', role: 'army', gender: 'm', skin: 0xa8714a, top: 0x3f4d2d, bottom: 0x2d381f, accent: 0x1c2115, hair: 0x111111, outfit: 'army', beard: false, mustache: true, pos: [124, 0, -150], walkRadius: 6.0 },
  { id: 'army_2', name: 'ক্যান্টনমেন্ট গার্ড ২', role: 'army', gender: 'm', skin: 0xb37b52, top: 0x3f4d2d, bottom: 0x2d381f, accent: 0x1c2115, hair: 0x111111, outfit: 'army', sunglasses: true, pos: [140, 0, -160], walkRadius: 5.5 },
  { id: 'army_3', name: 'হেলিপ্যাড অফিসার', role: 'army', gender: 'm', skin: 0x9e6842, top: 0x3f4d2d, bottom: 0x2d381f, accent: 0xd97706, hair: 0x171717, outfit: 'army', pos: [149, 0, -168], walkRadius: 3.0 }
];

function createWheel(radius, width, rimColor = 0xd1d5db) {
  const wg = new THREE.Group();
  const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 16);
  tireGeo.rotateZ(Math.PI / 2);
  const tire = new THREE.Mesh(tireGeo, new THREE.MeshStandardMaterial({ color: 0x0b0b0e, roughness: 0.88 }));

  const rimGeo = new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, width + 0.02, 12);
  rimGeo.rotateZ(Math.PI / 2);
  const rim = new THREE.Mesh(rimGeo, new THREE.MeshStandardMaterial({ color: rimColor, metalness: 0.82, roughness: 0.25 }));

  const spoke = new THREE.Mesh(new THREE.BoxGeometry(width + 0.04, radius * 1.15, 0.06), new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.7 }));
  wg.add(tire, rim, spoke);
  return wg;
}

/**
 * Detailed Realistic Vehicle Builder (nose / headlights face -Z!)
 */
function buildVehicleMesh(cfg) {
  const root = new THREE.Group();
  const tilt = new THREE.Group();
  root.add(tilt);
  root.userData.bodyTilt = tilt;
  root.userData.wheels = [];
  root.userData.headlights = [];

  const [w, h, d] = cfg.size;
  const paintMat = new THREE.MeshStandardMaterial({ color: cfg.color, metalness: cfg.kind === 'boat' ? 0.25 : 0.68, roughness: cfg.kind === 'truck' ? 0.5 : 0.26 });
  const accentMat = new THREE.MeshStandardMaterial({ color: cfg.accent || 0x111827, metalness: 0.55, roughness: 0.35 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0c192c, metalness: 0.9, roughness: 0.08, transparent: true, opacity: 0.88 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.92, roughness: 0.16 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfffbeb, emissiveIntensity: 0.7 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.55 });

  if (cfg.kind === 'bike') {
    const r = 0.34;
    const fW = createWheel(r, 0.16);
    fW.position.set(0, r, -d * 0.38);
    const rW = createWheel(r, 0.2);
    rW.position.set(0, r, d * 0.38);
    root.add(fW, rW);
    root.userData.wheels.push({ mesh: fW, r }, { mesh: rW, r });

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.38, d * 0.58), paintMat);
    chassis.position.set(0, 0.68, 0.04);
    const tank = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, 0.64), accentMat);
    tank.position.set(0, 0.92, -0.2);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.74), new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.85 }));
    seat.position.set(0, 0.86, 0.38);
    const fork = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.68, 0.12), chromeMat);
    fork.position.set(0, 0.72, -d * 0.34);
    fork.rotation.x = 0.26;
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.86, 8), chromeMat);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(0, 1.06, -d * 0.26);
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.15, 0.12), headMat);
    hl.position.set(0, 0.96, -d * 0.42);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.06), tailMat);
    tl.position.set(0, 0.86, d * 0.48);
    tilt.add(chassis, tank, seat, fork, handle, hl, tl);
    root.userData.headlights.push(hl);
  } else if (cfg.kind === 'helicopter') {
    const fuse = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, h * 0.76, d * 0.56), paintMat);
    fuse.position.set(0, 1.38, -0.35);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(w * 0.46, 16, 12), glassMat);
    nose.scale.set(0.95, 0.72, 1.25);
    nose.position.set(0, 1.32, -d * 0.36);
    const tailBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.42, d * 0.62, 10), paintMat);
    tailBoom.rotation.x = Math.PI / 2;
    tailBoom.position.set(0, 1.62, d * 0.42);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.35, 0.85), accentMat);
    fin.position.set(0, 2.05, d * 0.72);
    const skidGeo = new THREE.CylinderGeometry(0.06, 0.06, d * 0.58, 8);
    skidGeo.rotateX(Math.PI / 2);
    const sL = new THREE.Mesh(skidGeo, chromeMat);
    sL.position.set(-w * 0.45, 0.25, -0.2);
    const sR = sL.clone();
    sR.position.x = w * 0.45;
    const rotorHub = new THREE.Group();
    rotorHub.position.set(0, 2.38, -0.35);
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.07, 0.34), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 }));
    const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.07, 9.2), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 }));
    rotorHub.add(b1, b2);
    const tailRotor = new THREE.Group();
    tailRotor.position.set(0.16, 2.35, d * 0.74);
    const tb = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.55, 0.16), new THREE.MeshStandardMaterial({ color: 0xfacc15 }));
    tailRotor.add(tb);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), tailMat);
    beacon.position.set(0, 2.75, d * 0.72);
    tilt.add(fuse, nose, tailBoom, fin, sL, sR, rotorHub, tailRotor, beacon);
    root.userData.rotor = rotorHub;
    root.userData.tailRotor = tailRotor;
    root.userData.headlights.push(nose);
  } else if (cfg.kind === 'boat' || cfg.kind === 'ship') {
    const hull = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), paintMat);
    hull.position.y = h * 0.42;
    const bow = new THREE.Mesh(new THREE.ConeGeometry(w * 0.71, d * 0.26, 4), accentMat);
    bow.rotation.x = -Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.position.set(0, h * 0.42, -d * 0.58);
    tilt.add(hull, bow);

    const deckH = cfg.kind === 'ship' ? 2.4 : 0.95;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(w * 0.74, deckH, d * 0.46), cfg.kind === 'ship' ? new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 }) : glassMat);
    cabin.position.set(0, h + deckH * 0.42, cfg.kind === 'ship' ? 0.5 : -0.2);
    tilt.add(cabin);
    if (cfg.kind === 'ship') {
      const upper = new THREE.Mesh(new THREE.BoxGeometry(w * 0.62, 1.35, d * 0.34), glassMat);
      upper.position.set(0, h + deckH + 0.55, -0.4);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(w * 0.96, 0.28, d * 0.96), accentMat);
      rail.position.set(0, h + 0.14, 0);
      tilt.add(upper, rail);
    }
  } else {
    // Cars, CNG, Pickup, Truck, Bus (all nose-first at -Z)
    const wheelR = cfg.kind === 'truck' || cfg.kind === 'bus' ? 0.52 : (cfg.kind === 'cng' ? 0.28 : (cfg.style === 'suv' || cfg.style === 'army' ? 0.46 : 0.38));
    const lowerY = wheelR + h * 0.46;

    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.68, d), paintMat);
    body.position.y = lowerY;
    tilt.add(body);

    const bumperF = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.22, 0.24), accentMat);
    bumperF.position.set(0, wheelR + 0.12, -d * 0.5);
    const bumperR = bumperF.clone();
    bumperR.position.z = d * 0.5;
    tilt.add(bumperF, bumperR);

    if (cfg.kind === 'cng') {
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(w * 0.92, h * 0.58, d * 0.72), accentMat);
      canopy.position.set(0, lowerY + h * 0.58, 0.22);
      const windshield = new THREE.Mesh(new THREE.BoxGeometry(w * 0.84, h * 0.46, 0.12), glassMat);
      windshield.position.set(0, lowerY + h * 0.52, -d * 0.22);
      windshield.rotation.x = 0.2;
      tilt.add(canopy, windshield);
      const fW = createWheel(wheelR, 0.22, 0x9ca3af);
      fW.position.set(0, wheelR, -d * 0.38);
      const rWL = createWheel(wheelR, 0.22, 0x9ca3af);
      rWL.position.set(-w * 0.46, wheelR, d * 0.3);
      const rWR = rWL.clone();
      rWR.position.x = w * 0.46;
      root.add(fW, rWL, rWR);
      root.userData.wheels.push({ mesh: fW, r: wheelR }, { mesh: rWL, r: wheelR }, { mesh: rWR, r: wheelR });
    } else {
      const cabinLen = cfg.kind === 'bus' ? d * 0.92 : (cfg.kind === 'truck' ? d * 0.28 : (cfg.kind === 'pickup' ? d * 0.36 : d * 0.56));
      const cabinZ = cfg.kind === 'bus' ? 0 : (cfg.kind === 'truck' ? -d * 0.34 : (cfg.kind === 'pickup' ? -d * 0.12 : 0.18));
      const cabinH = cfg.kind === 'bus' ? h * 0.72 : h * 0.58;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, cabinH, cabinLen), cfg.kind === 'bus' ? accentMat : paintMat);
      cabin.position.set(0, lowerY + h * 0.34 + cabinH * 0.46, cabinZ);
      tilt.add(cabin);

      const glassBand = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, cabinH * 0.68, cabinLen * 0.94), glassMat);
      glassBand.position.copy(cabin.position);
      tilt.add(glassBand);

      if (cfg.kind === 'truck') {
        const cargo = new THREE.Mesh(new THREE.BoxGeometry(w * 0.96, h * 0.95, d * 0.66), accentMat);
        cargo.position.set(0, lowerY + h * 0.42, d * 0.16);
        tilt.add(cargo);
      }

      // 4 wheels
      const zOff = d * (cfg.kind === 'limo' ? 0.36 : 0.32);
      const xOff = w * 0.48;
      [[-xOff, -zOff], [xOff, -zOff], [-xOff, zOff], [xOff, zOff]].forEach(([wx, wz]) => {
        const wh = createWheel(wheelR, 0.26, cfg.style === 'bmw' || cfg.style === 'porsche' ? 0xf8fafc : 0xcbd5e1);
        wh.position.set(wx, wheelR, wz);
        root.add(wh);
        root.userData.wheels.push({ mesh: wh, r: wheelR });
      });

      // Signature side mirrors
      const mirL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.12), accentMat);
      mirL.position.set(-w * 0.52, lowerY + h * 0.34, cabinZ - cabinLen * 0.38);
      const mirR = mirL.clone();
      mirR.position.x = w * 0.52;
      tilt.add(mirL, mirR);
    }

    // Headlights at front (-Z) & Taillights at rear (+Z)
    const hlGeo = new THREE.BoxGeometry(w * 0.22, 0.15, 0.08);
    const hlL = new THREE.Mesh(hlGeo, headMat);
    hlL.position.set(-w * 0.32, lowerY + 0.08, -d * 0.5 - 0.02);
    const hlR = hlL.clone();
    hlR.position.x = w * 0.32;
    const tlL = new THREE.Mesh(new THREE.BoxGeometry(w * 0.24, 0.14, 0.08), tailMat);
    tlL.position.set(-w * 0.3, lowerY + 0.08, d * 0.5 + 0.02);
    const tlR = tlL.clone();
    tlR.position.x = w * 0.3;
    tilt.add(hlL, hlR, tlL, tlR);
    root.userData.headlights.push(hlL, hlR);

    // Brand-inspired signature grilles & roof accessories (at front -Z)
    if (cfg.style === 'bmw') {
      const kL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.08), chromeMat);
      const kR = kL.clone();
      kL.position.set(-0.18, lowerY, -d * 0.5 - 0.03);
      kR.position.set(0.18, lowerY, -d * 0.5 - 0.03);
      tilt.add(kL, kR);
    } else if (cfg.style === 'audi') {
      const gr = new THREE.Mesh(new THREE.BoxGeometry(w * 0.56, 0.24, 0.08), chromeMat);
      gr.position.set(0, lowerY - 0.02, -d * 0.5 - 0.03);
      tilt.add(gr);
    } else if (cfg.style === 'benz') {
      const gr = new THREE.Mesh(new THREE.BoxGeometry(w * 0.44, 0.22, 0.08), chromeMat);
      gr.position.set(0, lowerY + 0.02, -d * 0.5 - 0.03);
      const hood = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), chromeMat);
      hood.position.set(0, lowerY + h * 0.38, -d * 0.46);
      tilt.add(gr, hood);
    } else if (cfg.style === 'porsche' || cfg.style === 'sport') {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.08, 0.32), accentMat);
      wing.position.set(0, lowerY + h * 0.48, d * 0.44);
      tilt.add(wing);
    } else if (cfg.style === 'police') {
      const redBar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.24), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.2 }));
      redBar.position.set(-0.28, lowerY + h * 0.94, 0.1);
      const blueBar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.24), new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 1.2 }));
      blueBar.position.set(0.28, lowerY + h * 0.94, 0.1);
      tilt.add(redBar, blueBar);
      root.userData.siren = [redBar, blueBar];
    } else if (cfg.style === 'taxi') {
      const sign = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.18, 0.26), new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 0.7 }));
      sign.position.set(0, lowerY + h * 0.92, 0.15);
      tilt.add(sign);
    }
  }

  root.position.set(...cfg.pos);
  return root;
}

/**
 * Anatomically Tapered, Realistic Non-Cartoon Bangali Humanoid Mesh
 * Front faces -Z
 */
function buildBangaliCharacter(spec) {
  const root = new THREE.Group();
  const fem = spec.gender === 'f';
  const skinMat = new THREE.MeshStandardMaterial({ color: spec.skin, roughness: 0.62, metalness: 0.04 });
  const topMat = new THREE.MeshStandardMaterial({ color: spec.top, roughness: 0.78 });
  const botMat = new THREE.MeshStandardMaterial({ color: spec.bottom, roughness: 0.84 });
  const accMat = new THREE.MeshStandardMaterial({ color: spec.accent || spec.top, roughness: 0.62 });
  const hairMat = new THREE.MeshStandardMaterial({ color: spec.hair, roughness: 0.75 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.8 });

  const makeLeg = (side) => {
    const hip = new THREE.Group();
    hip.position.set(side * (fem ? 0.092 : 0.105), 0.88, 0);
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(fem ? 0.08 : 0.088, 0.064, 0.42, 10), spec.outfit === 'saree' || spec.outfit === 'lungi' ? skinMat : botMat);
    thigh.position.y = -0.21;
    const calf = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.044, 0.39, 10), spec.outfit === 'saree' || spec.outfit === 'lungi' ? skinMat : botMat);
    calf.position.y = -0.615;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.075, 0.21), shoeMat);
    shoe.position.set(0, -0.84, -0.045);
    hip.add(thigh, calf, shoe);
    root.add(hip);
    return hip;
  };

  const lLeg = makeLeg(-1);
  const rLeg = makeLeg(1);

  // Draped saree or lungi over lower body
  if (spec.outfit === 'saree' || spec.outfit === 'lungi') {
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.22, 0.76, 14), botMat);
    drape.position.y = 0.51;
    drape.scale.set(1.08, 1, 0.85);
    root.add(drape);
    if (spec.outfit === 'saree') {
      const border = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.222, 0.07, 14), accMat);
      border.position.y = 0.16;
      border.scale.set(1.08, 1, 0.85);
      root.add(border);
    }
  }

  const spine = new THREE.Group();
  spine.position.y = 0.94;
  root.add(spine);

  const waist = new THREE.Mesh(new THREE.CylinderGeometry(fem ? 0.138 : 0.156, fem ? 0.152 : 0.145, 0.24, 12), topMat);
  waist.scale.set(1.12, 1, 0.78);
  waist.position.y = 0.12;
  const chest = new THREE.Mesh(new THREE.CylinderGeometry(fem ? 0.16 : 0.19, fem ? 0.138 : 0.156, 0.29, 12), topMat);
  chest.scale.set(1.18, 1, 0.78);
  chest.position.y = 0.36;
  spine.add(waist, chest);

  if (spec.outfit === 'panjabi' || spec.outfit === 'salwar') {
    const flare = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.21, 0.34, 12), topMat);
    flare.scale.set(1.12, 1, 0.82);
    flare.position.y = -0.11;
    spine.add(flare);
  } else if (spec.outfit === 'saree') {
    const pallu = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.54, 0.29), accMat);
    pallu.position.set(-0.08, 0.32, 0);
    pallu.rotation.z = -0.45;
    spine.add(pallu);
  } else if (spec.outfit === 'suit') {
    const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.04), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
    lapel.position.set(0, 0.36, -0.14);
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.22, 0.045), accMat);
    tie.position.set(0, 0.34, -0.145);
    spine.add(lapel, tie);
  }

  // Arms
  const shoulderX = fem ? 0.19 : 0.23;
  const makeArm = (side) => {
    const sh = new THREE.Group();
    sh.position.set(side * shoulderX, 0.44, 0);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.042, 0.27, 8), topMat);
    upper.position.y = -0.135;
    const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.031, 0.26, 8), skinMat);
    fore.position.y = -0.39;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), skinMat);
    hand.position.y = -0.53;
    sh.add(upper, fore, hand);
    spine.add(sh);
    return sh;
  };
  const lArm = makeArm(-1);
  const rArm = makeArm(1);

  // Neck & sculpted realistic head (jawline + nose + subtle eyes + hair)
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.064, 0.11, 10), skinMat);
  neck.position.y = 0.54;
  const head = new THREE.Group();
  head.position.y = 0.67;

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.106, 16, 14), skinMat);
  cranium.scale.set(0.92, 1.06, 0.98);
  const jaw = new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.048, 0.092, 12), skinMat);
  jaw.position.set(0, -0.055, -0.012);
  const nose = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.036, 0.032), skinMat);
  nose.position.set(0, -0.01, -0.1);
  const earL = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), skinMat);
  earL.scale.set(0.5, 1.1, 0.8);
  earL.position.set(-0.096, 0, 0);
  const earR = earL.clone();
  earR.position.x = 0.096;

  // Natural subtle eyes (no oversized cartoon circles)
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.012, 0.01), eyeMat);
  eyeL.position.set(-0.034, 0.016, -0.095);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.034;

  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.111, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
  hairCap.scale.set(0.94, 1.05, 1.0);
  hairCap.position.set(0, 0.015, 0.01);
  head.add(cranium, jaw, nose, earL, earR, eyeL, eyeR, hairCap);

  if (fem) {
    const khopa = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), hairMat);
    khopa.position.set(0, -0.01, 0.11);
    head.add(khopa);
  }
  if (spec.bindi) {
    const bindi = new THREE.Mesh(new THREE.CircleGeometry(0.012, 8), new THREE.MeshBasicMaterial({ color: 0xb91c1c, side: THREE.DoubleSide }));
    bindi.position.set(0, 0.044, -0.104);
    head.add(bindi);
  }
  if (spec.beard) {
    const beard = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.056, 0.09, 12, 1, false, Math.PI * 0.45, Math.PI * 1.1), hairMat);
    beard.position.set(0, -0.06, -0.014);
    head.add(beard);
  }
  if (spec.mustache) {
    const stache = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.014, 0.014), hairMat);
    stache.position.set(0, -0.034, -0.098);
    head.add(stache);
  }
  if (spec.sunglasses) {
    const shades = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.028, 0.024), new THREE.MeshStandardMaterial({ color: 0x09090b, metalness: 0.9, roughness: 0.1 }));
    shades.position.set(0, 0.016, -0.099);
    head.add(shades);
  }
  if (spec.topi) {
    const topi = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.102, 0.055, 14), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
    topi.position.set(0, 0.09, 0);
    head.add(topi);
  }
  if (spec.outfit === 'police' || spec.outfit === 'army') {
    const capColor = spec.outfit === 'police' ? 0x0f253c : 0x2d381f;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.108, 0.106, 0.062, 14), new THREE.MeshStandardMaterial({ color: capColor }));
    cap.position.set(0, 0.085, 0);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.018, 0.08), new THREE.MeshStandardMaterial({ color: 0x09090b }));
    visor.position.set(0, 0.056, -0.105);
    head.add(cap, visor);
  }

  spine.add(neck, head);
  if (fem) root.scale.setScalar(0.93);
  root.position.set(...spec.pos);
  if (typeof spec.faceYaw === 'number') root.rotation.y = spec.faceYaw;

  root.userData = {
    spine, lLeg, rLeg, lArm, rArm, head,
    home: new THREE.Vector3(...spec.pos),
    walkRadius: spec.walkRadius || 0,
    phase: Math.random() * Math.PI * 2,
    speed: 0.8 + Math.random() * 0.45
  };
  return root;
}

/**
 * Bhatkandy Gram Bangla Village Scenery (offset safely from OUR HOUSE & road)
 */
function buildBhatkandyVillageProps(scene) {
  const group = new THREE.Group();
  const mudMat = new THREE.MeshStandardMaterial({ color: 0xc2a378, roughness: 0.92 });
  const tinMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.55, roughness: 0.42 });
  const rustTinMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, metalness: 0.4, roughness: 0.55 });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.95 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.78 });
  const paddyMat = new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.9 });
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.15, metalness: 0.25, transparent: true, opacity: 0.88 });

  // Tin-shed village homes
  const houses = [
    [-20, 34, 6.2, 3.0, 5.0, tinMat],
    [22, 36, 5.8, 2.8, 4.8, rustTinMat],
    [-24, 58, 6.8, 3.2, 5.2, rustTinMat]
  ];
  houses.forEach(([x, z, w, h, d, rMat]) => {
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mudMat);
    base.position.set(x, h / 2, z);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.74, 1.8, 4), rMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.set(x, h + 0.9, z);
    group.add(base, roof);
  });

  // Paddy fields (সবুজ ধানের ক্ষেত)
  const paddyL = new THREE.Mesh(new THREE.PlaneGeometry(24, 28), paddyMat);
  paddyL.rotation.x = -Math.PI / 2;
  paddyL.position.set(-34, 0.03, 46);
  const paddyR = paddyL.clone();
  paddyR.position.set(34, 0.03, 62);
  group.add(paddyL, paddyR);

  // Village pond (পুকুর ও ঘাট)
  const pond = new THREE.Mesh(new THREE.CircleGeometry(7.2, 20), waterMat);
  pond.rotation.x = -Math.PI / 2;
  pond.position.set(16, 0.06, 62);
  const ghat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.3, 3.2), mudMat);
  ghat.position.set(16, 0.12, 55.2);
  group.add(pond, ghat);

  // Mango / coconut trees
  const treeCoords = [
    [-14, 28], [-27, 42], [15, 29], [28, 52], [-18, 64], [24, 68], [-32, 32], [12, 52]
  ];
  treeCoords.forEach(([tx, tz]) => {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.32, 4.2, 8), trunkMat);
    trunk.position.set(tx, 2.1, tz);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(1.9, 10, 8), leafMat);
    crown.scale.set(1.2, 0.85, 1.2);
    crown.position.set(tx, 4.6, tz);
    group.add(trunk, crown);
  });

  scene.add(group);
  return group;
}

/**
 * Bogura Cantonment Helipad Markings
 */
function buildHelipad(scene, x, z) {
  const padGroup = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.6, 0.16, 24), new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.9 }));
  const ring = new THREE.Mesh(new THREE.RingGeometry(5.6, 6.2, 24), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.09;
  const hMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, side: THREE.DoubleSide });
  const hL = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 4.2), hMat);
  hL.rotation.x = -Math.PI / 2;
  hL.position.set(-1.3, 0.095, 0);
  const hR = hL.clone();
  hR.position.x = 1.3;
  const hM = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.65), hMat);
  hM.rotation.x = -Math.PI / 2;
  hM.position.set(0, 0.095, 0);
  padGroup.add(base, ring, hL, hR, hM);
  padGroup.position.set(x, 0.05, z);
  scene.add(padGroup);
  return padGroup;
}

export class VehicleManager {
  constructor(scene, { enableVillageProps = true } = {}) {
    this.scene = scene;
    this.missions = STORY_MISSIONS;

    // Build all 24 vivid vehicles
    this.vehicles = VEHICLE_SPECS.map((cfg) => {
      const mesh = buildVehicleMesh(cfg);
      this.scene.add(mesh);
      return {
        ...cfg,
        mesh,
        speed: 0,
        altitude: cfg.pos[1] || 0
      };
    });
    this.list = this.vehicles;

    // Build all realistic Bangali story characters & crowd NPCs
    this.npcs = CHARACTER_SPECS.map((spec) => {
      const mesh = buildBangaliCharacter(spec);
      this.scene.add(mesh);
      return { ...spec, mesh };
    });

    // Optional Bhatkandy Gram Bangla village props + Cantonment Helipad
    this.villageProps = enableVillageProps ? buildBhatkandyVillageProps(scene) : null;
    this.helipad = buildHelipad(scene, 145, -165);
  }

  getMissions() {
    return this.missions;
  }

  getMissionByStage(stage) {
    return this.missions[Math.max(0, Math.min(stage, this.missions.length - 1))];
  }

  getCharacters() {
    return this.npcs;
  }

  getCharacterById(id) {
    return this.npcs.find((n) => n.id === id) || null;
  }

  getNearest(pos, maxDist = 8.5) {
    let best = null;
    let bestDist = maxDist;
    for (const v of this.vehicles) {
      const d = v.mesh.position.distanceTo(pos);
      if (d < bestDist) {
        bestDist = d;
        best = v;
      }
    }
    return best;
  }

  drive(vehicle, keys, dt = 1 / 60) {
    if (!vehicle) return;
    const throttle = (keys['KeyW'] ? 1 : 0) - (keys['KeyS'] ? 1 : 0);
    const steer = (keys['KeyD'] ? 1 : 0) - (keys['KeyA'] ? 1 : 0);
    const boost = keys['ShiftLeft'] ? 1.38 : 1.0;

    vehicle.speed = THREE.MathUtils.lerp(vehicle.speed, throttle * vehicle.maxSpeed * boost, Math.min(1, dt * 3.2));

    if (Math.abs(vehicle.speed) > 0.08 || vehicle.isAir) {
      const dir = vehicle.speed >= -0.2 ? 1 : -1;
      vehicle.mesh.rotation.y -= steer * dt * (vehicle.isAir ? 1.55 : (vehicle.isBike ? 2.4 : 2.0)) * dir;
    }

    vehicle.mesh.position.x -= Math.sin(vehicle.mesh.rotation.y) * vehicle.speed * dt;
    vehicle.mesh.position.z -= Math.cos(vehicle.mesh.rotation.y) * vehicle.speed * dt;

    // Spin wheels proportionally to speed
    if (vehicle.mesh.userData.wheels?.length) {
      for (const w of vehicle.mesh.userData.wheels) {
        w.mesh.rotation.x -= (vehicle.speed * dt) / w.r;
      }
    }

    // Dynamic lean / tilt feel (GTA 6 arcade weight)
    if (vehicle.mesh.userData.bodyTilt) {
      const targetRoll = vehicle.isBike ? steer * 0.34 : (vehicle.isAir ? steer * 0.2 : -steer * 0.045);
      const targetPitch = vehicle.isAir ? -throttle * 0.16 : 0;
      vehicle.mesh.userData.bodyTilt.rotation.z = THREE.MathUtils.lerp(vehicle.mesh.userData.bodyTilt.rotation.z, targetRoll, dt * 6);
      vehicle.mesh.userData.bodyTilt.rotation.x = THREE.MathUtils.lerp(vehicle.mesh.userData.bodyTilt.rotation.x, targetPitch, dt * 6);
    }

    if (vehicle.isAir) {
      const manualLift = (keys['Space'] ? 1 : 0) - (keys['ControlLeft'] ? 1 : 0);
      const desiredAlt = manualLift !== 0
        ? THREE.MathUtils.clamp(vehicle.altitude + manualLift * 14 * dt, 0.2, 72)
        : (Math.abs(vehicle.speed) > 1.5 ? Math.max(vehicle.altitude, 18) : (vehicle.altitude > 0.6 ? vehicle.altitude : 0.2));
      vehicle.altitude = THREE.MathUtils.lerp(vehicle.altitude, desiredAlt, Math.min(1, dt * 2.4));
      vehicle.mesh.position.y = vehicle.altitude;
      if (vehicle.mesh.userData.rotor) vehicle.mesh.userData.rotor.rotation.y += dt * (14 + Math.abs(vehicle.speed) * 1.1);
      if (vehicle.mesh.userData.tailRotor) vehicle.mesh.userData.tailRotor.rotation.x += dt * 24;
    } else if (vehicle.isWater) {
      vehicle.mesh.position.y = 0.12 + Math.sin(performance.now() * 0.003) * 0.09;
    } else {
      vehicle.mesh.position.y = 0;
    }
  }

  /**
   * Call once per frame in main.js animate() loop for living world animations
   */
  update(dt, playerPos = null, isNight = false) {
    const t = performance.now() * 0.001;

    // Subtle idle animations & siren flashes
    for (const v of this.vehicles) {
      if (v.isWater && v.mesh.position.y < 1) {
        v.mesh.position.y = (v.kind === 'ship' ? 0.15 : 0.1) + Math.sin(t * 2.2 + v.pos[2]) * 0.06;
      }
      if (v.isAir && v.mesh.userData.rotor && v.altitude < 0.5) {
        v.mesh.userData.rotor.rotation.y += dt * 0.6;
      }
      if (v.mesh.userData.siren) {
        const flash = Math.floor(t * 6) % 2 === 0;
        v.mesh.userData.siren[0].material.emissiveIntensity = flash ? 1.8 : 0.1;
        v.mesh.userData.siren[1].material.emissiveIntensity = flash ? 0.1 : 1.8;
      }
      if (v.mesh.userData.headlights?.length) {
        const em = isNight ? 1.6 : 0.35;
        v.mesh.userData.headlights.forEach((hl) => {
          if (hl.material?.emissiveIntensity !== undefined) hl.material.emissiveIntensity = em;
        });
      }
    }

    // Distance-culled NPC animations for steady mobile FPS
    for (const npc of this.npcs) {
      if (playerPos && npc.mesh.position.distanceTo(playerPos) > 115) continue;
      const u = npc.mesh.userData;
      u.phase += dt * u.speed;

      // Breathing
      u.spine.position.y = 0.94 + Math.sin(u.phase * 2.2) * 0.012;

      if (u.walkRadius > 1.4 && npc.role !== 'couple') {
        const tx = u.home.x + Math.cos(u.phase * 0.45) * u.walkRadius;
        const tz = u.home.z + Math.sin(u.phase * 0.45) * u.walkRadius;
        const dx = tx - npc.mesh.position.x;
        const dz = tz - npc.mesh.position.z;
        npc.mesh.position.x += dx * dt * 0.8;
        npc.mesh.position.z += dz * dt * 0.8;
        if (Math.hypot(dx, dz) > 0.05) {
          npc.mesh.rotation.y = Math.atan2(-dx, -dz);
        }
        const swing = Math.sin(u.phase * 5.2) * 0.36;
        u.lLeg.rotation.x = swing;
        u.rLeg.rotation.x = -swing;
        u.lArm.rotation.x = -swing * 0.65;
        u.rArm.rotation.x = swing * 0.65;
      } else {
        // Subtle idle sway for couples, shopkeepers, kazi
        u.lArm.rotation.x = Math.sin(u.phase * 1.4) * 0.05;
        u.rArm.rotation.x = -Math.sin(u.phase * 1.4) * 0.05;
      }
    }
  }
}
