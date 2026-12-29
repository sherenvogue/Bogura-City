export const RADIO_STATIONS = [
  { id: 'folk', name: 'FM 98.4 • বগুড়া লোকগীতি ও ভাটিয়ালি', bpm: 108, mode: 'folk', notes: [261.6, 293.7, 329.6, 392.0, 440.0, 392.0, 329.6, 293.7] },
  { id: 'runway', name: 'FM 102.0 • SherenVogue Luxury', bpm: 120, mode: 'runway', notes: [220.0, 261.6, 329.6, 392.0, 329.6, 261.6, 293.7, 220.0] },
  { id: 'club', name: 'FM 104.5 • সাতমাথা ড্যান্স ক্লাব', bpm: 128, mode: 'club', notes: [146.8, 174.6, 220.0, 261.6, 293.7, 261.6, 220.0, 174.6] },
  { id: 'romantic', name: 'FM 107.2 • করতোয়া রোমান্টিক', bpm: 84, mode: 'romantic', notes: [293.7, 329.6, 392.0, 440.0, 493.9, 440.0, 392.0, 329.6] }
];

/**
 * Distinct Auto Voice Profiles (Girl vs Boy + Age/Personality)
 * Used across both separate OS voices and single-voice pitch/rate shaping.
 */
export const SPEAKER_PROFILES = {
  // Lead Couple
  'রাফি': { gender: 'male', color: '#ffd700', rate: 0.98, pitch: 0.84 },
  'মোমো': { gender: 'female', color: '#fda4af', rate: 1.0, pitch: 1.40 },

  // Main Story Cast
  'কবির': { gender: 'male', color: '#f87171', rate: 0.84, pitch: 0.62 },
  'কমনা ভাই': { gender: 'male', color: '#4ade80', rate: 1.06, pitch: 0.92 },
  'কাজী সাহেব': { gender: 'male', color: '#86efac', rate: 0.86, pitch: 0.72 },
  'শেরেনভোগ স্টাইলিস্ট': { gender: 'female', color: '#e9d5ff', rate: 1.03, pitch: 1.34 },
  'ইতিহাসবিদ': { gender: 'male', color: '#fcd34d', rate: 0.90, pitch: 0.75 },
  'ইনফরমার': { gender: 'male', color: '#c084fc', rate: 1.10, pitch: 0.86 },

  // Bhatkandy Gram Bangla Villagers
  'রহিম চাচা': { gender: 'male', color: '#fde047', rate: 0.85, pitch: 0.68 },
  'সালমা আপা': { gender: 'female', color: '#f9a8d4', rate: 0.98, pitch: 1.30 },
  'করিম কৃষক': { gender: 'male', color: '#a3e635', rate: 0.92, pitch: 0.76 },
  'নাজমা ভাবী': { gender: 'female', color: '#fdba74', rate: 1.0, pitch: 1.32 },

  // City, Park & Dance Club NPCs
  'দই বিক্রেতা': { gender: 'male', color: '#fdba74', rate: 0.98, pitch: 0.88 },
  'বগুড়া যুবক': { gender: 'male', color: '#93c5fd', rate: 1.05, pitch: 0.95 },
  'কলেজ ছাত্রী': { gender: 'female', color: '#f0abfc', rate: 1.04, pitch: 1.44 },
  'পার্ক প্রেমিক': { gender: 'male', color: '#7dd3fc', rate: 0.95, pitch: 0.88 },
  'পার্ক প্রেমিকা': { gender: 'female', color: '#fb7185', rate: 0.96, pitch: 1.46 },
  'ক্লাব গেস্ট': { gender: 'male', color: '#cbd5e1', rate: 1.02, pitch: 0.82 },
  'ক্লাব সঙ্গী': { gender: 'female', color: '#e879f9', rate: 1.03, pitch: 1.38 },

  // Police, Enemy Guards & Cantonment Army
  'পুলিশ ওসি': { gender: 'male', color: '#60a5fa', rate: 0.92, pitch: 0.70 },
  'বগুড়া পুলিশ অফিসার': { gender: 'male', color: '#60a5fa', rate: 0.94, pitch: 0.73 },
  'ট্রাফিক সার্জেন্ট': { gender: 'male', color: '#38bdf8', rate: 1.02, pitch: 0.80 },
  'কবিরের গার্ড': { gender: 'male', color: '#fca5a5', rate: 1.02, pitch: 0.68 },
  'ক্যান্টনমেন্ট গার্ড': { gender: 'male', color: '#a3e635', rate: 1.04, pitch: 0.72 },
  'হেলিপ্যাড অফিসার': { gender: 'male', color: '#bef264', rate: 1.08, pitch: 0.69 },
  'পুলিশ রেডিও': { gender: 'male', color: '#93c5fd', rate: 1.12, pitch: 0.78 }
};

