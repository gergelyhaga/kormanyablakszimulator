export const STORY_TUTORIAL_GRADUATION_QUOTE =
  'Gratulálok, kolléga! Hivatalosan is lepecsételtük a vezetői alkalmasságát — példányonként három aláírással, kék golyóstollal. Az 1-es ablaknál már bizonyított, a képzésen is átment: válassza ki bármelyik Kormányablakot, és vigye fel az Országos Mintahivatal rangig!';

export const STORY_CHAPTERS = [
  {
    id: 'prologue',
    mode: 'customer',
    chapterTag: 'Prológus',
    title: 'Állampolgári Vizit',
    shortTitle: 'Állampolgár',
    rankTitle: 'Állampolgár',
    cutsceneVariant: 'transition_prologue',
    icon: 'fa-ticket',
    accent: 'sky',
    badgeLabel: 'Látogatói élmény',
    storyLine: 'Átlagos ügyfélként ülsz a műanyag széken a váróban, és egyszer csak kiszúrsz egy megüresedett 1-es ablakos állást a faliújságon.',
    modeDesc: 'Foglalj E-Időpontot, húzz sorszámot a Kioszkban, vigyél végig többablakos ügyintézési láncokat és értékeld a kiszolgálást.',
    goalLine: 'Teljesíts legalább 1 ügyintézést és add le az értékelésed a terminálon.',
    bonusShort: '+5% hírnév & +3 000 Ft jutalék az 1. fejezetben',
    bonusDetail: 'Állampolgári tapasztalat: az Ügyintézői Szolgálat +5% kezdő hírnévvel és +3 000 Ft hűségjutalékkal indul.',
    nextChapterId: 'chapter_1'
  },
  {
    id: 'chapter_1',
    mode: 'clerk',
    chapterTag: '1. fejezet',
    title: 'Ügyintézői Szolgálat',
    shortTitle: 'Ügyintéző',
    rankTitle: 'Ügyintéző',
    cutsceneVariant: 'transition_chapter_1',
    icon: 'fa-stamp',
    accent: 'indigo',
    badgeLabel: 'Pult mögött',
    storyLine: 'Az 1-es ablak üvege mögött kell bizonyítanod egy műszakon át a lejárt személyik, pecsétek és hangos ügyfelek tüzében — míg Dr. Pecséthy Béla fel nem figyel rád.',
    modeDesc: '08:00–12:00-s szolgálat az 1. ablaknál: valósághű okmányok ellenőrzése, hiánypótlás, bélyegzés és termoszkávé.',
    goalLine: 'Szolgálj ki legalább 3 ügyfelet az 1-es ablaknál (vagy vidd végig a 12:00-s műszakot).',
    bonusShort: '+50 000 Ft tőke & +3% elégedettség a 3. fejezetben',
    bonusDetail: 'Pult-rutin: a Hivatalvezetői Karrier +50 000 Ft kezdőtőkével és +3% kezdő elégedettséggel indul.',
    nextChapterId: 'chapter_2'
  },
  {
    id: 'chapter_2',
    mode: 'tutorial',
    chapterTag: '2. fejezet',
    title: 'Oktatási Központ (Betanulás)',
    shortTitle: 'Betanulás',
    rankTitle: 'Hivatalvezető-jelölt',
    cutsceneVariant: 'transition_chapter_2',
    icon: 'fa-graduation-cap',
    accent: 'emerald',
    badgeLabel: 'Vezetőképzés',
    storyLine: 'Közvetlenül a hivatalvezetői kinevezésed előtt Dr. Pecséthy Béla két gyakorlati napon át megtanítja a költségvetést, a beosztást, a várótermi fejlesztéseket és a szerverválság kezelését.',
    modeDesc: 'Interaktív gyakorlati vezetőképzés lépésről lépésre — a végén névre szóló Hivatalvezetői Oklevelet kapsz.',
    goalLine: 'Végezd el mindkét gyakorlati napot Dr. Pecséthy Bélával és szerezd meg a Hivatalvezetői Oklevelet.',
    bonusShort: 'Oklevél + +25 000 Ft ösztöndíj a 3. fejezetben',
    bonusDetail: 'Oktatási ösztöndíj: megmarad a Hivatalvezetői Okleveled, és a 3. fejezet (Karrier) további +25 000 Ft kezdőtőkével indul.',
    nextChapterId: 'chapter_3'
  },
  {
    id: 'chapter_3',
    mode: 'normal',
    chapterTag: '3. fejezet (Finálé)',
    title: 'Hivatalvezetői Karrier — Út a Mintahivatalig',
    shortTitle: 'Karrier (Finálé)',
    rankTitle: 'Hivatalvezető',
    cutsceneVariant: 'transition_chapter_3',
    icon: 'fa-crown',
    accent: 'blue',
    badgeLabel: 'Fő fejezet • 4 felvonás',
    storyLine: 'A történet fő, többhetes felvonása: vezess fel egy szabadon választott Kormányablakot négy sztori-felvonáson át egészen az Országos Mintahivatal rangig és a Főigazgatói kinevezésig!',
    modeDesc: 'Négy történet-felvonás mérföldkő-jutalmakkal, heti értékelésekkel, vezetői dilemmákkal és a Főigazgatói Fináléval.',
    goalLine: 'Érd el az Országos Mintahivatal rangot (Főigazgatói Finálé) bármelyik szabadon választott Kormányablakban.',
    bonusShort: 'Főigazgatói Arany Díszoklevél & Történet mód (4/4) pecsét',
    bonusDetail: 'Elérted az Országos Mintahivatal rangot — a Küldetések és a Szabadjáték önálló módként bármikor elérhetők a főmenüből.',
    nextChapterId: null
  }
];

