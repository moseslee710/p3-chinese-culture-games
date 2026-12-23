// Flagship Zero-Quiz 3D Game 1: 端午節 — 熊貓 3D 包粽與龍舟大作戰
// 100% Stealth Performance Assessment via Hands-On 3D Simulation + Pure Action Racing (ZERO Q&A Cards!):
//   Stage 1: 3D Bamboo Kitchen — Pick real 3D Bamboo Leaves & Sticky Rice Filling on table + 3-Tap Fold & Tie Zongzi!
//   Stage 2: 3D Boatyard Pier — Spin 360° Turntable, paint hull, pick real 3D Boat Parts from pedestals + 3D Brush Eye-Dotting Ritual!
//   Stage 3: 3D River Warm-Up — Rhythm Taiko drumming & steering through glowing buoys.
//   Stage 4: 3D Grand Dragon Boat Race — Pure uninterrupted 3-boat race + "Share Handmade Zongzi" Golden Dragon Wing Burst!

import * as THREE from '../vendor/three/three.module.js';
import { create3DDragonBoat, create3DRiverScenery, create3DTrackObject, createWorkshopCradles } from './dragonBoat3D/models.js';
import {
  create3DPropModel,
  create3DZongziKitchen,
  create3DPedestalSlots,
  create3DCalligraphyBrush
} from './dragonBoat3D/props.js';
import { L, getLang } from '../i18n.js';
import { recordAssessment, recordStampCollected, recordGameFinish } from '../assessmentStore.js';
import * as Audio from '../audio.js';

const LANE_XS = [-4.5, 0, 4.5];
const RACE_LENGTH = 310;

const PAINT_OPTIONS = [
  { id: 'jade', hex: 0x2f7d6d, swatch: '#2f7d6d', zh: '翡翠青龍', en: 'Jade Dragon' },
  { id: 'crimson', hex: 0xc94a38, swatch: '#c94a38', zh: '赤焰紅龍', en: 'Crimson Dragon' },
  { id: 'gold', hex: 0xd99b26, swatch: '#d99b26', zh: '金鱗黃龍', en: 'Golden Dragon' }
];

// Hands-on 3D Physical Task Pools (Zero quiz sentences — pure situational commissions + physical 3D props!)
const HANDS_ON_TASKS = {
  // Kitchen Task 1 -> Objective db-5 (Wrapping leaves)
  kitchen_leaf: {
    questionId: 'db-5',
    stamp: '🎋',
    concept: { zh: '包粽手藝與竹葉材料', en: 'Zongzi Bamboo Leaf Craft' },
    commissions: [
      {
        zh: '龍舟隊準備出賽啦！先在木桌上拿取合適的葉子鋪到竹墊上包粽子吧！',
        en: 'The crew is getting ready! Pick the right leaves on the table to wrap our zongzi!'
      },
      {
        zh: '我們先為熊貓划手準備端午補給！請揀選耐煮又清香的包粽外葉！',
        en: 'Let\'s prepare Dragon Boat snacks! Choose the fragrant leaves used to wrap zongzi!'
      }
    ],
    correctProp: {
      propId: 'bamboo_leaf',
      label: { zh: '青竹粽葉', en: 'Bamboo Leaves' },
      reaction: {
        zh: '太棒了！寬大的青竹粽葉耐煮又會散發清香，最適合包端午粽子！',
        en: 'Awesome! Wide bamboo leaves hold sticky rice well and add a wonderful aroma!'
      }
    },
    distractorPool: [
      {
        propId: 'red_paper',
        label: { zh: '賀年紅揮春紙', en: 'New Year Red Paper' },
        nudge: {
          zh: '大紅紙是農曆新年寫揮春用的，放進鍋裡煮會破掉喔！試試另一樣植物葉片吧！',
          en: 'Red paper is for Lunar New Year couplets—it will tear in boiling water! Try a real leaf!'
        }
      },
      {
        propId: 'maple_branch',
        label: { zh: '秋日紅楓葉', en: 'Autumn Maple Leaves' },
        nudge: {
          zh: '紅楓葉是秋天觀賞的葉子，太小片包不住糯米呢！再看看桌上的寬長葉子！',
          en: 'Autumn maple leaves are too small to wrap sticky rice! Look for wide green leaves!'
        }
      },
      {
        propId: 'peach_twig',
        label: { zh: '新春桃花枝', en: 'Spring Peach Blossoms' },
        nudge: {
          zh: '桃花是農曆新年插瓶賀歲的年花喔！包粽子需要寬長柔韌的綠葉！',
          en: 'Peach blossoms are Lunar New Year flowers! Pick wide, sturdy green leaves instead!'
        }
      }
    ]
  },

  // Kitchen Task 2 -> Objective db-2 (Festive Food: Zongzi ingredients)
  kitchen_filling: {
    questionId: 'db-2',
    stamp: '🍙',
    concept: { zh: '應節食品：粽子與餡料', en: 'Festive Food: Zongzi Ingredients' },
    commissions: [
      {
        zh: '竹葉鋪好了！請拿取傳統端午鹹肉粽的餡料與棉繩放進竹葉裡！',
        en: 'Leaves are spread! Now pick the traditional savory zongzi filling and twine!'
      },
      {
        zh: '接下來要填餡啦！哪一碗才是端午節包粽子用的傳統食材呢？',
        en: 'Time to add the filling! Pick the bowl of traditional Dragon Boat zongzi ingredients!'
      }
    ],
    correctProp: {
      propId: 'sticky_rice',
      label: { zh: '糯米綠豆鹹蛋黃', en: 'Sticky Rice & Yolk' },
      reaction: {
        zh: '選得好！糯米配綠豆、五花肉和鹹蛋黃，正是香噴噴的傳統端午粽子餡料！',
        en: 'Spot on! Sticky rice, mung beans, pork, and salted yolk make delicious zongzi!'
      }
    },
    distractorPool: [
      {
        propId: 'mooncake_mold',
        label: { zh: '中秋月餅木模', en: 'Mooncake Mold' },
        nudge: {
          zh: '雕花木餅模與蓮蓉是中秋節做圓月餅用的喔！找找看盛著糯米的木碗吧！',
          en: 'Carved wooden molds are for Mid-Autumn mooncakes! Look for the sticky rice bowl!'
        }
      },
      {
        propId: 'tangyuan_bowl',
        label: { zh: '冬至芝麻湯圓', en: 'Winter Tangyuan' },
        nudge: {
          zh: '圓滾滾的甜湯圓是冬至一家團圓吃的甜品喔！包粽子要用生糯米與鹹蛋黃！',
          en: 'Sweet tangyuan soup is for Winter Solstice! Pick the sticky rice bowl to wrap zongzi!'
        }
      },
      {
        propId: 'cupcake_plate',
        label: { zh: '西式奶油蛋糕', en: 'Cream Cupcake' },
        nudge: {
          zh: '奶油蛋糕不能包進竹葉蒸煮呢！快揀選旁邊傳統的糯米與鹹蛋黃吧！',
          en: 'Frosted cupcakes cannot be steamed in bamboo leaves! Try the sticky rice bowl!'
        }
      }
    ]
  },

  // Boatyard Task A -> Objective db-1 (Dragon Boat Craft & Eye-Dotting)
  boat_head: {
    partKey: 'head',
    questionId: 'db-1',
    stamp: '🐉',
    targetYaw: 0.45,
    concept: { zh: '龍舟競渡與龍頭點睛', en: 'Dragon Boat Craft & Eye-Dotting' },
    commissions: [
      {
        zh: '粽子裝上船尾了！請從岸邊展台挑選龍舟船首的瑞獸木雕安裝上去！',
        en: 'Zongzi basket loaded! Pick the carved mythical figurehead from the pier for our boat\'s bow!'
      },
      {
        zh: '端午龍舟即將組裝！請在前方木台上拿取屬於龍舟船頭的威武木雕！',
        en: 'Time to outfit our hull! Pick the majestic carved prow figurehead for the Dragon Boat!'
      }
    ],
    correctProp: {
      propId: 'dragon_head_prop',
      label: { zh: '木雕威武龍首', en: 'Carved Dragon Head' },
      reaction: {
        zh: '威風凜凜！裝上木雕龍頭與龍尾後，接下來讓我們拿毛筆為祥龍點睛！',
        en: 'Majestic! Dragon Head and Tail mounted—now let\'s dot the dragon\'s eyes with our brush!'
      }
    },
    distractorPool: [
      {
        propId: 'lion_head_prop',
        label: { zh: '新春醒獅頭', en: 'New Year Lion Head' },
        nudge: {
          zh: '毛茸茸的醒獅頭是農曆新年舞獅採青用的喔！端午競渡要裝有鹿角長鬚的龍首！',
          en: 'Furry Lion Heads are for Lunar New Year lion dances! Pick the carved Dragon Head!'
        }
      },
      {
        propId: 'rabbit_lantern_prop',
        label: { zh: '中秋玉兔花燈', en: 'Jade Rabbit Lantern' },
        nudge: {
          zh: '可愛的玉兔紙燈籠是中秋夜賞月提著玩的！龍舟船頭需要威武的木雕祥龍！',
          en: 'Jade Rabbit paper lanterns are for Mid-Autumn night! Pick the carved Dragon Head!'
        }
      },
      {
        propId: 'swallow_kite_prop',
        label: { zh: '重陽燕子紙鳶', en: 'Autumn Kite' },
        nudge: {
          zh: '紙鳶風箏是秋天重陽登高放飛的玩具喔！試試看旁邊有金角長鬚的木雕龍頭！',
          en: 'Paper kites are flown on autumn hills at Chung Yeung! Pick the carved Dragon Head!'
        }
      }
    ]
  },

  // Boatyard Task B -> Objective db-3 (Qu Yuan & Mugwort/Calamus Protective Herbs)
  boat_flags: {
    partKey: 'flags',
    questionId: 'db-3',
    stamp: '📜',
    targetYaw: 2.55,
    concept: { zh: '紀念屈原與艾草菖蒲習俗', en: 'Honoring Qu Yuan & Protective Herbs' },
    commissions: [
      {
        zh: '初夏河岸蚊蟲多，我們也想紀念愛國詩人屈原，請為龍舟掛上合適的端午香草與旌旗！',
        en: 'To ward off summer bugs and honor poet Qu Yuan, pick the traditional herbs and tribute flag!'
      },
      {
        zh: '請從展台揀選端午節驅蟲祈福的芳香植物束與懷念屈原的龍紋帥旗裝上船！',
        en: 'Select the fragrant Dragon Boat herbs, sachet, and Qu Yuan tribute banner for our boat!'
      }
    ],
    correctProp: {
      propId: 'mugwort_flag_prop',
      label: { zh: '艾草菖蒲香囊與帥旗', en: 'Mugwort, Sachet & Flag' },
      reaction: {
        zh: '真棒！掛上清香的艾草菖蒲與香囊驅蟲祈福，船尾帥旗更傳承了懷念屈原的愛國精神！',
        en: 'Wonderful! Mugwort and sachets ward off summer pests while the banner honors Qu Yuan!'
      }
    },
    distractorPool: [
      {
        propId: 'firecracker_prop',
        label: { zh: '新春爆竹與利是', en: 'Firecrackers & Lai See' },
        nudge: {
          zh: '紅爆竹和利是封是農曆新年賀歲的裝飾喔！端午節會掛翠綠清香的艾草與菖蒲！',
          en: 'Firecrackers are for Lunar New Year! At Dragon Boat Festival we hang fragrant green mugwort!'
        }
      },
      {
        propId: 'star_lantern_prop',
        label: { zh: '中秋楊桃彩燈', en: 'Starfruit Lantern' },
        nudge: {
          zh: '楊桃彩燈是中秋節晚上賞月的花燈喔！找找看有翠綠劍葉的艾草菖蒲與香囊吧！',
          en: 'Starfruit lanterns belong to Mid-Autumn Festival! Look for green mugwort leaves and sachets!'
        }
      },
      {
        propId: 'winter_plum_prop',
        label: { zh: '寒冬紅梅花瓶', en: 'Winter Plum Vase' },
        nudge: {
          zh: '紅梅在寒冷冬天才開花，端午節是炎熱初夏，人們會掛艾草與菖蒲驅蚊避邪喔！',
          en: 'Plum blossoms bloom in winter—Dragon Boat is early summer, so we hang fragrant mugwort!'
        }
      }
    ]
  },

  // Boatyard Task C -> Objective db-4 (War Drum Rhythm & 5th of 5th Duan Yang)
  boat_drum: {
    partKey: 'drum',
    questionId: 'db-4',
    stamp: '📅',
    targetYaw: 0.65,
    concept: { zh: '五月初五端陽與戰鼓指揮', en: '5th of 5th & War Drum Rhythm' },
    commissions: [
      {
        zh: '農曆五月初五競渡即將開始！請在船頭裝上帶領全隊齊心合拍划槳的領航響器！',
        en: 'The 5th of the 5th Lunar Month race awaits! Mount the bow instrument that keeps rowers in sync!'
      },
      {
        zh: '最後一步！熊貓鼓手需要一件響亮器具在船頭指揮全船划槳節奏，快幫牠裝上吧！',
        en: 'Final build step! Pick the loud instrument our Panda Drummer beats to synchronize every stroke!'
      }
    ],
    correctProp: {
      propId: 'war_drum_prop',
      label: { zh: '五月初五領航戰鼓', en: 'Dragon Boat War Drum' },
      reaction: {
        zh: '咚咚咚！五月初五端陽大鼓就位！鼓手一敲鼓，全船熊貓就能整齊合拍破浪前進！',
        en: 'Boom boom! With the War Drum mounted for the 5th of 5th race, our crew can row as one!'
      }
    },
    distractorPool: [
      {
        propId: 'tea_set_prop',
        label: { zh: '賞月品茗茶具', en: 'Moon Tea Set' },
        nudge: {
          zh: '茶壺茶杯是安靜賞月嘆茶用的，聲音太小指揮不了龍舟隊喔！選響亮的大鼓吧！',
          en: 'A quiet tea set cannot rally paddlers across a roaring river! Pick the big red War Drum!'
        }
      },
      {
        propId: 'pillow_prop',
        label: { zh: '軟綿綿睡枕', en: 'Soft Sleeping Pillow' },
        nudge: {
          zh: '哈哈，帶著睡枕上船熊貓鼓手會睡著的！龍舟競渡需要敲起來震天響的大戰鼓！',
          en: 'Haha, a soft pillow will put Panda to sleep! We need a booming War Drum to set the pace!'
        }
      },
      {
        propId: 'broom_basket_prop',
        label: { zh: '清明掃墓竹帚', en: 'Hillside Bamboo Broom' },
        nudge: {
          zh: '竹掃帚是清明節清理山徑雜草用的工具喔！船頭需要指揮節奏的紅漆銅釘大鼓！',
          en: 'Bamboo brooms are for Ching Ming tomb sweeping! Pick the red riveted War Drum!'
        }
      }
    ]
  }
};