export const MISSION_DIALOGUES = {
  1: {
    location: 'বগুড়া দই ঘর',
    start: [
      ['রাফি', 'আহ, ভাটকান্দির সকালটা কী সুন্দর! বাইকটা স্টার্ট দিয়ে বগুড়া দই ঘর থেকে মোমোর জন্য খাঁটি সরা দই নিয়ে আসি।']
    ],
    arrive: [
      ['দই বিক্রেতা', 'আসসালামু আলাইকুম ভাই! বগুড়ার আসল খাঁটি দই লাগবে নাকি?'],
      ['রাফি', 'ওয়ালাইকুম সালাম ভাই! দুটা বড় হাঁড়ি দেন তো, মোমোর সাথে আজ পৌর পার্কে দেখা আছে।'],
      ['দই বিক্রেতা', 'এই নেন ভাই, একদম টাটকা সরা দই! খাইয়া মোমো আপা একদম খুশি হইয়া যাইবে।']
    ],
    complete: [
      ['রাফি', 'দই নেওয়া শেষ! এখন তাড়াতাড়ি পৌর পার্কে রওনা দেই।']
    ]
  },
  2: {
    location: 'পৌর পার্ক',
    start: [
      ['রাফি', 'মোমো পৌর পার্কে গাছের ছায়ায় অপেক্ষা করতেছে, দেরি করলে আবার রাগ করবে!']
    ],
    arrive: [
      ['মোমো', 'রাফি, এই যে আমি এদিকে! এত দেরি করলা কেন?'],
      ['রাফি', 'রাগ কইরো না জান, তোমার জন্য ভাটকান্দি থেকে ঘুরে বগুড়ার খাঁটি দই আনছি।'],
      ['মোমো', 'উফ, তুমি আসলেই সেরা! চলো, আজ হোটেল নাজ গার্ডেনে ডিনারে যাই, তবে আগে শেরেনভোগ থেকে ভালো একটা স্যুট নিও কিন্তু।']
    ],
    complete: [
      ['মোমো', 'চলো, এখন শেরেনভোগ শোরুমে যাই!']
    ]
  },
  3: {
    location: 'SherenVogue Showroom',
    start: [
      ['রাফি', 'হোটেল নাজ গার্ডেনে ডিনারের জন্য শেরেনভোগ শোরুম থেকে রয়্যাল স্যুটটা কিনতে হবে।']
    ],
    arrive: [
      ['শেরেনভোগ স্টাইলিস্ট', 'আসসালামু আলাইকুম স্যার! শেরেনভোগ শোরুমে স্বাগতম। আজকে কী দেখায়ে দিব?'],
      ['রাফি', 'আপা, আজকে বিশেষ ডিনার আছে। ব্ল্যাক অ্যান্ড গোল্ড রয়্যাল স্যুটটা প্যাক করে দেন।'],
      ['শেরেনভোগ স্টাইলিস্ট', 'দারুণ পছন্দ স্যার! এই স্যুট পরলে আজ নাজ গার্ডেনে সবাই তাকায়া থাকবে।']
    ],
    complete: [
      ['রাফি', 'ব্যাস, ড্রেস রেডি! এবার গাড়ি নিয়ে সোজা হোটেল নাজ গার্ডেন।']
    ]
  },
  4: {
    location: 'হোটেল নাজ গার্ডেন',
    start: [
      ['রাফি', 'রয়্যাল স্যুট পরা হইছে! মোমোকে নিয়ে হোটেল নাজ গার্ডেনে ঢুকি।']
    ],
    arrive: [
      ['মোমো', 'রাফি, তোমাকে আজ একদম রাজার মতো লাগতেছে! আস্তে বসো, ওই পাশের টেবিলটা দেখো।'],
      ['কবির', 'ভাটকান্দি গ্রামের জমিগুলা এইবার আমার হাতে আসবেই। কেউ সামনে দাঁড়াইলে ছাড় দিবি না!'],
      ['রাফি', 'আস্তে কথা বলো মোমো! ও তো কবির—আমাদের ভাটকান্দি দখল করার ফন্দি করতেছে!']
    ],
    complete: [
      ['রাফি', 'এখনই ভাটকান্দি ফিরতে হবে! কমনা ভাইকে সব খুইলা বলতে হবে।']
    ]
  },
  5: {
    location: 'ভাটকান্দি গ্রাম',
    start: [
      ['কমনা ভাই', 'রাফি ভাই, সিএনজি নিয়া তাড়াতাড়ি গ্রামে আসেন! আজকে কুত্তা মার্কার প্রচারণায় নামতে হবে।']
    ],
    arrive: [
      ['কমনা ভাই', 'আসসালামু আলাইকুম ভাইয়েরা! আপনাদের সন্তান কমনা ভাইরে কুত্তা মার্কায় ভোট দিয়া জয়যুক্ত করেন!'],
      ['রহিম চাচা', 'দোয়া করি বাপ! তবে কবিরের লোকজন গ্রামে ঘুরতেছে, সবাই কিন্তু সাবধানে থাইকো।'],
      ['রাফি', 'চিন্তা কইরেন না চাচা, ভাটকান্দির মাটি কাউরে দখল করতে দিব না ইনশাআল্লাহ!']
    ],
    complete: [
      ['কমনা ভাই', 'জব্বর হইছে ভাই! পুরো গ্রাম আমাদের সাথে আছে।']
    ]
  },
  6: {
    location: 'মম ইন পার্ক',
    start: [
      ['রাফি', 'অনেক টেনশন গেল! আজকে বিএমডব্লিউ নিয়া মোমোকে মম ইন পার্ক ও পাঁচ তারকা হোটেলে ঘুরাইয়া আনি।']
    ],
    arrive: [
      ['মোমো', 'রাফি, মম ইন পার্কের পরিবেশটা কী যে শান্ত লাগতেছে!'],
      ['রাফি', 'মোমো, অনেক দিন ধরে ভাবতেছি—আর দেরি না করে চলো এইবার বিয়েটা সেরে ফেলি। তুমি রাজি তো?'],
      ['মোমো', 'তুমি এতদিনে বললা! হ্যাঁ, আমি একশো বার রাজি!']
    ],
    complete: [
      ['রাফি', 'আলহামদুলিল্লাহ! এবার শেরেনভোগ থেকে বিয়ের শেরওয়ানি আর লেহেঙ্গা নিয়া কাজী অফিসে চলো।']
    ]
  },
  7: {
    location: 'কাজী অফিস',
    start: [
      ['রাফি', 'আজ আমাদের শুভ বিবাহ! রয়্যাল লিমুজিন নিয়া কাজী অফিসে পৌঁছাইতে হবে।']
    ],
    arrive: [
      ['কাজী সাহেব', 'বিসমিল্লাহ! রাফি বাবাজি, মোহরানা ও শর্ত অনুযায়ী মোমো আক্তারকে বিবাহ করতেছেন—বলেন কবুল।'],
      ['রাফি', 'আলহামদুলিল্লাহ, কবুল! কবুল! কবুল!'],
      ['মোমো', 'আলহামদুলিল্লাহ, আমিও কবুল! আল্লাহ আমাদের নতুন জীবন বরকতময় করুক।']
    ],
    complete: [
      ['কাজী সাহেব', 'মাশাআল্লাহ! বিয়ে মোবারক! এখন করতোয়া নদীতে একটু ঘুরে আসেন।']
    ]
  },
  8: {
    location: 'করতোয়া নদী',
    start: [
      ['মোমো', 'চলো রাফি, বিয়ের পর আজ করতোয়া নদীতে স্পিডবোটে ঘুরি!']
    ],
    arrive: [
      ['কবিরের গার্ড', 'এই যে রাফি! কবির ভাই বলছে নদী থেকে তোদের আর ফিরতে দিবে না!'],
      ['মোমো', 'রাফি সাবধান! ওরা আমাদের নৌকার দিকে আসতেছে!'],
      ['রাফি', 'ভয় পাইয়ো না! আমার হাত ধরে সাঁতরায়া ওই বড় জাহাজে উঠে পড়ো, এক্ষুনি পালাইতে হবে!']
    ],
    complete: [
      ['রাফি', 'বাঁচলাম! কবির আর চুপ থাকবে না—আসল দলিলের সূত্র খুঁজতে মহাস্থানগড় যাইতে হবে।']
    ]
  },
  9: {
    location: 'মহাস্থানগড়',
    start: [
      ['রাফি', 'ইতিহাসবিদ সাহেব মহাস্থানগড়ে অপেক্ষা করতেছেন। আমাদের ভাটকান্দির পুরনো নথির সূত্র উনার কাছেই মিলবে।']
    ],
    arrive: [
      ['ইতিহাসবিদ', 'মহাস্থানগড়ে স্বাগতম। এইটা ছিল প্রাচীন পুণ্ড্রনগরের রাজধানী—প্রায় তেইশশো বছরের পুরনো দুর্গপ্রাচীর, গোবিন্দ ভিটা আর করতোয়া নদীপথ ছিল বাংলার ব্যবসার প্রাণকেন্দ্র।'],
      ['মোমো', 'সুবহানাল্লাহ! আমাদের বগুড়ার ইতিহাস এতটা সমৃদ্ধ!'],
      ['ইতিহাসবিদ', 'আর এইযে দেখো, পুরনো খাতায় ভাটকান্দির আসল দলিলের কপি সাতমাথা ব্যাংকের ভল্টে আছে বলে লেখা আছে।']
    ],
    complete: [
      ['রাফি', 'সূত্র পাইয়া গেছি! এখন ড্যান্স ক্লাবে ইনফরমারের সাথে দেখা করে ভল্টের নকশা আনতে হবে।']
    ]
  },
  10: {
    location: 'বগুড়া ড্যান্স ক্লাব ও বার',
    start: [
      ['রাফি', 'ব্ল্যাক অ্যান্ড গোল্ড জ্যাকেট পরা হইছে! ড্যান্স ক্লাবে ঢুইকা ইনফরমারকে খুঁজি।']
    ],
    arrive: [
      ['ইনফরমার', 'আস্তে ভাই, আওয়াজ কইরেন না! এই নেন সাতমাথা ব্যাংকের ভল্টের নকশা।'],
      ['রাফি', 'শাবাশ ভাই! কবিরের গার্ড কখন বদলায়?'],
      ['ইনফরমার', 'রাত গভীর হইলেই ওরা সরে যায়। তবে আগে স্টেশন রোড থেকে সরঞ্জাম গুছাইয়া নিয়েন!']
    ],
    complete: [
      ['মোমো', 'নকশা হাতে! চলো তাড়াতাড়ি বের হয়ে যাই।']
    ]
  },
  11: {
    location: 'স্টেশন রোড',
    start: [
      ['রাফি', 'ভারী ট্রাকটা নিয়া রাজা বাজার আর স্টেশন রোড থেকে সব সরঞ্জাম তুলি।']
    ],
    arrive: [
      ['রহিম চাচা', 'রাফি বাপ, সব মাল ট্রাকে তোলা হইয়া গেছে। রাস্তায় পুলিশ টহল বাড়াইছে, দেখে যাইও!'],
      ['রাফি', 'ধন্যবাদ চাচা! সব ঠিকঠাক থাকলে আজ রাতেই কবিরের ভুয়া দলিল উদ্ধার হবে।']
    ],
    complete: [
      ['রাফি', 'সব রেডি! এবার ব্ল্যাক গেটঅ্যাওয়ে কার নিয়া সোজা সাতমাথা ব্যাংক!']
    ]
  },
  12: {
    location: 'সাতমাথা',
    start: [
      ['রাফি', 'সাতমাথা ব্যাংকের সামনে পৌঁছে গেছি। আজ গ্রামবাসীর লুট হওয়া টাকা আর আসল দলিল ফিরায়া আনবোই!']
    ],
    arrive: [
      ['কবিরের গার্ড', 'এই খাড়া! ব্যাংকের ভেতরে ঢোকার সাহস কে দিল?'],
      ['রাফি', 'সর সামনে থেকে! এই টাকা আর দলিল ভাটকান্দির গরিব মানুষের!'],
      ['মোমো', 'রাফি জলদি করো, বাইরে পুলিশ সাইরেন বাজাইয়া আসতেছে!']
    ],
    complete: [
      ['রাফি', 'দলিল হাতে! কিন্তু চারপাশ দিয়া পুলিশ ঘেরাও করে ফেলছে—চলো পালাই!']
    ]
  },
  13: {
    location: 'বগুড়া থানা',
    start: [
      ['পুলিশ ওসি', 'রাফি, বগুড়া থানায় আপনাকে আটক করা হইছে। প্রমাণ ছাড়া ছাড়া হবে না!']
    ],
    arrive: [
      ['মোমো', 'স্যার, একটু দেখেন—এইগুলা আসল জমির দলিল আর কবিরের জালিয়াতির প্রমাণ! রাফি নির্দোষ!'],
      ['পুলিশ ওসি', 'হুম, কাগজপত্র তো আসলই দেখা যাচ্ছে! ঠিক আছে ম্যাডাম, জামিন মঞ্জুর করলাম।'],
      ['রাফি', 'মোমো, তুমি না থাকলে আজ আমার কী যে হইতো! ভালোবাসি তোমায়।']
    ],
    complete: [
      ['মোমো', 'থানা থেকে বের হয়েই সাবধান, কবিরের লোকজন বাইরে ওত পেতে আছে!']
    ]
  },
  14: {
    location: 'শেরপুর রোড',
    start: [
      ['মোমো', 'রাফি তাড়াতাড়ি স্পোর্টস বাইক বা পোরশে চালাও! কবিরের শুটাররা আমাদের পিছু নিছে!']
    ],
    arrive: [
      ['রাফি', 'কষা ব্রেক না, আজ শেরপুর রোডে ফুল স্পিডে টান দিব! শক্ত কইরা ধরে বসো!'],
      ['মোমো', 'আল্লাহ রক্ষা করো! বাঁয়ের গলি দিয়া ঢুকে পড়ো, ওদের হারাইয়া দিছি মনে হয়!']
    ],
    complete: [
      ['রাফি', 'প্যারা শেষ! কবির মহাস্থানগড়ে পালাইছে, ওরে ধরতে এখন আকাশপথ ছাড়া উপায় নাই!']
    ]
  },
  15: {
    location: 'বগুড়া ক্যান্টনমেন্ট গেট',
    start: [
      ['রাফি', 'ট্যাকটিক্যাল ড্রেস পরা হইছে। ক্যান্টনমেন্ট গেটের বাইরে থেকে গার্ডদের গতিবিধি ভালোভাবে দেখে নেই।']
    ],
    arrive: [
      ['ক্যান্টনমেন্ট গার্ড', 'এই যে, গেটের সামনে দাঁড়াইয়া কী দেখেন? অনুমতি ছাড়া ভেতরে যাওয়া সম্পূর্ণ নিষেধ!'],
      ['রাফি', 'স্যার, রাস্তা ভুইলা চলে আসছি, এক্ষুনি চইলা যাইতেছি। মনে মনে—হ্যাঙ্গারটা ডান পাশে, ঠিক চিনে নিছি!']
    ],
    complete: [
      ['রাফি', 'ম্যাপ বুঝে গেছি! এখন চুপিচুপি হ্যাঙ্গারে ঢুকতে হবে।']
    ]
  },
  16: {
    location: 'ক্যান্টনমেন্ট হ্যাঙ্গার',
    start: [
      ['রাফি', 'কোনো শব্দ করা যাবে না। আর্মি গার্ডের চোখ ফাঁকি দিয়া হ্যাঙ্গারের ভেতর ঢুকে পড়ি।']
    ],
    arrive: [
      ['ক্যান্টনমেন্ট গার্ড', 'কে ওখানে? মনে হইল হ্যাঙ্গারের পাশে কিছু নড়ল!'],
      ['রাফি', 'উফ, অল্পের জন্য বেঁচে গেলাম! ওই সামনেই হেলিপ্যাড, আর মাত্র কয়েক কদম!']
    ],
    complete: [
      ['রাফি', 'হ্যাঙ্গার পার! এখন স্টেলথ হেলিকপ্টারটা উড়াইয়া নিলেই খেল খতম!']
    ]
  },
  17: {
    location: 'ক্যান্টনমেন্ট হেলিপ্যাড',
    start: [
      ['রাফি', 'সামনেই ক্যান্টনমেন্টের হেলিকপ্টার! স্টার্ট দিয়া সোজা আকাশে উড়ে পড়ি!']
    ],
    arrive: [
      ['হেলিপ্যাড অফিসার', 'অ্যালার্ম বাজাও! কেউ হেলিকপ্টার নিয়া পালাইতেছে! সব চেকপোস্টে খবর দাও!'],
      ['রাফি', 'পাঁচ স্টার ওয়ান্টেড! সমস্যা নাই, করতোয়া নদীর ওপর দিয়া উড়ে সোজা বড়গোলায় যাইতেছি!']
    ],
    complete: [
      ['রাফি', 'হেলিকপ্টার এখন আমার কন্ট্রোলে! বড়গোলা থেকে মোমো আর কমনা ভাইকে বাঁচাই!']
    ]
  },
  18: {
    location: 'বড়গোলা',
    start: [
      ['কমনা ভাই', 'রাফি ভাই তাড়াতাড়ি আসেন! বড়গোলায় কবিরের লোকজন আমাগো ঘিরে ফেলছে!']
    ],
    arrive: [
      ['মোমো', 'রাফি! ওই যে ওপরে হেলিকপ্টার! তুমি সত্যিই হেলিকপ্টার নিয়া আসছো!'],
      ['রাফি', 'তাড়াতাড়ি চইড়া পড়েন ভাই আর মোমো! এইবার কবিরের শেষ খেলা হবে মহাস্থানগড়ে!']
    ],
    complete: [
      ['কমনা ভাই', 'আল্লাহু আকবার! শাবাশ রাফি ভাই, সবাই নিরাপদ!']
    ]
  },
  19: {
    location: 'মহাস্থানগড় দুর্গ',
    start: [
      ['রাফি', 'ঐতিহাসিক মহাস্থানগড়ের দুর্গপ্রাচীরে ল্যান্ড করতেছি। আজ ভাটকান্দির হিসাব-নিকাশ শেষ হবে!']
    ],
    arrive: [
      ['কবির', 'হেলিকপ্টার নিয়াও আইছিস রাফি? কিন্তু আজকে এখান থেকে জিন্দা ফিরবি না!'],
      ['রাফি', 'তোর অন্যায় আর ভাটকান্দি দখলের দিন শেষ কবির! আজ জনগণের জয় হবেই!'],
      ['মোমো', 'রাফি সাবধান! ফাইট বাটন চেপে ওরে একদম পরাজিত করো!']
    ],
    complete: [
      ['রাফি', 'কবির পরাজিত! ভাটকান্দি আর পুরো বগুড়া আজ স্বাধীন! আলহামদুলিল্লাহ!']
    ]
  },
  20: {
    location: 'ভাটকান্দি OUR HOUSE',
    start: [
      ['রাফি', 'ভাটকান্দির আওয়ার হাউসে আজ বিজয় উৎসব! তারপর মোমোকে নিয়ে শেরেনভোগ ফ্যাশন গালায় চলি।']
    ],
    arrive: [
      ['সালমা আপা', 'মাশাআল্লাহ! রাফি ভাই আর মোমো আপা গ্রামটাকে বাঁচাইছে, আজ পুরো গ্রামে পিঠা আর পায়েসের উৎসব!'],
      ['কমনা ভাই', 'ভাটকান্দির গর্ব আমাদের রাফি! চলেন সবাই মিলে গান গাই আর আনন্দ করি!'],
      ['মোমো', 'এইযে আমাদের ঘর, আমাদের ভালোবাসার শহর বগুড়া আর শেরেনভোগের নতুন যাত্রা!']
    ],
    complete: [
      ['রাফি', 'ভাটকান্দি থেকে শুরু, আজ শেরেনভোগের গল্প পুরো দুনিয়া জানবে। ধন্যবাদ সাথে থাকার জন্য!']
    ]
  }
};

