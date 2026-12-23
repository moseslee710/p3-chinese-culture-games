// Instant Bilingual i18n Engine (Standard Traditional Written Chinese / English)
// Strictly standard written Chinese — zero Cantonese colloquialisms.

const STORAGE_LANG_KEY = 'p3_culture_lang_v1';

export const UI_STRINGS = {
  siteTitle: {
    zh: '熊貓中華文化樂園',
    en: 'Panda Chinese Culture Hub'
  },
  siteSubtitle: {
    zh: '小三中國文化・熊貓陪你探索傳統節日',
    en: 'P3 Chinese Culture · Traditional Festivals with Panda'
  },
  navGames: { zh: '遊戲大廳', en: 'Game Lobby' },
  navReport: { zh: '學習診斷報告', en: 'Diagnostic Report' },
  heroBadge: {
    zh: '🐼 小三中國文化・單元一：熊貓傳統節日（48 款系列架構）',
    en: '🐼 P3 Chinese Culture · Unit 1: Panda Traditional Festivals (48-Game Series)'
  },
  heroTitle: {
    zh: '與可愛熊貓暢遊全 3D 樂園，親手體驗傳統節日文化',
    en: 'Explore Full-3D Panda Worlds & Hands-On Festival Crafts'
  },
  heroDesc: {
    zh: '告別沉悶選擇題與重複模板！六大傳統節日各有獨立 3D 玩法：造船競渡、物理彈弓點燈、醒獅鑼鼓音遊、解壓園藝清潔、熱氣流放紙鳶與暖廚煮湯圓，自然收集 30 枚文化寶物印章並生成學習診斷報告。',
    en: 'Zero quiz cards and zero copy-paste templates! Six completely distinct 3D genres: Dragon Boat Racing, Physics Slingshot, Lion Dance Rhythm, Gardening Sim, Thermal Kite Flight, and Overcooked Tangyuan Kitchen!'
  },
  curriculumTitle: { zh: '熊貓傳統節日全 3D 評估遊戲', en: 'Panda Traditional Festival Full-3D Games' },
  curriculumSubtitle: {
    zh: '每張卡片配備 16:9 熊貓繪本水彩專屬插畫與獨立 3D 多幕玩法，支援鍵盤、滑鼠及觸控操作',
    en: 'Every card features a custom 16:9 Panda watercolor illustration and unique multi-act 3D gameplay.'
  },
  filterAll: { zh: '全部節日 (6)', en: 'All Festivals (6)' },
  filterAction: { zh: '動作反應', en: 'Action & Reflex' },
  filterAim: { zh: '物理瞄準', en: 'Physics & Aim' },
  filterMastery: { zh: '待鞏固', en: 'Needs Practice' },
  playNow: { zh: '開始探索', en: 'Play Now' },
  stampsProgress: { zh: '寶物印章', en: 'Stamps' },
  notPlayed: { zh: '尚未探索', en: 'Not Explored' },
  masteredRate: { zh: '掌握度', en: 'Mastery' },
  backToLobby: { zh: '返回遊戲大廳', en: 'Back to Lobby' },
  restartGame: { zh: '重新開始', en: 'Restart' },
  viewReport: { zh: '查看診斷', en: 'Diagnostic' },
  startPlaying: { zh: '開始遊玩', en: 'Start Game' },
  playAgain: { zh: '再玩一次', en: 'Play Again' },
  openDiagnosticReport: { zh: '開啟學習診斷報告', en: 'Open Diagnostic Report' },
  chooseAnotherGame: { zh: '選擇其他遊戲', en: 'Choose Another Game' },
  reportBadge: { zh: '精準學習分析', en: 'Accurate Learning Analytics' },
  reportTitle: { zh: '小三中國文化・學習診斷報告', en: 'P3 Chinese Culture · Diagnostic Report' },
  reportSubtitle: {
    zh: '透過雙節奏零誤判互動評估，真實反映學生對各個傳統節日知識點的掌握情況。',
    en: 'Reflects genuine cultural understanding from calm, zero-reflex-penalty in-canvas assessments.'
  },
  resetRecords: { zh: '重設評估紀錄', en: 'Reset Records' },
  resetConfirm: {
    zh: '確定要清除所有已收集的寶物印章與評估紀錄嗎？',
    en: 'Are you sure you want to clear all collected stamps and assessment records?'
  },
  footerText: {
    zh: '熊貓中華文化樂園・小三中國文化（傳統節日單元）｜標準繁體書面語／English 即時雙語架構',
    en: 'Panda Chinese Culture Hub · P3 Traditional Festivals | Instant Traditional Chinese / English Bilingual Platform'
  },
  statPlayed: { zh: '已探索節日', en: 'Festivals Explored' },
  statStamps: { zh: '已收集寶物印章', en: 'Treasure Stamps' },
  statAccuracy: { zh: '整體掌握度', en: 'Overall Mastery' },
  summaryComplete: { zh: '節日寶物全部點亮！', en: 'All Festival Treasures Unlocked!' },
  summarySub: {
    zh: '可愛熊貓在你的幫助下集齊了本單元的全部文化寶物印章！',
    en: 'You helped Panda unlock every cultural treasure stamp in this festival adventure!'
  },
  metricStamps: { zh: '點亮印章', en: 'Stamps Lit' },
  metricAccuracy: { zh: '知識準確率', en: 'Mastery Rate' },
  metricFirstTry: { zh: '一次答對', en: 'First-Try Hits' },
  overviewTotalStamps: { zh: '累積收集印章', en: 'Treasure Stamps' },
  overviewOverallMastery: { zh: '整體文化掌握度', en: 'Overall Mastery' },
  overviewTopicsExplored: { zh: '已探索節日單元', en: 'Festivals Explored' },
  overviewAvgResponse: { zh: '平均思考時間', en: 'Avg. Thinking Time' },
  adviceTitle: { zh: '個人化學習建議', en: 'Personalized Learning Guidance' },
  adviceEmpty: {
    zh: '歡迎開始探索！請先選擇一款熊貓傳統節日全 3D 遊戲收集寶物印章，系統將在此即時呈現強項與待鞏固的文化知識點。',
    en: 'Welcome! Play any Panda Traditional Festival 3D game to unlock personalized strengths and review guidance here.'
  },
  adviceStrong: {
    zh: '表現非常出色！你對已探索的傳統節日習俗與文化意義掌握紮實，繼續陪熊貓收集其餘節日的寶物印章吧！',
    en: 'Outstanding work! You show strong mastery across the festivals you explored. Help Panda collect the remaining festival stamps!'
  },
  adviceFocusPrefix: {
    zh: '建議優先重溫以下節日單元以鞏固概念：',
    en: 'Recommended festivals to revisit for stronger mastery: '
  },
  topicNotStarted: { zh: '尚未作答，點擊右側按鈕開始探索！', en: 'Not attempted yet — jump in to explore!' },
  topicAttemptsLabel: { zh: '評估作答次數', en: 'Attempts' },
  practiceNow: { zh: '前往探索', en: 'Play Game' },
  practiceAgain: { zh: '重玩鞏固', en: 'Practice Again' },

  // In-Canvas Two-Phase HUD Strings (Zero Score, Zero Combo!)
  hudEnergyPlay: { zh: '收集竹筍解鎖寶物', en: 'Gather Bamboo to Unlock' },
  hudAssessBadge: { zh: '文化解鎖時刻', en: 'TREASURE QUEST' },
  hudReadingGuard: { zh: '請先細閱題目…', en: 'Read the clue carefully...' },
  hudReadyAct: { zh: '準備就緒！選擇你的答案', en: 'Ready! Choose your target' },
  hudStampLit: { zh: '點亮寶物印章！', en: 'STAMP UNLOCKED!' },
  hudTryAgain: { zh: '再想想看', en: 'TRY AGAIN' },
  hudFever: { zh: '熊貓歡樂加速！', en: 'PANDA JOY BOOST!' },
  hudSeconds: { zh: '秒', en: 's' }
};