export const STORY_CHAPTER_ORDER = STORY_CHAPTERS.map((c) => c.id);

export const STORY_CHAPTER_BY_ID = Object.fromEntries(
  STORY_CHAPTERS.map((c) => [c.id, c])
);

export const STORY_CHAPTER_BY_MODE = Object.fromEntries(
  STORY_CHAPTERS.map((c) => [c.mode, c])
);

export const CHAPTER_3_STORY_ACTS = [
  {
    id: 'act_1',
    tag: '3/I. felvonás',
    title: 'Az Első Hét Tűzkeresztsége',
    shortLabel: 'I. Első hét',
    goalSummary: '3. naptól legalább 3 aktív ablak vagy 3 ügykör',
    sender: 'Dr. Pecséthy Béla • Főtanácsos, Oktatási Központ',
    stampText: 'ELSŐ HÉT KÉSZ',
    headline: 'Túlélted az első hetet — a kávégép még egyben van!',
    paragraphs: [
      'A minisztériumi figyelők jelentése szerint az általad vezetett hivatal nem omlott össze az első hétfő reggeli roham alatt — sőt, a várótermi sorszámhívó is csak egyszer kért pihenőt.',
      'A következő lépcsőfok: bővítsd tovább az ügyköröket, vegyél fel kollégákat és kényelmesítsd a várót, hogy a kerületi sajtó is felfigyeljen a munkádra!'
    ],
    moneyReward: 15000,
    repReward: 0,
    rewardLabel: '+15 000 Ft minisztériumi dicséret'
  },
  {
    id: 'act_2',
    tag: '3/II. felvonás',
    title: 'A Hivatal Felépítése',
    shortLabel: 'II. Növekedés',
    goalSummary: '6. naptól min. 4 aktív ablak, 5 ügykör és 2 várótermi fejlesztés',
    sender: 'Dr. Pecséthy Béla • Főtanácsos, Oktatási Központ',
    stampText: 'MINTAHIVATAL-JELÖLT',
    headline: 'Hivatalod felkerült a Mintahivatal-jelöltek listájára!',
    paragraphs: [
      'Négy működő ablak, bővülő ügykörök és láthatóan nyugodtabb váróterem: ilyen ütemű fejlődést legutóbb a faxgép bevezetésekor láttunk a főosztályon.',
      'A minisztérium támogatást utalt ki a modernizációra — most jönnek a nagy K-9xx rendszerek és a teljes várótermi komfort!'
    ],
    moneyReward: 25000,
    repReward: 2,
    rewardLabel: '+25 000 Ft fejlesztési támogatás & +2% hírnév'
  },
  {
    id: 'act_3',
    tag: '3/III. felvonás',
    title: 'K-9xx Modernizáció és Várótermi Csoda',
    shortLabel: 'III. Modernizáció',
    goalSummary: '9. naptól min. 5 aktív ablak, legalább 2 K-9xx rendszer és 4 várótermi fejlesztés',
    sender: 'Dr. Pecséthy Béla • Főtanácsos, Oktatási Központ',
    stampText: 'ZÁRÓSZEMLE KÖZELEG',
    headline: 'Már csak az utolsó hajrá választ el a Főigazgatói széktől!',
    paragraphs: [
      'A K-9xx eljárások suhannak, a váróteremben már a nyugdíjasok is elégedetten kortyolgatják a vizet, és a helyi rádióban pozitív példaként emlegetik a hivatalodat.',
      'Nincs már messze a zárószemle: érd el a 12. napot 6 aktív ablakkal, minden fejlesztéssel, stabil kasszával és legalább 85%-os hírnévvel — és tiéd az Országos Mintahivatal cím!'
    ],
    moneyReward: 30000,
    repReward: 2,
    rewardLabel: '+30 000 Ft záróhajrá-keret & +2% hírnév'
  },
  {
    id: 'act_4',
    tag: '3/IV. felvonás',
    title: 'Országos Mintahivatal — A Finálé',
    shortLabel: 'IV. Mintahivatal',
    goalSummary: '12+ nap, 6 aktív ablak, minden ügykör/K-9xx/váróterem, ≥85% hírnév és stabil kassza',
    sender: 'Dr. Pecséthy Béla & az Országos Főigazgatói Archívum',
    stampText: 'MINTAHIVATAL',
    headline: 'Országos Mintahivatal — Főigazgatói Zárószemle!',
    paragraphs: [
      'Minden feltétel összeállt a végső elismeréshez. A Főigazgatói Arany Díszoklevél már a pecsétnyomó alatt pihen.'
    ],
    moneyReward: 0,
    repReward: 0,
    rewardLabel: 'Főigazgatói Finálé & 4/4 Történet mód lezárása'
  }
];