export const LOCATION_GREETINGS = {
  bhatkandy_house: ['রাফি', 'আহ, নিজের ঘরের শান্তিই আলাদা! এখানে বিশ্রাম নিয়ে গেম সেভ করতে পারব।'],
  village_home_1: ['রহিম চাচা', 'আরে রাফি বাপ, আইসো! চা খাইয়া যাইও কিন্তু।'],
  village_home_2: ['সালমা আপা', 'আসসালামু আলাইকুম ভাই! মোমো আপাকে নিয়া বাসায় আইসো কোনোদিন।'],
  sherenvogue_shop: ['শেরেনভোগ স্টাইলিস্ট', 'শেরেনভোগ শোরুমে স্বাগতম! ব্ল্যাক অ্যান্ড গোল্ড কালেকশনটা একবার ট্রাই করে দেখেন।'],
  naz_garden: ['রাফি', 'হোটেল নাজ গার্ডেনের আলো আর সাজসজ্জাটা একদম রাজকীয় লাগতেছে!'],
  momo_inn: ['মোমো', 'মম ইন পাঁচ তারকা হোটেল! এখানে সময় কাটাইতে আমার খুব ভালো লাগে।'],
  doi_ghar: ['দই বিক্রেতা', 'বগুড়ার আসল খাঁটি সরা দই লাগবে ভাই? এক চামচ খাইলেই বুঝবেন!'],
  dance_club: ['ইনফরমার', 'সাবধানে ভাই, এই ক্লাবে অনেক গোপন কথা ঘুরতে থাকে।'],
  kazi_office: ['কাজী সাহেব', 'আসসালামু আলাইকুম! শুভ কাজের জন্য কাজী অফিস সবসময় খোলা আছে।'],
  bogura_thana: ['পুলিশ ওসি', 'বগুড়ার আইনশৃঙ্খলা বজায় রাখতে সহযোগিতা করবেন, কোনো ঝামেলা কইরেন না।'],
  satmatha_bank: ['রাফি', 'সাতমাথা ব্যাংক—এখানে সাবধানে থাকা ভালো, গার্ডদের নজর খুব কড়া!'],
  cantonment_hangar: ['ক্যান্টনমেন্ট গার্ড', 'এই এলাকায় সাধারণের প্রবেশ নিষেধ! দ্রুত সরে যান!'],
  mahasthangarh: ['ইতিহাসবিদ', 'এই মাটির নিচেই লুকাইয়া আছে আড়াই হাজার বছরের প্রাচীন পুণ্ড্রনগরের গৌরব।']
};

