export const createDefaultCitizenPassport = () => ({
  passportId: `HU-${Math.floor(100000 + Math.random() * 899999)}`,
  holderName: 'Minta János (Állampolgár)',
  stamps: {},
  trophies: [],
  totalVisits: 0,
  ratingsGiven: 0
});

export const createDefaultManagerDiploma = (officeName = 'Kormányablak Gyakorló Hivatal') => ({
  serial: `OK-HV-${new Date().getFullYear()}/${Math.floor(10000 + Math.random() * 89999)}`,
  holderName: 'Tisztelt Hivatalvezető',
  officeName,
  issuedAt: new Date().toLocaleDateString('hu-HU'),
  totalServed: 0,
  reputation: 85
});

export const CAREER_DIPLOMA_KEY = 'kormanyablak_career_diploma_v1';

export const createDefaultCareerDiploma = (officeName = 'Kormányablak Mintahivatal', holderName = 'Tisztelt Főigazgató', meta = {}) => ({
  serial: `KA-MH-${new Date().getFullYear()}/${Math.floor(10000 + Math.random() * 89999)}`,
  holderName,
  officeName,
  officeTierLabel: meta.officeTierLabel || 'Mintahivatal',
  issuedAt: new Date().toLocaleDateString('hu-HU'),
  daysCompleted: meta.daysCompleted || 12,
  totalServed: meta.totalServed || 0,
  reputation: meta.reputation || 85,
  finalMoney: typeof meta.finalMoney === 'number' ? meta.finalMoney : 0,
  desksCount: meta.desksCount || 6,
  unlockedAchievementsCount: meta.unlockedAchievementsCount || 1
});

