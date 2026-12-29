import * as THREE from 'three';
import { createSignTexture } from '../map/textures.js';

export const SHERENVOGUE_CATALOG = {
  rafi: [
    // ফরমাল ও লাক্সারি স্যুট
    { id: 'suit', name: 'স্লিম-ফিট স্লেট-ব্লু স্যুট', price: 12500, category: 'Suit' },
    { id: 'black_tux', name: 'রয়্যাল ব্ল্যাক টাক্সেডো (Tuxedo)', price: 22000, category: 'Suit', color: 0x09090b },
    { id: 'gold_blazer', name: 'শেরেনভোগ ব্ল্যাক-গোল্ড ব্লেজার', price: 16500, category: 'Suit', color: 0x18181b },
    { id: 'charcoal_suit', name: 'চারকোল বিজনেস থ্রি-পিস স্যুট', price: 14800, category: 'Suit', color: 0x334155 },

    // পাঞ্জাবি ও ট্র্যাডিশনাল
    { id: 'panjabi', name: 'রয়্যাল হোয়াইট পাঞ্জাবি', price: 6500, category: 'Panjabi' },
    { id: 'sherwani_gold', name: 'ব্রাইডাল গোল্ডেন শেরওয়ানি', price: 28000, category: 'Traditional', color: 0xd4af37 },
    { id: 'maroon_panjabi', name: 'মেরুন এমব্রয়ডারি পাঞ্জাবি', price: 8500, category: 'Panjabi', color: 0x7f1d1d },
    { id: 'black_koti', name: 'ব্ল্যাক ভেলভেট পাঞ্জাবি ও কোটি', price: 11200, category: 'Panjabi', color: 0x111827 },

    // ক্যাজুয়াল ও পার্টি শার্ট
    { id: 'printed', name: 'ভিন্টেজ গোল্ড-রেড প্রিন্টেড শার্ট', price: 4200, category: 'Shirt' },
    { id: 'pink', name: 'সফট পিঙ্ক ফরমাল শার্ট', price: 3800, category: 'Shirt' },
    { id: 'leather_jacket', name: 'স্ট্রিট রেসার লেদার জ্যাকেট', price: 13500, category: 'Jacket', color: 0x1c1917 },
    { id: 'white_polo', name: 'লাক্সারি ক্রিম পোলো টি-শার্ট', price: 3200, category: 'Casual', color: 0xfef3c7 }
  ],
  momo: [
    // রানওয়ে গাউন ও পার্টি ড্রেস
    { id: 'red_gown', name: 'শেরেনভোগ ক্রিমসন গাউন', price: 18500, color: 0xe11d48, category: 'Gown' },
    { id: 'black_velvet_gown', name: 'মিডনাইট ব্ল্যাক ভেলভেট গাউন', price: 21000, color: 0x09090b, category: 'Gown' },
    { id: 'royal_blue_gown', name: 'রয়্যাল ব্লু রানওয়ে গাউন', price: 19500, color: 0x1d4ed8, category: 'Gown' },
    { id: 'emerald_gown', name: 'এমেরাল্ড গ্রিন সিল্ক গাউন', price: 20500, color: 0x047857, category: 'Gown' },

    // ব্রাইডাল লেহেঙ্গা ও শাড়ি
    { id: 'gold_lehenga', name: 'গোল্ডেন ব্রাইডাল লেহেঙ্গা', price: 32000, color: 0xd4af37, category: 'Bridal' },
    { id: 'crimson_lehenga', name: 'কুইন রেড ব্রাইডাল লেহেঙ্গা', price: 38000, color: 0x991b1b, category: 'Bridal' },
    { id: 'black_saree', name: 'ব্ল্যাক-গোল্ড লাক্সারি শাড়ি', price: 14500, color: 0x111827, category: 'Saree' },
    { id: 'white_jamdani', name: 'আইভরি গোল্ড জামদানি শাড়ি', price: 16800, color: 0xf8fafc, category: 'Saree' },

    // মডার্ন ও ক্যাজুয়াল
    { id: 'pink_dress', name: 'রোজ পিঙ্ক শর্ট পার্টি ড্রেস', price: 11200, color: 0xec4899, category: 'Party' },
    { id: 'lavender_dress', name: 'ল্যাভেন্ডার সামার ড্রেস', price: 9500, color: 0xa855f7, category: 'Casual' },
    { id: 'white_blazer_set', name: 'হোয়াইট লাক্সারি কো-অর্ড সেট', price: 13200, color: 0xf1f5f9, category: 'Modern' }
  ],
  kabir: [
    { id: 'leather_jacket', name: 'ম্যাট ব্ল্যাক লেদার জ্যাকেট', price: 15000, color: 0x09090b, category: 'Jacket' },
    { id: 'charcoal_suit', name: 'ডার্ক চারকোল গ্যাংস্টার স্যুট', price: 19500, color: 0x1f2937, category: 'Suit' },
    { id: 'maroon_blazer', name: 'ব্লাড মেরুন ভেলভেট ব্লেজার', price: 17500, color: 0x7f1d1d, category: 'Suit' },
    { id: 'long_coat', name: 'ব্ল্যাক মাফিয়া ওভারকোট', price: 24000, color: 0x020617, category: 'Coat' },
    { id: 'navy_suit', name: 'ডিপ নেভি ডাবল-ব্রেস্টেড স্যুট', price: 18200, color: 0x1e3a8a, category: 'Suit' }
  ]
};