// Coordinates aligned directly with src/vehicles/vehicleManager.js
const AUTO_NPC_TRIGGERS = [
  { id: 'momo', x: 34, z: -44, r: 6.5, speaker: 'মোমো', line: 'এইযে রাফি, আমি এখানেই আছি! আজকে বগুড়া শহর ঘুরে বেড়াব।' },
  { id: 'villager_1', x: -16, z: 32, r: 7, speaker: 'রহিম চাচা', line: 'আসসালামু আলাইকুম বাপ! ভাটকান্দির খবর কী?' },
  { id: 'villager_2', x: 16, z: 38, r: 7, speaker: 'সালমা আপা', line: 'রাফি ভাই, বাড়িতে সবার খবর ভালো তো?' },
  { id: 'villager_3', x: -22, z: 52, r: 7.5, speaker: 'করিম কৃষক', line: 'এইবার ধানের ফলন খুব ভালো হইছে বাপ, আলহামদুলিল্লাহ!' },
  { id: 'villager_4', x: 18, z: 56, r: 7, speaker: 'নাজমা ভাবী', line: 'মোমো বউমা খুব ভালো মানুষ, দুজন মিলে সুখে থাইকো!' },
  { id: 'city_1', x: 8, z: -6, r: 6, speaker: 'বগুড়া যুবক', line: 'ভাই, সাতমাথায় আজকে জ্যাম কম, সুন্দর সময়!' },
  { id: 'city_2', x: -10, z: -14, r: 6, speaker: 'কলেজ ছাত্রী', line: 'আরে! শেরেনভোগের নতুন ডিজাইনগুলো কিন্তু দারুণ!' },
  { id: 'doi_seller', x: -22, z: -18, r: 6.5, speaker: 'দই বিক্রেতা', line: 'বগুড়ার খাঁটি দই নিবেন নাকি ভাই? একদম টাটকা!' },
  { id: 'park_f1', x: 39, z: -49, r: 5.5, speaker: 'পার্ক প্রেমিকা', line: 'পৌর পার্কের বাতাসটা আজকে কী মিষ্টি লাগতেছে!' },
  { id: 'park_m1', x: 38, z: -49, r: 5.5, speaker: 'পার্ক প্রেমিক', line: 'সন্ধ্যায় এই জায়গাটা আরও সুন্দর লাগে, তাই না?' },
  { id: 'bar_f1', x: 86, z: 32, r: 5.5, speaker: 'ক্লাব সঙ্গী', line: 'মিউজিকটা কী জমে গেছে! নাচতে ইচ্ছা করতেছে।' },
  { id: 'bar_m1', x: 85, z: 32, r: 5.5, speaker: 'ক্লাব গেস্ট', line: 'এই ক্লাবের ডিজে আজ একদম আগুন!' },
  { id: 'police_1', x: -54, z: -18, r: 7, speaker: 'বগুড়া পুলিশ অফিসার', line: 'শান্তিপূর্ণভাবে চলাফেরা করবেন, আইন মেনে চলুন।' },
  { id: 'police_2', x: 4, z: -10, r: 7, speaker: 'ট্রাফিক সার্জেন্ট', line: 'হেলমেট আর লাইসেন্স ঠিক রাইখেন, আস্তে গাড়ি চালান!' },
  { id: 'army_1', x: 124, z: -150, r: 8, speaker: 'ক্যান্টনমেন্ট গার্ড', line: 'সাবধান! ক্যান্টনমেন্টের ভেতরে বিনা অনুমতিতে ঢুকবেন না!' },
  { id: 'army_3', x: 149, z: -168, r: 8, speaker: 'হেলিপ্যাড অফিসার', line: 'হেলিপ্যাড এলাকা হাই-সিকিউরিটি জোন, এখান থেকে দূরে থাকুন!' }
];