export const evaluateChapter3StoryProgress = (
  simState,
  totals = { categories: 7, specials: 4, waitingRoom: 6 }
) => {
  const s = simState || {};
  const day = Number(s.day) || 1;
  const desks = Array.isArray(s.desks) ? s.desks : [];
  const hiredClerks = desks.filter((d) => Boolean(d?.clerk)).length;
  const unlockedCats = Array.isArray(s.unlockedCategories) ? s.unlockedCategories.length : 1;
  const unlockedSpecs = Array.isArray(s.unlockedSpecialDevs) ? s.unlockedSpecialDevs.length : 0;
  const waitingRoomCount = Array.isArray(s.waitingRoomUpgrades) ? s.waitingRoomUpgrades.length : 0;
  const rep = Number(s.reputation) || 0;
  const finaleDone = Boolean(s.careerFinaleCompleted);

  const act1Done = finaleDone || (day >= 3 && (hiredClerks >= 3 || unlockedCats >= 3));
  const act2Done = finaleDone || (act1Done && day >= 6 && hiredClerks >= 4 && unlockedCats >= 5 && waitingRoomCount >= 2);
  const act3Done = finaleDone || (act2Done && day >= 9 && hiredClerks >= 5 && unlockedSpecs >= 2 && waitingRoomCount >= 4);
  const act4Done = finaleDone;

  const doneMap = {
    act_1: act1Done,
    act_2: act2Done,
    act_3: act3Done,
    act_4: act4Done
  };

  const completedCount = Object.values(doneMap).filter(Boolean).length;
  const currentAct = CHAPTER_3_STORY_ACTS.find((act) => !doneMap[act.id]) || CHAPTER_3_STORY_ACTS[3];

  let liveGoalText = '';
  if (finaleDone) {
    liveGoalText = 'Országos Mintahivatal elérve — Finálé kész!';
  } else if (currentAct.id === 'act_1') {
    liveGoalText = `${day}/3. nap • Ablak: ${hiredClerks}/3 • Ügykör: ${unlockedCats}/3`;
  } else if (currentAct.id === 'act_2') {
    liveGoalText = `${day}/6. nap • Ablak: ${hiredClerks}/4 • Ügykör: ${unlockedCats}/5 • Váró: ${waitingRoomCount}/2`;
  } else if (currentAct.id === 'act_3') {
    liveGoalText = `${day}/9. nap • Ablak: ${hiredClerks}/5 • K-9xx: ${unlockedSpecs}/2 • Váró: ${waitingRoomCount}/4`;
  } else {
    liveGoalText = `${day}/12. nap • Ablak: ${hiredClerks}/6 • Ügykör: ${unlockedCats}/${totals.categories} • Váró: ${waitingRoomCount}/${totals.waitingRoom} • ${rep}%`;
  }

  return {
    acts: CHAPTER_3_STORY_ACTS.map((act) => ({
      ...act,
      done: Boolean(doneMap[act.id]),
      active: !finaleDone && act.id === currentAct.id
    })),
    doneMap,
    currentAct,
    completedCount,
    liveGoalText,
    finaleDone
  };
};

