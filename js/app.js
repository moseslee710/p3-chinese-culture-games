// Main Application Controller: Panda Lobby, Curriculum Filters, Two-Phase Canvas Stage & Diagnostic Report
// Zero vanity scores/combos — powered by Collectible Festival Treasure Stamps & Accurate Mastery!

import { GAMES_CATALOG, getGameById } from './curriculum.js';
import { t, L, getLang, toggleLang, onLangChange, applyDomTranslations } from './i18n.js';
import { getGlobalReport, getTopicSummary, resetAllRecords } from './assessmentStore.js';
import { GameHost } from './engine/gameHost.js';
import * as Audio from './audio.js';

import { mountDragonBoat3D } from './games/game1_dragonBoat3D.js';
import { mountMidAutumn3D } from './games/game2_midAutumn3D.js';
import { mountLunarNewYear3D } from './games/game3_lunarNewYear3D.js';
import { mountChingMing3D } from './games/game4_chingMing3D.js';
import { mountChungYeung3D } from './games/game5_chungYeung3D.js';
import { mountWinterSolstice3D } from './games/game6_winterSolstice3D.js';
import { createRiverDashGame } from './games/game1_riverDash.js';
import { createStarlightSlingshotGame } from './games/game2_starlightSlingshot.js';
import { createLionBrickBreakerGame } from './games/game3_lionBrickBreaker.js';
import { createWindSliceGame } from './games/game4_windSlice.js';
import { createCloudJumperGame } from './games/game5_cloudJumper.js';
import { createGoldenClawGame } from './games/game6_goldenClaw.js';

const THREE_GAME_FACTORIES = {
  'dragon-boat-dash': mountDragonBoat3D,
  'moonlight-slingshot': mountMidAutumn3D,
  'lion-bounce-breaker': mountLunarNewYear3D,
  'spring-breeze-slicer': mountChingMing3D,
  'autumn-sky-hopper': mountChungYeung3D,
  'reunion-golden-claw': mountWinterSolstice3D
};

const GAME_FACTORIES = {
  'dragon-boat-dash': createRiverDashGame,
  'moonlight-slingshot': createStarlightSlingshotGame,
  'lion-bounce-breaker': createLionBrickBreakerGame,
  'spring-breeze-slicer': createWindSliceGame,
  'autumn-sky-hopper': createCloudJumperGame,
  'reunion-golden-claw': createGoldenClawGame
};

let activeView = 'lobby';
let activeFilter = 'all';
let currentGameDef = null;
let lastSummaryData = null;
let active3DInstance = null;

// DOM Refs
const lobbyView = document.getElementById('lobbyView');
const gameView = document.getElementById('gameView');
const reportView = document.getElementById('reportView');
const navLobbyBtn = document.getElementById('navLobbyBtn');
const navReportBtn = document.getElementById('navReportBtn');
const navReportBadge = document.getElementById('navReportBadge');
const brandHomeBtn = document.getElementById('brandHomeBtn');
const soundToggleBtn = document.getElementById('soundToggleBtn');
const soundIcon = document.getElementById('soundIcon');
const langToggleBtn = document.getElementById('langToggleBtn');

const heroStatsEl = document.getElementById('heroStats');
const filterBarEl = document.getElementById('filterBar');
const gamesGridEl = document.getElementById('gamesGrid');

const backToLobbyBtn = document.getElementById('backToLobbyBtn');
const restartGameBtn = document.getElementById('restartGameBtn');
const stageReportBtn = document.getElementById('stageReportBtn');
const stageFestivalTag = document.getElementById('stageFestivalTag');
const stageGameTitle = document.getElementById('stageGameTitle');
const stageControlTip = document.getElementById('stageControlTip');
const stageObjectivePill = document.getElementById('stageObjectivePill');

const gameCanvas = document.getElementById('gameCanvas');
const threeStageHost = document.getElementById('threeStageHost');
const gameStartOverlay = document.getElementById('gameStartOverlay');
const overlayThumb = document.getElementById('overlayThumb');
const overlayGenrePill = document.getElementById('overlayGenrePill');
const overlayTitle = document.getElementById('overlayTitle');
const overlayHowTo = document.getElementById('overlayHowTo');
const overlayControlsHint = document.getElementById('overlayControlsHint');
const startPlayBtn = document.getElementById('startPlayBtn');