const AUTO_MISSION_ZONES = [
  { id: 1, x: -22, z: -16, r: 14 },
  { id: 2, x: 34, z: -46, r: 15 },
  { id: 3, x: 28, z: 48, r: 14 },
  { id: 4, x: 68, z: -32, r: 16 },
  { id: 5, x: -14, z: 42, r: 18 },
  { id: 6, x: 0, z: -140, r: 18 },
  { id: 7, x: -42, z: 42, r: 15 },
  { id: 8, x: -95, z: -40, r: 22 },
  { id: 9, x: -40, z: -230, r: 20 },
  { id: 10, x: 82, z: 30, r: 16 },
  { id: 11, x: -75, z: 95, r: 18 },
  { id: 12, x: 0, z: 0, r: 18 },
  { id: 13, x: -58, z: -18, r: 16 },
  { id: 14, x: -18, z: 175, r: 20 },
  { id: 15, x: 122, z: -148, r: 18 },
  { id: 16, x: 138, z: -162, r: 14 },
  { id: 17, x: 145, z: -165, r: 14 },
  { id: 18, x: 120, z: -110, r: 22 },
  { id: 19, x: -40, z: -230, r: 18 },
  { id: 20, x: 0, z: 26, r: 16 }
];

const FEMALE_VOICE_HINTS = /nabanita|tanishaa|female|woman|girl|lady|aditi|kajal|swara|neerja|heera|wavenet-[ac]|standard-[ac]|neural-[ac]/i;
const MALE_VOICE_HINTS = /pradeep|bashkar|male|man|boy|guy|ravi|madhur|prabhat|hemant|wavenet-[bd]|standard-[bd]|neural-[bd]/i;

export class SoundManager {
  constructor({ enableSubtitles = true, autoUnlock = true } = {}) {
    this.ctx = null;
    this.master = null;
    this.bgGain = null;
    this.sfxGain = null;
    this.muted = false;
    this.voiceMuted = false;
    this.unlocked = false;

    this.engineOsc = null;
    this.engineFilter = null;
    this.engineGain = null;
    this.engineActive = false;

    // Siren state
    this.sirenTimer = null;
    this.sirenToggle = false;

    // Backward-compatible aliases with old SoundManager
    this.radioTimer = null;
    this.romanticTimer = null;
    this.musicTimer = null;
    this.mode = 'none'; // 'none', 'radio', 'romantic', 'club', 'custom'
    this.musicMode = 'off';

    this.stationIndex = 0;
    this.musicStep = 0;
    this.ambientTimer = null;
    this.ambientIsNight = false;
    this.customAudio = null;
    this.lastFootstep = 0;
    this.lastRotorThump = 0;

    // Auto Voice / TTS Engine (zero user audio files needed!)
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.femaleVoices = [];
    this.maleVoices = [];
    this.defaultBanglaVoice = null;
    this.voiceLangTag = 'subtitle-only';

    this.voiceQueue = [];
    this.speaking = false;
    this.voiceSafetyTimer = null;
    this.voiceNextTimer = null;
    this.cancelDelayTimer = null;
    this.subtitleHideTimer = null;
    this.enableSubtitles = enableSubtitles;
    this.subtitleEl = null;

    // Auto Zone / Mission / NPC state trackers
    this.lastNpcTalkAt = {};
    this.lastZoneTalkAt = {};
    this.lastInsideId = null;
    this.lastMissionStartId = null;
    this.lastMissionArriveId = null;
    this.lastWantedAnnounced = 0;
    this.lastDriveChatterAt = 0;
    this.autoHandlers = null;

    this._createSubtitleUI();
    this._loadVoices();

    if (this.synth && typeof this.synth.addEventListener === 'function') {
      this.synth.addEventListener('voiceschanged', () => this._loadVoices());
    }
    if (autoUnlock && typeof window !== 'undefined') {
      this._bindAutoUnlock();
    }
  }

  _bindAutoUnlock() {
    const onFirstGesture = () => {
      this.unlock();
      this._unbindAutoUnlock();
    };
    this.autoHandlers = onFirstGesture;
    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('touchstart', onFirstGesture, { passive: true });
    window.addEventListener('keydown', onFirstGesture, { passive: true });
  }

  _unbindAutoUnlock() {
    if (!this.autoHandlers || typeof window === 'undefined') return;
    window.removeEventListener('pointerdown', this.autoHandlers);
    window.removeEventListener('touchstart', this.autoHandlers);
    window.removeEventListener('keydown', this.autoHandlers);
    this.autoHandlers = null;
  }

  _loadVoices() {
    if (!this.synth) return;
    try {
      const list = this.synth.getVoices() || [];
      if (!list.length) return;

      const isBn = (v) => /bn|bangla|bengali/i.test(`${v.lang || ''} ${v.name || ''}`);
      const bnBD = list.filter((v) => /bn-bd/i.test(v.lang || '') || (/bangladesh/i.test(v.name || '') && isBn(v)));
      const bnIN = list.filter((v) => /bn-in/i.test(v.lang || ''));
      const bnOther = list.filter((v) => isBn(v) && !bnBD.includes(v) && !bnIN.includes(v));
      const ordered = [...bnBD, ...bnIN, ...bnOther];

      this.femaleVoices = ordered.filter((v) => FEMALE_VOICE_HINTS.test(`${v.name || ''} ${v.voiceURI || ''}`));
      this.maleVoices = ordered.filter((v) => MALE_VOICE_HINTS.test(`${v.name || ''} ${v.voiceURI || ''}`));
      this.defaultBanglaVoice = ordered[0] || null;

      // If OS provides 2+ unnamed Bangla voices, spread them cleanly across female/male pools
      if (!this.femaleVoices.length && !this.maleVoices.length && ordered.length >= 2) {
        this.maleVoices = [ordered[0]];
        this.femaleVoices = [ordered[1]];
      }

      this.voiceLangTag = bnBD.length
        ? 'bn-BD'
        : this.defaultBanglaVoice
          ? (this.defaultBanglaVoice.lang || 'bn')
          : 'subtitle-only';
    } catch {}
  }

  _pickVoiceForSpeaker(speaker) {
    const prof = SPEAKER_PROFILES[speaker] || { gender: 'male', rate: 0.96, pitch: 0.92, color: '#ffd700' };
    let voice = null;

    if (prof.gender === 'female') {
      voice = this.femaleVoices[0] || this.defaultBanglaVoice || null;
    } else {
      voice = this.maleVoices[0] || this.defaultBanglaVoice || null;
    }

    // If same single Bangla voice is shared for both genders, widen pitch contrast clearly
    const sharedSingleVoice =
      !this.femaleVoices.length ||
      !this.maleVoices.length ||
      (this.femaleVoices[0] && this.maleVoices[0] && this.femaleVoices[0].name === this.maleVoices[0].name);

    let pitch = prof.pitch;
    if (sharedSingleVoice) {
      pitch = prof.gender === 'female' ? Math.max(1.30, prof.pitch) : Math.min(0.92, prof.pitch);
    }

    return { voice, prof, pitch, rate: prof.rate };
  }

