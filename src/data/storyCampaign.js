export const STORY_TUTORIAL_GRADUATION_QUOTE =
  'Gratulálok, kolléga! Hivatalosan is lepecsételtük a képzettségét — példányonként három aláírással, kék golyóstollal. Mielőtt egy egész hivatalt rábíznánk, jöhet az igazi tűzkeresztség: az 1-es ablak ügyintézői széke már várja!';

export const STORY_CHAPTERS = [
  {
    id: 'prologue',
    mode: 'customer',
    chapterTag: 'Prológus',
    title: 'Állampolgári Vizit',
    shortTitle: 'Állampolgár',
    icon: 'fa-ticket',
    accent: 'sky',
    badgeLabel: 'Látogatói élmény',
    storyLine: 'Átlagos ügyfélként ülsz a műanyag széken a váróban, és egyszer csak kiszúrsz egy megüresedett ablakos állást a faliújságon.',
    modeDesc: 'Foglalj E-Időpontot, húzz sorszámot a Kioszkban, vigyél végig többablakos ügyintézési láncokat és értékeld a kiszolgálást.',
    goalLine: 'Teljesíts legalább 1 ügyintézést és add le az értékelésed a terminálon.',
    bonusShort: '+5% hírnév & +3 000 Ft jutalék Ügyintézőiben',
    bonusDetail: 'Állampolgári tapasztalat: az Ügyintézői Szolgálat +5% kezdő hírnévvel és +3 000 Ft hűségjutalékkal indul.',
    nextChapterId: 'chapter_1'
  },
  {
    id: 'chapter_1',
    mode: 'tutorial',
    chapterTag: '1. fejezet',
    title: 'Oktatási Központ (Betanulás)',
    shortTitle: 'Betanulás',
    icon: 'fa-graduation-cap',
    accent: 'emerald',
    badgeLabel: 'Alapképzés',
    storyLine: 'Dr. Pecséthy Béla keze alatt elsajátítod a pecsételés, a kávéfőzés és a válságkezelés szent művészetét.',
    modeDesc: 'Interaktív gyakorlati képzés lépésről lépésre — a végén névre szóló Hivatalvezetői Oklevelet kapsz.',
    goalLine: 'Végezd el mindkét gyakorlati napot Dr. Pecséthy Bélával és szerezd meg az oklevelet.',
    bonusShort: 'Oklevél + +25 000 Ft kezdőtőke Karrierben',
    bonusDetail: 'Oktatási ösztöndíj: megmarad a Hivatalvezetői Okleveled, és a Karrier mód +25 000 Ft kezdőtőkével indul.',
    nextChapterId: 'chapter_2'
  },
  {
    id: 'chapter_2',
    mode: 'clerk',
    chapterTag: '2. fejezet',
    title: 'Ügyintézői Szolgálat',
    shortTitle: 'Ügyintéző',
    icon: 'fa-stamp',
    accent: 'indigo',
    badgeLabel: 'Pult mögött',
    storyLine: 'Az 1-es ablak mögött kell bizonyítanod egy műszakon át a lejárt személyik, pecsétek és hangos ügyfelek tüzében.',
    modeDesc: '08:00–12:00-s szolgálat az 1. ablaknál: valósághű okmányok ellenőrzése, hiánypótlás, bélyegzés és termoszkávé.',
    goalLine: 'Szolgálj ki legalább 3 ügyfelet az 1-es ablaknál (vagy vidd végig a 12:00-s műszakot).',
    bonusShort: '+50 000 Ft tőke & +3% elégedettség Karrierben',
    bonusDetail: 'Pult-rutin: a Hivatalvezetői Karrier további +50 000 Ft kezdőtőkével és +3% kezdő elégedettséggel indul.',
    nextChapterId: 'chapter_3'
  },
  {
    id: 'chapter_3',
    mode: 'normal',
    chapterTag: '3. fejezet',
    title: 'Hivatalvezetői Karrier',
    shortTitle: 'Karrier',
    icon: 'fa-briefcase',
    accent: 'blue',
    badgeLabel: 'Fő játékmód',
    storyLine: 'Kineveznek hivatalvezetőnek: két kis ablakból kell felépítened az ország legelismertebb Mintahivatalát.',
    modeDesc: 'Teljes költségvetési és személyzeti gazdálkodás, heti értékelések, vezetői dilemmák, csapat-események és a Főigazgatói Finálé.',
    goalLine: 'Érd el a Főigazgatói Finálét (Országos Mintahivatal rang) Karrier módban.',
    bonusShort: '+10 000 Ft tartalék & +3% elégedettség Küldetésekben',
    bonusDetail: 'Vezetői tartalék: minden Küldetés +10 000 Ft vésztartalékkal és +3% kezdő elégedettséggel indul.',
    nextChapterId: 'chapter_4'
  },
  {
    id: 'chapter_4',
    mode: 'challenge',
    chapterTag: '4. fejezet',
    title: 'Küldetések (Különleges Bevetések)',
    shortTitle: 'Küldetések',
    icon: 'fa-trophy',
    accent: 'amber',
    badgeLabel: 'Válságstáb',
    storyLine: 'A minisztérium az ország legforróbb hivatalaiba küld tűzoltásra: csőd szélén, hőhullám, influenza és élő közvetítés.',
    modeDesc: '4 előre beállított válsághelyzet célkitűzésekkel és exkluzív kitüntetéssel (köztük az Élőben a hivatal).',
    goalLine: 'Teljesíts sikeresen legalább 1 különleges küldetést a négy közül.',
    bonusShort: '100% elégedettség & ingyen kávégép Szabadjátékban',
    bonusDetail: 'Válságkezelő legenda: a Szabadjáték 100% elégedettséggel és automatikus kávégéppel nyílik meg.',
    nextChapterId: 'epilogue'
  },
  {
    id: 'epilogue',
    mode: 'sandbox',
    chapterTag: 'Végső fejezet',
    title: 'Szabadjáték (Országos Legenda)',
    shortTitle: 'Szabadjáték',
    icon: 'fa-crown',
    accent: 'violet',
    badgeLabel: 'Jutalom mód',
    storyLine: 'Országos legendaként tiéd a korlátlan költségvetés és minden hatáskör — kísérletezz következmények nélkül!',
    modeDesc: 'Végtelen tőke, azonnal feloldott ügykörök és K-9xx rendszerek, szabadon állítható forgalmi hullámok.',
    goalLine: 'Lépj be Országos Legendaként a korlátlan Szabadjátékba.',
    bonusShort: 'Teljes Történet mód (6/6) legendás pecsét',
    bonusDetail: 'Elérted a hivatali nirvánát: mind a 6 fejezet kipipálva a Sorszámtól egészen a Főigazgatói legendáig.',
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
    headline: 'Gratulálunk, túlélted a várótermet — és azonnal állást ajánlanak!',
    paragraphs: [
      'Miközben leadtad az értékelést, az egyik ügyintéző mélyet sóhajtott, letette a piros bélyegzőt, és közölte, hogy elmegy „méhésznek vagy digitális nomádnak”.',
      'A folyosói faliújságon frissen kifüggesztett, még ragasztószagú cetli szerint sürgősen keresnek valakit, aki már látott sorszámhúzót belülről is — és nem retten meg egy enyhén nyikorgó forgószéktől.',
      'Következő állomás: az Oktatási Központ gyorstalpalója, ahol Dr. Pecséthy Béla három órában összefoglalja, amit harminckét évig gyakorolt.'
    ],
    bonusUnlockedText: 'Aktív bónusz Ügyintézői Szolgálatban: +5% kezdő hírnév és +3 000 Ft hűségjutalék.',
    nextMode: 'tutorial',
    nextCtaLabel: '1. fejezet indítása: Betanulás →',
    hasVideoPreview: true
  },
  chapter_1: {
    chapterId: 'chapter_1',
    docType: 'OKTATÁSI KÖZPONT • BELSŐ ÉRTESÍTŐ',
    registryCode: 'OK-2026/104-PECSÉT',
    stampText: 'VIZSGA: KIVÁLÓ',
    stampColor: 'text-emerald-800 border-emerald-700 bg-emerald-50',
    accentBar: 'border-t-emerald-600',
    headerBg: 'bg-emerald-800',
    sender: 'Dr. Pecséthy Béla • Főtanácsos, Oktatási Központ',
    headline: 'A képzést sikeresen abszolváltad — a kávégép is túlélte!',
    paragraphs: [
      'Hivatalos jegyzőkönyv szerint hibátlanul megkülönböztetted a sürgős ügyfelet a „csak egy gyors kérdésem van” típusú időutazótól, és még a KEK KH szervert is megkímélted a pánikszerű újraindításoktól.',
      'A névre szóló Hivatalvezetői Okleveledet rögzítettük a Díszteremben — két példányban, biztonsági okokból egy harmadikat pedig elrejtettünk a nagy pecsétnyomó alá.',
      'Mielőtt egy egész Kormányablak kulcsát rábíznánk, jöhet az igazi tűzkeresztség: az 1-es ablak ügyintézői széke már bekapcsolva vár!'
    ],
    bonusUnlockedText: 'Aktív jutalom: Hivatalvezetői Oklevél feloldva + +25 000 Ft kezdőtőke a Karrier módban.',
    nextMode: 'clerk',
    nextCtaLabel: '2. fejezet indítása: Ügyintéző →',
    hasVideoPreview: false
  },
  chapter_2: {
    chapterId: 'chapter_2',
    docType: 'MINISZTÉRIUMI KINEVEZÉSI OKIRAT',
    registryCode: 'KIM-2026/408-KIN',
    stampText: 'KINEVEZVE',
    stampColor: 'text-indigo-800 border-indigo-700 bg-indigo-50',
    accentBar: 'border-t-mo-blue',
    headerBg: 'bg-mo-blue',
    sender: 'Közigazgatási Személyzeti Főigazgatóság',
    headline: 'A pult hőséből hivatalvezető lesz — kapsz saját kulcsot a fénymásolóhoz!',
    paragraphs: [
      'Minden lejárt személyin átrágtad magad, nem borítottad fel a sorszámhívó monitort, és a termoszkávét is stratégiai tartalékként kezelted. Ilyen önfegyelemre még a háromszoros aláírású iktatókönyvek is felkapták a fejüket.',
      'Ezen okirat erejénél fogva kinevezünk egy teljes Kormányablak élére. Mostantól nemcsak a bélyegzőért felelsz, hanem a költségvetésért, a műszakbeosztásért és a hétfő reggeli rohamok túléléséért is.',
      'Ne feledd: az üres ablaknál gyűlő sor gyorsabban terjed, mint a hír a jó kávéról.'
    ],
    bonusUnlockedText: 'Aktív bónusz Karrierben: +50 000 Ft kezdőtőke és +3% kezdő elégedettség.',
    nextMode: 'normal',
    nextCtaLabel: '3. fejezet indítása: Karrier →',
    hasVideoPreview: false
  },
  chapter_3: {
    chapterId: 'chapter_3',
    docType: 'TITKOSÍTOTT MINISZTÉRIUMI FELKÉRÉS • VÁLSÁGSTÁB',
    registryCode: 'KIM-VÁLSÁG-2026/911',
    stampText: 'KÜLÖNLEGES BEVETÉS',
    stampColor: 'text-amber-900 border-amber-700 bg-amber-50',
    accentBar: 'border-t-amber-600',
    headerBg: 'bg-amber-800',
    sender: 'Rendkívüli Közigazgatási Bevetési Osztály',
    headline: 'Az Arany Díszoklevél után nincs nyugdíj — hív a válságstáb!',
    paragraphs: [
      'Híre ment az országban, hogy képes vagy pozitív egyenleggel és ép idegrendszerrel zárni egy péntek délutánt. Ez a minisztériumi folyosókon már-már legendaszámba megy.',
      'Négy rendkívül kényes hivatal vár rád: csőd szélén billegő járás, 40 fokos kánikula klíma nélkül, influenzaszezon fél létszámmal, és egy olyan nap, amikor élő közvetítés kamerái szegeződnek a pultra.',
      'Csomagold be a pótbélyegzőt — ezúttal vészhelyzeti tartalékot is utaltunk mellé!'
    ],
    bonusUnlockedText: 'Aktív bónusz Küldetésekben: +10 000 Ft vésztartalék és +3% kezdő elégedettség minden bevetésen.',
    nextMode: 'challenge',
    nextCtaLabel: '4. fejezet indítása: Küldetések →',
    hasVideoPreview: false
  },
  chapter_4: {
    chapterId: 'chapter_4',
    docType: 'ORSZÁGOS KÖZIGAZGATÁSI EMLÉKLAP',
    registryCode: 'KA-LEG-2026/MAX',
    stampText: 'ORSZÁGOS LEGENDA',
    stampColor: 'text-purple-900 border-purple-700 bg-purple-50',
    accentBar: 'border-t-purple-700',
    headerBg: 'bg-slate-900',
    sender: 'A Kormányablakok Országos Tanácsa',
    headline: 'Különleges bevetés teljesítve — feloldódott a VIP Szabadjáték!',
    paragraphs: [
      'Akár a kánikulában tartottad meg a mosolyt, akár a mínuszos kasszából varázsoltál zöld számokat, egy dolog biztos: a hazai bürokrácia megtalálta a nagymesterét.',
      'Hálánk jeléül megnyitjuk számodra a Szabadjáték (Rendkívüli Hatáskör) végső fejezetét: korlátlan tőke, azonnal elérhető összes ügykör és K-9xx rendszer, ráadásul 100%-os elégedettséggel és ingyen automata kávégéppel!',
      'Tedd próbára a határokat, indíts buszrohamot, és építsd meg álmaid szuperhivatalát.'
    ],
    bonusUnlockedText: 'Aktív jutalom Szabadjátékban: 100% kezdő elégedettség és ingyenes automata kávégép.',
    nextMode: 'sandbox',
    nextCtaLabel: 'Végső fejezet indítása: Szabadjáték →',
    hasVideoPreview: false
  },
  epilogue: {
    chapterId: 'epilogue',
    docType: 'ORSZÁGOS LEGENDA • TÖRTÉNET MÓD TELJESÍTVE',
    registryCode: 'KA-FIN-2026/6-6',
    stampText: '6/6 TELJESÍTVE',
    stampColor: 'text-emerald-900 border-amber-500 bg-amber-50',
    accentBar: 'border-t-amber-500',
    headerBg: 'bg-mo-blue-dark',
    sender: 'Országos Főigazgatói Archívum',
    headline: 'A sorszámtól egészen a legendás Főigazgatói székig jutottál!',
    paragraphs: [
      'Egy összegyűrt helyszíni sorszámmal kezdted a váróterem sarkában, és mára végigjártad a teljes hivatali ranglétrát: betanulás, pultszolgálat, karrier, válságkezelő küldetések és korlátlan Szabadjáték.',
      'A nevedet három példányban, aranytintával és kék pecséttel rögzítettük a Díszteremben. A várótermi székek sosem voltak ilyen rendezettek — és a kávé sem volt még ilyen forró.',
      'Bármikor visszatérhetsz új rekordokért, vagy a Történet módban újraindíthatod a teljes sztorit!'
    ],
    bonusUnlockedText: 'Teljes Történet mód (6/6) legendás pecsét rögzítve a profilodban.',
    nextMode: null,
    nextCtaLabel: 'Vissza a Történet módba',
    hasVideoPreview: false
  }
};