export class SherenVogueShop {
  constructor(scene, x = 28, z = 48) {
    this.scene = scene;
    this.x = x;
    this.z = z;
    this.w = 24;
    this.d = 18;
    this.h = 12;
    this.catalog = SHERENVOGUE_CATALOG;
    this.buildShowroom();
  }

  buildShowroom() {
    const g = new THREE.Group();
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x0b0b0d, roughness: 0.35, metalness: 0.4 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.25, metalness: 0.85 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x1e293b, transparent: true, opacity: 0.42 });

    // ফ্লোর (ব্ল্যাক মার্বেল)
    const floor = new THREE.Mesh(new THREE.BoxGeometry(this.w, 0.35, this.d), blackMat);
    floor.position.y = 0.17;

    // দেয়াল
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(this.w, this.h, 0.7), blackMat);
    backWall.position.set(0, this.h / 2, -this.d / 2);
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.7, this.h, this.d), blackMat);
    leftWall.position.set(-this.w / 2, this.h / 2, 0);
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.7, this.h, this.d), blackMat);
    rightWall.position.set(this.w / 2, this.h / 2, 0);

    // সামনের গ্লাস ফ্রন্ট
    const frontLeftGlass = new THREE.Mesh(new THREE.BoxGeometry(8, this.h - 1, 0.25), glassMat);
    frontLeftGlass.position.set(-8, this.h / 2, this.d / 2);
    const frontRightGlass = new THREE.Mesh(new THREE.BoxGeometry(8, this.h - 1, 0.25), glassMat);
    frontRightGlass.position.set(8, this.h / 2, this.d / 2);

    // ছাদ ও গোল্ডেন বর্ডার
    const roof = new THREE.Mesh(new THREE.BoxGeometry(this.w + 1.2, 0.8, this.d + 1.2), blackMat);
    roof.position.y = this.h + 0.4;
    const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(this.w + 1.4, 0.45, this.d + 1.4), goldMat);
    goldTrim.position.y = this.h + 0.05;

    // SHERENVOGUE সাইনবোর্ড
    const signTex = createSignTexture('SHERENVOGUE', '#000000', '#ffd700', '#d4af37');
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(16, 3.6, 0.4),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    sign.position.set(0, this.h + 2.8, this.d / 2 + 0.2);

    // ভেতরের ডিসপ্লে কাউন্টার ও লাইট
    const counter = new THREE.Mesh(new THREE.BoxGeometry(8, 1.4, 2.2), goldMat);
    counter.position.set(0, 0.9, -4);
    const shopLight = new THREE.PointLight(0xffd700, 2.4, 34);
    shopLight.position.set(0, 8, 2);

    g.add(floor, backWall, leftWall, rightWall, frontLeftGlass, frontRightGlass, roof, goldTrim, sign, counter, shopLight);
    g.position.set(this.x, 0, this.z);
    this.scene.add(g);
  }

  isPlayerInside(px, pz) {
    return (
      Math.abs(px - this.x) < this.w / 2 + 2 &&
      Math.abs(pz - this.z) < this.d / 2 + 3
    );
  }

  getCatalogFor(characterKey = 'rafi') {
    return this.catalog[characterKey] || [];
  }

  buyOutfitForRafi(player, outfitId) {
    const idx = player.outfits.indexOf(outfitId);
    if (idx !== -1) {
      player.currentOutfitIndex = idx - 1;
      return player.switchOutfit();
    }
    return null;
  }
}