  _createSubtitleUI() {
    if (!this.enableSubtitles || typeof document === 'undefined') return;
    if (document.getElementById('sv-bangla-subtitle')) {
      this.subtitleEl = document.getElementById('sv-bangla-subtitle');
      return;
    }

    const box = document.createElement('div');
    box.id = 'sv-bangla-subtitle';
    box.style.cssText = [
      'position:fixed',
      'left:50%',
      'bottom:118px',
      'transform:translateX(-50%)',
      'max-width:min(90vw, 540px)',
      'min-width:220px',
      'padding:10px 16px',
      'border-radius:12px',
      'background:rgba(10, 10, 12, 0.90)',
      'border:1.5px solid #d4af37',
      'box-shadow:0 6px 24px rgba(0,0,0,0.58)',
      'color:#f8fafc',
      'font-family:system-ui, "Noto Sans Bengali", "Hind Siliguri", sans-serif',
      'font-size:14px',
      'line-height:1.45',
      'text-align:center',
      'z-index:999',
      'pointer-events:none',
      'opacity:0',
      'transition:opacity 0.22s ease'
    ].join(';');

    box.innerHTML = [
      '<div style="display:flex;align-items:center;justify-content:center;gap:6px;margin-bottom:3px;">',
      '  <span id="sv-sub-speaker" style="font-size:11.5px;font-weight:700;color:#ffd700;"></span>',
      '  <span id="sv-sub-tag" style="font-size:10px;padding:1px 6px;border-radius:999px;background:rgba(255,255,255,0.12);color:#e2e8f0;"></span>',
      '</div>',
      '<div id="sv-sub-text"></div>'
    ].join('');

    document.body.appendChild(box);
    this.subtitleEl = box;
  }

  _showSubtitle(speaker, text, location = '', gender = 'male') {
    if (!this.subtitleEl) return;
    clearTimeout(this.subtitleHideTimer);
    const spEl = this.subtitleEl.querySelector('#sv-sub-speaker');
    const tagEl = this.subtitleEl.querySelector('#sv-sub-tag');
    const txEl = this.subtitleEl.querySelector('#sv-sub-text');
    const prof = SPEAKER_PROFILES[speaker] || { color: '#ffd700' };

    if (spEl) {
      spEl.style.color = prof.color;
      spEl.textContent = location ? `${speaker} • ${location}` : speaker;
    }
    if (tagEl) {
      tagEl.textContent = gender === 'female' ? '♀ মেয়ে ভয়েস' : '♂ ছেলে ভয়েস';
      tagEl.style.border = gender === 'female' ? '1px solid rgba(251,113,133,0.45)' : '1px solid rgba(250,204,21,0.38)';
    }
    if (txEl) txEl.textContent = text;
    this.subtitleEl.style.opacity = '1';
  }

  _hideSubtitle(delayMs = 1200) {
    if (!this.subtitleEl) return;
    clearTimeout(this.subtitleHideTimer);
    this.subtitleHideTimer = setTimeout(() => {
      if (!this.speaking && this.subtitleEl) {
        this.subtitleEl.style.opacity = '0';
      }
    }, delayMs);
  }

  _setDucking(active) {
    if (this.bgGain && this.ctx && this.ctx.state === 'running') {
      this.bgGain.gain.setTargetAtTime(active ? 0.22 : 1.0, this.ctx.currentTime, 0.14);
    }
    if (this.customAudio) {
      this.customAudio.volume = active ? 0.15 : 0.65;
    }
  }

  unlock() {
    this._loadVoices();
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        if (!this.ctx) {
          this.ctx = new AudioCtx();
          this.master = this.ctx.createGain();
          this.master.gain.value = this.muted ? 0 : 0.72;
          this.master.connect(this.ctx.destination);

          this.bgGain = this.ctx.createGain();
          this.bgGain.gain.value = this.speaking ? 0.22 : 1.0;
          this.bgGain.connect(this.master);

          this.sfxGain = this.ctx.createGain();
          this.sfxGain.gain.value = 1.0;
          this.sfxGain.connect(this.master);
        }
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        if (!this.engineOsc) {
          this.setupEngine();
        }
      }

