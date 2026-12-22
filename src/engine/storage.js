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
    return parsed;
  } catch (err) {
    return null;
  }
};

export const saveCareerAutosave = (payload) => {
  if (!payload || payload.gameMode !== 'normal' || !payload.simState || !payload.setupConfig) return null;
  try {
    const record = { ...payload, savedAt: new Date().toISOString() };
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