export const getNextPendingChapter3Milestone = (
  simState,
  claimedIds = [],
  totals = { categories: 7, specials: 4, waitingRoom: 6 }
) => {
  const claimedSet = new Set(Array.isArray(claimedIds) ? claimedIds : []);
  const prog = evaluateChapter3StoryProgress(simState, totals);
  for (const act of CHAPTER_3_STORY_ACTS) {
    if (act.id === 'act_4') continue;
    if (prog.doneMap[act.id] && !claimedSet.has(act.id)) {
      return {
        ...act,
        nextAct: CHAPTER_3_STORY_ACTS[CHAPTER_3_STORY_ACTS.findIndex((a) => a.id === act.id) + 1] || null
      };
    }
  }
  return null;
};

export const isStoryChapterUnlocked = (chapterId, completedChapterIds = []) => {
  const idx = STORY_CHAPTER_ORDER.indexOf(chapterId);
  if (idx < 0) return false;
  if (idx === 0) return true;
  const doneSet = new Set(Array.isArray(completedChapterIds) ? completedChapterIds : []);
  if (doneSet.has(chapterId)) return true;
  return doneSet.has(STORY_CHAPTER_ORDER[idx - 1]);
};

export const getChapterLockReason = (chapterId, completedChapterIds = []) => {
  const idx = STORY_CHAPTER_ORDER.indexOf(chapterId);
  if (idx <= 0) return '';
  if (isStoryChapterUnlocked(chapterId, completedChapterIds)) return '';
  const prevChapter = STORY_CHAPTERS[idx - 1];
  return `Előbb teljesítsd: ${prevChapter.chapterTag} — ${prevChapter.title}`;
};

export const getStoryRankInfo = (completedChapterIds = [], activeChapterId = null) => {
  const doneSet = new Set(Array.isArray(completedChapterIds) ? completedChapterIds : []);
  if (activeChapterId && STORY_CHAPTER_BY_ID[activeChapterId]) {
    const ch = STORY_CHAPTER_BY_ID[activeChapterId];
    return {
      title: ch.rankTitle,
      chapterTag: ch.chapterTag,
      level: STORY_CHAPTER_ORDER.indexOf(activeChapterId) + 1
    };
  }
  if (doneSet.has('chapter_3')) {
    return { title: 'Főigazgató (Mintahivatal)', chapterTag: '4/4', level: 4 };
  }
  let highestIdx = 0;
  for (let i = 0; i < STORY_CHAPTER_ORDER.length; i++) {
    if (doneSet.has(STORY_CHAPTER_ORDER[i])) {
      highestIdx = Math.min(STORY_CHAPTER_ORDER.length - 1, i + 1);
    }
  }
  const current = STORY_CHAPTERS[highestIdx] || STORY_CHAPTERS[0];
  return {
    title: current.rankTitle,
    chapterTag: current.chapterTag,
    level: highestIdx + 1
  };
};