const COPY = {
  stage1Tag: { zh: '第一幕｜3D 熊貓包粽坊', en: 'Act 1 · 3D Zongzi Kitchen' },
  stage2Tag: { zh: '第二幕｜3D 船塢組裝與點睛', en: 'Act 2 · 3D Boatyard & Eye-Dotting' },
  stage3Tag: { zh: '第三幕｜碧水節奏試航', en: 'Act 3 · River Practice' },
  stage4Tag: { zh: '第四幕｜端午三船競渡', en: 'Act 4 · Grand 3D Race' },
  chefName: { zh: '熊貓師傅', en: 'Master Panda' },
  foldPrompt1: {
    zh: '餡料放好了！請直接點擊竹墊上的粽子（第 1/3 下）：摺起清香竹葉！',
    en: 'Filling ready! Click the zongzi on the bamboo mat (1/3): Fold up the bamboo leaves!'
  },
  foldPrompt2: {
    zh: '再點擊粽子一下（第 2/3 下）：捏出飽滿四角錐形！',
    en: 'Click the zongzi again (2/3): Shape it into a plump pyramid!'
  },
  foldPrompt3: {
    zh: '最後點擊一下（第 3/3 下）：繞上食用棉繩牢牢紮緊！',
    en: 'One final click (3/3): Wrap and knot the cotton twine tightly!'
  },
  foldTapHint: { zh: '👆 點擊中央 3D 粽子動手包紮', en: '👆 Tap the 3D Zongzi in the center to wrap' },
  eyeDotCommission: {
    zh: '龍舟下水前要舉行「龍頭點睛」儀式喚醒祥龍！請移動毛筆點擊龍頭閃爍的左眼與右眼！',
    en: 'Time for the "Eye-Dotting" ritual! Click both glowing eyes on the 3D Dragon Head with the brush!'
  },
  eyeDotBadge: { zh: '🖌️ 點睛進度', en: '🖌️ Eyes Dotted' },
  eyeDotSub: { zh: '（點擊龍頭雙眼或按此點睛）', en: '(Click Dragon eyes or tap here)' },
  boatReadyCommission: {
    zh: '太威武了！親手包的粽子與專屬 3D 龍舟全部就緒，熊貓隊員已登船，立即下水試航吧！',
    en: 'Magnificent! Handmade zongzi and your 3D Dragon Boat are complete—launch into the river!'
  },
  launchPracticeBtn: { zh: '🌊 龍舟下水・開始試航', en: '🌊 Launch Boat & Practice' },
  orbitHint: { zh: '🖱️ 拖曳船塢可 360° 旋轉龍舟｜直接點擊前方 3D 實物安裝', en: '🖱️ Drag to spin boat 360° · Click 3D objects in front to install' },
  paintLabel: { zh: '船身龍鱗塗裝', en: 'Dragon Scale Paint' },
  practiceDrumGoal: { zh: '合拍擊鼓', en: 'Rhythm Beats' },
  practiceBuoyGoal: { zh: '穿過浮標', en: 'Steering Buoys' },
  skipPractice: { zh: '直接正式比賽 →', en: 'Start Grand Race →' },
  drumBtn: { zh: '擊鼓划槳', en: 'DRUM!' },
  zongziSkillReady: { zh: '🍙 分享自製粽・金龍衝刺！', en: '🍙 Share Zongzi · Golden Wings!' },
  zongziSkillCharging: { zh: '🍙 齊心蓄力中', en: '🍙 Crew Morale' },
  perfectStroke: { zh: '🥁 齊心合拍！破浪加速！', en: '🥁 Perfect Beat! Surge!' },
  goodStroke: { zh: '🌊 划槳前進！', en: '🌊 Nice Stroke!' },
  zongziPickup: { zh: '🍙 接住水面粽子補給！士氣大增！', en: '🍙 Caught Zongzi Supply! Morale Up!' },
  currentBoost: { zh: '💨 駛入翠綠順水急流！', en: '💨 Emerald Current Boost!' },
  logBump: { zh: '🪵 小心避開河面漂木！', en: '🪵 Dodge floating logs!' },
  wingsActivated: { zh: '🐉 享用自製端午粽！金龍光翼全開衝刺！', en: '🐉 Handmade Zongzi Boost! Golden Dragon Wings Unleashed!' },
  raceStartReady: { zh: '熱身完成！三船就位準備鳴鑼！', en: 'Warm-up complete! Lining up for the Grand Race!' },
  raceGo: { zh: '鳴鑼開賽！齊心奪標！', en: 'GO! Paddle in Unison!' },
  victoryBanner: { zh: '🏆 熊貓龍舟隊勇奪端午錦標！', en: '🏆 Panda Dragon Boat Wins the Trophy!' }
};