const gameSummaryOverlay = document.getElementById('gameSummaryOverlay');
const summaryHeading = document.getElementById('summaryHeading');
const summarySubtext = document.getElementById('summarySubtext');
const summaryMetrics = document.getElementById('summaryMetrics');
const summaryConcepts = document.getElementById('summaryConcepts');
const summaryReplayBtn = document.getElementById('summaryReplayBtn');
const summaryReportBtn = document.getElementById('summaryReportBtn');
const summaryLobbyBtn = document.getElementById('summaryLobbyBtn');

const reportBackLobbyBtn = document.getElementById('reportBackLobbyBtn');
const resetReportBtn = document.getElementById('resetReportBtn');
const reportOverviewCards = document.getElementById('reportOverviewCards');
const reportAdviceBanner = document.getElementById('reportAdviceBanner');
const reportTopicList = document.getElementById('reportTopicList');

const host = new GameHost(gameCanvas, (summary) => {
  lastSummaryData = summary;
  renderSummaryOverlay();
  gameSummaryOverlay.classList.remove('hidden');
  updateNavBadge();
});

function updateSoundIcon() {
  soundIcon.textContent = Audio.isMuted() ? '🔇' : '🔊';
}

function updateNavBadge() {
  const report = getGlobalReport();
  if (report.totalStampsCollected > 0) {
    navReportBadge.textContent = `${report.totalStampsCollected}/${report.totalStampsAvailable}`;
    navReportBadge.classList.remove('hidden');
  } else {
    navReportBadge.classList.add('hidden');
  }
}

function destroyActive3D() {
  if (active3DInstance) {
    active3DInstance.destroy();
    active3DInstance = null;
  }
}