export const STORY_TRANSITIONS = {
  prologue: {
    chapterId: 'prologue',
    docType: 'FALIÚJSÁG-ÉRTESÍTŐ • BELSŐ ÁLLÁSHIRDETÉS',
    registryCode: 'KA-HR-2026/01-SÜRGŐS',
    stampText: 'SÜRGŐS FELVÉTEL',
    stampColor: 'text-sky-800 border-sky-700 bg-sky-50',
    accentBar: 'border-t-sky-600',
    headerBg: 'bg-sky-800',
    sender: 'Várótermi Faliújság • 3-as gombostű (a lejárt hirdetmény mellett)',
    headline: 'Gratulálunk, túlélted a várótermet — azonnal tiéd az 1-es ablak!',
    paragraphs: [
      'Miközben leadtad az értékelést, az egyik ügyintéző mélyet sóhajtott, letette a piros bélyegzőt, és közölte, hogy elmegy „méhésznek vagy digitális nomádnak”.',
      'A folyosói faliújságon frissen kifüggesztett, még ragasztószagú cetli szerint sürgősen keresnek valakit az 1-es ablak mögé — olyat, aki már látott sorszámhúzót belülről is, és nem retten meg egy enyhén nyikorgó forgószéktől.',
      'Válassz bármelyik Kormányablakot, vedd át a nyakba akasztót, és kezdődik a délelőtti műszak!'
    ],
    bonusUnlockedText: 'Aktív bónusz az 1. fejezetben (Ügyintézői Szolgálat): +5% kezdő hírnév és +3 000 Ft hűségjutalék.',
    nextMode: 'clerk',
    nextCtaLabel: '1. fejezet indítása: Ügyintézői Szolgálat →',
    cutsceneVariant: 'transition_prologue'
  },
  chapter_1: {
    chapterId: 'chapter_1',
    docType: 'OKTATÁSI KÖZPONT • HIVATALVEZETŐI BEHÍVÓ',
    registryCode: 'OK-2026/104-BEH',
    stampText: 'BEHÍVVA',
    stampColor: 'text-emerald-800 border-emerald-700 bg-emerald-50',
    accentBar: 'border-t-emerald-600',
    headerBg: 'bg-emerald-800',
    sender: 'Dr. Pecséthy Béla • Főtanácsos, Oktatási Központ',
    headline: 'A pult hősét kinéztük hivatalvezetőnek — irány a vezetőképző!',
    paragraphs: [
      'Minden lejárt személyin átrágtad magad, nem borítottad fel a sorszámhívó monitort, és a termoszkávét is stratégiai tartalékként kezelted. Ilyen önfegyelemre még a háromszoros aláírású iktatókönyvek is felkapták a fejüket.',
      'Mielőtt azonban egy Kormányablak teljes kulcscsomóját és költségvetését a kezedbe adnánk, be kell ülnöd két gyakorlati napra az Oktatási Központba.',
      'Készítsd elő a kék golyóstollat — megtanuljuk a műszakbeosztást, a várótermi fejlesztéseket és azt, mit teszünk, ha péntek délben megáll a KEK KH szerver!'
    ],
    bonusUnlockedText: 'Aktív bónusz a 3. fejezetre (Karrier): +50 000 Ft pult-rutin kezdőtőke és +3% kezdő elégedettség félretéve.',
    nextMode: 'tutorial',
    nextCtaLabel: '2. fejezet indítása: Oktatási Központ →',
    cutsceneVariant: 'transition_chapter_1'
  },
  chapter_2: {
    chapterId: 'chapter_2',
    docType: 'OKTATÁSI KÖZPONT • MINISZTÉRIUMI KINEVEZÉS',
    registryCode: 'KIM-2026/408-KIN',
    stampText: 'VIZSGA: KIVÁLÓ',
    stampColor: 'text-indigo-800 border-indigo-700 bg-indigo-50',
    accentBar: 'border-t-mo-blue',
    headerBg: 'bg-mo-blue',
    sender: 'Dr. Pecséthy Béla • Főtanácsos, Oktatási Központ',
    headline: 'Megszerezted az Oklevelet — indulhat a nagy út a Mintahivatalig!',
    paragraphs: [
      'Hivatalos jegyzőkönyv szerint hibátlanul megkülönböztetted a sürgős ügyfelet a „csak egy gyors kérdésem van” típusú időutazótól, és még a KEK KH szervert is megkímélted a pánikszerű újraindításoktól.',
      'A névre szóló Hivatalvezetői Okleveledet rögzítettük a Díszteremben — két példányban, biztonsági okokból egy harmadikat pedig elrejtettünk a nagy pecsétnyomó alá.',
      'A 3. fejezetben bármelyik Kormányablakot átveheted: négy izgalmas sztori-felvonáson és három minisztériumi mérföldkövön át vezetheted el egészen az Országos Mintahivatal rangig!'
    ],
    bonusUnlockedText: 'Összesített bónusz a 3. fejezetben (Karrier): +75 000 Ft kezdőtőke (+50 000 Ft rutin + +25 000 Ft ösztöndíj) és +3% kezdő elégedettség!',
    nextMode: 'normal',
    nextCtaLabel: '3. fejezet indítása: Hivatalvezetői Karrier →',
    cutsceneVariant: 'transition_chapter_2'
  },
  chapter_3: {
    chapterId: 'chapter_3',
    docType: 'ORSZÁGOS MINTAHIVATAL • TÖRTÉNET MÓD TELJESÍTVE (4/4)',
    registryCode: 'KA-FŐIG-2026/4-4',
    stampText: '4/4 FŐIGAZGATÓ',
    stampColor: 'text-emerald-900 border-amber-500 bg-amber-50',
    accentBar: 'border-t-amber-500',
    headerBg: 'bg-mo-blue-dark',
    sender: 'Dr. Pecséthy Béla & az Országos Főigazgatói Archívum',
    headline: 'A 042-es sorszámtól az Országos Mintahivatalig — Főigazgató lettél!',
    paragraphs: [
      'Egy összegyűrt helyszíni sorszámmal kezdted a váróterem sarkában, bizonyítottál az 1-es ablaknál, elvégezted Dr. Pecséthy Béla vezetőképzőjét, majd négy egész sztori-felvonáson át építetted fel az ország egyik legelismertebb Mintahivatalát.',
      'A nevedet és a Főigazgatói Arany Díszokleveledet három példányban, aranytintával és kék pecséttel rögzítettük a Díszteremben. A várótermi székek sosem voltak ilyen rendezettek — és a kávé sem volt még ilyen forró.',
      'A Történet mód ezzel méltó véget ért! Ha további kihívásokra vágysz, a főmenüből bármikor elérhetők az önálló Küldetések (köztük az Élőben a hivatal) és a korlátlan Szabadjáték is.'
    ],
    bonusUnlockedText: 'Teljes Történet mód (4/4) Főigazgatói Arany Pecsét rögzítve a profilodban.',
    nextMode: null,
    nextCtaLabel: 'Történet mód áttekintése',
    cutsceneVariant: 'transition_chapter_3'
  }
};

