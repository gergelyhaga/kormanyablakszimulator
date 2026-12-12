import { CATEGORIES } from '../data/categories';
import { CLERK_CONFLICT_QUOTES, CLERK_CUSTOMER_NAMES } from '../data/clerkMode';
import { CLERK_NAME_POOL, CLERK_TRAITS } from '../data/gameplay';
import { OFFICE_CAREER_TIERS } from '../data/offices';

export const getOfficeCareerProfile = (office) => {
  let tier = office && office.tier;
  if (!tier && office) {
    if (office.city === 'Budapest') tier = 'capital';
    else if (office.isMajor || (office.defaultDesks && office.defaultDesks >= 9)) tier = 'major';
    else tier = 'rural';
  }
  return OFFICE_CAREER_TIERS[tier] || OFFICE_CAREER_TIERS.major;
};

export const getDailyOverheadCost = (state, cfg, mode = 'normal') => {
  if (mode !== 'normal' || !state) return 0;
  const prof = getOfficeCareerProfile(cfg && cfg.selectedOffice);
  const desksList = Array.isArray(state.desks) ? state.desks : [];
  const activeDeskCount = desksList.filter(d => !!d.clerk).length;
  const extraCats = Math.max(0, ((state.unlockedCategories || [1]).length) - 1);
  const unlockedSpecials = (state.unlockedSpecialDevs || []).length;
  return prof.baseRent + (activeDeskCount * prof.deskOverhead) + (extraCats * prof.catLicenceFee) + (unlockedSpecials * 2500);
};

export const generateClerkProfile = (usedNames = []) => {
  const available = CLERK_NAME_POOL.filter(n => !usedNames.includes(n));
  const pool = available.length > 0 ? available : CLERK_NAME_POOL;
  const name = pool[Math.floor(Math.random() * pool.length)];
  const traitKeys = Object.keys(CLERK_TRAITS);
  const traitId = traitKeys[Math.floor(Math.random() * traitKeys.length)];
  return { name, traitId, dailyServed: 0 };
};

export const buildClerkTask = (customer) => {
  const citizenName = CLERK_CUSTOMER_NAMES[Math.floor(Math.random() * CLERK_CUSTOMER_NAMES.length)];
  const correctCategoryId = customer.categoryId || 1;
  const correctCat = CATEGORIES.find(c => c.id === correctCategoryId) || CATEGORIES[0];
  const distractorCats = CATEGORIES.filter(c => c.id !== correctCat.id);

  const shuffledDistractors = [...distractorCats];
  for (let i = shuffledDistractors.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledDistractors[i], shuffledDistractors[j]] = [shuffledDistractors[j], shuffledDistractors[i]];
  }

  const stampPool = [correctCat, shuffledDistractors[0], shuffledDistractors[1]]
    .filter(Boolean)
    .map(c => ({ id: c.id, name: c.name, code: c.code }));
  for (let i = stampPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [stampPool[i], stampPool[j]] = [stampPool[j], stampPool[i]];
  }

  const isConflict = customer.isProblematic || Math.random() < 0.18;
  if (isConflict) {
    const needsGuard = Math.random() < 0.5;
    const expectedAction = needsGuard ? 'guard' : 'calm';
    const quotes = CLERK_CONFLICT_QUOTES[expectedAction];
    return {
      citizenName,
      step: 'conflict',
      docs: [],
      docExpectedAction: null,
      expectedAction,
      quote: quotes[Math.floor(Math.random() * quotes.length)],
      stampChoices: stampPool,
      correctCategoryId,
      hadAssist: false
    };
  }

  const validDates = ['2028. 05. 14.', '2029. 09. 22.', '2030. 03. 11.', '2027. 11. 30.'];
  const expiredDates = ['2024. 11. 02.', '2025. 03. 18.', '2026. 04. 09.', '2023. 08. 21.'];
  const pickValidDate = () => validDates[Math.floor(Math.random() * validDates.length)];
  const pickExpiredDate = () => expiredDates[Math.floor(Math.random() * expiredDates.length)];

  const roll = Math.random();
  let docExpectedAction = 'approve';
  const docs = [
    {
      label: 'Személyazonosító igazolvány',
      line1: `Érvényesség: ${pickValidDate()}`,
      line2: 'Okmányállapot: Aktív, hitelesített chip'
    },
    {
      label: 'Lakcímigazoló kártya',
      line1: `Kiállítás dátuma: 2022. 06. 15.`,
      line2: 'Bejelentett lakcím: Aktív, ép plasztik'
    },
    {
      label: `${correctCat.name} formanyomtatvány`,
      line1: 'Típus: Beadványi alapcsomag',
      line2: 'Melléklet: Aláírva, hitelesítve'
    }
  ];

  if (roll < 0.22) {
    docExpectedAction = 'reject';
    const badIdx = Math.random() < 0.65 ? 0 : 1;
    if (badIdx === 0) {
      docs[0] = {
        label: docs[0].label,
        line1: `Érvényesség: ${pickExpiredDate()}`,
        line2: 'Okmányállapot: Hatályát vesztett plasztik'
      };
    } else {
      docs[1] = {
        label: docs[1].label,
        line1: `Bejelentés dátuma: ${pickExpiredDate()}`,
        line2: 'Állapot: Sérült / érvénytelenített kártya'
      };
    }
  } else if (roll < 0.46 || customer.hasMissingDoc) {
    docExpectedAction = 'assist';
    docs[2] = {
      label: `${correctCat.name} formanyomtatvány`,
      line1: 'Típus: Beadványi alapcsomag',
      line2: 'Melléklet: Hiányzó aláírás / csatolmány'
    };
  }

  return {
    citizenName,
    step: 'docCheck',
    docs,
    docExpectedAction,
    expectedAction: null,
    quote: '',
    stampChoices: stampPool,
    correctCategoryId,
    hadAssist: false
  };
};