      if (!this.unlocked && this.synth) {
        try {
          const silent = new SpeechSynthesisUtterance('');
          silent.volume = 0;
          silent.lang = 'bn-BD';
          this.synth.speak(silent);
        } catch {}
      }
      this.unlocked = true;
    } catch {}
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.04);
    }
    if (this.customAudio) this.customAudio.muted = this.muted;
    if (this.muted) this.stopVoice(false);
    return this.muted;
  }

  toggleVoiceMute() {
    this.voiceMuted = !this.voiceMuted;
    if (this.voiceMuted) this.stopVoice(true);
    return this.voiceMuted;
  }

  setupEngine() {
    if (!this.ctx || !this.bgGain || this.engineOsc) return;
    try {
      this.engineOsc = this.ctx.createOscillator();
      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineGain = this.ctx.createGain();

      this.engineOsc.type = 'sawtooth';
      this.engineOsc.frequency.value = 55;
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 240;
      this.engineGain.gain.value = 0.0;

      this.engineOsc.connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.bgGain);
      this.engineOsc.start();
    } catch {}
  }

  _noise(duration, vol = 0.12, filterFreq = 800, filterType = 'bandpass', channel = 'sfx') {
    if (!this.ctx || !this.master || this.muted || this.ctx.state !== 'running') return;
    try {
      const dest = channel === 'bg' ? (this.bgGain || this.master) : (this.sfxGain || this.master);
      const len = Math.max(1, Math.floor(this.ctx.sampleRate * duration));
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.45));
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.value = filterFreq;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(vol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      src.start();
    } catch {}
  }

  // Backward-compatible helper (routes through sfxGain/bgGain so ducking & mute work)
  playNote(freq, duration = 0.25, volume = 0.08, type = 'sine', slideTo = null, channel = 'sfx') {
    if (!this.ctx || !this.master || this.muted || this.ctx.state !== 'running') return;
    try {
      const dest = channel === 'bg' ? (this.bgGain || this.master) : (this.sfxGain || this.master);
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {}
  }

  // গাড়ি/বাইক/বাস/হেলিকপ্টারের গতি অনুযায়ী বাস্তবসম্মত ইঞ্জিন সাউন্ড
  updateEngine(isDriving, speed = 0, kind = 'car') {
    if (!this.ctx || this.ctx.state !== 'running') return;
    if (!this.engineOsc || !this.engineGain || !this.engineFilter) {
      if (isDriving) this.setupEngine();
      else return;
    }

    if (!isDriving) {
      if (this.engineActive) {
        this.engineGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.12);
        this.engineActive = false;
      }
      return;
    }

    this.engineActive = true;
    const clampedSpeed = Math.min(45, Math.abs(speed));
    const baseFreq = kind === 'bike' ? 88 : (kind === 'helicopter' ? 32 : (kind === 'bus' || kind === 'truck' ? 46 : (kind === 'cng' ? 74 : 56)));
    const cutoff = kind === 'bike' ? 420 : (kind === 'helicopter' ? 170 : (kind === 'bus' || kind === 'truck' ? 200 : 260));

    this.engineOsc.type = kind === 'helicopter' ? 'triangle' : 'sawtooth';
    this.engineFilter.frequency.setTargetAtTime(cutoff + clampedSpeed * 3, this.ctx.currentTime, 0.08);
    const targetFreq = baseFreq + clampedSpeed * (kind === 'bike' ? 2.8 : 1.9);
    const targetVol = this.muted ? 0.0 : (kind === 'helicopter' ? 0.08 : 0.036 + Math.min(0.035, clampedSpeed * 0.001));

    this.engineOsc.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.08);
    this.engineGain.gain.setTargetAtTime(targetVol, this.ctx.currentTime, 0.1);

    if (kind === 'helicopter') {
      const now = performance.now();
      const gap = Math.max(78, 165 - clampedSpeed * 2.2);
      if (now - this.lastRotorThump > gap) {
        this.lastRotorThump = now;
        this._noise(0.075, 0.09, 130, 'lowpass', 'bg');
      }
    }
  }

  // গাড়ির হর্ন (H বাটন) — বাহন অনুযায়ী আলাদা টোন
  playHorn(kind = 'car') {
    this.unlock();
    if (kind === 'bus' || kind === 'truck') {
      this.playNote(210, 0.3, 0.12, 'sawtooth');
      this.playNote(265, 0.3, 0.11, 'sawtooth');
    } else if (kind === 'cng' || kind === 'bike') {
      this.playNote(490, 0.17, 0.09, 'square');
    } else {
      this.playNote(340, 0.25, 0.09, 'triangle');
      this.playNote(425, 0.25, 0.08, 'triangle');
    }
  }

  playPunch() {
    this.unlock();
    this._noise(0.11, 0.22, 340);
    this.playNote(150, 0.14, 0.2, 'sine', 40);
  }

  playThunder() {
    if (!this.ctx) return;
    this._noise(1.2, 0.24, 280, 'lowpass');
  }

  playDoor() {
    this.unlock();
    this.playNote(440, 0.08, 0.07, 'triangle', 580);
  }

  playCash() {
    this.unlock();
    this.playNote(784, 0.09, 0.08, 'sine');
    setTimeout(() => this.playNote(1046.5, 0.16, 0.09, 'sine'), 80);
  }

  playKiss() {
    this.unlock();
    this.playNote(523.25, 0.12, 0.07, 'sine', 784);
    setTimeout(() => this.playNote(659.25, 0.18, 0.06, 'sine', 987), 110);
  }

  playSplash() {
    this.unlock();
    this._noise(0.32, 0.15, 650, 'bandpass');
  }

  playAlarm() {
    this.unlock();
    this.playNote(880, 0.22, 0.11, 'sawtooth', 620);
    setTimeout(() => this.playNote(880, 0.22, 0.11, 'sawtooth', 620), 260);
  }

  playPoliceSiren(active = true) {
    if (!active) {
      if (this.sirenTimer) {
        clearInterval(this.sirenTimer);
        this.sirenTimer = null;
      }
      return;
    }
    if (this.sirenTimer) return;
    this.sirenTimer = setInterval(() => {
      if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
      this.sirenToggle = !this.sirenToggle;
      this.playNote(this.sirenToggle ? 660 : 880, 0.36, 0.055, 'triangle', this.sirenToggle ? 880 : 660, 'bg');
    }, 390);
  }

  playMissionPass() {
    this.unlock();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      setTimeout(() => this.playNote(f, 0.28, 0.085, 'triangle'), idx * 120);
    });
  }

  playArrest() {
    this.unlock();
    [293.66, 261.63, 220.0].forEach((f, idx) => {
      setTimeout(() => this.playNote(f, 0.34, 0.095, 'sawtooth'), idx * 170);
    });
  }

  playFootstep() {
    const now = performance.now();
    if (now - this.lastFootstep < 340) return;
    this.lastFootstep = now;
    this._noise(0.045, 0.032, 420);
  }

  // ==================== AUTO VOICE SYSTEM ====================

  getVoiceInfo() {
    return {
      lang: this.voiceLangTag,
      femaleVoice: this.femaleVoices[0]?.name || this.defaultBanglaVoice?.name || 'Auto pitch-shaped girl voice',
      maleVoice: this.maleVoices[0]?.name || this.defaultBanglaVoice?.name || 'Auto pitch-shaped boy voice'
    };
  }

  stopVoice(clearQueue = true) {
    clearTimeout(this.voiceSafetyTimer);
    clearTimeout(this.voiceNextTimer);
    clearTimeout(this.cancelDelayTimer);
    if (clearQueue) this.voiceQueue = [];
    if (this.synth) {
      try { this.synth.cancel(); } catch {}
    }
    this.speaking = false;
    this._setDucking(false);
    if (clearQueue) this._hideSubtitle(400);
  }

  speakCharacter(speaker, text, { location = '', clearPrev = false } = {}) {
    if (!text) return;
    if (clearPrev) {
      this.stopVoice(true);
      this.voiceQueue.push({ speaker, text, location });
      // Short gap after cancel() avoids dropped speech on Android Chrome
      this.cancelDelayTimer = setTimeout(() => this._playNextVoice(), 75);
      return;
    }
    this.voiceQueue.push({ speaker, text, location });
    if (!this.speaking) this._playNextVoice();
  }

  playScript(lines = [], location = '', { clearPrev = true } = {}) {
    if (!Array.isArray(lines) || !lines.length) return;
    if (clearPrev) this.stopVoice(true);
    lines.forEach(([speaker, text]) => {
      this.voiceQueue.push({ speaker, text, location });
    });
    if (!this.speaking) {
      this.cancelDelayTimer = setTimeout(() => this._playNextVoice(), clearPrev ? 75 : 10);
    }
  }

  playMissionStart(missionId) {
    const m = MISSION_DIALOGUES[missionId];
    if (!m) return;
    this.lastMissionStartId = missionId;
    this.playScript(m.start, m.location, { clearPrev: true });
  }

  playMissionArrive(missionId) {
    const m = MISSION_DIALOGUES[missionId];
    if (!m) return;
    this.lastMissionArriveId = missionId;
    this.playScript(m.arrive, m.location, { clearPrev: true });
  }

  playMissionComplete(missionId) {
    const m = MISSION_DIALOGUES[missionId];
    if (!m) return;
    this.playMissionPass();
    this.playScript(m.complete, m.location, { clearPrev: true });
  }

  playLocationVoice(locationKey, displayName = '', force = false) {
    const entry = LOCATION_GREETINGS[locationKey];
    if (!entry) return;
    const now = performance.now();
    if (!force && this.lastZoneTalkAt[locationKey] && now - this.lastZoneTalkAt[locationKey] < 50000) return;
    this.lastZoneTalkAt[locationKey] = now;
    this.speakCharacter(entry[0], entry[1], { location: displayName, clearPrev: false });
  }

  /**
   * Call once per frame inside main.js animate() for fully automatic GTA 6 voices:
   * auto mission start/arrive, interior greeting, nearby NPC chatter & wanted alerts.
   */
  updateAutoVoice(playerPos, { stage = 0, insideId = null, inVehicle = false, vehicleKind = '', speed = 0, wantedStars = 0, isNight = false, nearMomo = false } = {}) {
    if (!playerPos) return;
    const now = performance.now();
    const missionId = Math.max(1, Math.min(20, (stage | 0) + 1));

    // 1. Auto village ambience day/night sync
    if (this.ambientIsNight !== Boolean(isNight)) {
      this.ambientIsNight = Boolean(isNight);
    }

    // 2. Auto Police Siren & 5-Star Helicopter Heist Alert
    if (wantedStars >= 3) this.playPoliceSiren(true);
    else this.playPoliceSiren(false);

    if (wantedStars >= 5 && this.lastWantedAnnounced < 5) {
      this.lastWantedAnnounced = 5;
      this.playAlarm();
      this.speakCharacter('পুলিশ রেডিও', 'সকল ইউনিটকে জানানো হচ্ছে! হাই-অ্যালার্ট! ক্যান্টনমেন্ট থেকে হেলিকপ্টার চুরি হয়েছে—তাৎক্ষণিক ঘেরাও করো!', { location: 'বগুড়া কন্ট্রোল রুম', clearPrev: true });
      return;
    } else if (wantedStars < 5 && wantedStars < this.lastWantedAnnounced) {
      this.lastWantedAnnounced = wantedStars;
    }

    // 3. Auto Mission Start voice when chapter changes
    if (missionId !== this.lastMissionStartId) {
      this.lastMissionStartId = missionId;
      this.lastMissionArriveId = null;
      this.playMissionStart(missionId);
      return;
    }

    // 4. Auto Interior Entry greeting
    if (insideId && insideId !== this.lastInsideId) {
      this.lastInsideId = insideId;
      this.playLocationVoice(insideId);
      return;
    } else if (!insideId) {
      this.lastInsideId = null;
    }

    if (this.speaking || insideId) return;

    // 5. Auto Mission Location Arrival multi-character conversation
    const mz = AUTO_MISSION_ZONES.find((z) => z.id === missionId);
    if (mz && this.lastMissionArriveId !== missionId) {
      const dist = Math.hypot(playerPos.x - mz.x, playerPos.z - mz.z);
      if (dist <= mz.r) {
        this.lastMissionArriveId = missionId;
        this.playMissionArrive(missionId);
        return;
      }
    }

    // 6. Auto High-Speed / Night Drive chatter with Momo
    if (inVehicle && Math.abs(speed) > 26 && now - this.lastDriveChatterAt > 65000) {
      this.lastDriveChatterAt = now;
      if (vehicleKind === 'helicopter') {
        this.speakCharacter('রাফি', 'বাহ! ওপর থেকে পুরো বগুড়া আর করতোয়া নদীটা কী দারুণ লাগতেছে!');
      } else if (nearMomo || isNight) {
        this.speakCharacter('মোমো', 'রাফি, এত জোরে চালাইয়ো না তো! তবে রাতের বগুড়া শহরটা কিন্তু জাদুর মতো লাগতেছে।');
      } else {
        this.speakCharacter('রাফি', 'এই গাড়িটার পিকআপ একদম অসাধারণ!');
      }
      return;
    }

    // 7. Auto Proximity Bangali NPC Greetings (boy/girl voices automatically)
    if (!inVehicle) {
      for (const npc of AUTO_NPC_TRIGGERS) {
        if (this.lastNpcTalkAt[npc.id] && now - this.lastNpcTalkAt[npc.id] < 60000) continue;
        const d = Math.hypot(playerPos.x - npc.x, playerPos.z - npc.z);
        if (d <= npc.r) {
          this.lastNpcTalkAt[npc.id] = now;
          this.speakCharacter(npc.speaker, npc.line);
          return;
        }
      }
    }
  }

  _playNextVoice() {
    if (!this.voiceQueue.length) {
      this.speaking = false;
      this._setDucking(false);
      this._hideSubtitle(1400);
      return;
    }

    const item = this.voiceQueue.shift();
    const { voice, prof, pitch, rate } = this._pickVoiceForSpeaker(item.speaker);

    this.speaking = true;
    this._setDucking(true);
    this._showSubtitle(item.speaker, item.text, item.location, prof.gender);

    const advance = () => {
      clearTimeout(this.voiceSafetyTimer);
      clearTimeout(this.voiceNextTimer);
      this.voiceNextTimer = setTimeout(() => this._playNextVoice(), 260);
    };

    const estMs = Math.max(2300, Math.min(9500, item.text.length * 92 + 1300));

    // If muted or voice muted, keep readable subtitles running seamlessly
    if (this.muted || this.voiceMuted || !this.synth) {
      this.voiceSafetyTimer = setTimeout(advance, estMs);
      return;
    }

    this._loadVoices();
    try {
      const utt = new SpeechSynthesisUtterance(item.text);
      utt.lang = voice?.lang || 'bn-BD';
      if (voice) utt.voice = voice;
      utt.rate = rate;
      utt.pitch = pitch;
      utt.volume = 1.0;

      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        advance();
      };

      utt.onend = done;
      utt.onerror = done;
      this.voiceSafetyTimer = setTimeout(done, estMs + 1600);
      this.synth.speak(utt);
    } catch {
      this.voiceSafetyTimer = setTimeout(advance, estMs);
    }
  }

  // ==================== RADIO, CLUB, ROMANTIC & AMBIENCE ====================

  getRadioStationName() {
    return RADIO_STATIONS[this.stationIndex]?.name || 'Radio Off';
  }

  stopMusic() {
    if (this.musicTimer) clearInterval(this.musicTimer);
    if (this.radioTimer) clearInterval(this.radioTimer);
    if (this.romanticTimer) clearInterval(this.romanticTimer);
    this.musicTimer = null;
    this.radioTimer = null;
    this.romanticTimer = null;
    if (this.customAudio) {
      try { this.customAudio.pause(); this.customAudio = null; } catch {}
    }
    this.mode = 'none';
    this.musicMode = 'off';
  }

  _startStationLoop(station, modeTag) {
    this.stopMusic();
    this.mode = modeTag;
    this.musicMode = modeTag;
    this.musicStep = 0;
    const stepMs = Math.max(190, Math.round((60000 / station.bpm) / 2));

    const timer = setInterval(() => {
      if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
      const i = this.musicStep % station.notes.length;
      const note = station.notes[i];

      if (station.mode === 'club') {
        if (this.musicStep % 2 === 0) this.playNote(115, 0.13, 0.11, 'sine', 42, 'bg');
        this.playNote(note, 0.16, 0.045, 'sawtooth', null, 'bg');
        if (this.musicStep % 2 === 1) this._noise(0.04, 0.035, 5200, 'bandpass', 'bg');
      } else if (station.mode === 'runway') {
        if (this.musicStep % 2 === 0) this.playNote(96, 0.14, 0.085, 'sine', 48, 'bg');
        this.playNote(note, 0.2, 0.035, 'triangle', null, 'bg');
        this._noise(0.035, 0.025, 4200, 'bandpass', 'bg');
      } else if (station.mode === 'folk') {
        if (this.musicStep % 4 === 0) this.playNote(130.8, 0.34, 0.06, 'triangle', 110, 'bg');
        if (i !== 3 && i !== 6) this.playNote(note * 1.5, 0.28, 0.04, 'sine', null, 'bg');
      } else {
        if (this.musicStep % 2 === 0) this.playNote(note, 0.55, 0.038, 'sine', null, 'bg');
        if (this.musicStep % 4 === 0) this.playNote(note * 0.5, 0.72, 0.03, 'triangle', null, 'bg');
      }
      this.musicStep += 1;
    }, stepMs);

    this.musicTimer = timer;
    if (modeTag === 'radio') this.radioTimer = timer;
    if (modeTag === 'romantic') this.romanticTimer = timer;
  }

  startCarRadio() {
    if (this.mode === 'radio' || this.mode === 'custom') return;
    this._startStationLoop(RADIO_STATIONS[this.stationIndex], 'radio');
  }

  nextRadioStation() {
    this.unlock();
    this.stationIndex = (this.stationIndex + 1) % RADIO_STATIONS.length;
    this._startStationLoop(RADIO_STATIONS[this.stationIndex], 'radio');
    return RADIO_STATIONS[this.stationIndex].name;
  }

  startRomanticMusic() {
    if (this.mode === 'romantic' || this.mode === 'radio') return;
    this._startStationLoop(RADIO_STATIONS[3], 'romantic');
  }

  startClubMusic() {
    if (this.mode === 'club') return;
    this._startStationLoop(RADIO_STATIONS[2], 'club');
  }

  startVillageAmbience(isNight = false) {
    this.ambientIsNight = Boolean(isNight);
    if (this.ambientTimer) return;
    this.ambientTimer = setInterval(() => {
      if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
      if (this.ambientIsNight) {
        this.playNote(3600 + Math.random() * 400, 0.06, 0.012, 'sine', null, 'bg');
      } else if (Math.random() < 0.45) {
        const f = 1850 + Math.random() * 750;
        this.playNote(f, 0.09, 0.015, 'sine', f + 240, 'bg');
      }
    }, 2400);
  }

  playCustomMp3(url) {
    this.stopMusic();
    try {
      this.customAudio = new Audio(url);
      this.customAudio.loop = true;
      this.customAudio.volume = this.speaking ? 0.15 : 0.65;
      this.customAudio.muted = this.muted;
      this.customAudio.play().catch(() => {});
      this.mode = 'custom';
      this.musicMode = 'custom';
    } catch {}
  }

  dispose() {
    this._unbindAutoUnlock();
    this.stopVoice(true);
    this.stopMusic();
    this.playPoliceSiren(false);
    if (this.ambientTimer) {
      clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
    if (this.subtitleEl && this.subtitleEl.parentNode) {
      this.subtitleEl.parentNode.removeChild(this.subtitleEl);
      this.subtitleEl = null;
    }
    try { this.engineOsc?.stop(); } catch {}
    try { this.ctx?.close(); } catch {}
  }
}