export const STORY_INTRO_SCRIPTS = {
  opening: {
    id: 'opening',
    badge: 'TÖRTÉNET MÓD • BEVEZETŐ KISFILM',
    title: 'A Sorszámtól a Főigazgatóig',
    subtitle: 'Négy fejezetnyi magyar hivatali eposz',
    ctaLabel: 'Induljon a Prológus →',
    scenes: [
      {
        id: 'waiting_room',
        durationMs: 4000,
        tag: '1 / 4 • PROLÓGUS',
        headline: 'Minden nagy út egy sorszámmal kezdődik.',
        caption: 'Hétfő reggel 8:02. Csak egy gyors lakcímkártyáért jöttél — aztán megüresedett az 1-es ablak.'
      },
      {
        id: 'desk_side',
        durationMs: 4000,
        tag: '2 / 4 • PULT & OKTATÁSI KÖZPONT',
        headline: 'Előbb élesben az 1-es ablaknál, aztán vezetőképzés!',
        caption: 'Bizonyíts ügyintézőként, majd Dr. Pecséthy Béla készít fel a hivatalvezetői székre.'
      },
      {
        id: 'manager_chair',
        durationMs: 4000,
        tag: '3 / 4 • 4 FELVONÁSOS KARRIER',
        headline: 'Válassz bármelyik Kormányablakot, és építsd fel!',
        caption: 'Négy sztori-felvonás, minisztériumi mérföldkövek és folyamatos támogatás a Mintahivatal felé.'
      },
      {
        id: 'grand_finale',
        durationMs: 4000,
        tag: '4 / 4 • ORSZÁGOS MINTAHIVATAL',
        headline: 'A sorszámtól a Főigazgatói Arany Oklevélig.',
        caption: 'Amint eléred az Országos Mintahivatal rangot, lezárul a Történet mód 4/4-es diadalútja!'
      }
    ]
  },
  transition_prologue: {
    id: 'transition_prologue',
    badge: 'ÁTVEZETŐ JELENET • PROLÓGUS → 1. FEJEZET',
    title: 'Ügyfélből Ügyintéző',
    subtitle: 'Megüresedett az 1-es ablak',
    ctaLabel: 'Tovább az állásajánlathoz →',
    scenes: [
      {
        id: 'board_notice',
        durationMs: 3600,
        tag: '1 / 3 • A FALIÚJSÁG',
        headline: '„Azonnal felvesszük! Feltétel: bírja a ding-dongot.”',
        caption: 'A sorszámkijelző még kattog, az előző ügyintéző már méhészkedni indult — rád esett a választás.'
      },
      {
        id: 'lanyard_handoff',
        durationMs: 3600,
        tag: '2 / 3 • FELSZERELÉS',
        headline: 'Nyakba akasztó, bélyegzőpárna, termoszkávé.',
        caption: 'Átvetted a hivatalos kellékeket. Innentől te ülsz az üveg másik oldalán!'
      },
      {
        id: 'behind_glass',
        durationMs: 3600,
        tag: '3 / 3 • 1-ES ABLAK',
        headline: 'Mostantól te nyomod meg a hívógombot.',
        caption: 'Válassz egy Kormányablakot — kezdődik az 1. fejezet!'
      }
    ]
  },
  transition_chapter_1: {
    id: 'transition_chapter_1',
    badge: 'ÁTVEZETŐ JELENET • 1. FEJEZET → 2. FEJEZET',
    title: 'Behívó az Oktatási Központba',
    subtitle: 'Dr. Pecséthy Béla személyesen üzent',
    ctaLabel: 'Tovább Dr. Pecséthy Béla behívójához →',
    scenes: [
      {
        id: 'clerk_hero',
        durationMs: 3600,
        tag: '1 / 3 • PULT-SIKER',
        headline: 'Túlélted az 1-es ablak tűzkeresztségét!',
        caption: 'Lejárt személyik, hiánypótlások és mérges ügyfelek között is álltad a sarat — és ez feltűnt fentről.'
      },
      {
        id: 'pecsety_summons',
        durationMs: 3600,
        tag: '2 / 3 • DR. PECSÉTHY BÉLA',
        headline: '„Kiváló munka! Most megtanítjuk hivatalt vezetni.”',
        caption: 'A Főtanácsos szerint mielőtt egy hivatal kulcsát átveszed, két nap alatt elsajátítod a vezetés művészetét.'
      },
      {
        id: 'academy_gates',
        durationMs: 3600,
        tag: '3 / 3 • OKTATÁSI KÖZPONT',
        headline: 'Költségvetés, beosztás, szerverválság.',
        caption: 'Ülj be a padba — utána rögtön tiéd a hivatalvezetői iroda!'
      }
    ]
  },
  transition_chapter_2: {
    id: 'transition_chapter_2',
    badge: 'ÁTVEZETŐ JELENET • 2. FEJEZET → 3. FEJEZET',
    title: 'Hivatalvezetői Kinevezés',
    subtitle: 'Sikeres vizsga • indul a fő fejezet',
    ctaLabel: 'Tovább a kinevezési okirathoz →',
    scenes: [
      {
        id: 'diploma_stamp',
        durationMs: 3600,
        tag: '1 / 3 • VIZSGA: KIVÁLÓ',
        headline: 'Dr. Pecséthy Béla három példányban jóváhagyta!',
        caption: 'Megszerezted a névre szóló Hivatalvezetői Oklevelet — és a +25 000 Ft ösztöndíjat is.'
      },
      {
        id: 'office_keys',
        durationMs: 3600,
        tag: '2 / 3 • SZABAD VÁLASZTÁS',
        headline: 'Bármelyik Kormányablak vezetését átveheted!',
        caption: 'Összesen +75 000 Ft kezdőtőke és +3% elégedettség vár a 3. fejezet első munkanapján.'
      },
      {
        id: 'manager_chair',
        durationMs: 3600,
        tag: '3 / 3 • 3. FEJEZET: 4 FELVONÁS',
        headline: 'Építsd fel az Országos Mintahivatalt!',
        caption: 'Négy sztori-felvonás egészen a Főigazgatói kinevezésig — rajtad a sor!'
      }
    ]
  },
  transition_chapter_3: {
    id: 'transition_chapter_3',
    badge: 'ZÁRÓ JELENET • 4 / 4 TÖRTÉNET MÓD TELJESÍTVE',
    title: 'A Sorszámtól a Főigazgatóig — Finálé',
    subtitle: 'Elérted az Országos Mintahivatal rangot!',
    ctaLabel: 'Tovább a 4/4 Főigazgatói okirathoz →',
    scenes: [
      {
        id: 'waiting_room',
        durationMs: 3600,
        tag: '1 / 4 • A KEZDETEK',
        headline: 'Emlékszel még a 042-es sorszámra?',
        caption: 'Egy műanyag széken ültél a váróban, és csak egy gyors lakcímkártyát akartál.'
      },
      {
        id: 'clerk_hero',
        durationMs: 3600,
        tag: '2 / 4 • A PULT MÖGÖTT',
        headline: 'Előbb az 1-es ablaknál bizonyítottál.',
        caption: 'Lejárt személyik, hiánypótlások és rengeteg bélyegzőpárna között lettél profi.'
      },
      {
        id: 'diploma_stamp',
        durationMs: 3600,
        tag: '3 / 4 • MINTAHIVATAL',
        headline: 'Dr. Pecséthy Béla könnyekig büszke rád!',
        caption: 'Négy felvonáson át építetted fel az ország legrendezettebb Kormányablakát.'
      },
      {
        id: 'grand_finale',
        durationMs: 4200,
        tag: '4 / 4 • FŐIGAZGATÓ',
        headline: 'Neved aranytintával került az archívumba!',
        caption: 'Köszönjük a szolgálatot, Főigazgató! A Küldetések és a Szabadjáték továbbra is nyitva áll.'
      }
    ]
  }
};

