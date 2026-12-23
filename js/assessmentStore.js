// Persistent Assessment & Treasure Stamp Store (localStorage)
// Tracks genuine cultural mastery & collectible Panda Festival Stamps (no vanity scores!).

import { GAMES_CATALOG } from './curriculum.js';

const STORAGE_KEY = 'p3_panda_culture_assessment_v2';

function createInitialState() {
  return {
    attempts: [],         // { gameId, questionId, concept, correct, responseMs, timestamp }
    collectedStamps: {},  // { [gameId]: string[] } (unique unlocked questionIds)
    gamesCompleted: {}    // { [gameId]: number }
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    return {
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      collectedStamps: parsed.collectedStamps && typeof parsed.collectedStamps === 'object' ? parsed.collectedStamps : {},
      gamesCompleted: parsed.gamesCompleted && typeof parsed.gamesCompleted === 'object' ? parsed.gamesCompleted : {}
    };
  } catch {
    return createInitialState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues
  }
}

export function recordAssessment({ gameId, questionId, concept, correct, responseMs }) {
  state.attempts.push({
    gameId,
    questionId,
    concept,
    correct: Boolean(correct),
    responseMs: Math.max(400, Math.min(45000, Math.round(responseMs || 2500))),
    timestamp: Date.now()
  });
  if (state.attempts.length > 500) {
    state.attempts = state.attempts.slice(-500);
  }
  saveState();
}

export function recordStampCollected(gameId, questionId) {
  if (!Array.isArray(state.collectedStamps[gameId])) {
    state.collectedStamps[gameId] = [];
  }
  if (!state.collectedStamps[gameId].includes(questionId)) {
    state.collectedStamps[gameId].push(questionId);
    saveState();
  }
}

export function recordGameFinish(gameId) {
  state.gamesCompleted[gameId] = (state.gamesCompleted[gameId] || 0) + 1;
  saveState();
}

export function resetAllRecords() {
  state = createInitialState();
  saveState();
}

export function getTopicSummary(gameId) {
  const game = GAMES_CATALOG.find((g) => g.id === gameId);
  const rows = state.attempts.filter((a) => a.gameId === gameId);
  const total = rows.length;
  const correctCount = rows.filter((r) => r.correct).length;
  const mastery = total > 0 ? Math.round((correctCount / total) * 100) : null;

  const unlockedIds = Array.isArray(state.collectedStamps[gameId]) ? state.collectedStamps[gameId] : [];
  const stampsTotal = game ? game.questions.length : 5;

  // Per-concept mastery status
  const conceptMap = new Map();
  if (game) {
    game.questions.forEach((q) => {
      const qRows = rows.filter((r) => r.questionId === q.id);
      if (qRows.length > 0) {
        const qCorrect = qRows.filter((r) => r.correct).length;
        const acc = qCorrect / qRows.length;
        conceptMap.set(q.id, {
          concept: q.concept,
          stamp: q.stamp,
          attempts: qRows.length,
          mastered: acc >= 0.75
        });
      }
    });
  }

  return {
    gameId,
    total,
    correctCount,
    mastery,
    stampsCollected: unlockedIds.length,
    stampsTotal,
    unlockedIds,
    completedCount: state.gamesCompleted[gameId] || 0,
    concepts: Array.from(conceptMap.values())
  };
}

export function getGlobalReport() {
  const totalAttempts = state.attempts.length;
  const totalCorrect = state.attempts.filter((a) => a.correct).length;
  const overallMastery = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;
  const avgResponseMs = totalAttempts > 0
    ? Math.round(state.attempts.reduce((acc, a) => acc + (a.responseMs || 0), 0) / totalAttempts)
    : null;

  const topics = GAMES_CATALOG.map((game) => ({
    game,
    ...getTopicSummary(game.id)
  }));

  const exploredCount = topics.filter((item) => item.total > 0 || item.completedCount > 0).length;
  const totalStampsCollected = topics.reduce((sum, item) => sum + item.stampsCollected, 0);
  const totalStampsAvailable = topics.reduce((sum, item) => sum + item.stampsTotal, 0);
  const weakTopics = topics.filter((item) => item.mastery !== null && item.mastery < 75);

  return {
    totalAttempts,
    totalCorrect,
    overallMastery,
    avgResponseMs,
    exploredCount,
    totalTopics: GAMES_CATALOG.length,
    totalStampsCollected,
    totalStampsAvailable,
    topics,
    weakTopics
  };
}
