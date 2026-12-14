export const CATEGORIES = [
  {
    id: 1,
    name: 'OKMÁNYOK',
    code: 'OKM',
    rangeStart: 100,
    rangeEnd: 199,
    defaultUnlocked: true,
    unlockDay: 1,
    unlockCost: 0,
    authorityName: 'Alapfokú Okmányirodai Hatáskör',
    feeNote: 'Alapértelmezett okmánykiadási illetékek (1 000–4 200 Ft)',
    roiNote: 'Alapfelszereltség: megbízható induló forgalom, az államigazgatási alapellátás gerince.',
    cases: [
      { name: 'Személyazonosító igazolvány igénylése', minTime: 280, maxTime: 550, baseReward: 2600 },
      { name: 'Útlevél igénylése (normál eljárás)', minTime: 320, maxTime: 650, baseReward: 3200 },
      { name: 'Útlevél pótlása (elveszett vagy lopott)', minTime: 380, maxTime: 750, baseReward: 4200 },
      { name: 'Vezetői engedély első kiállítása', minTime: 280, maxTime: 480, baseReward: 2700 },
      { name: 'Vezetői engedély hosszabbítása', minTime: 220, maxTime: 420, baseReward: 2200 },
      { name: 'Ideiglenes személyi igazolvány kiállítása', minTime: 150, maxTime: 280, baseReward: 1600 },
      { name: 'Elkészült okmány személyes átvétele', minTime: 60, maxTime: 140, baseReward: 1000 }
    ]
  },
  {
    id: 2,
    name: 'TULAJDON, LAKCÍM',
    code: 'LAK',
    rangeStart: 200,
    rangeEnd: 299,
    defaultUnlocked: false,
    unlockDay: 1,
    unlockCost: 35000,
    authorityName: 'Népesség- és Ingatlan-nyilvántartási Hatáskör',
    feeNote: 'Magasabb tulajdoni lap és kényszerkijelentési illetékek (akár 6 200 Ft)',
    roiNote: 'Várható növekedés: +20–35% átlagos ügyirat-bevétel; kb. 12–15 ügy alatt megtérül.',
    cases: [
      { name: 'Lakcímbejelentési eljárás (új lakóhely)', minTime: 200, maxTime: 460, baseReward: 1900 },
      { name: 'Tartózkodási hely létesítése / megújítása', minTime: 180, maxTime: 400, baseReward: 1600 },
      { name: 'Lakcímkártya pótlása (elveszett, sérült)', minTime: 150, maxTime: 320, baseReward: 2100 },
      { name: 'Kényszerkijelentési eljárás indítása', minTime: 650, maxTime: 1400, baseReward: 6200 },
      { name: 'Tulajdoni lap hiteles másolat lekérése', minTime: 200, maxTime: 480, baseReward: 3000 },
      { name: 'Szállásadói nyilatkozat rögzítése', minTime: 210, maxTime: 450, baseReward: 2000 }
    ]
  },
  {
    id: 3,
    name: 'GÉPJÁRMŰ ÜGYINTÉZÉS',
    code: 'GEP',
    rangeStart: 300,
    rangeEnd: 399,
    defaultUnlocked: false,
    unlockDay: 7,
    unlockCost: 85000,
    authorityName: 'Közlekedésigazgatási és Átírási Hatáskör',
    feeNote: 'Kiemelt gépjármű-átírási és forgalomba helyezési illetékek (akár 6 200 Ft)',
    roiNote: 'Várható növekedés: +50–70% kiemelt átírási bevétel; hosszabb eljárások, de 2–3 műszak alatt megtérül.',
    cases: [
      { name: 'Használt gépjármű átírás (tulajdonosváltás)', minTime: 650, maxTime: 1500, baseReward: 6200 },
      { name: 'Új gépjármű első forgalomba helyezése', minTime: 550, maxTime: 1300, baseReward: 5400 },
      { name: 'Forgalmi engedély vagy törzskönyv pótlása', minTime: 280, maxTime: 620, baseReward: 3400 },
      { name: 'Gépjármű ideiglenes kivonása a forgalomból', minTime: 180, maxTime: 420, baseReward: 2200 },
      { name: 'Megrongálódott rendszámtábla utángyártása', minTime: 240, maxTime: 520, baseReward: 3600 },
      { name: 'JSZP jármű előéleti adatszolgáltatás', minTime: 160, maxTime: 340, baseReward: 1800 }
    ]
  },
  {
    id: 4,
    name: 'CSALÁD, JUTTATÁS',
    code: 'CSA',
    rangeStart: 400,
    rangeEnd: 499,
    defaultUnlocked: false,
    unlockDay: 3,
    unlockCost: 52000,
    authorityName: 'Családtámogatási és Szociális Hatáskör',
    feeNote: 'Állami támogatási és ellátási kérelmek (2 500–3 300 Ft)',
    roiNote: 'Várható növekedés: +25–35% stabil illetékbevétel + a közigazgatási szinergia-index kedvező elmozdulása.',
    cases: [
      { name: 'Családi pótlék és GYES megállapítási kérelem', minTime: 380, maxTime: 820, baseReward: 3300 },
      { name: 'Anyasági támogatás igénylése', minTime: 280, maxTime: 600, baseReward: 2600 },
      { name: 'Iskolakezdési támogatás egyedülálló szülőknek', minTime: 300, maxTime: 650, baseReward: 2900 },
      { name: 'Közgyógyellátási igazolvány igénylése', minTime: 320, maxTime: 720, baseReward: 2500 },
      { name: 'Babakötvény és Életkezdési letéti számla', minTime: 260, maxTime: 550, baseReward: 2600 }
    ]
  },
  {
    id: 5,
    name: 'VÁLLALKOZÁS, PÉNZÜGY',
    code: 'VAL',
    rangeStart: 500,
    rangeEnd: 599,
    defaultUnlocked: false,
    unlockDay: 5,
    unlockCost: 68000,
    authorityName: 'Adó- és Vállalkozás-nyilvántartási Hatáskör',
    feeNote: 'Cégkapus és vállalkozói eljárások (akár 4 600 Ft)',
    roiNote: 'Várható növekedés: +35–45% átlagos díjtétel; a cégkapus eljárások 2–3 műszak alatt behozzák az árat.',
    cases: [
      { name: 'Egyéni vállalkozás indítása / szüneteltetése', minTime: 350, maxTime: 850, baseReward: 4200 },
      { name: 'NAV Ügyfélportál adóigazolás és nullás igazolás', minTime: 220, maxTime: 500, baseReward: 2600 },
      { name: 'Adókártya pótlása (adóazonosító jel)', minTime: 150, maxTime: 360, baseReward: 2000 },
      { name: 'Őstermelői igazolvány érvényesítése', minTime: 350, maxTime: 780, baseReward: 3400 },
      { name: 'Cégkapu regisztráció és képviselet rögzítése', minTime: 450, maxTime: 950, baseReward: 4600 }
    ]
  },
  {
    id: 6,
    name: 'OKTATÁS, KUTATÁS',
    code: 'OKT',
    rangeStart: 600,
    rangeEnd: 699,
    defaultUnlocked: false,
    unlockDay: 9,
    unlockCost: 95000,
    authorityName: 'Felsőoktatási és Honosítási Hatáskör',
    feeNote: 'Külföldi diploma honosítási csúcsilleték (akár 7 500 Ft)',
    roiNote: 'Várható növekedés: akár 7 500 Ft csúcsilleték/ügy + stratégiai minisztériumi elismerő oklevél (nem beváltható).',
    cases: [
      { name: 'NEK adatlap felvétele diákigazolványhoz', minTime: 120, maxTime: 260, baseReward: 1600 },
      { name: 'Ideiglenes diákigazolvány igazolás kiadása', minTime: 100, maxTime: 220, baseReward: 1200 },
      { name: 'Külföldi bizonyítvány és diploma honosítása', minTime: 750, maxTime: 1800, baseReward: 7500 },
      { name: 'Diákhitel szerződés hitelesítése', minTime: 260, maxTime: 580, baseReward: 2600 }
    ]
  },
  {
    id: 7,
    name: 'KÖZIGAZGATÁS, E-ÜGYINTÉZÉS',
    code: 'KOZ',
    rangeStart: 700,
    rangeEnd: 799,
    defaultUnlocked: false,
    unlockDay: 1,
    unlockCost: 42000,
    authorityName: 'Digitális Állampolgársági és Ügyfélkapu Hatáskör',
    feeNote: 'Gyors e-ügyintézési és DÁP eljárások (1 600–2 800 Ft)',
    roiNote: 'Várható növekedés: +15–25% gyorsabb átfutású forgalom; a DÁP-regisztrációk emelik a digitális érettségi mutatót.',
    cases: [
      { name: 'Ügyfélkapu+ és DÁP mobilalkalmazás regisztráció', minTime: 160, maxTime: 380, baseReward: 2400 },
      { name: 'Ügyfélkapu elfelejtett jelszó visszaállítása', minTime: 110, maxTime: 260, baseReward: 1600 },
      { name: 'EESZT lakossági hozzáférés és TB-igazolás', minTime: 240, maxTime: 540, baseReward: 2800 },
      { name: 'EPAPÍR beadvány hitelesítése és továbbítása', minTime: 200, maxTime: 480, baseReward: 2300 },
      { name: 'Hatósági erkölcsi bizonyítvány igénylése', minTime: 180, maxTime: 400, baseReward: 2100 }
    ]
  }
];