export const getRecommendedChapter = (completedChapterIds = []) => {
  const doneSet = new Set(Array.isArray(completedChapterIds) ? completedChapterIds : []);
  return STORY_CHAPTERS.find((ch) => !doneSet.has(ch.id)) || STORY_CHAPTERS[STORY_CHAPTERS.length - 1];
};

export const computeStoryBonuses = (completedChapterIds = []) => {
  const doneSet = new Set(Array.isArray(completedChapterIds) ? completedChapterIds : []);
  const clerkStartRepBonus = doneSet.has('prologue') ? 5 : 0;
  const clerkStartCommissionBonus = doneSet.has('prologue') ? 3000 : 0;
  const careerStartMoneyBonus =
    (doneSet.has('chapter_1') ? 50000 : 0) +
    (doneSet.has('chapter_2') ? 25000 : 0);
  const careerStartRepBonus = doneSet.has('chapter_1') ? 3 : 0;

  const activeLabelsByMode = {
    customer: [],
    clerk: [],
    tutorial: [],
    normal: [],
    challenge: [],
    sandbox: []
  };

  if (doneSet.has('prologue')) {
    activeLabelsByMode.clerk.push('+5% kezdő hírnév (Prológus)');
    activeLabelsByMode.clerk.push('+3 000 Ft hűségjutalék (Prológus)');
  }
  if (doneSet.has('chapter_1')) {
    activeLabelsByMode.normal.push('+50 000 Ft pult-rutin tőke (1. fejezet)');
    activeLabelsByMode.normal.push('+3% elégedettség (1. fejezet)');
  }
  if (doneSet.has('chapter_2')) {
    activeLabelsByMode.normal.push('+25 000 Ft ösztöndíj (2. fejezet)');
  }

  return {
    clerkStartRepBonus,
    clerkStartCommissionBonus,
    careerStartMoneyBonus,
    careerStartRepBonus,
    challengeStartMoneyBonus: 0,
    challengeStartRepBonus: 0,
    sandboxFullRep: false,
    sandboxAutoCoffee: false,
    activeLabelsByMode
  };
};