let currentLang = localStorage.getItem(STORAGE_LANG_KEY) === 'en' ? 'en' : 'zh';
const listeners = new Set();

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  const next = lang === 'en' ? 'en' : 'zh';
  if (next === currentLang) return;
  currentLang = next;
  localStorage.setItem(STORAGE_LANG_KEY, currentLang);
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-Hant';
  applyDomTranslations();
  listeners.forEach((fn) => fn(currentLang));
}

export function toggleLang() {
  setLang(currentLang === 'zh' ? 'en' : 'zh');
}

export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function t(key) {
  const entry = UI_STRINGS[key];
  if (!entry) return key;
  return entry[currentLang] ?? entry.zh;
}

export function L(biText) {
  if (!biText) return '';
  if (typeof biText === 'string') return biText;
  return biText[currentLang] ?? biText.zh ?? '';
}

export function applyDomTranslations() {
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-Hant';
  document.title = currentLang === 'en'
    ? 'Panda Chinese Culture Hub · P3 Traditional Festivals 3D'
    : '熊貓中華文化樂園｜小三中國文化・傳統節日全 3D 互動評估遊戲';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  document.querySelectorAll('[data-lang-pill]').forEach((el) => {
    const isMatch = el.getAttribute('data-lang-pill') === currentLang;
    el.classList.toggle('active', isMatch);
  });
}