export const loadCareerDiploma = () => {
  try {
    const raw = localStorage.getItem(CAREER_DIPLOMA_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch (err) {
    return null;
  }
};

export const saveCareerDiploma = (record) => {
  if (!record || typeof record !== 'object') return;
  try {
    localStorage.setItem(CAREER_DIPLOMA_KEY, JSON.stringify(record));
  } catch (err) {}
};

let _officeRatingsCache = null;

export const getOfficeRatingsMap = () => {
  if (_officeRatingsCache) return _officeRatingsCache;
  try {
    const raw = localStorage.getItem('kormanyablak_office_ratings_v1');
    const parsed = raw ? JSON.parse(raw) : {};
    _officeRatingsCache = (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
  } catch (err) {
    _officeRatingsCache = {};
  }
  return _officeRatingsCache;
};

export const getSavedOfficeReputation = (officeId) => {
  if (!officeId) return 90;
  const map = getOfficeRatingsMap();
  if (typeof map[officeId] === 'number') {
    return Math.max(0, Math.min(100, Math.round(map[officeId])));
  }
  return 90;
};

export const saveOfficeReputation = (officeId, rep) => {
  if (!officeId) return;
  const map = getOfficeRatingsMap();
  map[officeId] = Math.max(0, Math.min(100, Math.round(rep)));
  try {
    localStorage.setItem('kormanyablak_office_ratings_v1', JSON.stringify(map));
  } catch (err) {}
};

export const mergeOfficeRatings = (incoming) => {
  if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) return;
  const map = getOfficeRatingsMap();
  Object.entries(incoming).forEach(([k, v]) => {
    if (typeof v === 'number' && !Number.isNaN(v)) {
      map[k] = Math.max(0, Math.min(100, Math.round(v)));
    }
  });
  try {
    localStorage.setItem('kormanyablak_office_ratings_v1', JSON.stringify(map));
  } catch (err) {}
};

export const CAREER_AUTOSAVE_KEY = 'kormanyablak_career_autosave_v1';

export const KAU_SESSION_KEY = 'kormanyablak_kau_session_v1';

export const loadCareerAutosave = () => {
  try {
    const raw = localStorage.getItem(CAREER_AUTOSAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.gameMode !== 'normal' || !parsed.simState || !parsed.setupConfig) return null;
    if (!Array.isArray(parsed.simState.desks) || !Array.isArray(parsed.simState.queue)) return null;
    if ('careerAutosave' in parsed) {
      const { careerAutosave: _nested, ...clean } = parsed;
      try {
        localStorage.setItem(CAREER_AUTOSAVE_KEY, JSON.stringify(clean));
      } catch (err) {}
      return clean;
    }
    return parsed;
  } catch (err) {
    return null;
  }
};

export const saveCareerAutosave = (payload) => {
  if (!payload || payload.gameMode !== 'normal' || !payload.simState || !payload.setupConfig) return null;
  try {
    const { careerAutosave: _nested, ...clean } = payload;
    const record = { ...clean, savedAt: new Date().toISOString() };
    localStorage.setItem(CAREER_AUTOSAVE_KEY, JSON.stringify(record));
    return record;
  } catch (err) {
    return null;
  }
};

export const clearCareerAutosave = () => {
  try { localStorage.removeItem(CAREER_AUTOSAVE_KEY); } catch (err) {}
};

export const loadKauSession = () => {
  try {
    const raw = sessionStorage.getItem(KAU_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.authenticated) return null;
    return {
      authenticated: true,
      method: parsed.method === 'ukp' ? 'ukp' : 'dap',
      loggedInAt: parsed.loggedInAt || null
    };
  } catch (err) {
    return null;
  }
};

export const saveKauSession = (method = 'dap') => {
  const session = {
    authenticated: true,
    method: method === 'ukp' ? 'ukp' : 'dap',
    loggedInAt: new Date().toISOString()
  };
  try { sessionStorage.setItem(KAU_SESSION_KEY, JSON.stringify(session)); } catch (err) {}
  return session;
};

export const clearKauSession = () => {
  try { sessionStorage.removeItem(KAU_SESSION_KEY); } catch (err) {}
};

export const COMPLETED_CHALLENGES_KEY = 'kormanyablak_completed_challenges_v1';

export const loadCompletedChallenges = () => {
  try {
    const raw = localStorage.getItem(COMPLETED_CHALLENGES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? [...new Set(parsed.filter(id => typeof id === 'string'))] : [];
  } catch (err) {
    return [];
  }
};

export const saveCompletedChallenge = (challengeId) => {
  if (!challengeId || typeof challengeId !== 'string') return loadCompletedChallenges();
  const current = loadCompletedChallenges();
  if (current.includes(challengeId)) return current;
  const next = [...current, challengeId];
  try {
    localStorage.setItem(COMPLETED_CHALLENGES_KEY, JSON.stringify(next));
  } catch (err) {}
  return next;
};

export const mergeCompletedChallenges = (incoming) => {
  if (!Array.isArray(incoming)) return loadCompletedChallenges();
  const merged = [...new Set([...loadCompletedChallenges(), ...incoming.filter(id => typeof id === 'string')])];
  try {
    localStorage.setItem(COMPLETED_CHALLENGES_KEY, JSON.stringify(merged));
  } catch (err) {}
  return merged;
};

export const CLERK_RECORD_KEY = 'kormanyablak_clerk_record_v1';

export const CLERK_RANK_ORDER = [
  'Csendes Bélyegzőőrző',
  'Továbbképzésre Javasolt Gyakornok',
  'Próbaidős Pecsétkezelő',
  'Megbízható Ablak-ügyintéző',
  'Kiváló Közszolgálati Főtanácsos',
  'Miniszteri Főpecsételő (Kiváló)'
];

const getClerkRankScore = (title) => {
  const idx = CLERK_RANK_ORDER.indexOf(title);
  return idx >= 0 ? idx : -1;
};

export const loadClerkRecord = () => {
  try {
    const raw = localStorage.getItem(CLERK_RECORD_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch (err) {
    return null;
  }
};

export const saveClerkRecord = (evaluation, officeName = 'Kormányablak') => {
  if (!evaluation || typeof evaluation !== 'object') return loadClerkRecord();
  const prev = loadClerkRecord();
  const served = Math.max(0, Number(evaluation.served) || 0);
  const perfect = Math.max(0, Number(evaluation.perfect) || 0);
  const commission = Math.max(0, Number(evaluation.commission) || 0);
  const accuracy = Math.max(0, Math.min(100, Number(evaluation.accuracy) || 0));
  const streak = Math.max(0, Number(evaluation.bestStreak) || 0);
  const rankTitle = typeof evaluation.rankTitle === 'string' && evaluation.rankTitle.trim()
    ? evaluation.rankTitle.trim()
    : 'Próbaidős Pecsétkezelő';

  const prevBestRank = prev?.bestRankTitle || rankTitle;
  const bestRankTitle = getClerkRankScore(rankTitle) >= getClerkRankScore(prevBestRank)
    ? rankTitle
    : prevBestRank;

  const next = {
    shiftsCompleted: (prev?.shiftsCompleted || 0) + 1,
    totalServed: (prev?.totalServed || 0) + served,
    totalPerfect: (prev?.totalPerfect || 0) + perfect,
    totalCommission: (prev?.totalCommission || 0) + commission,
    bestServed: Math.max(prev?.bestServed || 0, served),
    bestAccuracy: prev ? Math.max(prev.bestAccuracy || 0, accuracy) : accuracy,
    bestStreak: Math.max(prev?.bestStreak || 0, streak),
    bestRankTitle,
    lastRankTitle: rankTitle,
    lastOfficeName: officeName || prev?.lastOfficeName || 'Kormányablak',
    updatedAt: new Date().toISOString()
  };

  try {
    localStorage.setItem(CLERK_RECORD_KEY, JSON.stringify(next));
  } catch (err) {}
  return next;
};

export const mergeClerkRecord = (incoming) => {
  if (!incoming || typeof incoming !== 'object') return loadClerkRecord();
  const prev = loadClerkRecord();
  const prevBestRank = prev?.bestRankTitle || '';
  const incBestRank = typeof incoming.bestRankTitle === 'string' ? incoming.bestRankTitle.trim() : '';
  const incLastRank = typeof incoming.lastRankTitle === 'string' ? incoming.lastRankTitle.trim() : incBestRank;
  const bestRankTitle = getClerkRankScore(incBestRank) >= getClerkRankScore(prevBestRank)
    ? (incBestRank || prevBestRank || 'Próbaidős Pecsétkezelő')
    : prevBestRank;
  const merged = {
    shiftsCompleted: Math.max(prev?.shiftsCompleted || 0, Math.max(0, Number(incoming.shiftsCompleted) || 0)),
    totalServed: Math.max(prev?.totalServed || 0, Math.max(0, Number(incoming.totalServed) || 0)),
    totalPerfect: Math.max(prev?.totalPerfect || 0, Math.max(0, Number(incoming.totalPerfect) || 0)),
    totalCommission: Math.max(prev?.totalCommission || 0, Math.max(0, Number(incoming.totalCommission) || 0)),
    bestServed: Math.max(prev?.bestServed || 0, Math.max(0, Number(incoming.bestServed) || 0)),
    bestAccuracy: Math.max(prev?.bestAccuracy || 0, Math.max(0, Math.min(100, Number(incoming.bestAccuracy) || 0))),
    bestStreak: Math.max(prev?.bestStreak || 0, Math.max(0, Number(incoming.bestStreak) || 0)),
    bestRankTitle,
    lastRankTitle: incLastRank || prev?.lastRankTitle || bestRankTitle,
    lastOfficeName: incoming.lastOfficeName || prev?.lastOfficeName || 'Kormányablak',
    updatedAt: incoming.updatedAt || prev?.updatedAt || new Date().toISOString()
  };
  try {
    localStorage.setItem(CLERK_RECORD_KEY, JSON.stringify(merged));
  } catch (err) {}
  return merged;
};

export const PLAYER_NAME_KEY = 'kormanyablak_player_name_v1';

const GENERIC_PLAYER_NAMES = new Set([
  'minta jános (állampolgár)',
  'minta jános',
  'tisztelt hivatalvezető',
  'tisztelt főigazgató',
  'állampolgár'
]);

export const isGenericPlayerName = (name) => {
  if (typeof name !== 'string') return true;
  const trimmed = name.trim();
  if (!trimmed) return true;
  return GENERIC_PLAYER_NAMES.has(trimmed.toLowerCase());
};

export const savePlayerName = (name) => {
  const cleaned = typeof name === 'string' ? name.trim().slice(0, 40) : '';
  try {
    if (cleaned && !isGenericPlayerName(cleaned)) {
      localStorage.setItem(PLAYER_NAME_KEY, cleaned);
      return cleaned;
    }
    localStorage.removeItem(PLAYER_NAME_KEY);
  } catch (err) {}
  return '';
};

export const loadPlayerName = () => {
  try {
    const direct = localStorage.getItem(PLAYER_NAME_KEY);
    if (direct && !isGenericPlayerName(direct)) return direct.trim().slice(0, 40);
    const candidateKeys = [
      'kormanyablak_citizen_passport_v1',
      'kormanyablak_diploma_v1',
      CAREER_DIPLOMA_KEY
    ];
    for (const key of candidateKeys) {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (parsed?.holderName && !isGenericPlayerName(parsed.holderName)) {
        const migrated = parsed.holderName.trim().slice(0, 40);
        try { localStorage.setItem(PLAYER_NAME_KEY, migrated); } catch (err) {}
        return migrated;
      }
    }
  } catch (err) {}
  return '';
};

export const AUDIO_PREFS_KEY = 'kormanyablak_audio_prefs_v1';

const clampVol = (v, fallback) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(100, Math.round(n)));
};

export const loadAudioPrefs = () => {
  const defaults = { audioEnabled: true, sfxEnabled: true, musicVolume: 65, sfxVolume: 80 };
  try {
    const raw = localStorage.getItem(AUDIO_PREFS_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return defaults;
    return {
      audioEnabled: typeof parsed.audioEnabled === 'boolean' ? parsed.audioEnabled : defaults.audioEnabled,
      sfxEnabled: typeof parsed.sfxEnabled === 'boolean' ? parsed.sfxEnabled : defaults.sfxEnabled,
      musicVolume: clampVol(parsed.musicVolume, defaults.musicVolume),
      sfxVolume: clampVol(parsed.sfxVolume, defaults.sfxVolume)
    };
  } catch (err) {
    return defaults;
  }
};

export const saveAudioPrefs = (prefs) => {
  const normalized = {
    audioEnabled: prefs?.audioEnabled !== false,
    sfxEnabled: prefs?.sfxEnabled !== false,
    musicVolume: clampVol(prefs?.musicVolume, 65),
    sfxVolume: clampVol(prefs?.sfxVolume, 80)
  };
  try {
    localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify(normalized));
  } catch (err) {}
  return normalized;
};

export const LOADING_PREFS_KEY = 'kormanyablak_loading_prefs_v1';

export const loadLoadingPrefs = () => {
  const defaults = { secretUnlocked: false, disabled: false };
  try {
    const raw = localStorage.getItem(LOADING_PREFS_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return defaults;
    return {
      secretUnlocked: Boolean(parsed.secretUnlocked),
      disabled: Boolean(parsed.disabled)
    };
  } catch (err) {
    return defaults;
  }
};

export const saveLoadingPrefs = (prefs) => {
  const normalized = {
    secretUnlocked: Boolean(prefs?.secretUnlocked),
    disabled: Boolean(prefs?.disabled)
  };
  try {
    localStorage.setItem(LOADING_PREFS_KEY, JSON.stringify(normalized));
  } catch (err) {}
  return normalized;
};

export const CAREER_RECORDS_KEY = 'kormanyablak_career_records_v1';

const defaultCareerRecords = () => ({
  bestWeeklyScore: 0,
  bestWeeklyRank: '',
  bestWeeklyOffice: '',
  bestWeeklyNumber: 0,
  weeksCompleted: 0,
  bestCampaignScore: 0,
  bestCampaignRank: '',
  bestCampaignOffice: '',
  bestCampaignDay: 0,
  campaignsCompleted: 0,
  history: [],
  updatedAt: null
});

export const loadCareerRecords = () => {
  try {
    const raw = localStorage.getItem(CAREER_RECORDS_KEY);
    if (!raw) return defaultCareerRecords();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return defaultCareerRecords();
    return {
      bestWeeklyScore: Math.max(0, Number(parsed.bestWeeklyScore) || 0),
      bestWeeklyRank: typeof parsed.bestWeeklyRank === 'string' ? parsed.bestWeeklyRank : '',
      bestWeeklyOffice: typeof parsed.bestWeeklyOffice === 'string' ? parsed.bestWeeklyOffice : '',
      bestWeeklyNumber: Math.max(0, Number(parsed.bestWeeklyNumber) || 0),
      weeksCompleted: Math.max(0, Number(parsed.weeksCompleted) || 0),
      bestCampaignScore: Math.max(0, Number(parsed.bestCampaignScore) || 0),
      bestCampaignRank: typeof parsed.bestCampaignRank === 'string' ? parsed.bestCampaignRank : '',
      bestCampaignOffice: typeof parsed.bestCampaignOffice === 'string' ? parsed.bestCampaignOffice : '',
      bestCampaignDay: Math.max(0, Number(parsed.bestCampaignDay) || 0),
      campaignsCompleted: Math.max(0, Number(parsed.campaignsCompleted) || 0),
      history: Array.isArray(parsed.history) ? parsed.history.slice(-12) : [],
      updatedAt: parsed.updatedAt || null
    };
  } catch (err) {
    return defaultCareerRecords();
  }
};

export const saveWeeklyScoreRecord = (evalData, officeName = 'Kormányablak') => {
  if (!evalData || typeof evalData !== 'object') return loadCareerRecords();
  const prev = loadCareerRecords();
  const score = Math.max(0, Math.round(Number(evalData.score) || 0));
  const rank = typeof evalData.rank === 'string' ? evalData.rank : 'C';
  const weekNumber = Math.max(1, Number(evalData.weekNumber) || 1);
  const isNewBest = score > prev.bestWeeklyScore;
  const entry = {
    type: 'weekly',
    weekNumber,
    score,
    rank,
    rankTitle: evalData.rankTitle || '',
    officeName: officeName || 'Kormányablak',
    served: Math.max(0, Number(evalData.served) || 0),
    left: Math.max(0, Number(evalData.left) || 0),
    at: new Date().toISOString()
  };
  const next = {
    ...prev,
    bestWeeklyScore: isNewBest ? score : prev.bestWeeklyScore,
    bestWeeklyRank: isNewBest ? rank : prev.bestWeeklyRank,
    bestWeeklyOffice: isNewBest ? (officeName || 'Kormányablak') : prev.bestWeeklyOffice,
    bestWeeklyNumber: isNewBest ? weekNumber : prev.bestWeeklyNumber,
    weeksCompleted: prev.weeksCompleted + 1,
    history: [...prev.history, entry].slice(-12),
    updatedAt: entry.at
  };
  try {
    localStorage.setItem(CAREER_RECORDS_KEY, JSON.stringify(next));
  } catch (err) {}
  return next;
};

export const saveCampaignScoreRecord = (scoreData, officeName = 'Kormányablak', day = 12) => {
  if (!scoreData || typeof scoreData !== 'object') return loadCareerRecords();
  const prev = loadCareerRecords();
  const score = Math.max(0, Math.round(Number(scoreData.score) || 0));
  const rank = typeof scoreData.rank === 'string' ? scoreData.rank : 'A';
  const isNewBest = score > prev.bestCampaignScore;
  const entry = {
    type: 'campaign',
    day: Math.max(1, Number(day) || 1),
    score,
    rank,
    rankTitle: scoreData.rankTitle || '',
    officeName: officeName || 'Kormányablak',
    at: new Date().toISOString()
  };
  const next = {
    ...prev,
    bestCampaignScore: isNewBest ? score : prev.bestCampaignScore,
    bestCampaignRank: isNewBest ? rank : prev.bestCampaignRank,
    bestCampaignOffice: isNewBest ? (officeName || 'Kormányablak') : prev.bestCampaignOffice,
    bestCampaignDay: isNewBest ? entry.day : prev.bestCampaignDay,
    campaignsCompleted: prev.campaignsCompleted + 1,
    history: [...prev.history, entry].slice(-12),
    updatedAt: entry.at
  };
  try {
    localStorage.setItem(CAREER_RECORDS_KEY, JSON.stringify(next));
  } catch (err) {}
  return next;
};

export const mergeCareerRecords = (incoming) => {
  if (!incoming || typeof incoming !== 'object') return loadCareerRecords();
  const prev = loadCareerRecords();
  const incW = Math.max(0, Number(incoming.bestWeeklyScore) || 0);
  const incC = Math.max(0, Number(incoming.bestCampaignScore) || 0);
  const takeW = incW > prev.bestWeeklyScore;
  const takeC = incC > prev.bestCampaignScore;
  const merged = {
    bestWeeklyScore: takeW ? incW : prev.bestWeeklyScore,
    bestWeeklyRank: takeW ? (incoming.bestWeeklyRank || prev.bestWeeklyRank) : prev.bestWeeklyRank,
    bestWeeklyOffice: takeW ? (incoming.bestWeeklyOffice || prev.bestWeeklyOffice) : prev.bestWeeklyOffice,
    bestWeeklyNumber: takeW ? (Number(incoming.bestWeeklyNumber) || prev.bestWeeklyNumber) : prev.bestWeeklyNumber,
    weeksCompleted: Math.max(prev.weeksCompleted, Math.max(0, Number(incoming.weeksCompleted) || 0)),
    bestCampaignScore: takeC ? incC : prev.bestCampaignScore,
    bestCampaignRank: takeC ? (incoming.bestCampaignRank || prev.bestCampaignRank) : prev.bestCampaignRank,
    bestCampaignOffice: takeC ? (incoming.bestCampaignOffice || prev.bestCampaignOffice) : prev.bestCampaignOffice,
    bestCampaignDay: takeC ? (Number(incoming.bestCampaignDay) || prev.bestCampaignDay) : prev.bestCampaignDay,
    campaignsCompleted: Math.max(prev.campaignsCompleted, Math.max(0, Number(incoming.campaignsCompleted) || 0)),
    history: prev.history.length >= (Array.isArray(incoming.history) ? incoming.history.length : 0)
      ? prev.history
      : (incoming.history || []).slice(-12),
    updatedAt: incoming.updatedAt || prev.updatedAt
  };
  try {
    localStorage.setItem(CAREER_RECORDS_KEY, JSON.stringify(merged));
  } catch (err) {}
  return merged;
};

export const MORALE_MINIGAME_COUNT_KEY = 'kormanyablak_morale_minigames_v1';

export const loadMoraleMinigameCount = () => {
  try {
    const raw = localStorage.getItem(MORALE_MINIGAME_COUNT_KEY);
    const n = parseInt(raw, 10);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  } catch (err) {
    return 0;
  }
};

export const saveMoraleMinigameCount = (count) => {
  const safe = Math.max(0, Math.floor(Number(count) || 0));
  try {
    localStorage.setItem(MORALE_MINIGAME_COUNT_KEY, String(safe));
  } catch (err) {}
  return safe;
};

export const STORY_PROGRESS_KEY = 'kormanyablak_story_progress_v1';

const VALID_STORY_CHAPTER_IDS = new Set([
  'prologue',
  'chapter_1',
  'chapter_2',
  'chapter_3',
  'chapter_4',
  'epilogue'
]);

export const createDefaultStoryProgress = () => ({
  version: 3,
  completedChapters: [],
  shownTransitions: [],
  introSeen: false,
  prologueIntroSeen: false,
  homeOfficeId: null,
  homeOfficeName: null,
  resetAt: null,
  updatedAt: null
});

export const normalizeStoryProgress = (raw) => {
  const base = createDefaultStoryProgress();
  if (!raw || typeof raw !== 'object') return base;
  const rawVersion = Number(raw.version) || 1;
  let completedChapters = Array.isArray(raw.completedChapters)
    ? [...new Set(raw.completedChapters.filter((id) => typeof id === 'string' && VALID_STORY_CHAPTER_IDS.has(id)))]
    : [];
  let shownTransitions = Array.isArray(raw.shownTransitions)
    ? [...new Set(raw.shownTransitions.filter((id) => typeof id === 'string' && VALID_STORY_CHAPTER_IDS.has(id)))]
    : [];
  // v3-ban az 1. fejezet (Ügyintéző) és a 2. fejezet (Betanulás) helyet cserélt.
  // Ha régi mentésben csak a régi chapter_1 (Betanulás) volt kész, chapter_2 (Ügyintéző) nélkül,
  // távolítsuk el chapter_1-et, hogy a játékos tiszta sorrendben haladhasson.
  if (rawVersion < 3 && completedChapters.includes('chapter_1') && !completedChapters.includes('chapter_2')) {
    completedChapters = completedChapters.filter((id) => id !== 'chapter_1');
    shownTransitions = shownTransitions.filter((id) => id !== 'chapter_1');
  }
  return {
    version: 3,
    completedChapters,
    shownTransitions,
    introSeen: Boolean(raw.introSeen),
    prologueIntroSeen: Boolean(raw.prologueIntroSeen),
    homeOfficeId: typeof raw.homeOfficeId === 'string' && raw.homeOfficeId.trim() ? raw.homeOfficeId.trim() : null,
    homeOfficeName: typeof raw.homeOfficeName === 'string' && raw.homeOfficeName.trim() ? raw.homeOfficeName.trim() : null,
    resetAt: typeof raw.resetAt === 'string' ? raw.resetAt : null,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : null
  };
};

export const hasStoredStoryProgress = () => {
  try {
    return localStorage.getItem(STORY_PROGRESS_KEY) !== null;
  } catch (err) {
    return false;
  }
};

export const loadStoryProgress = () => {
  try {
    const raw = localStorage.getItem(STORY_PROGRESS_KEY);
    if (!raw) return createDefaultStoryProgress();
    return normalizeStoryProgress(JSON.parse(raw));
  } catch (err) {
    return createDefaultStoryProgress();
  }
};

export const saveStoryProgress = (progress) => {
  const normalized = {
    ...normalizeStoryProgress(progress),
    updatedAt: new Date().toISOString()
  };
  try {
    localStorage.setItem(STORY_PROGRESS_KEY, JSON.stringify(normalized));
  } catch (err) {}
  return normalized;
};

export const mergeStoryProgress = (incoming) => {
  const prev = loadStoryProgress();
  if (!incoming || typeof incoming !== 'object') return prev;
  const inc = normalizeStoryProgress(incoming);
  const merged = {
    version: 3,
    completedChapters: [...new Set([...prev.completedChapters, ...inc.completedChapters])],
    shownTransitions: [...new Set([...prev.shownTransitions, ...inc.shownTransitions])],
    introSeen: Boolean(prev.introSeen || inc.introSeen),
    prologueIntroSeen: Boolean(prev.prologueIntroSeen || inc.prologueIntroSeen),
    homeOfficeId: prev.homeOfficeId || inc.homeOfficeId || null,
    homeOfficeName: prev.homeOfficeName || inc.homeOfficeName || null,
    resetAt: prev.resetAt || inc.resetAt || null,
    updatedAt: new Date().toISOString()
  };
  try {
    localStorage.setItem(STORY_PROGRESS_KEY, JSON.stringify(merged));
  } catch (err) {}
  return merged;
};

export const resetStoryProgress = () => {
  const next = {
    ...createDefaultStoryProgress(),
    introSeen: false,
    prologueIntroSeen: false,
    homeOfficeId: null,
    homeOfficeName: null,
    resetAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  try {
    localStorage.setItem(STORY_PROGRESS_KEY, JSON.stringify(next));
  } catch (err) {}
  return next;
};

