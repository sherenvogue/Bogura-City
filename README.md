<div align="center">

# 🌆 BOGURA CITY
### *A 3D Open-World Action-Adventure Game Set in Bogura, Bangladesh*

[![Live Demo](https://img.shields.io/badge/PLAY_NOW-GitHub_Pages-d4af37?style=for-the-badge&logo=github)](https://sherenvogue.github.io/Bogura-City/)
[![Three.js](https://img.shields.io/badge/Engine-Three.js-000000?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Bundler-Vite-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/)
[![SherenVogue](https://img.shields.io/badge/Brand-SherenVogue_Luxury-000000?style=for-the-badge&color=d4af37)](https://sherenvogue.com)

<br>

**Explore an open-world recreation of Bogura City — complete with iconic landmarks, dynamic weather, luxury shopping at SherenVogue, vehicles, and a narrative-driven story of love, betrayal, heist, and redemption.**

</div>

---

## 📌 Table of Contents
- [✨ Core Features](#-core-features)
- [🎭 Characters](#-characters)
- [📖 Storyline](#-storyline)
- [🛍️ SherenVogue Luxury Store](#️-sherenvogue-luxury-store)
- [🎮 Controls](#-controls)
- [🗺️ Bogura Landmarks](#️-bogura-landmarks)
- [📁 Project Architecture](#-project-architecture)
- [🚀 Creator & License](#-creator--license)

---

## ✨ Core Features

| Feature | Description |
| :--- | :--- |
| **3D Open-World Map** | Procedurally modeled Bogura city with roads, rivers, bridges, trees, and enterable buildings. |
| **Dynamic Weather & Time** | Real-time Day/Night cycle plus toggleable **Clear**, **Rain**, and **Storm with Lightning** effects. |
| **Vehicle System** | Drive iconic Bangladeshi **CNG Auto-Rickshaws**, **Private Cars**, and a **Black Heist Getaway Car**. |
| **Character Customization** | Real-time outfit switching for **Rafi** and a 28+ item luxury fashion catalog at **SherenVogue**. |
| **Interactive Narrative** | Multi-chapter storyline blending romance, drama, a Satmatha bank heist, and a final showdown. |

---

## 🎭 Characters

* **Rafi (Protagonist):** A determined young dreamer from Bhatkandy, Bogura. Features 4 distinct built-in outfits (`Slate-Blue Suit`, `White Panjabi`, `Vintage Printed Shirt`, and `Soft Pink Shirt`) with walking/running animations.
* **Momo (Heroine / Rafi's GF):** Stylish, brave, and Rafi's strongest support. Dynamically follows Rafi across the city and plays a crucial role in the Satmatha Bank Heist.
* **Kabir (Antagonist):** An influential gang leader in Bogura who stands between Rafi and Momo, setting up the final confrontation at Mahasthangarh.

---

## 📖 Storyline

1. **Chapter 1 — First Meeting & Romance:** Rafi and Momo cross paths around Satmatha, Joleshwaritala, and Edward Pouro Park.
2. **Chapter 2 — Betrayal & Separation:** Kabir's conspiracy forces a heartbreaking separation at Bogura Railway Station.
3. **Chapter 3 — The Last Score (Bank Heist):** Rafi and Momo team up for a high-stakes bank heist near Satmatha and escape across the Karatoya Bridge.
4. **Chapter 4 — Final Showdown & New Beginning:** After confronting Kabir at Mahasthangarh, Rafi and Momo start a new life together at **OUR HOUSE (Bhatkandy)**.

---

## 🛍️ SherenVogue Luxury Store

Located near Satmatha, the flagship **SherenVogue** showroom features a signature **Black & Gold** luxury aesthetic with **28+ outfits** across three character collections:
* **Rafi (12 Outfits):** Slim-Fit Suits, Royal Tuxedo, Golden Sherwani, Embroidered Panjabis, Blazers & Leather Jackets.
* **Momo (11 Outfits):** Crimson & Velvet Runway Gowns, Bridal Lehengas, Jamdani & Luxury Sarees, Party Dresses.
* **Kabir (5 Outfits):** Matte Black Leather Jacket, Gangster Suit, Maroon Velvet Blazer & Mafia Overcoat.

*(Press **`B`** in-game anytime to open the SherenVogue Luxury Shop UI.)*

---

## 🎮 Controls

| Key | Action |
| :---: | :--- |
| **`W` `A` `S` `D`** | Move character / Drive vehicle |
| **`Shift`** | Sprint (Run) |
| **`E`** | Enter / Exit nearest vehicle |
| **`O`** | Switch Rafi's outfit instantly |
| **`B`** | Open / Close **SherenVogue Luxury Shop** |
| **`R`** | Cycle Weather (`Clear` → `Rain` → `Storm`) |
| **`T`** | Advance Time of Day (Day / Night) |

---

## 🗺️ Bogura Landmarks

* **Satmatha Roundabout** • **Karatoya River & Bhatkandy Bridge** • **Mahasthangarh**
* **Bogura Railway Station** • **Akbaria Grand Hotel** • **Momo Inn Hotel & Park**
* **Shaheed Ziaur Rahman Medical College** • **Bogura Airport** • **Red Chilies & Helium Restaurant**
* **Bagbari Bazar** • **OUR HOUSE (Bhatkandy)** • **SherenVogue Flagship Store**

---

## 📁 Project Architecture

```text
Bogura-City/
├── .github/
│   └── workflows/               # Automated GitHub Pages CI/CD deployment
├── src/
│   ├── character/
│   │   └── player.js            # Rafi, Momo & Kabir 3D models, outfits & animations
│   ├── data/
│   │   └── landmarks.json       # Coordinates & metadata for Bogura landmarks
│   ├── environment/
│   │   └── dayNight.js          # Lighting, Day/Night cycle, Rain & Storm lightning
│   ├── map/
│   │   ├── map.js               # City layout, roads, river, buildings & collision zones
│   │   └── textures.js          # Procedural asphalt, brick & Bengali signboard textures
│   ├── shop/
│   │   └── sherenvogueShop.js   # SherenVogue showroom & 28+ item dress catalog
│   ├── vehicles/
│   │   └── vehicleManager.js    # CNG, Private Car & Heist Getaway Car physics
│   └── main.js                  # Game loop, camera, controls, HUD & Shop UI
├── index.html
├── package.json
└── vite.config.js