export const generateBookingPin = () => {
  const partA = Math.floor(100 + Math.random() * 900);
  const partB = Math.floor(100 + Math.random() * 900);
  return `${partA}-${partB}`;
};

export const formatTime = (seconds) => {
  const safeSec = Math.max(0, Math.floor(seconds));
  const h = Math.floor(safeSec / 3600);
  const m = Math.floor((safeSec % 3600) / 60);
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
};

export const formatElapsedTime = (seconds) => {
  const safeSec = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safeSec / 60);
  const s = safeSec % 60;
  return `${m}p ${s}mp`;
};

// Szándékosan stilizált, nem beolvasható szimulációs QR-kód blokkok ([x, y, size, fill])

export const samplePoisson = (lambda) => {
  if (lambda <= 0) return 0;
  let total = 0;
  let remaining = Math.min(lambda, 50);
  while (remaining > 0) {
    const chunk = Math.min(remaining, 10);
    const L = Math.exp(-chunk);
    let k = 0;
    let p = 1;
    do {
      k++;
      p *= Math.random();
    } while (p > L);
    total += (k - 1);
    remaining -= chunk;
  }
  return total;
};

export const getTimeOfDayTrafficProfile = (timeSeconds, openHour, closeHour) => {
  const hour = timeSeconds / 3600;
  const span = Math.max(1, closeHour - openHour);
  const progress = Math.max(0, Math.min(1, (hour - openHour) / span));
  if (progress < 0.15) {
    return { mult: 1.15, label: 'Nyitási hullám (+15%)', shortLabel: 'Nyitási roham (+15%)' };
  }
  if (progress < 0.38) {
    return { mult: 1.0, label: 'Egyenletes ügymenet', shortLabel: 'Normál műszak' };
  }
  if (progress < 0.66) {
    return { mult: 1.25, label: 'Műszak közepi csúcs (+25%)', shortLabel: 'Műszak csúcs (+25%)' };
  }
  if (progress < 0.85) {
    return { mult: 0.90, label: 'Műszak végi lecsengés (-10%)', shortLabel: 'Lecsengés (-10%)' };
  }
  return { mult: 0.75, label: 'Zárás előtti hajrá (-25%)', shortLabel: 'Zárás előtt (-25%)' };
};

export const enqueueCustomer = (queue, customer) => {
  if (customer.hasAppointment) {
    const idx = queue.findIndex(c => !c.hasAppointment);
    if (idx === -1) return [...queue, customer];
    return [...queue.slice(0, idx), customer, ...queue.slice(idx)];
  }
  return [...queue, customer];
};

export const buildClerkEvaluation = (cStats) => {
  const st = cStats || { served: 0, perfect: 0, mistakes: 0, commission: 0, bestStreak: 0 };
  const served = st.served || 0;
  const perfect = st.perfect || 0;
  const mistakes = st.mistakes || 0;
  const commission = st.commission || 0;
  const bestStreak = st.bestStreak || 0;
  const accuracy = served > 0 ? Math.round((perfect / served) * 100) : 100;

  let rankTitle = 'Próbaidős Pecsétkezelő';
  let verdict = 'Az okmányok többsége iktatásra került, bár a főpecsételő gyanakodva nézte a papírokat.';
  if (served >= 14 && accuracy >= 95 && mistakes === 0) {
    rankTitle = 'Miniszteri Főpecsételő (Kiváló)';
    verdict = 'Legendás közszolgálati teljesítmény! A Járási Hivatalvezető felajánlotta az aranyozott bélyegzőpárnát és egy díszoklevelet.';
  } else if (served >= 9 && accuracy >= 85) {
    rankTitle = 'Kiváló Közszolgálati Főtanácsos';
    verdict = 'Határozott iktatás, nyugodt ügyfélkezelés! A hivatal vezetése elismeréssel adózott munkájának.';
  } else if (served >= 5 && accuracy >= 70) {
    rankTitle = 'Megbízható Ablak-ügyintéző';
    verdict = 'Stabil délelőtti műszak: a sor fogyott, a kávé meleg maradt, és csak kevés jegyzőkönyvet kellett újraírni.';
  } else if (served === 0) {
    rankTitle = 'Csendes Bélyegzőőrző';
    verdict = 'Ma egyetlen ügyirat sem került iktatásra az 1. ablaknál — de legalább a nyomtató sem akadt el.';
  } else if (accuracy < 65) {
    rankTitle = 'Továbbképzésre Javasolt Gyakornok';
    verdict = 'Több alaki hiba is becsúszott a délelőtt folyamán. A Minisztérium holnap reggelre frissítő jogszabály-olvasást ír elő!';
  }

  return { served, perfect, mistakes, commission, bestStreak, accuracy, rankTitle, verdict };
};
