export const STORY_TUTORIAL_GRADUATION_QUOTE =
  'Gratulálok, kolléga! Hivatalosan is lepecsételtük a vezetői alkalmasságát — példányonként három aláírással, kék golyóstollal. Az 1-es ablaknál már bizonyított, a képzésen is átment: most átadom a saját Kormányablaka kulcsait — indulhat a Hivatalvezetői Karrier!';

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
    rankTitle: 'Ügyintéző gyakornok',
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
    chapterTag: '3. fejezet',
    title: 'Hivatalvezetői Karrier',
    shortTitle: 'Karrier',
    rankTitle: 'Hivatalvezető',
    cutsceneVariant: 'transition_chapter_3',
    icon: 'fa-briefcase',
    accent: 'blue',
    badgeLabel: 'Fő játékmód',
    storyLine: 'Kineveznek hivatalvezetőnek: a saját Kormányablakod élén két kis ablakból kell felépítened az ország legelismertebb Mintahivatalát.',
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
    rankTitle: 'Válságmenedzser',
    cutsceneVariant: 'transition_chapter_4',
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
    rankTitle: 'Országos Legenda',
    cutsceneVariant: 'transition_epilogue',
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
  if (doneSet.has('epilogue')) {
    return { title: 'Országos Legenda', chapterTag: '6/6', level: 6 };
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
      'Nincs idő habozni: azonnal megkapod a nyakba akasztót, és kezdődik a délelőtti műszak a saját Kormányablakodban!'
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
      'Mielőtt azonban a saját Kormányablakod teljes kulcscsomóját és költségvetését a kezedbe adnánk, be kell ülnöd két gyakorlati napra az Oktatási Központba.',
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
    headline: 'Megszerezted az Oklevelet — kapsz saját kulcsot a fénymásolóhoz!',
    paragraphs: [
      'Hivatalos jegyzőkönyv szerint hibátlanul megkülönböztetted a sürgős ügyfelet a „csak egy gyors kérdésem van” típusú időutazótól, és még a KEK KH szervert is megkímélted a pánikszerű újraindításoktól.',
      'A névre szóló Hivatalvezetői Okleveledet rögzítettük a Díszteremben — két példányban, biztonsági okokból egy harmadikat pedig elrejtettünk a nagy pecsétnyomó alá.',
      'Ezen okirat erejénél fogva kinevezünk a saját Kormányablakod élére. Mostantól egyszerre használhatod a pult-rutinodat és a vezetői ösztöndíjadat!'
    ],
    bonusUnlockedText: 'Összesített bónusz a 3. fejezetben (Karrier): +75 000 Ft kezdőtőke (+50 000 Ft rutin + +25 000 Ft ösztöndíj) és +3% kezdő elégedettség!',
    nextMode: 'normal',
    nextCtaLabel: '3. fejezet indítása: Hivatalvezetői Karrier →',
    cutsceneVariant: 'transition_chapter_2'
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
    nextCtaLabel: '4. fejezet indítása: Válságstáb →',
    cutsceneVariant: 'transition_chapter_3'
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
    nextCtaLabel: 'Végső fejezet indítása: Országos Legenda →',
    cutsceneVariant: 'transition_chapter_4'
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
      'Egy összegyűrt helyszíni sorszámmal kezdted a váróterem sarkában, és mára végigjártad a teljes hivatali ranglétrát: pultszolgálat, Dr. Pecséthy Béla vezetőképzője, karrier, válságkezelő küldetések és korlátlan Szabadjáték.',
      'A nevedet három példányban, aranytintával és kék pecséttel rögzítettük a Díszteremben. A várótermi székek sosem voltak ilyen rendezettek — és a kávé sem volt még ilyen forró.',
      'Bármikor visszatérhetsz új rekordokért, vagy a Történet módban újraindíthatod a teljes sztorit!'
    ],
    bonusUnlockedText: 'Teljes Történet mód (6/6) legendás pecsét rögzítve a profilodban.',
    nextMode: null,
    nextCtaLabel: 'Történet mód áttekintése',
    cutsceneVariant: 'transition_epilogue'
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
        tag: '3 / 4 • KARRIER & VÁLSÁGSTÁB',
        headline: 'Mostantól te vezeted a hivatalt.',
        caption: 'Bővíts ügyköröket, élj túl hőhullámot, csődszéli reggelt és élő közvetítést is!'
      },
      {
        id: 'grand_finale',
        durationMs: 4000,
        tag: '4 / 4 • ORSZÁGOS LEGENDA',
        headline: 'A sorszámtól a Főigazgatói Arany Oklevélig.',
        caption: 'Hat összefüggő fejezet, egy saját Kormányablak — minden állomás valódi bónuszt nyit meg!'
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
        caption: 'Köszöntsd a következő sorszámot — kezdődik az 1. fejezet!'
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
        caption: 'A Főtanácsos szerint mielőtt saját kulcscsomót kapsz, két nap alatt elsajátítod a vezetés művészetét.'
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
    subtitle: 'Sikeres vizsga • saját kulcscsomó',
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
        tag: '2 / 3 • A KULCSCSOMÓ',
        headline: 'Átveheted a saját Kormányablakod irányítását!',
        caption: 'Összesen +75 000 Ft kezdőtőke és +3% elégedettség vár az első munkanapon.'
      },
      {
        id: 'manager_chair',
        durationMs: 3600,
        tag: '3 / 3 • 3. FEJEZET: KARRIER',
        headline: 'Építsd fel az ország Mintahivatalát!',
        caption: 'Két kis ablakból egészen a Főigazgatói Fináléig — rajtad a sor!'
      }
    ]
  },
  transition_chapter_3: {
    id: 'transition_chapter_3',
    badge: 'ÁTVEZETŐ JELENET • 3. FEJEZET → 4. FEJEZET',
    title: 'Hív a Válságstáb!',
    subtitle: 'A legforróbb hivatalok várnak rád',
    ctaLabel: 'Tovább a válságstáb felkéréséhez →',
    scenes: [
      {
        id: 'gold_fame',
        durationMs: 3600,
        tag: '1 / 3 • ORSZÁGOS HÍRNÉV',
        headline: 'Megszerezted az Arany Díszoklevelet!',
        caption: 'Minden minisztériumi folyosón arról suttognak, hogy képes vagy káoszból Mintahivatalt csinálni.'
      },
      {
        id: 'crisis_phone',
        durationMs: 3600,
        tag: '2 / 3 • VÖRÖS FORRÓDRÓT',
        headline: 'Csőd, 40°C hőség, influenza és élő adás!',
        caption: 'Négy különleges bevetésre riasztott a Rendkívüli Közigazgatási Bevetési Osztály.'
      },
      {
        id: 'crisis_briefcase',
        durationMs: 3600,
        tag: '3 / 3 • VÁLSÁGBEVETÉS',
        headline: 'Pótbélyegző bepakolva, +10 000 Ft tartalék utalva.',
        caption: 'Legalább 1 sikeres küldetéssel kiérdemled az Országos Legenda státuszt!'
      }
    ]
  },
  transition_chapter_4: {
    id: 'transition_chapter_4',
    badge: 'ÁTVEZETŐ JELENET • 4. FEJEZET → VÉGSŐ FEJEZET',
    title: 'Országos Legenda Státusz',
    subtitle: 'Megnyílt a korlátlan Szabadjáték',
    ctaLabel: 'Tovább az Országos Legenda emléklaphoz →',
    scenes: [
      {
        id: 'crisis_cleared',
        durationMs: 3600,
        tag: '1 / 3 • TŰZOLTÁS KÉSZ',
        headline: 'A legkeményebb válságot is túlélted!',
        caption: 'A vörös riasztások sorra zöldre váltottak — tapsvihar a váróteremben.'
      },
      {
        id: 'legend_mandate',
        durationMs: 3600,
        tag: '2 / 3 • VÉGTELEN MANDÁTUM',
        headline: 'Korlátlan költségvetés és automata kávégép!',
        caption: '100%-os elégedettséggel, minden ügykörrel és K-9xx rendszerrel kísérletezhetsz.'
      },
      {
        id: 'grand_finale',
        durationMs: 3600,
        tag: '3 / 3 • VÉGSŐ FEJEZET',
        headline: 'Építsd meg álmaid szuperhivatalát!',
        caption: 'Lépj be Országos Legendaként — nincs több költségvetési korlát.'
      }
    ]
  },
  transition_epilogue: {
    id: 'transition_epilogue',
    badge: 'ZÁRÓ JELENET • 6 / 6 TELJESÍTVE',
    title: 'A Sorszámtól a Legendáig',
    subtitle: 'Teljes történet mód teljesítve',
    ctaLabel: 'Tovább a 6/6 záróokirathoz →',
    scenes: [
      {
        id: 'waiting_room',
        durationMs: 3600,
        tag: '1 / 3 • A KEZDETEK',
        headline: 'Emlékszel még a 042-es sorszámra?',
        caption: 'Egy műanyag széken ültél a váróban, és csak egy lakcímkártyát akartál.'
      },
      {
        id: 'manager_chair',
        durationMs: 3600,
        tag: '2 / 3 • A RANGLÉTRA',
        headline: 'Pult, képzés, kinevezés, válságstáb.',
        caption: 'Minden állomáson bizonyítottál — Dr. Pecséthy Béla könnyekig büszke rád.'
      },
      {
        id: 'grand_finale',
        durationMs: 3600,
        tag: '3 / 3 • 6 / 6 LEGENDA',
        headline: 'Neved aranytintával került az archívumba!',
        caption: 'Köszönjük a szolgálatot, Országos Legenda!'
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
  const challengeStartMoneyBonus = doneSet.has('chapter_3') ? 10000 : 0;
  const challengeStartRepBonus = doneSet.has('chapter_3') ? 3 : 0;
  const sandboxFullRep = doneSet.has('chapter_4');
  const sandboxAutoCoffee = doneSet.has('chapter_4');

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
  if (doneSet.has('chapter_3')) {
    activeLabelsByMode.challenge.push('+10 000 Ft vésztartalék (3. fejezet)');
    activeLabelsByMode.challenge.push('+3% elégedettség (3. fejezet)');
  }
  if (doneSet.has('chapter_4')) {
    activeLabelsByMode.sandbox.push('100% kezdő elégedettség (4. fejezet)');
    activeLabelsByMode.sandbox.push('Ingyenes automata kávégép (4. fejezet)');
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