function C(key) {
  return COPY[key]?.[getLang()] ?? COPY[key]?.zh ?? key;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function mountDragonBoat3D(containerEl, gameDef, onCompleteCallback) {
  let destroyed = false;
  let rafId = null;
  let lastTs = performance.now();
  let elapsed = 0;

  // Progression stages:
  // 'kitchen_select' -> 'kitchen_fold' -> 'boatyard_select' -> 'eye_dot' -> 'boatyard_ready' -> 'practice' -> 'race' -> 'victory'
  let stage = 'kitchen_select';
  let kitchenStepIdx = 0; // 0: kitchen_leaf, 1: kitchen_filling
  let foldClicks = 0; // 0..3

  // Shuffled boatyard tasks (always keep head, flags, drum in varied order every playthrough!)
  const boatyardOrder = shuffle(['boat_head', 'boat_flags', 'boat_drum']);
  let boatyardStepIdx = 0;
  let eyesDotted = { left: false, right: false };

  // Assessment & Stamp State
  let selectedPaint = PAINT_OPTIONS[0];
  let activeTaskKey = 'kitchen_leaf';
  let activeCommission = null;
  let activeSlotItems = []; // [{ propId, label, isCorrect, feedbackText, eliminated, mesh }]
  let taskStartedAt = performance.now();
  let hadMistakeOnTask = false;
  let firstTryCount = 0;
  let sessionResults = [];
  let unlockedStamps = new Set();
  let inputGuardTimer = 0.18; // brief anti-double-click guard
  let toastState = null;

  // 3D Raycasting & Turntable Rotation
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2(-9, -9);
  let hoveredSlotIdx = -1;
  let hoveredEyeSide = null;
  let matHovered = false;

  let boatTurntableYaw = 0.48;
  let targetTurntableYaw = 0.48;
  let userSpinningBoat = false;
  let pointerDownOnWebGL = false;
  let spinStartX = 0;
  let totalDragDist = 0;
  let pointerDownPos = { x: 0, y: 0 };
  let snapAnim = null;

  // River Practice & Race Physics
  let playerLane = 1;
  let playerX = 0;
  let playerZ = 0;
  let playerSpeed = 0;
  let rowPhase = 0;
  let beatTimer = 0;
  const BEAT_PERIOD = 1.15;
  let beatHitThisCycle = false;
  let surgeTimer = 0;
  let goldenWingsTimer = 0;
  let moraleCharge = 0; // 0..4 charges "Share Handmade Zongzi" Super Boost in Race!
  const MORALE_MAX = 4;

  let practiceStrokes = 0;
  let practiceBuoys = 0;
  let practiceObjects = [];

  let raceCountdown = 2.5;
  let raceStarted = false;
  let raceObjects = [];
  let rivals = [];
  let victoryTimer = 0;
  let uiRaceSyncTimer = 0;

  // === BUILD CLEAN FULL-BLEED 3D STAGE DOM (ZERO QUIZ CARDS!) ===
  containerEl.innerHTML = `
    <div class="db3d-root">
      <div class="db3d-webgl"></div>
      <div class="db3d-floating-tags" id="db3dFloatingTags"></div>
      <div class="db3d-hud">
        <div class="db3d-top-row">
          <div class="db3d-top-left" id="db3dTopLeft"></div>
          <div class="db3d-stamps-bar" id="db3dStampsBar"></div>
        </div>
        <div class="db3d-speech-bubble hidden" id="db3dSpeechBubble"></div>
        <div class="db3d-center-banner hidden" id="db3dCenterBanner"></div>
        <div class="db3d-toast hidden" id="db3dToast"></div>
        <div class="db3d-bottom-area" id="db3dBottomArea"></div>
      </div>
    </div>
  `;

  const webglHost = containerEl.querySelector('.db3d-webgl');
  const floatingTagsEl = containerEl.querySelector('#db3dFloatingTags');
  const topLeftEl = containerEl.querySelector('#db3dTopLeft');
  const stampsBarEl = containerEl.querySelector('#db3dStampsBar');
  const speechBubbleEl = containerEl.querySelector('#db3dSpeechBubble');
  const centerBannerEl = containerEl.querySelector('#db3dCenterBanner');
  const toastEl = containerEl.querySelector('#db3dToast');
  const bottomAreaEl = containerEl.querySelector('#db3dBottomArea');

  // === THREE.JS SCENE & LIGHTING ===
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xcdece6);
  scene.fog = new THREE.Fog(0xdaf1eb, 36, 138);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  webglHost.appendChild(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.2, 220);

  const hemiLight = new THREE.HemisphereLight(0xfff9e6, 0x3b8c7e, 1.08);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff4d6, 1.38);
  sunLight.position.set(16, 26, 18);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 90;
  sunLight.shadow.camera.left = -22;
  sunLight.shadow.camera.right = 22;
  sunLight.shadow.camera.top = 22;
  sunLight.shadow.camera.bottom = -22;
  scene.add(sunLight);

  // Scenic River Valley
  const scenery = create3DRiverScenery(RACE_LENGTH);
  scene.add(scenery.group);

  const waterPosAttr = scenery.waterGeo.attributes.position;
  const waterBaseY = new Float32Array(waterPosAttr.count);
  for (let i = 0; i < waterPosAttr.count; i++) {
    waterBaseY[i] = waterPosAttr.getY(i);
  }

  // === STAGE 1 SCENE: 3D BAMBOO ZONGZI KITCHEN ===
  const kitchen = create3DZongziKitchen();
  kitchen.root.position.set(0, 0, 8); // Placed cleanly near sunny riverbank
  scene.add(kitchen.root);

  const kitchenPedestals = create3DPedestalSlots([
    new THREE.Vector3(-2.6, 1.08, 8.45),
    new THREE.Vector3(0, 1.08, 7.15),
    new THREE.Vector3(2.6, 1.08, 8.45)
  ]);
  scene.add(kitchenPedestals.group);

  // === STAGE 2 SCENE: 3D BOATYARD TURNTABLE & FOREGROUND CRAFTSMAN PIER ===
  const turntableGroup = new THREE.Group();
  const dockPlatform = new THREE.Mesh(
    new THREE.CylinderGeometry(6.2, 6.6, 0.55, 32),
    new THREE.MeshStandardMaterial({ color: 0xb68152, roughness: 0.82 })
  );
  dockPlatform.position.y = 0.08;
  dockPlatform.receiveShadow = true;
  turntableGroup.add(dockPlatform);

  const dockTrim = new THREE.Mesh(
    new THREE.TorusGeometry(6.25, 0.14, 10, 40),
    new THREE.MeshStandardMaterial({ color: 0xf4b942, roughness: 0.38, metalness: 0.28 })
  );
  dockTrim.rotation.x = Math.PI / 2;
  dockTrim.position.y = 0.36;
  turntableGroup.add(dockTrim);
  turntableGroup.add(createWorkshopCradles());
  turntableGroup.visible = false;
  scene.add(turntableGroup);

  // Lifelike Curved Dragon-Scale 3D Dragon Boat
  const playerBoat = create3DDragonBoat({
    paintColor: selectedPaint.hex,
    allAssembled: false,
    withCrew: false
  });
  playerBoat.root.position.set(0, 0.55, 0);
  turntableGroup.add(playerBoat.root);

  // Foreground Craftsman Display Pier (holds the 3 3D boat parts in Stage 2!)
  const boatyardPedestals = create3DPedestalSlots([
    new THREE.Vector3(-2.85, 0.58, 6.75),
    new THREE.Vector3(0, 0.58, 7.05),
    new THREE.Vector3(2.85, 0.58, 6.75)
  ]);
  const pierPlank = new THREE.Mesh(
    new THREE.BoxGeometry(10.2, 0.32, 2.5),
    new THREE.MeshStandardMaterial({ color: 0x8f5b34, roughness: 0.8 })
  );
  pierPlank.position.set(0, 0.4, 7.05);
  pierPlank.receiveShadow = true;
  boatyardPedestals.group.add(pierPlank);
  boatyardPedestals.group.visible = false;
  scene.add(boatyardPedestals.group);

  // 3D Calligraphy Brush & Glowing Eye Targets for Eye-Dotting Ritual (`龍頭點睛`)
  const brush3D = create3DCalligraphyBrush();
  brush3D.visible = false;
  scene.add(brush3D);

  const hitMatTransparent = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0.001,
    depthWrite: false
  });
  const eyeTargetsGroup = new THREE.Group();
  const eyeRingMat = new THREE.MeshBasicMaterial({ color: 0xffe066, side: THREE.DoubleSide });
  const leftEyeRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.045, 10, 24), eyeRingMat.clone());
  const rightEyeRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.045, 10, 24), eyeRingMat.clone());
  const leftEyeHit = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 10), hitMatTransparent);
  leftEyeHit.userData = { eyeSide: 'left' };
  const rightEyeHit = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 10), hitMatTransparent);
  rightEyeHit.userData = { eyeSide: 'right' };
  eyeTargetsGroup.add(leftEyeRing, rightEyeRing, leftEyeHit, rightEyeHit);
  eyeTargetsGroup.visible = false;
  playerBoat.root.add(eyeTargetsGroup);
  // Position rings right over the sculpted Dragon Head's left & right eyes (`headCenter` is `(0, 2.18, -5.45)`)
  leftEyeRing.position.set(-0.38, 2.32, -5.72);
  leftEyeRing.rotation.y = -Math.PI / 3;
  leftEyeHit.position.copy(leftEyeRing.position);
  rightEyeRing.position.set(0.38, 2.32, -5.72);
  rightEyeRing.rotation.y = Math.PI / 3;
  rightEyeHit.position.copy(rightEyeRing.position);

  // Center Mat Hitbox for Stage 1C 3-Tap Zongzi Folding!
  kitchen.centerMat.position.z = 1.35;
  kitchen.root.children.forEach((ch) => {
    if (ch !== kitchen.chefPanda.group && ch.position.z === 0.95) {
      ch.position.z = 1.35;
    }
  });
  const matHitbox = new THREE.Mesh(new THREE.SphereGeometry(1.75, 12, 12), hitMatTransparent);
  matHitbox.position.set(0, 1.45, 9.35);
  scene.add(matHitbox);

  // === 3D PARTICLES ===
  const particles3D = [];
  const particleGeo = new THREE.SphereGeometry(0.14, 6, 6);

  function spawn3DBurst(pos, colorHex, count = 16, speed = 5.0, upward = 4.0) {
    const pMat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(particleGeo, pMat);
      m.position.copy(pos);
      const ang = Math.random() * Math.PI * 2;
      const spd = speed * (0.4 + Math.random() * 0.8);
      scene.add(m);
      particles3D.push({
        mesh: m,
        vx: Math.cos(ang) * spd,
        vy: upward * (0.4 + Math.random() * 0.9),
        vz: Math.sin(ang) * spd,
        life: 0.6 + Math.random() * 0.45,
        maxLife: 1.05
      });
    }
  }

  function spawnSplash(x, z, big = false) {
    spawn3DBurst(new THREE.Vector3(x, 0.35, z), 0xe8fbff, big ? 14 : 6, big ? 4.2 : 2.5, big ? 3.5 : 2.1);
  }

  function resizeRenderer() {
    const rect = webglHost.getBoundingClientRect();
    const w = Math.max(320, rect.width || 960);
    const h = Math.max(180, rect.height || 540);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resizeRenderer();

  // === HUD & FLOATING 3D LABEL HELPERS ===
  function showToast(text, isPositive = true, duration = 2.8) {
    toastState = { text, isPositive, timer: duration };
    toastEl.textContent = text;
    toastEl.className = `db3d-toast ${isPositive ? 'ok' : 'hint'}`;
  }

  function setSpeechBubble(biOrStr) {
    if (!biOrStr) {
      speechBubbleEl.classList.add('hidden');
      return;
    }
    const msg = typeof biOrStr === 'string' ? biOrStr : L(biOrStr);
    speechBubbleEl.innerHTML = `<span class="db3d-speech-avatar">🐼</span><span><strong>${C('chefName')}：</strong>${msg}</span>`;
    speechBubbleEl.classList.remove('hidden');
  }

  function renderStampsBar() {
    stampsBarEl.innerHTML = gameDef.questions
      .map((q) => {
        const lit = unlockedStamps.has(q.id);
        return `<span class="db3d-stamp ${lit ? 'lit' : ''}" title="${L(q.concept)}">${q.stamp}</span>`;
      })
      .join('');
  }

  function getActivePedestalSystem() {
    if (stage === 'kitchen_select') return kitchenPedestals;
    if (stage === 'boatyard_select') return boatyardPedestals;
    return null;
  }

  function loadHandsOnTask(taskKey) {
    activeTaskKey = taskKey;
    const task = HANDS_ON_TASKS[taskKey];
    activeCommission = task.commissions[Math.floor(Math.random() * task.commissions.length)];
    hadMistakeOnTask = false;
    inputGuardTimer = 0.18;
    taskStartedAt = performance.now() + 180;

    // Sample 2 random 3D distractor props + 1 real 3D prop and shuffle onto the 3 pedestals!
    const pickedDistractors = shuffle(task.distractorPool).slice(0, 2);
    const combined = shuffle([
      {
        propId: task.correctProp.propId,
        label: task.correctProp.label,
        isCorrect: true,
        feedback: task.correctProp.reaction
      },
      ...pickedDistractors.map((d) => ({
        propId: d.propId,
        label: d.label,
        isCorrect: false,
        feedback: d.nudge
      }))
    ]);

    const pedSys = getActivePedestalSystem();
    activeSlotItems = combined.map((item, idx) => {
      const slot = pedSys.slots[idx];
      // Clear previous 3D prop mesh
      while (slot.propHolder.children.length > 0) {
        slot.propHolder.remove(slot.propHolder.children[0]);
      }
      const mesh = create3DPropModel(item.propId);
      slot.propHolder.add(mesh);
      slot.slotGroup.visible = true;
      slot.slotGroup.scale.setScalar(1);
      return { ...item, eliminated: false, mesh, slot };
    });

    if (task.targetYaw !== undefined) {
      targetTurntableYaw = task.targetYaw;
    }

    setSpeechBubble(activeCommission);
    rebuildFloatingPropTags();
  }

  function rebuildFloatingPropTags() {
    const pedSys = getActivePedestalSystem();
    if (!pedSys) {
      floatingTagsEl.innerHTML = '';
      return;
    }
    floatingTagsEl.innerHTML = activeSlotItems
      .map(
        (item, idx) => `
        <button type="button" class="db3d-prop-tag ${item.eliminated ? 'eliminated' : ''}" data-slot-tag="${idx}" ${item.eliminated ? 'disabled' : ''}>
          <span class="db3d-prop-key">${idx + 1}</span>
          <span>${L(item.label)}</span>
        </button>`
      )
      .join('');

    floatingTagsEl.querySelectorAll('[data-slot-tag]').forEach((btn) => {
      const idx = Number(btn.getAttribute('data-slot-tag'));
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        select3DPropSlot(idx);
      });
    });
  }

  function updateFloatingPropTagPositions() {
    const pedSys = getActivePedestalSystem();
    if (!pedSys) return;
    const rect = webglHost.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const tagEls = floatingTagsEl.querySelectorAll('.db3d-prop-tag');
    activeSlotItems.forEach((item, idx) => {
      const el = tagEls[idx];
      if (!el) return;
      const worldPos = new THREE.Vector3();
      item.slot.slotGroup.getWorldPosition(worldPos);
      worldPos.y -= 0.12;
      worldPos.project(camera);
      const sx = (worldPos.x * 0.5 + 0.5) * rect.width;
      const sy = (-worldPos.y * 0.5 + 0.5) * rect.height;
      el.style.left = `${sx.toFixed(1)}px`;
      el.style.top = `${sy.toFixed(1)}px`;
      el.classList.toggle('hovered', hoveredSlotIdx === idx && !item.eliminated);
    });
  }

  // === HANDLE DIRECT 3D PROP SELECTION (Zero Quiz Cards!) ===
  function select3DPropSlot(slotIdx) {
    if (inputGuardTimer > 0) return;
    if (stage !== 'kitchen_select' && stage !== 'boatyard_select') return;
    const item = activeSlotItems[slotIdx];
    if (!item || item.eliminated) return;

    const task = HANDS_ON_TASKS[activeTaskKey];
    const responseMs = Math.max(400, performance.now() - taskStartedAt);

    recordAssessment({
      gameId: gameDef.id,
      questionId: task.questionId,
      concept: task.concept,
      correct: item.isCorrect,
      responseMs
    });

    const worldPos = new THREE.Vector3();
    item.slot.slotGroup.getWorldPosition(worldPos);
    worldPos.y += 0.65;

    if (item.isCorrect) {
      if (task.questionId !== 'db-1') {
        // db-1 stamp unlocks right after completing the Eye-Dotting Ritual!
        recordStampCollected(gameDef.id, task.questionId);
        unlockedStamps.add(task.questionId);
        renderStampsBar();
      }
      if (!hadMistakeOnTask) firstTryCount += 1;
      sessionResults.push({
        questionId: task.questionId,
        concept: task.concept,
        stamp: task.stamp,
        firstTry: !hadMistakeOnTask
      });

      Audio.playSnap();
      Audio.playCorrect();
      spawn3DBurst(worldPos, 0xffd166, 22, 5.2, 4.2);
      showToast(`✨ ${L(item.feedback)}`, true, 3.2);

      if (stage === 'kitchen_select') {
        if (kitchenStepIdx === 0) {
          // Spread 3D Bamboo Leaves onto the center mat!
          kitchen.spreadLeaves.visible = true;
          spawn3DBurst(new THREE.Vector3(0, 1.35, 8.95), 0x52b788, 18, 4.2, 3.5);
          kitchenStepIdx = 1;
          loadHandsOnTask('kitchen_filling');
        } else {
          // Scoop Sticky Rice & Golden Salted Yolk onto the bamboo leaves -> enter 3-Tap Hands-On Folding!
          kitchen.riceFilling.visible = true;
          spawn3DBurst(new THREE.Vector3(0, 1.45, 8.95), 0xffd166, 18, 4.2, 3.5);
          enterKitchenFolding();
        }
      } else if (stage === 'boatyard_select') {
        const partObj = playerBoat.parts[task.partKey];
        partObj.visible = true;
        partObj.scale.setScalar(0.05);
        snapAnim = { partObj, t: 0 };

        const slotWorld = playerBoat.slotAnchors[task.partKey].clone();
        slotWorld.applyMatrix4(playerBoat.root.matrixWorld);
        spawn3DBurst(slotWorld, 0xffd166, 24, 6, 4.5);

        if (task.partKey === 'head') {
          // Immediately transition into the 3D Calligraphy Brush Eye-Dotting Ritual!
          enterEyeDottingRitual();
        } else {
          advanceBoatyardStep();
        }
      }
    } else {
      hadMistakeOnTask = true;
      item.eliminated = true;
      item.slot.slotGroup.scale.setScalar(0.65);
      Audio.playWrong();
      spawn3DBurst(worldPos, 0xf28482, 10, 3.2, 2.5);
      setSpeechBubble(item.feedback);
      showToast(`🐼 ${L(item.feedback)}`, false, 3.4);
      rebuildFloatingPropTags();
    }
  }

  // === STAGE 1C: HANDS-ON 3-TAP ZONGZI FOLDING & TYING ===
  function enterKitchenFolding() {
    stage = 'kitchen_fold';
    foldClicks = 0;
    kitchenPedestals.group.visible = false;
    floatingTagsEl.innerHTML = '';
    setSpeechBubble(C('foldPrompt1'));
    bottomAreaEl.innerHTML = `
      <div class="db3d-action-pill-wrap">
        <button type="button" class="btn-primary btn-lg" id="db3dFoldTapBtn">${C('foldTapHint')} (0/3)</button>
      </div>
    `;
    bottomAreaEl.querySelector('#db3dFoldTapBtn')?.addEventListener('click', () => handleZongziFoldTap());
  }

  function handleZongziFoldTap() {
    if (stage !== 'kitchen_fold') return;
    foldClicks += 1;
    Audio.playSnap();
    const matPos = new THREE.Vector3(0, 1.5, 8.95);

    if (foldClicks === 1) {
      kitchen.spreadLeaves.visible = false;
      kitchen.riceFilling.visible = false;
      kitchen.halfFolded.visible = true;
      spawn3DBurst(matPos, 0x52b788, 16, 4, 3.5);
      setSpeechBubble(C('foldPrompt2'));
      const btn = bottomAreaEl.querySelector('#db3dFoldTapBtn');
      if (btn) btn.textContent = `${C('foldTapHint')} (1/3)`;
    } else if (foldClicks === 2) {
      kitchen.halfFolded.visible = false;
      kitchen.finishedZongzi.visible = true;
      kitchen.finishedZongzi.scale.setScalar(1.65);
      spawn3DBurst(matPos, 0x74c69d, 18, 4.5, 3.8);
      setSpeechBubble(C('foldPrompt3'));
      const btn = bottomAreaEl.querySelector('#db3dFoldTapBtn');
      if (btn) btn.textContent = `${C('foldTapHint')} (2/3)`;
    } else if (foldClicks === 3) {
      kitchen.finishedZongzi.scale.setScalar(2.15);
      Audio.playCorrect();
      spawn3DBurst(matPos, 0xffd166, 26, 6, 5);
      bottomAreaEl.innerHTML = '';
      setTimeout(() => {
        if (!destroyed) enterStage2Boatyard();
      }, 950);
    }
  }

  // === STAGE 2: 3D BOATYARD ASSEMBLY & EYE-DOTTING ===
  function enterStage2Boatyard() {
    stage = 'boatyard_select';
    kitchen.root.visible = false;
    kitchenPedestals.group.visible = false;

    turntableGroup.visible = true;
    boatyardPedestals.group.visible = true;
    // The basket of handmade Zongzi from Stage 1 is ALREADY loaded aboard the boat!
    playerBoat.parts.zongzi.visible = true;

    boatyardStepIdx = 0;
    renderStage2HeaderUI();
    startCurrentBoatyardTask();
  }

  function renderStage2HeaderUI() {
    const paintButtons = PAINT_OPTIONS.map(
      (p) => `
      <button type="button" class="db3d-paint-chip ${selectedPaint.id === p.id ? 'active' : ''}" data-paint="${p.id}">
        <span class="db3d-swatch" style="background:${p.swatch}"></span>
        <span>${L(p)}</span>
      </button>`
    ).join('');

    topLeftEl.innerHTML = `
      <div class="db3d-act-pill">🛠️ ${C('stage2Tag')}</div>
      <div class="db3d-paint-row">
        <span class="db3d-paint-label">${C('paintLabel')}</span>
        ${paintButtons}
      </div>
      <div class="db3d-orbit-hint">${C('orbitHint')}</div>
    `;

    topLeftEl.querySelectorAll('[data-paint]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = PAINT_OPTIONS.find((p) => p.id === btn.getAttribute('data-paint'));
        if (found) {
          Audio.playClick();
          selectedPaint = found;
          playerBoat.setPaint(found.hex);
          spawn3DBurst(new THREE.Vector3(0, 1.4, 0), found.hex, 14, 4.5, 3.2);
          renderStage2HeaderUI();
        }
      });
    });
  }

  function startCurrentBoatyardTask() {
    if (boatyardStepIdx >= boatyardOrder.length) {
      enterBoatyardComplete();
      return;
    }
    const key = boatyardOrder[boatyardStepIdx];
    const task = HANDS_ON_TASKS[key];
    playerBoat.slotRing.visible = true;
    playerBoat.slotRing.position.copy(playerBoat.slotAnchors[task.partKey]);
    boatyardPedestals.group.visible = true;
    loadHandsOnTask(key);
  }

  function enterEyeDottingRitual() {
    stage = 'eye_dot';
    eyesDotted = { left: false, right: false };
    boatyardPedestals.group.visible = false;
    playerBoat.slotRing.visible = false;
    floatingTagsEl.innerHTML = '';

    // Rotate turntable smoothly to Math.PI so the Dragon Head faces forward (+Z) in warm sunlight toward our camera!
    targetTurntableYaw = Math.PI;
    eyeTargetsGroup.visible = true;
    leftEyeRing.visible = true;
    rightEyeRing.visible = true;
    brush3D.visible = true;
    brush3D.position.set(0.75, 3.05, 6.2);

    setSpeechBubble(C('eyeDotCommission'));
    renderEyeDotBottomBadge();
  }

  function renderEyeDotBottomBadge() {
    const count = (eyesDotted.left ? 1 : 0) + (eyesDotted.right ? 1 : 0);
    bottomAreaEl.innerHTML = `
      <div class="db3d-action-pill-wrap">
        <button type="button" class="btn-primary" id="db3dAutoDotBtn">
          ${C('eyeDotBadge')} ${count}/2 ${C('eyeDotSub')}
        </button>
      </div>
    `;
    bottomAreaEl.querySelector('#db3dAutoDotBtn')?.addEventListener('click', () => {
      if (!eyesDotted.left) dotDragonEye('left');
      else if (!eyesDotted.right) dotDragonEye('right');
    });
  }

  function dotDragonEye(side) {
    if (stage !== 'eye_dot' || eyesDotted[side]) return;
    eyesDotted[side] = true;
    const ring = side === 'left' ? leftEyeRing : rightEyeRing;
    ring.visible = false;

    const eyeWorld = new THREE.Vector3();
    ring.getWorldPosition(eyeWorld);
    brush3D.position.copy(eyeWorld).add(new THREE.Vector3(0.15, 0.12, 0.35));

    Audio.playSnap();
    spawn3DBurst(eyeWorld, 0xffd166, 18, 3.8, 3.2);
    spawn3DBurst(eyeWorld, 0xd62828, 10, 3.0, 2.5);
    renderEyeDotBottomBadge();

    if (eyesDotted.left && eyesDotted.right) {
      // Eye-Dotting Ritual Complete! Awaken the Dragon & unlock Stamp db-1!
      recordStampCollected(gameDef.id, 'db-1');
      unlockedStamps.add('db-1');
      renderStampsBar();
      Audio.playCorrect();
      Audio.playGong();
      eyeTargetsGroup.visible = false;
      setTimeout(() => {
        if (destroyed) return;
        brush3D.visible = false;
        bottomAreaEl.innerHTML = '';
        stage = 'boatyard_select';
        advanceBoatyardStep();
      }, 900);
    }
  }

  function advanceBoatyardStep() {
    boatyardStepIdx += 1;
    if (boatyardStepIdx < boatyardOrder.length) {
      startCurrentBoatyardTask();
    } else {
      enterBoatyardComplete();
    }
  }

  function enterBoatyardComplete() {
    stage = 'boatyard_ready';
    boatyardPedestals.group.visible = false;
    playerBoat.slotRing.visible = false;
    floatingTagsEl.innerHTML = '';
    playerBoat.crewGroup.visible = true;

    Audio.playDrum(true);
    spawn3DBurst(new THREE.Vector3(0, 2.2, 0), 0xffd166, 30, 7, 5.5);
    setSpeechBubble(C('boatReadyCommission'));

    bottomAreaEl.innerHTML = `
      <div class="db3d-action-pill-wrap">
        <button type="button" class="btn-primary btn-lg" id="db3dLaunchRiverBtn">${C('launchPracticeBtn')}</button>
      </div>
    `;
    bottomAreaEl.querySelector('#db3dLaunchRiverBtn')?.addEventListener('click', () => {
      Audio.playGong();
      enterStage3Practice();
    });
  }

  // === STAGE 3: 3D RIVER WARM-UP PRACTICE ===
  function clearTrackObjects(list) {
    list.forEach((o) => scene.remove(o.mesh));
    list.length = 0;
  }

  function enterStage3Practice() {
    stage = 'practice';
    setSpeechBubble(null);
    // Detach boat from workshop turntable directly onto the river!
    scene.attach(playerBoat.root);
    turntableGroup.visible = false;
    boatyardPedestals.group.visible = false;
    floatingTagsEl.innerHTML = '';

    playerBoat.crewGroup.visible = true;
    Object.values(playerBoat.parts).forEach((p) => (p.visible = true));
    playerBoat.root.rotation.set(0, 0, 0);

    playerLane = 1;
    playerX = 0;
    playerZ = 0;
    playerSpeed = 12.5;
    beatTimer = 0;
    practiceStrokes = 0;
    practiceBuoys = 0;
    surgeTimer = 0;

    clearTrackObjects(practiceObjects);
    [0, 2, 1, 0, 2].forEach((lane, idx) => {
      const mesh = create3DTrackObject('buoy');
      const z = -28 - idx * 32;
      mesh.position.set(LANE_XS[lane], 0, z);
      scene.add(mesh);
      practiceObjects.push({ type: 'buoy', lane, x: LANE_XS[lane], z, mesh, hit: false });
    });

    spawnSplash(0, 0, true);
    renderStage3UI();
  }

  function renderStage3HeaderOnly() {
    topLeftEl.innerHTML = `
      <div class="db3d-act-pill">🌊 ${C('stage3Tag')}</div>
      <div class="db3d-goals-row">
        <span class="db3d-goal-chip ${practiceStrokes >= 3 ? 'done' : ''}" id="db3dDrumGoalChip">🥁 ${C('practiceDrumGoal')} ${Math.min(practiceStrokes, 3)}/3</span>
        <span class="db3d-goal-chip ${practiceBuoys >= 3 ? 'done' : ''}" id="db3dBuoyGoalChip">🚩 ${C('practiceBuoyGoal')} ${Math.min(practiceBuoys, 3)}/3</span>
        <button type="button" class="db3d-skip-btn" id="db3dSkipPracticeBtn">${C('skipPractice')}</button>
      </div>
    `;
    topLeftEl.querySelector('#db3dSkipPracticeBtn')?.addEventListener('click', () => {
      Audio.playClick();
      enterStage4Race();
    });
  }

  function renderStage3UI() {
    renderStage3HeaderOnly();
    renderRiverControlsUI();
  }

  function syncZongziBurstButton() {
    const btn = bottomAreaEl.querySelector('#db3dZongziBurstBtn');
    if (!btn) return;
    const burstReady = moraleCharge >= MORALE_MAX && goldenWingsTimer <= 0;
    btn.classList.toggle('ready', burstReady);
    btn.disabled = !burstReady;
    btn.innerHTML = `<span>${burstReady ? C('zongziSkillReady') : `${C('zongziSkillCharging')} ${moraleCharge}/${MORALE_MAX}`}</span>`;
  }

  function renderRiverControlsUI() {
    const showZongziBurst = stage === 'race';
    const burstReady = moraleCharge >= MORALE_MAX && goldenWingsTimer <= 0;
    const zongziBtnHtml = showZongziBurst
      ? `<button type="button" class="db3d-zongzi-skill-btn ${burstReady ? 'ready' : ''}" id="db3dZongziBurstBtn" ${burstReady ? '' : 'disabled'}>
           <span>${burstReady ? C('zongziSkillReady') : `${C('zongziSkillCharging')} ${moraleCharge}/${MORALE_MAX}`}</span>
         </button>`
      : '';

    bottomAreaEl.innerHTML = `
      <div class="db3d-river-controls">
        <div class="db3d-steer-pad">
          <button type="button" class="db3d-steer-btn" id="db3dLeftBtn" aria-label="Left">◀</button>
          <button type="button" class="db3d-steer-btn" id="db3dRightBtn" aria-label="Right">▶</button>
        </div>
        ${zongziBtnHtml}
        <button type="button" class="db3d-drum-btn" id="db3dDrumBtn">
          <span class="db3d-beat-ring" id="db3dBeatRing"></span>
          <span class="db3d-drum-emoji">🥁</span>
          <span class="db3d-drum-text">${C('drumBtn')}</span>
        </button>
      </div>
    `;
    bottomAreaEl.querySelector('#db3dLeftBtn')?.addEventListener('click', () => steerLane(-1));
    bottomAreaEl.querySelector('#db3dRightBtn')?.addEventListener('click', () => steerLane(1));
    bottomAreaEl.querySelector('#db3dDrumBtn')?.addEventListener('click', () => triggerDrumBeat());
    bottomAreaEl.querySelector('#db3dZongziBurstBtn')?.addEventListener('click', () => activateHandmadeZongziWings());
  }

  function steerLane(delta) {
    if (stage !== 'practice' && stage !== 'race') return;
    if (stage === 'race' && !raceStarted) return;
    const next = Math.max(0, Math.min(2, playerLane + delta));
    if (next !== playerLane) {
      playerLane = next;
      Audio.playJump();
    }
  }

  function addMorale(amount) {
    if (stage !== 'race' || goldenWingsTimer > 0) return;
    const prev = moraleCharge;
    moraleCharge = Math.min(MORALE_MAX, moraleCharge + amount);
    if (moraleCharge !== prev) {
      syncZongziBurstButton();
    }
  }

  function activateHandmadeZongziWings() {
    if (stage !== 'race' || !raceStarted || moraleCharge < MORALE_MAX || goldenWingsTimer > 0) return;
    moraleCharge = 0;
    goldenWingsTimer = 5.2;
    playerBoat.wingsGroup.visible = true;
    playerSpeed = 34;
    Audio.playCorrect();
    Audio.playGong();
    spawn3DBurst(playerBoat.root.position.clone().add(new THREE.Vector3(0, 1.5, 0)), 0xffd166, 30, 8, 6);
    showToast(C('wingsActivated'), true, 3.2);
    syncZongziBurstButton();
  }

  function triggerDrumBeat() {
    if (stage !== 'practice' && stage !== 'race') return;
    if (stage === 'race' && !raceStarted) return;

    const distFromBeat = Math.min(beatTimer, BEAT_PERIOD - beatTimer);
    const isPerfect = distFromBeat < 0.35 && !beatHitThisCycle;
    beatHitThisCycle = true;

    Audio.playDrum(isPerfect);
    spawnSplash(playerX - 1.1, playerZ, isPerfect);
    spawnSplash(playerX + 1.1, playerZ, isPerfect);

    if (isPerfect) {
      surgeTimer = 0.75;
      playerSpeed = Math.min(30, playerSpeed + 7.5);
      showToast(C('perfectStroke'), true, 1.1);
      addMorale(1);
    } else {
      surgeTimer = Math.max(surgeTimer, 0.32);
      playerSpeed = Math.min(24, playerSpeed + 3.5);
      showToast(C('goodStroke'), true, 0.85);
    }

    if (stage === 'practice') {
      practiceStrokes += 1;
      renderStage3HeaderOnly();
      if (practiceStrokes >= 3 && practiceBuoys >= 3) {
        Audio.playVictory();
        showToast(C('raceStartReady'), true, 2.0);
        setTimeout(() => {
          if (!destroyed && stage === 'practice') enterStage4Race();
        }, 1100);
      }
    }
  }

  // === STAGE 4: PURE UNINTERRUPTED 3D THREE-BOAT GRAND RACE ===
  function clearRivals() {
    rivals.forEach((r) => scene.remove(r.boat.root));
    rivals = [];
  }

  function enterStage4Race() {
    stage = 'race';
    setSpeechBubble(null);
    clearTrackObjects(practiceObjects);
    clearTrackObjects(raceObjects);
    clearRivals();

    playerLane = 1;
    playerX = LANE_XS[1];
    playerZ = 0;
    playerSpeed = 0;
    surgeTimer = 0;
    goldenWingsTimer = 0;
    moraleCharge = 2; // Start half-charged from the handmade Zongzi basket aboard!
    playerBoat.wingsGroup.visible = false;
    scenery.ribbon.visible = true;

    raceCountdown = 2.4;
    raceStarted = false;

    const rivalConfigs = [
      { lane: 0, paint: 0x3b6ea5, accent: 0x90e0ef, baseSpeed: 16.4 },
      { lane: 2, paint: 0xd97724, accent: 0xffe599, baseSpeed: 16.0 }
    ];
    rivalConfigs.forEach((cfg) => {
      const boat = create3DDragonBoat({
        paintColor: cfg.paint,
        accentColor: cfg.accent,
        allAssembled: true,
        withCrew: true
      });
      boat.root.position.set(LANE_XS[cfg.lane], 0.15, 0);
      scene.add(boat.root);
      rivals.push({
        boat,
        x: LANE_XS[cfg.lane],
        z: 0,
        speed: cfg.baseSpeed,
        phase: Math.random() * 6
      });
    });

    for (let z = -28; z >= -RACE_LENGTH + 30; z -= 23) {
      const lane = Math.floor(Math.random() * 3);
      const roll = Math.random();
      const type = roll < 0.42 ? 'boost' : roll < 0.8 ? 'zongzi' : 'log';
      const mesh = create3DTrackObject(type);
      mesh.position.set(LANE_XS[lane], mesh.position.y, z);
      scene.add(mesh);
      raceObjects.push({ type, lane, x: LANE_XS[lane], z, mesh, hit: false });
    }

    renderStage4UI();
  }

  function renderStage4UI() {
    topLeftEl.innerHTML = `
      <div class="db3d-act-pill">🏆 ${C('stage4Tag')}</div>
      <div class="db3d-race-track">
        <div class="db3d-race-line"></div>
        <span class="db3d-race-dot rival" style="left:0%">🚣</span>
        <span class="db3d-race-dot rival" style="left:0%">🚣</span>
        <span class="db3d-race-dot player" style="left:0%">🐼</span>
        <span class="db3d-race-flag">🏁</span>
      </div>
    `;
    renderRiverControlsUI();
  }

  function enterVictory() {
    stage = 'victory';
    scenery.ribbon.visible = false;
    Audio.playVictory();
    recordGameFinish(gameDef.id);
    victoryTimer = 0;
    centerBannerEl.textContent = C('victoryBanner');
    centerBannerEl.classList.remove('hidden');
    bottomAreaEl.innerHTML = '';

    [0xffd166, 0xef476f, 0x52b788, 0x4cc9f0].forEach((col, i) => {
      spawn3DBurst(
        new THREE.Vector3((i - 1.5) * 4.5, 5.5 + (i % 2) * 2.5, -RACE_LENGTH - 6),
        col,
        24,
        7.5,
        5
      );
    });

    setTimeout(() => {
      if (!destroyed && onCompleteCallback) {
        onCompleteCallback({
          stampsUnlocked: unlockedStamps.size,
          stampsTotal: gameDef.questions.length,
          firstTryCount,
          results: sessionResults
        });
      }
    }, 2200);
  }

  // === POINTER RAYCASTING & KEYBOARD CONTROLS ===
  function updatePointerNDC(e) {
    const rect = webglHost.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function findSlotIndexFromObject(obj) {
    let cur = obj;
    while (cur) {
      if (cur.userData && typeof cur.userData.slotIndex === 'number') {
        return cur.userData.slotIndex;
      }
      cur = cur.parent;
    }
    return -1;
  }

  function performHoverRaycast() {
    hoveredSlotIdx = -1;
    hoveredEyeSide = null;
    matHovered = false;

    raycaster.setFromCamera(pointerNDC, camera);

    const pedSys = getActivePedestalSystem();
    if (pedSys) {
      // Recursive raycast against entire slotGroup (both 3D prop geometry AND generous sphere hitbox!)
      const slotGroups = pedSys.slots.map((s) => s.slotGroup);
      const hits = raycaster.intersectObjects(slotGroups, true);
      for (const h of hits) {
        const idx = findSlotIndexFromObject(h.object);
        if (idx >= 0 && activeSlotItems[idx] && !activeSlotItems[idx].eliminated) {
          hoveredSlotIdx = idx;
          break;
        }
      }
      webglHost.style.cursor = hoveredSlotIdx >= 0 ? 'pointer' : (stage === 'boatyard_select' ? 'grab' : 'default');
      return;
    }

    if (stage === 'kitchen_fold') {
      const hits = raycaster.intersectObjects([matHitbox, kitchen.root], true);
      matHovered = hits.length > 0;
      webglHost.style.cursor = 'pointer';
      return;
    }

    if (stage === 'eye_dot') {
      const targets = [];
      if (!eyesDotted.left) targets.push(leftEyeHit, leftEyeRing);
      if (!eyesDotted.right) targets.push(rightEyeHit, rightEyeRing);
      const hits = raycaster.intersectObjects(targets, true);
      if (hits.length > 0) {
        hoveredEyeSide = hits[0].object.userData?.eyeSide || (hits[0].object === leftEyeRing ? 'left' : 'right');
      }
      webglHost.style.cursor = 'pointer';
      return;
    }

    webglHost.style.cursor = stage === 'boatyard_ready' ? 'grab' : 'default';
  }

  function onPointerDown(e) {
    pointerDownOnWebGL = true;
    totalDragDist = 0;
    updatePointerNDC(e);
    pointerDownPos = { x: e.clientX, y: e.clientY };
    performHoverRaycast();

    if ((stage === 'boatyard_select' || stage === 'boatyard_ready') && hoveredSlotIdx < 0) {
      userSpinningBoat = true;
      spinStartX = e.clientX;
    }
  }

  function onPointerMove(e) {
    updatePointerNDC(e);
    if (pointerDownOnWebGL) {
      totalDragDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    }
    if (userSpinningBoat) {
      const dx = e.clientX - spinStartX;
      spinStartX = e.clientX;
      boatTurntableYaw += dx * 0.01;
      targetTurntableYaw = boatTurntableYaw;
      return;
    }

    performHoverRaycast();

    // Move 3D calligraphy brush gently with pointer in sunlit +Z closeup plane during Eye-Dotting Ritual
    if (stage === 'eye_dot') {
      raycaster.setFromCamera(pointerNDC, camera);
      const planeZ = new THREE.Plane(new THREE.Vector3(0, 0, -1), 6.0);
      const intersectPt = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(planeZ, intersectPt)) {
        brush3D.position.lerp(intersectPt, 0.5);
      }
    }
  }

  function onPointerUp(e) {
    const wasOnWebGL = pointerDownOnWebGL;
    const wasSpinning = userSpinningBoat && totalDragDist > 24;
    pointerDownOnWebGL = false;
    userSpinningBoat = false;
    if (!wasOnWebGL || wasSpinning) return;

    updatePointerNDC(e);
    performHoverRaycast();

    if ((stage === 'kitchen_select' || stage === 'boatyard_select') && hoveredSlotIdx >= 0) {
      select3DPropSlot(hoveredSlotIdx);
    } else if (stage === 'kitchen_fold') {
      // Clicking anywhere on the 3D table/mat folds the zongzi cleanly!
      handleZongziFoldTap();
    } else if (stage === 'eye_dot') {
      if (hoveredEyeSide) {
        dotDragonEye(hoveredEyeSide);
      } else {
        // Fallback: clicking left vs right side of the Dragon Head dots the corresponding eye so players NEVER get stuck!
        // Note: rotated to yaw = Math.PI (+Z facing), Dragon's 'left' (-X local) is +X world (right screen) and 'right' (+X local) is -X world (left screen)
        if (pointerNDC.x < 0) {
          dotDragonEye(!eyesDotted.right ? 'right' : 'left');
        } else {
          dotDragonEye(!eyesDotted.left ? 'left' : 'right');
        }
      }
    }
  }

  function onKeyDown(e) {
    if (destroyed) return;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) {
      e.preventDefault();
    }
    if (stage === 'kitchen_select' || stage === 'boatyard_select') {
      const idx = e.key === '1' ? 0 : e.key === '2' ? 1 : e.key === '3' ? 2 : -1;
      if (idx >= 0) select3DPropSlot(idx);
    } else if (stage === 'kitchen_fold') {
      if (e.key === ' ' || e.key === 'Enter') handleZongziFoldTap();
    } else if (stage === 'eye_dot') {
      if (e.key === ' ' || e.key === 'Enter' || e.key === '1' || e.key === '2') {
        if (!eyesDotted.left) dotDragonEye('left');
        else if (!eyesDotted.right) dotDragonEye('right');
      }
    } else if (stage === 'practice' || stage === 'race') {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') steerLane(-1);
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') steerLane(1);
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') triggerDrumBeat();
      if (e.key === 'e' || e.key === 'E' || e.key === 'Enter') activateHandmadeZongziWings();
    }
  }

  window.addEventListener('keydown', onKeyDown, { passive: false });
  webglHost.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('resize', resizeRenderer);

  // === INITIALIZE STAGE 1: 3D ZONGZI KITCHEN ===
  function renderStage1HeaderUI() {
    topLeftEl.innerHTML = `<div class="db3d-act-pill">🍙 ${C('stage1Tag')}</div>`;
  }
  renderStampsBar();
  renderStage1HeaderUI();
  loadHandsOnTask('kitchen_leaf');

  // === MAIN 60FPS 3D ANIMATION LOOP ===
  function animate(now) {
    if (destroyed) return;
    const dt = Math.min((now - lastTs) / 1000, 0.05);
    lastTs = now;
    elapsed += dt;

    if (inputGuardTimer > 0) inputGuardTimer = Math.max(0, inputGuardTimer - dt);

    // Gentle river wave undulation
    for (let i = 0; i < waterPosAttr.count; i++) {
      const wx = waterPosAttr.getX(i);
      const wz = waterPosAttr.getZ(i);
      const wave = Math.sin(wx * 0.35 + elapsed * 2.4) * 0.11 + Math.cos(wz * 0.25 + elapsed * 2.0) * 0.09;
      waterPosAttr.setY(i, waterBaseY[i] + wave);
    }
    waterPosAttr.needsUpdate = true;

    if (toastState) {
      toastState.timer -= dt;
      if (toastState.timer <= 0) {
        toastState = null;
        toastEl.classList.add('hidden');
      }
    }

    if (snapAnim) {
      snapAnim.t += dt * 3.5;
      const t = Math.min(1, snapAnim.t);
      const scale = t < 0.7 ? (t / 0.7) * 1.18 : 1.18 - ((t - 0.7) / 0.3) * 0.18;
      snapAnim.partObj.scale.setScalar(scale);
      if (t >= 1) {
        snapAnim.partObj.scale.setScalar(1);
        snapAnim = null;
      }
    }

    for (let i = particles3D.length - 1; i >= 0; i--) {
      const p = particles3D[i];
      p.life -= dt;
      if (p.life <= 0) {
        scene.remove(p.mesh);
        particles3D.splice(i, 1);
        continue;
      }
      p.vy -= 10.5 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.scale.setScalar(Math.max(0.05, p.life / p.maxLife));
    }

    // Spin & hover-levitate 3D Props on active pedestals!
    const pedSys = getActivePedestalSystem();
    if (pedSys) {
      activeSlotItems.forEach((item, idx) => {
        if (!item.mesh) return;
        const isHov = hoveredSlotIdx === idx && !item.eliminated;
        item.mesh.rotation.y += dt * (isHov ? 2.4 : 0.9);
        const targetY = item.eliminated ? 0.05 : (isHov ? 0.36 : 0.14 + Math.sin(elapsed * 2.5 + idx) * 0.05);
        item.slot.propHolder.position.y += (targetY - item.slot.propHolder.position.y) * Math.min(1, dt * 10);
        const targetScale = item.eliminated ? 0.62 : (isHov ? 1.18 : 1.0);
        const curS = item.slot.propHolder.scale.x;
        item.slot.propHolder.scale.setScalar(curS + (targetScale - curS) * Math.min(1, dt * 10));
      });
    }

    // === STAGE CAMERAS & LOGIC ===
    if (stage === 'kitchen_select' || stage === 'kitchen_fold') {
      camera.position.lerp(new THREE.Vector3(0, 5.25, 15.6), Math.min(1, dt * 6));
      camera.lookAt(0, 1.55, 7.8);

      // Cheerful Chef Panda idle wave
      kitchen.chefPanda.head.rotation.z = Math.sin(elapsed * 2.4) * 0.08;
      kitchen.chefPanda.leftArm.rotation.z = 0.25 + Math.sin(elapsed * 3.8) * 0.2;
      kitchen.chefPanda.rightArm.rotation.z = -0.25 - Math.sin(elapsed * 3.8) * 0.2;

      if (stage === 'kitchen_fold' && kitchen.finishedZongzi.visible) {
        kitchen.finishedZongzi.rotation.y += dt * 1.8;
      }
      updateFloatingPropTagPositions();
    } else if (stage === 'boatyard_select' || stage === 'boatyard_ready') {
      if (!userSpinningBoat) {
        if (stage === 'boatyard_ready') {
          targetTurntableYaw += dt * 0.38;
        }
        boatTurntableYaw += (targetTurntableYaw - boatTurntableYaw) * Math.min(1, dt * 4.5);
      }
      turntableGroup.rotation.y = boatTurntableYaw;

      camera.position.lerp(new THREE.Vector3(0, 5.15, 14.1), Math.min(1, dt * 5));
      camera.lookAt(0, 1.05, 2.2);

      playerBoat.slotRing.rotation.z += dt * 2.2;
      playerBoat.slotRing.scale.setScalar(1 + Math.sin(elapsed * 5) * 0.1);
      playerBoat.setRowCycle(elapsed * 2.2, 0.3);
      updateFloatingPropTagPositions();
    } else if (stage === 'eye_dot') {
      // Smooth shortest-angle turn to Math.PI so the Dragon Head faces forward (+Z) in warm sunlight!
      let diff = ((Math.PI - boatTurntableYaw + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (diff < -Math.PI) diff += Math.PI * 2;
      boatTurntableYaw += diff * Math.min(1, dt * 6);
      turntableGroup.rotation.y = boatTurntableYaw;

      camera.position.lerp(new THREE.Vector3(0, 3.45, 9.2), Math.min(1, dt * 5));
      camera.lookAt(0, 2.55, 5.2);

      const pulse = 1 + Math.sin(elapsed * 7) * 0.18;
      leftEyeRing.scale.setScalar(hoveredEyeSide === 'left' ? 1.35 : pulse);
      rightEyeRing.scale.setScalar(hoveredEyeSide === 'right' ? 1.35 : pulse);
    } else if (stage === 'practice') {
      beatTimer += dt;
      if (beatTimer >= BEAT_PERIOD) {
        beatTimer -= BEAT_PERIOD;
        beatHitThisCycle = false;
      }
      const beatRing = containerEl.querySelector('#db3dBeatRing');
      if (beatRing) {
        const progress = beatTimer / BEAT_PERIOD;
        beatRing.style.transform = `scale(${(1.9 - progress * 0.95).toFixed(3)})`;
        beatRing.style.opacity = progress > 0.65 ? '1' : '0.55';
      }

      if (surgeTimer > 0) surgeTimer = Math.max(0, surgeTimer - dt);
      const targetSpeed = 12.5 + (surgeTimer > 0 ? 11 : 0);
      playerSpeed += (targetSpeed - playerSpeed) * Math.min(1, dt * 4);
      playerZ -= playerSpeed * dt;

      if (playerZ < -210) {
        playerZ = 0;
        practiceObjects.forEach((o) => {
          o.hit = false;
          o.mesh.visible = true;
        });
      }

      const targetX = LANE_XS[playerLane];
      const dx = targetX - playerX;
      playerX += dx * Math.min(1, dt * 9);

      playerBoat.root.position.set(playerX, 0.16 + Math.sin(elapsed * 5) * 0.07, playerZ);
      playerBoat.root.rotation.z = -dx * 0.045;
      playerBoat.root.rotation.y = -dx * 0.035;
      rowPhase += dt * (surgeTimer > 0 ? 11 : 5.5);
      playerBoat.setRowCycle(rowPhase, surgeTimer > 0 ? 1.25 : 0.7);

      practiceObjects.forEach((o) => {
        if (o.hit) return;
        o.mesh.rotation.y += dt * 1.8;
        if (Math.abs(o.z - playerZ) < 3.4 && Math.abs(o.x - playerX) < 2.2) {
          o.hit = true;
          o.mesh.visible = false;
          practiceBuoys += 1;
          Audio.playCollect();
          spawn3DBurst(new THREE.Vector3(o.x, 1.2, o.z), 0xffd166, 16, 5, 4);
          renderStage3HeaderOnly();
          if (practiceStrokes >= 3 && practiceBuoys >= 3) {
            Audio.playVictory();
            showToast(C('raceStartReady'), true, 2.0);
            setTimeout(() => {
              if (!destroyed && stage === 'practice') enterStage4Race();
            }, 1100);
          }
        }
      });

      camera.position.lerp(new THREE.Vector3(playerX * 0.55, 5.4, playerZ + 12.4), Math.min(1, dt * 7));
      camera.lookAt(playerX * 0.4, 1.3, playerZ - 10);
    } else if (stage === 'race') {
      if (!raceStarted) {
        raceCountdown -= dt;
        const sec = Math.ceil(raceCountdown);
        centerBannerEl.classList.remove('hidden');
        if (sec > 0) {
          centerBannerEl.textContent = `🥁 ${sec}`;
        } else {
          raceStarted = true;
          Audio.playGong();
          centerBannerEl.textContent = C('raceGo');
          setTimeout(() => {
            if (!destroyed && stage === 'race') centerBannerEl.classList.add('hidden');
          }, 950);
        }
        camera.position.lerp(new THREE.Vector3(0, 6.2, 13.5), Math.min(1, dt * 5));
        camera.lookAt(0, 1.2, -12);
      } else {
        beatTimer += dt;
        if (beatTimer >= BEAT_PERIOD) {
          beatTimer -= BEAT_PERIOD;
          beatHitThisCycle = false;
        }
        const beatRing = containerEl.querySelector('#db3dBeatRing');
        if (beatRing) {
          const progress = beatTimer / BEAT_PERIOD;
          beatRing.style.transform = `scale(${(1.9 - progress * 0.95).toFixed(3)})`;
          beatRing.style.opacity = progress > 0.65 ? '1' : '0.55';
        }

        if (surgeTimer > 0) surgeTimer = Math.max(0, surgeTimer - dt);
        if (goldenWingsTimer > 0) {
          goldenWingsTimer = Math.max(0, goldenWingsTimer - dt);
          playerBoat.wingsGroup.rotation.z = Math.sin(elapsed * 14) * 0.14;
          if (goldenWingsTimer === 0) {
            playerBoat.wingsGroup.visible = false;
            syncZongziBurstButton();
          }
        }

        const baseCruise = goldenWingsTimer > 0 ? 32.5 : (15.4 + (surgeTimer > 0 ? 10.5 : 0));
        playerSpeed += (baseCruise - playerSpeed) * Math.min(1, dt * 3.8);
        playerZ -= playerSpeed * dt;

        const targetX = LANE_XS[playerLane];
        const dx = targetX - playerX;
        playerX += dx * Math.min(1, dt * 9);

        playerBoat.root.position.set(playerX, 0.16 + Math.sin(elapsed * 6) * 0.08, playerZ);
        playerBoat.root.rotation.z = -dx * 0.048;
        playerBoat.root.rotation.y = -dx * 0.035;
        rowPhase += dt * (goldenWingsTimer > 0 ? 15 : surgeTimer > 0 ? 11.5 : 6.5);
        playerBoat.setRowCycle(rowPhase, goldenWingsTimer > 0 ? 1.45 : surgeTimer > 0 ? 1.2 : 0.8);

        if (goldenWingsTimer > 0 && Math.random() < 0.6) {
          spawn3DBurst(new THREE.Vector3(playerX, 0.8, playerZ + 2.5), 0xffd166, 3, 2.5, 2.2);
        }

        rivals.forEach((r, idx) => {
          const diff = playerZ - r.z;
          let desiredSpeed = r.speed;
          if (goldenWingsTimer > 0) desiredSpeed = 13.5;
          else if (diff < -18) desiredSpeed = r.speed + 2.4;
          else if (diff > 14) desiredSpeed = r.speed - 2.6;
          r.z -= desiredSpeed * dt;
          r.phase += dt * 7.8;
          r.boat.root.position.set(r.x, 0.15 + Math.sin(elapsed * 5 + idx) * 0.08, r.z);
          r.boat.setRowCycle(r.phase, 0.9);
        });

        raceObjects.forEach((o) => {
          if (o.hit) return;
          if (o.type === 'zongzi') o.mesh.rotation.y += dt * 2.4;
          if (Math.abs(o.z - playerZ) < 3.4 && Math.abs(o.x - playerX) < 2.1) {
            o.hit = true;
            if (o.type === 'boost') {
              surgeTimer = 1.1;
              playerSpeed = Math.min(31, playerSpeed + 9);
              addMorale(1);
              Audio.playCollect();
              spawn3DBurst(new THREE.Vector3(o.x, 0.6, o.z), 0x52b788, 14, 5, 3);
              showToast(C('currentBoost'), true, 1.3);
            } else if (o.type === 'zongzi') {
              o.mesh.visible = false;
              surgeTimer = 1.2;
              playerSpeed = Math.min(31, playerSpeed + 8);
              addMorale(2);
              Audio.playCollect();
              spawn3DBurst(new THREE.Vector3(o.x, 1.0, o.z), 0xffd166, 16, 5.5, 4);
              showToast(C('zongziPickup'), true, 1.4);
            } else if (o.type === 'log' && goldenWingsTimer <= 0) {
              o.mesh.visible = false;
              playerSpeed = Math.max(9.5, playerSpeed - 6);
              Audio.playBounce();
              spawnSplash(o.x, o.z, true);
              showToast(C('logBump'), false, 1.2);
            }
          }
        });

        if (-playerZ >= RACE_LENGTH) {
          enterVictory();
        }

        const fovTarget = goldenWingsTimer > 0 ? 54 : (surgeTimer > 0 ? 50 : 45);
        camera.fov += (fovTarget - camera.fov) * Math.min(1, dt * 5);
        camera.updateProjectionMatrix();
        camera.position.lerp(new THREE.Vector3(playerX * 0.52, 5.5, playerZ + 12.6), Math.min(1, dt * 7));
        camera.lookAt(playerX * 0.35, 1.3, playerZ - 12);

        uiRaceSyncTimer += dt;
        if (uiRaceSyncTimer >= 0.12) {
          uiRaceSyncTimer = 0;
          const dots = topLeftEl.querySelectorAll('.db3d-race-dot');
          if (dots.length === 3) {
            dots[0].style.left = `${Math.min(100, Math.max(0, (-rivals[0].z / RACE_LENGTH) * 100))}%`;
            dots[1].style.left = `${Math.min(100, Math.max(0, (-rivals[1].z / RACE_LENGTH) * 100))}%`;
            dots[2].style.left = `${Math.min(100, Math.max(0, (-playerZ / RACE_LENGTH) * 100))}%`;
          }
        }
      }
    } else if (stage === 'victory') {
      victoryTimer += dt;
      const ang = victoryTimer * 0.9;
      camera.position.set(
        playerX + Math.sin(ang) * 10.5,
        4.2,
        playerZ + Math.cos(ang) * 10.5
      );
      camera.lookAt(playerX, 1.4, playerZ);
      playerBoat.setRowCycle(elapsed * 9, 1.1);
    }

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  }

  rafId = requestAnimationFrame(animate);

  return {
    refreshLanguage() {
      renderStampsBar();
      if (stage === 'kitchen_select') {
        renderStage1HeaderUI();
        setSpeechBubble(activeCommission);
        rebuildFloatingPropTags();
      } else if (stage === 'kitchen_fold') {
        renderStage1HeaderUI();
        const key = foldClicks === 0 ? 'foldPrompt1' : foldClicks === 1 ? 'foldPrompt2' : 'foldPrompt3';
        setSpeechBubble(C(key));
        const btn = bottomAreaEl.querySelector('#db3dFoldTapBtn');
        if (btn) btn.textContent = `${C('foldTapHint')} (${foldClicks}/3)`;
      } else if (stage === 'boatyard_select') {
        renderStage2HeaderUI();
        setSpeechBubble(activeCommission);
        rebuildFloatingPropTags();
      } else if (stage === 'eye_dot') {
        renderStage2HeaderUI();
        setSpeechBubble(C('eyeDotCommission'));
        renderEyeDotBottomBadge();
      } else if (stage === 'boatyard_ready') {
        renderStage2HeaderUI();
        setSpeechBubble(C('boatReadyCommission'));
        const btn = bottomAreaEl.querySelector('#db3dLaunchRiverBtn');
        if (btn) btn.textContent = C('launchPracticeBtn');
      } else if (stage === 'practice') {
        renderStage3UI();
      } else if (stage === 'race') {
        renderStage4UI();
      } else if (stage === 'victory') {
        centerBannerEl.textContent = C('victoryBanner');
      }
    },
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      webglHost.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', resizeRenderer);
      renderer.dispose();
      containerEl.innerHTML = '';
    }
  };
}