export const STORY_INTRO_SCRIPTS = {
  opening: {
    id: 'opening',
    badge: 'TÖRTÉNET MÓD • BEVEZETŐ KISFILM',
    title: 'A Sorszámtól a Főigazgatóig',
    subtitle: 'Hat fejezetnyi magyar hivatali eposz',
    ctaLabel: 'Induljon a Prológus →',
    scenes: [
      {
        id: 'waiting_room',
        durationMs: 4500,
        tag: '1 / 4 • PROLÓGUS',
        headline: 'Minden nagy út egy sorszámmal kezdődik.',
        caption: 'Hétfő reggel 8:02. Csak egy gyors lakcímkártyáért jöttél — aztán megüresedett egy ablak.'
      },
      {
        id: 'desk_side',
        durationMs: 4500,
        tag: '2 / 4 • KÉPZÉS & PULT',
        headline: 'Kávé, pecsét, éles szem a lejárt okmányokra.',
        caption: 'Dr. Pecséthy Bélával megtanulod a fogásokat, az 1-es ablak mögött pedig élesben is bizonyítasz.'
      },
      {
        id: 'manager_chair',
        durationMs: 4500,
        tag: '3 / 4 • KARRIER & KÜLDETÉSEK',
        headline: 'Mostantól te vezeted a hivatalt.',
        caption: 'Bővíts ügyköröket, élj túl hőhullámot, csődszéli reggelt és élő közvetítést is!'
      },
      {
        id: 'grand_finale',
        durationMs: 4500,
        tag: '4 / 4 • LEGENDA',
        headline: 'A sorszámtól a Főigazgatói Arany Oklevélig.',
        caption: 'Lépésről lépésre, egyik fejezetből a másikba — minden teljesítés valódi bónuszt nyit meg!'
      }
    ]
  },
  prologue_to_career: {
    id: 'prologue_to_career',
    badge: 'ÁTVEZETŐ KISFILM • PROLÓGUS → 1. FEJEZET',
    title: 'Ügyfélből Hivatalnok',
    subtitle: 'Rendkívüli faliújságos állásajánlat',
    ctaLabel: 'Tovább az 1. fejezetre →',
    scenes: [
      {
        id: 'board_notice',
        durationMs: 4000,
        tag: '1 / 3 • A FALIÚJSÁG',
        headline: '„Azonnal felvesszük! Feltétel: bírja a ding-dongot.”',
        caption: 'Az ablakos szék még meleg, a bélyegzőpárna frissen tintázva — rád esett a választás.'
      },
      {
        id: 'stamp_seal',
        durationMs: 4000,
        tag: '2 / 3 • HITELESÍTÉS',
        headline: 'Három példányban jóváhagyva.',
        caption: 'Először rövid betanulás Dr. Pecséthy Bélával, majd éles pultszolgálat és végül a vezetői iroda kulcsa.'
      },
      {
        id: 'behind_glass',
        durationMs: 4000,
        tag: '3 / 3 • IRÁNY A PULT!',
        headline: 'Mostantól te nyomod meg a hívógombot.',
        caption: 'Köszöntsd a 42-es sorszámot — új karriered hivatalosan is elindul!'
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
    (doneSet.has('chapter_1') ? 25000 : 0) +
    (doneSet.has('chapter_2') ? 50000 : 0);
  const careerStartRepBonus = doneSet.has('chapter_2') ? 3 : 0;
  const challengeStartMoneyBonus = doneSet.has('chapter_3') ? 10000 : 0;
  const challengeStartRepBonus = doneSet.has('chapter_3') ? 3 : 0;
  const sandboxFullRep = doneSet.has('chapter_4');
  const sandboxAutoCoffee = doneSet.has('chapter_4');

  const activeLabelsByMode = {
    customer: [],
    tutorial: [],
    clerk: [],
    normal: [],
    challenge: [],
    sandbox: []
  };

  if (doneSet.has('prologue')) {
    activeLabelsByMode.clerk.push('+5% kezdő hírnév (Prológus)');
    activeLabelsByMode.clerk.push('+3 000 Ft hűségjutalék (Prológus)');
  }
  if (doneSet.has('chapter_1')) {
    activeLabelsByMode.normal.push('+25 000 Ft ösztöndíj (Betanulás)');
  }
  if (doneSet.has('chapter_2')) {
    activeLabelsByMode.normal.push('+50 000 Ft pult-rutin tőke (Ügyintéző)');
    activeLabelsByMode.normal.push('+3% elégedettség (Ügyintéző)');
  }
  if (doneSet.has('chapter_3')) {
    activeLabelsByMode.challenge.push('+10 000 Ft vésztartalék (Karrier)');
    activeLabelsByMode.challenge.push('+3% elégedettség (Karrier)');
  }
  if (doneSet.has('chapter_4')) {
    activeLabelsByMode.sandbox.push('100% kezdő elégedettség (Küldetések)');
    activeLabelsByMode.sandbox.push('Ingyenes automata kávégép (Küldetések)');
  }

  return {
    clerkStartRepBonus,
    clerkStartCommissionBonus,
    careerStartMoneyBonus,
    careerStartRepBonus,
    challengeStartMoneyBonus,
    challengeStartRepBonus,
    sandboxFullRep,
    sandboxAutoCoffee,
    activeLabelsByMode
  };
};

export const detectLegacyCompletedChapters = (signals = {}) => {
  const {
    citizenPassport = null,
    managerDiploma = null,
    careerDiploma = null,
    clerkRecord = null,
    completedChallenges = [],
    unlockedAchievements = [],
    careerRecords = null,
    careerAutosave = null
  } = signals || {};

  const ach = Array.isArray(unlockedAchievements) ? unlockedAchievements : [];
  const chDone = Array.isArray(completedChallenges) ? completedChallenges : [];
  const completedIds = [];

  if (
    (citizenPassport?.totalVisits || 0) >= 1 ||
    Object.keys(citizenPassport?.stamps || {}).length >= 1 ||
    (citizenPassport?.ratingsGiven || 0) >= 1
  ) {
    completedIds.push('prologue');
  }
  if (Boolean(managerDiploma) || ach.includes('tutorial_graduate')) {
    completedIds.push('chapter_1');
  }
  if ((clerkRecord?.shiftsCompleted || 0) >= 1 || ach.includes('veteran_clerk')) {
    completedIds.push('chapter_2');
  }
  if (
    Boolean(careerDiploma) ||
    ach.includes('career_finale') ||
    (careerRecords?.campaignsCompleted || 0) >= 1
  ) {
    completedIds.push('chapter_3');
  }
  if (
    chDone.length >= 1 ||
    ach.includes('challenge_victor') ||
    ach.includes('pm_live_hero')
  ) {
    completedIds.push('chapter_4');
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