export const ALL_CATEGORY_IDS = CATEGORIES.map(c => c.id);

export const SPECIAL_CASES = [
  {
    id: 'apostille',
    code: 'KÜL-APO',
    shortName: 'Apostille',
    unlockDay: 5,
    caseName: 'Nemzetközi Apostille felülhitelesítés és diplomáciai pecsét',
    categoryName: 'KÜLÖNLEGES HATÓSÁGI ELJÁRÁS',
    devName: 'Külügyi Apostille Szakrendszer és Aranyozott Pecsétnyomó',
    devCost: 75000,
    trainingName: 'Külügyi Felülhitelesítési Szakvizsga',
    trainingCost: 28000,
    roiNote: 'Eredmény: +9 500 Ft extra illeték és +2% elégedettség ügyenként (kb. 8 sikeres ügy alatt megtérül).',
    minTime: 420,
    maxTime: 780,
    baseReward: 3200,
    specialBonus: 9500,
    fallbackReward: 1200,
    icon: 'fa-stamp'
  },
  {
    id: 'honositas',
    code: 'KÜL-HON',
    shortName: 'Honosítás',
    unlockDay: 8,
    caseName: 'Egyszerűsített honosítási eskü és állampolgársági díszokirat',
    categoryName: 'KÜLÖNLEGES HATÓSÁGI ELJÁRÁS',
    devName: 'Állampolgársági Díszterem és Protokoll-modul',
    devCost: 90000,
    trainingName: 'Protokoll- és Honosítási Ügyintézői Képzés',
    trainingCost: 34000,
    roiNote: 'Eredmény: +11 500 Ft kiemelt díj és +2% elégedettség; a díszterem akusztikája igazoltan emeli a közszolgálati morált.',
    minTime: 480,
    maxTime: 860,
    baseReward: 3800,
    specialBonus: 11500,
    fallbackReward: 1400,
    icon: 'fa-scroll'
  },
  {
    id: 'leveltar',
    code: 'KÜL-MAT',
    shortName: 'Levéltár',
    unlockDay: 10,
    caseName: '1920 előtti anyakönyvi iratpótlás és mikrofilm-kutatás',
    categoryName: 'KÜLÖNLEGES HATÓSÁGI ELJÁRÁS',
    devName: 'Levéltári Mikrofilm-olvasó és Központi Iktatóhíd',
    devCost: 110000,
    trainingName: 'Levéltári Paleográfiai és Iktatási Szakképesítés',
    trainingCost: 38000,
    roiNote: 'Eredmény: +13 500 Ft csúcsilleték és +2% elégedettség; a mikrofilm-olvasó zúgása megfelel az MSZ-9901 szabványnak.',
    minTime: 520,
    maxTime: 920,
    baseReward: 4200,
    specialBonus: 13500,
    fallbackReward: 1500,
    icon: 'fa-landmark'
  }
];