export const detectLegacyCompletedChapters = (signals = {}) => {
  const {
    citizenPassport = null,
    managerDiploma = null,
    careerDiploma = null,
    clerkRecord = null,
    unlockedAchievements = [],
    careerRecords = null,
    careerAutosave = null
  } = signals || {};

  const ach = Array.isArray(unlockedAchievements) ? unlockedAchievements : [];
  const completedIds = [];

  if (
    (citizenPassport?.totalVisits || 0) >= 1 ||
    Object.keys(citizenPassport?.stamps || {}).length >= 1 ||
    (citizenPassport?.ratingsGiven || 0) >= 1
  ) {
    completedIds.push('prologue');
  }
  if ((clerkRecord?.shiftsCompleted || 0) >= 1 || ach.includes('veteran_clerk')) {
    completedIds.push('chapter_1');
  }
  if (Boolean(managerDiploma) || ach.includes('tutorial_graduate')) {
    completedIds.push('chapter_2');
  }
  if (
    Boolean(careerDiploma) ||
    ach.includes('career_finale') ||
    (careerRecords?.campaignsCompleted || 0) >= 1
  ) {
    completedIds.push('chapter_3');
  }

  const hasAnyLegacyProgress =
    completedIds.length > 0 ||
    Boolean(careerAutosave) ||
    ach.length > 0;

  return {
    completedIds,
    hasAnyLegacyProgress
  };
};