function showView(viewName) {
  activeView = viewName;
  if (viewName !== 'game') {
    host.stop();
    destroyActive3D();
  }
  lobbyView.classList.toggle('hidden', viewName !== 'lobby');
  gameView.classList.toggle('hidden', viewName !== 'game');
  reportView.classList.toggle('hidden', viewName !== 'report');

  navLobbyBtn.classList.toggle('active', viewName === 'lobby');
  navReportBtn.classList.toggle('active', viewName === 'report');

  if (viewName === 'lobby') renderLobby();
  if (viewName === 'report') renderDiagnosticReport();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderLobby() {
  const report = getGlobalReport();
  const accuracyStr = report.overallMastery !== null ? `${report.overallMastery}%` : '—';

  heroStatsEl.innerHTML = `
    <div class="stat-chip">
      <span class="stat-chip-value">${report.exploredCount}/${report.totalTopics}</span>
      <span class="stat-chip-label">${t('statPlayed')}</span>
    </div>
    <div class="stat-chip">
      <span class="stat-chip-value">🎋 ${report.totalStampsCollected}/${report.totalStampsAvailable}</span>
      <span class="stat-chip-label">${t('statStamps')}</span>
    </div>
    <div class="stat-chip">
      <span class="stat-chip-value">${accuracyStr}</span>
      <span class="stat-chip-label">${t('statAccuracy')}</span>
    </div>
  `;

  const filters = [
    { id: 'all', label: t('filterAll') },
    { id: 'action', label: t('filterAction') },
    { id: 'aim', label: t('filterAim') },
    { id: 'review', label: t('filterMastery') }
  ];
  filterBarEl.innerHTML = filters
    .map(
      (f) =>
        `<button type="button" class="filter-btn ${activeFilter === f.id ? 'active' : ''}" data-filter="${f.id}">${f.label}</button>`
    )
    .join('');

  filterBarEl.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      Audio.playClick();
      activeFilter = btn.getAttribute('data-filter');
      renderLobby();
    });
  });

  const filtered = GAMES_CATALOG.filter((game) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'review') {
      const sum = getTopicSummary(game.id);
      return sum.mastery === null || sum.mastery < 80;
    }
    return game.category === activeFilter;
  });

  gamesGridEl.innerHTML = filtered
    .map((game) => {
      const sum = getTopicSummary(game.id);
      let masteryClass = '';
      let masteryText = t('notPlayed');
      if (sum.mastery !== null) {
        masteryText = `${t('masteredRate')} ${sum.mastery}%`;
        masteryClass = sum.mastery >= 80 ? 'good' : 'mid';
      }

      // Render mini visual stamp badges instead of arbitrary high score
      const miniStamps = game.questions
        .map((q) => {
          const lit = sum.unlockedIds.includes(q.id);
          return `<span style="opacity:${lit ? '1' : '0.28'};font-size:1.05rem;" title="${L(q.concept)}">${q.stamp}</span>`;
        })
        .join('');

      return `
        <article class="game-card" data-game-id="${game.id}" tabindex="0" role="button" aria-label="${L(game.title)}">
          <div class="card-media">
            <img src="${game.image}" alt="${L(game.festival)} - ${L(game.title)}" loading="lazy" />
            <div class="card-badges-top">
              <span class="card-festival-badge">${L(game.festival)}</span>
              <span class="card-genre-badge">${L(game.genre)}</span>
            </div>
          </div>
          <div class="card-body">
            <div class="card-title-row">
              <h3 class="card-title">${L(game.title)}</h3>
              <span class="card-mastery-pill ${masteryClass}">${masteryText}</span>
            </div>
            <div class="card-topic-line">📚 ${L(game.curriculumFocus)}</div>
            <p class="card-desc">${L(game.description)}</p>
            <div class="card-footer">
              <div style="display:flex;flex-direction:column;gap:2px;">
                <span class="card-best-score">${t('stampsProgress')} ${sum.stampsCollected}/${sum.stampsTotal}</span>
                <div style="display:flex;gap:4px;">${miniStamps}</div>
              </div>
              <button class="card-play-btn" type="button" data-launch="${game.id}">
                <span>▶</span>
                <span>${t('playNow')}</span>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  gamesGridEl.querySelectorAll('.game-card').forEach((card) => {
    const id = card.getAttribute('data-game-id');
    card.addEventListener('click', () => {
      Audio.playClick();
      openGameStage(id);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openGameStage(id);
      }
    });
  });
}

function updateStageCopy() {
  if (!currentGameDef) return;
  stageFestivalTag.textContent = L(currentGameDef.festival);
  stageGameTitle.textContent = L(currentGameDef.title);
  stageObjectivePill.textContent = `🎯 ${L(currentGameDef.curriculumFocus)}`;
  const controls = currentGameDef.controls[getLang()] || currentGameDef.controls.zh;
  stageControlTip.textContent = `🎮 ${controls.join('  ｜  ')}`;

  overlayThumb.src = currentGameDef.image;
  overlayThumb.alt = L(currentGameDef.title);
  overlayGenrePill.textContent = L(currentGameDef.genre);
  overlayTitle.textContent = `${L(currentGameDef.festival)} · ${L(currentGameDef.title)}`;
  overlayHowTo.textContent = L(currentGameDef.howToPlay);
  overlayControlsHint.innerHTML = controls.map((c) => `<span class="control-chip">${c}</span>`).join('');

  if (lastSummaryData && !gameSummaryOverlay.classList.contains('hidden')) {
    renderSummaryOverlay();
  }
}

function startActive3DGame() {
  destroyActive3D();
  if (!currentGameDef) return;
  const mountFn = THREE_GAME_FACTORIES[currentGameDef.id] || mountDragonBoat3D;
  active3DInstance = mountFn(threeStageHost, currentGameDef, (summary) => {
    lastSummaryData = summary;
    renderSummaryOverlay();
    gameSummaryOverlay.classList.remove('hidden');
    updateNavBadge();
  });
}

function openGameStage(gameId, autoStart = false) {
  const gameDef = getGameById(gameId);
  if (!gameDef) return;
  currentGameDef = gameDef;
  lastSummaryData = null;

  showView('game');
  updateStageCopy();

  gameSummaryOverlay.classList.add('hidden');
  if (gameDef.is3D) {
    host.stop();
    gameCanvas.classList.add('hidden');
    threeStageHost.classList.remove('hidden');
    if (autoStart) {
      gameStartOverlay.classList.add('hidden');
      startActive3DGame();
    } else {
      destroyActive3D();
      gameStartOverlay.classList.remove('hidden');
    }
  } else {
    destroyActive3D();
    threeStageHost.classList.add('hidden');
    gameCanvas.classList.remove('hidden');
    const factory = GAME_FACTORIES[gameId];
    host.mount(gameDef, factory);
    if (autoStart) {
      gameStartOverlay.classList.add('hidden');
      host.start();
    } else {
      gameStartOverlay.classList.remove('hidden');
    }
  }
}

function renderSummaryOverlay() {
  if (!lastSummaryData) return;
  const total = lastSummaryData.stampsTotal;
  const firstTry = lastSummaryData.firstTryCount;
  const acc = total > 0 ? Math.round((firstTry / total) * 100) : 100;

  summaryHeading.textContent = t('summaryComplete');
  summarySubtext.textContent = t('summarySub');
  summaryMetrics.innerHTML = `
    <div class="summary-metric">
      <strong>${lastSummaryData.stampsUnlocked}/${total}</strong>
      <span>${t('metricStamps')}</span>
    </div>
    <div class="summary-metric">
      <strong>${acc}%</strong>
      <span>${t('metricAccuracy')}</span>
    </div>
    <div class="summary-metric">
      <strong>${firstTry}/${total}</strong>
      <span>${t('metricFirstTry')}</span>
    </div>
  `;

  summaryConcepts.innerHTML = lastSummaryData.results
    .map(
      (r) =>
        `<span class="concept-tag ${r.firstTry ? 'ok' : 'review'}">${r.stamp || '✨'} ${L(r.concept)}</span>`
    )
    .join('');
}

function renderDiagnosticReport() {
  const report = getGlobalReport();
  const masteryStr = report.overallMastery !== null ? `${report.overallMastery}%` : '—';
  const respStr = report.avgResponseMs !== null ? `${(report.avgResponseMs / 1000).toFixed(1)} ${t('hudSeconds')}` : '—';

  reportOverviewCards.innerHTML = `
    <div class="overview-card">
      <div class="overview-card-label">${t('overviewOverallMastery')}</div>
      <div class="overview-card-value">${masteryStr}</div>
      <div class="overview-card-sub">${report.totalCorrect} / ${report.totalAttempts}</div>
    </div>
    <div class="overview-card">
      <div class="overview-card-label">${t('overviewTotalStamps')}</div>
      <div class="overview-card-value">🎋 ${report.totalStampsCollected}/${report.totalStampsAvailable}</div>
      <div class="overview-card-sub">${L(GAMES_CATALOG[0].unit)}</div>
    </div>
    <div class="overview-card">
      <div class="overview-card-label">${t('overviewTopicsExplored')}</div>
      <div class="overview-card-value">${report.exploredCount} / ${report.totalTopics}</div>
      <div class="overview-card-sub">Panda 3D Simulation</div>
    </div>
    <div class="overview-card">
      <div class="overview-card-label">${t('overviewAvgResponse')}</div>
      <div class="overview-card-value">${respStr}</div>
      <div class="overview-card-sub">${getLang() === 'zh' ? '從容思考節奏' : 'Calm Thinking Pace'}</div>
    </div>
  `;

  let adviceText = t('adviceEmpty');
  if (report.totalAttempts > 0) {
    if (report.weakTopics.length > 0) {
      const names = report.weakTopics.map((item) => L(item.game.festival)).join('、');
      adviceText = `${t('adviceFocusPrefix')}${names}`;
    } else {
      adviceText = t('adviceStrong');
    }
  }
  reportAdviceBanner.innerHTML = `
    <div class="advice-icon" aria-hidden="true">🐼</div>
    <div>
      <div class="advice-title">${t('adviceTitle')}</div>
      <div class="advice-text">${adviceText}</div>
    </div>
  `;

  reportTopicList.innerHTML = report.topics
    .map((item) => {
      const pct = item.mastery ?? 0;
      const barClass = item.mastery === null ? '' : pct >= 80 ? '' : pct >= 55 ? 'warn' : 'low';
      const pctLabel = item.mastery !== null ? `${item.mastery}%` : '—';

      const conceptsHtml =
        item.concepts.length > 0
          ? item.concepts
              .map(
                (c) =>
                  `<span class="concept-tag ${c.mastered ? 'ok' : 'review'}">${c.stamp || ''} ${c.mastered ? '✓' : '↻'} ${L(c.concept)}</span>`
              )
              .join('')
          : `<span class="topic-report-sub">${t('topicNotStarted')}</span>`;

      return `
        <div class="topic-report-card">
          <div class="topic-report-top">
            <div>
              <div class="topic-report-name">${L(item.game.festival)} · ${L(item.game.title)}</div>
              <div class="topic-report-sub">${L(item.game.curriculumFocus)}</div>
            </div>
            <span class="card-mastery-pill ${item.mastery !== null ? (pct >= 80 ? 'good' : 'mid') : ''}">${pctLabel}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${barClass}" style="width: ${pct}%"></div>
          </div>
          <div class="concept-pill-list">${conceptsHtml}</div>
          <div class="topic-report-footer">
            <span class="topic-report-sub">${t('stampsProgress')}：${item.stampsCollected}/${item.stampsTotal} ｜ ${t('topicAttemptsLabel')}：${item.total}</span>
            <button class="btn-outline" type="button" data-practice="${item.game.id}">
              ${item.total > 0 ? t('practiceAgain') : t('practiceNow')}
            </button>
          </div>
        </div>
      `;
    })
    .join('');

  reportTopicList.querySelectorAll('[data-practice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      Audio.playClick();
      openGameStage(btn.getAttribute('data-practice'), false);
    });
  });
}

// Event Wiring
brandHomeBtn.addEventListener('click', () => {
  Audio.playClick();
  showView('lobby');
});
navLobbyBtn.addEventListener('click', () => {
  Audio.playClick();
  showView('lobby');
});
navReportBtn.addEventListener('click', () => {
  Audio.playClick();
  showView('report');
});
soundToggleBtn.addEventListener('click', () => {
  Audio.toggleMute();
  updateSoundIcon();
});
langToggleBtn.addEventListener('click', () => {
  Audio.playClick();
  toggleLang();
});

backToLobbyBtn.addEventListener('click', () => {
  Audio.playClick();
  showView('lobby');
});
restartGameBtn.addEventListener('click', () => {
  if (!currentGameDef) return;
  Audio.playClick();
  openGameStage(currentGameDef.id, true);
});
stageReportBtn.addEventListener('click', () => {
  Audio.playClick();
  showView('report');
});
startPlayBtn.addEventListener('click', () => {
  Audio.playClick();
  gameStartOverlay.classList.add('hidden');
  if (currentGameDef?.is3D) {
    startActive3DGame();
  } else {
    host.start();
  }
});

summaryReplayBtn.addEventListener('click', () => {
  if (!currentGameDef) return;
  Audio.playClick();
  openGameStage(currentGameDef.id, true);
});
summaryReportBtn.addEventListener('click', () => {
  Audio.playClick();
  showView('report');
});
summaryLobbyBtn.addEventListener('click', () => {
  Audio.playClick();
  showView('lobby');
});

reportBackLobbyBtn.addEventListener('click', () => {
  Audio.playClick();
  showView('lobby');
});
resetReportBtn.addEventListener('click', () => {
  if (window.confirm(t('resetConfirm'))) {
    Audio.playClick();
    resetAllRecords();
    updateNavBadge();
    renderDiagnosticReport();
  }
});

onLangChange(() => {
  if (activeView === 'lobby') renderLobby();
  if (activeView === 'report') renderDiagnosticReport();
  if (activeView === 'game') {
    updateStageCopy();
    if (active3DInstance) {
      active3DInstance.refreshLanguage();
    } else if (!host.running && host.activeGame?.draw) {
      host.activeGame.draw(host.ctx);
    }
  }
});

applyDomTranslations();
updateSoundIcon();
updateNavBadge();
renderLobby();
