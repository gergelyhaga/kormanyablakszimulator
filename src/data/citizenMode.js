export const CITIZEN_CASE_CHAINS = [
  {
    id: 'car_import',
    title: 'Külföldi gépjármű honosítása',
    desc: 'Illetékfizetés → Műszaki-törzskönyv iktatás → Magyar forgalmi átvétele',
    icon: 'fa-car-side',
    steps: [
      {
        categoryId: 5,
        stepTitle: '1. Illeték- és vagyonszerzési adó',
        subCaseName: 'Honosítási vám- és vagyonszerzési illeték befizetése',
        clerkHandover: 'Az illetékbélyegeket lepecsételtük! Most fáradjon vissza a Kioszkhoz, és húzzon sorszámot a Gépjármű Ügyintézés ablakba!',
        minTime: 160,
        maxTime: 260,
        baseReward: 3800
      },
      {
        categoryId: 3,
        stepTitle: '2. Forgalmi és eredetiség iktatás',
        subCaseName: 'Külföldi törzskönyv és műszaki adatlap záradékolása',
        clerkHandover: 'Az alvázszám bekerült a KEK KH-ba! Utolsó körként húzzon sorszámot az OKMÁNYOK pulthoz az új forgalmiért!',
        minTime: 200,
        maxTime: 320,
        baseReward: 4600
      },
      {
        categoryId: 1,
        stepTitle: '3. Új okmányok átvétele',
        subCaseName: 'Magyar forgalmi engedély és rendszámigazolás kiadása',
        clerkHandover: 'Gratulálunk, külföldi járműve sikeresen magyar rendszámot kapott!',
        minTime: 130,
        maxTime: 220,
        baseReward: 2900
      }
    ]
  },
  {
    id: 'business_launch',
    title: 'Egyéni vállalkozás és Ügyfélkapu+ indítása',
    desc: 'Ügyfélkapu+ → EV adószám & TEÁOR → Székhely tulajdoni záradék',
    icon: 'fa-briefcase',
    steps: [
      {
        categoryId: 7,
        stepTitle: '1. E-Ügyintézés aktiválása',
        subCaseName: 'Ügyfélkapu+ és digitális tárhely-azonosítás',
        clerkHandover: 'Az e-hozzáférése élesítve! Most irány a Kioszk és kérjen sorszámot a Vállalkozás, Pénzügy pulthoz!',
        minTime: 150,
        maxTime: 240,
        baseReward: 2500
      },
      {
        categoryId: 5,
        stepTitle: '2. EV nyilvántartásba vétel',
        subCaseName: 'TEÁOR-kódok, adószám és kamarai iktatás',
        clerkHandover: 'Megszületett az adószáma! Utoljára még egy sorszámot kérjen a Tulajdon, Lakcím pultba a székhely-igazoláshoz!',
        minTime: 210,
        maxTime: 340,
        baseReward: 5100
      },
      {
        categoryId: 2,
        stepTitle: '3. Székhely-igazolás hitelesítése',
        subCaseName: 'Tulajdoni lap és székhelyhozzájárulás záradékolása',
        clerkHandover: 'Minden pecsét a helyén: egyéni vállalkozása jogerősen elindult!',
        minTime: 150,
        maxTime: 240,
        baseReward: 3200
      }
    ]
  },
  {
    id: 'family_home',
    title: 'Újszülött-ellátás és lakcímrendezés',
    desc: 'Első okmány → Lakcímkártya → Anyasági és családi támogatás',
    icon: 'fa-house-user',
    steps: [
      {
        categoryId: 1,
        stepTitle: '1. Gyermek első okmányai',
        subCaseName: 'Újszülött anyakönyvi és azonosító okmánykérelme',
        clerkHandover: 'Az alapadatok bent vannak! Kérjen következő sorszámot a Tulajdon, Lakcím ablakba a lakcímkártyáért!',
        minTime: 150,
        maxTime: 240,
        baseReward: 2400
      },
      {
        categoryId: 2,
        stepTitle: '2. Lakcímkártya kiállítása',
        subCaseName: 'Újszülött első állandó lakóhelyének rögzítése',
        clerkHandover: 'A lakcímkártya kinyomtatva! Utolsó lépésként húzzon sorszámot a Család, Juttatás pulthoz!',
        minTime: 140,
        maxTime: 230,
        baseReward: 2200
      },
      {
        categoryId: 4,
        stepTitle: '3. Családi támogatás iktatása',
        subCaseName: 'Anyasági támogatás és CSED/GYED kérelem beadása',
        clerkHandover: 'Gratulálunk, minden családi ellátási és okmányügy lezárult!',
        minTime: 170,
        maxTime: 280,
        baseReward: 3400
      }
    ]
  }
];

export const CITIZEN_WAIT_EVENTS = [
  {
    id: 'ticket_swap',
    icon: 'fa-people-arrows',
    title: 'Udvarias sorszámcserés kérvény',
    prompt: 'Egy idős bácsi halkan megkérdi, elcserélné-e vele a sorszámát, mert hamarosan indul a rendelőbe az orvosa.',
    choices: [
      { id: 'swap_accept', label: 'Elcserélem vele a sorszámot', sublabel: '+3% hivatali hírnév • 1–2 helyet hátralép a sorban' },
      { id: 'swap_decline', label: 'Sajnos én is nagyon sietek', sublabel: 'Megtartja a jelenlegi pozícióját' }
    ]
  },
  {
    id: 'form_check',
    icon: 'fa-file-pen',
    title: 'Önellenőrzés a várótermi pulton',
    prompt: 'Várakozás közben észreveszi, hogy a beadandó adatlap alján két rubrika és a keltezés még üresen maradt.',
    choices: [
      { id: 'form_fix', label: 'Gyorsan kitöltöm előre a pulton', sublabel: 'Kb. 35%-kal rövidebb ablak-ügyintézési idő' },
      { id: 'form_skip', label: 'Majd az ügyintézővel töltjük ki', sublabel: 'Kb. +20% ügyintézési idő az ablaknál' }
    ]
  },
  {
    id: 'kekkh_slowdown',
    icon: 'fa-server',
    title: 'Rövid központi rendszerakadozás',
    prompt: 'Az ablakoknál felvillan a KEK KH szinkronjelző: néhány másodperces adatbázis-lassulás miatt többen zúgolódnak.',
    choices: [
      { id: 'kekkh_help', label: 'Megnyugtatom a mellettem állókat és segítek átnézni a sorszámkijelzőt', sublabel: '+2% hivatali hírnév • pultok +20mp gyorsulása' },
      { id: 'kekkh_grumble', label: 'Csatlakozom a hangoskodó elégedetlenkedéshez', sublabel: '-2% hivatali hírnév • feszültebb váró' }
    ]
  },
  {
    id: 'kiosk_helper',
    icon: 'fa-hand-holding-heart',
    title: 'Eltévedt ügyfél a kioszknál',
    prompt: 'Egy tanácstalan ügyfél nem találja a megfelelő ügytípust a sorszámhúzó terminálon, míg a biztonsági őr épp telefonál.',
    choices: [
      { id: 'kiosk_assist', label: 'Odalépek és segítek kiválasztani a menüpontot', sublabel: 'Köszönetképp 1 hellyel előrébb engednek • +2% hírnév' },
      { id: 'kiosk_wait', label: 'Helyemen maradok, nehogy elszalasszam a kijelzőt', sublabel: 'Változatlan sorrend' }
    ]
  }
];

export const CITIZEN_E_APPOINTMENT_SLOTS = [
  { label: '08:30', hour: 8, minute: 30, desc: 'Reggeli indulás' },
  { label: '10:00', hour: 10, minute: 0, desc: 'Délelőtti csúcs' },
  { label: '11:30', hour: 11, minute: 30, desc: 'Déli műszak' },
  { label: '13:30', hour: 13, minute: 30, desc: 'Délutáni idősáv' },
  { label: '15:00', hour: 15, minute: 0, desc: 'Késő délután' }
];

export const CITIZEN_WALKIN_PRESETS = [
  { id: '08:05', label: 'Hétfő reggeli nyitás', timeLabel: '08:05', hour: 8, minute: 5, waveKey: 'RUSH', hint: 'Nagy tömeg, roham-trófea esély!' },
  { id: '10:15', label: 'Délelőtti csúcsforgalom', timeLabel: '10:15', hour: 10, minute: 15, waveKey: 'RUSH', hint: 'Sűrű sorok, pörgős ablakok' },
  { id: '13:15', label: 'Délutáni ügymenet', timeLabel: '13:15', hour: 13, minute: 15, waveKey: 'STEADY', hint: 'Kiegyensúlyozott várakozás' },
  { id: '15:35', label: 'Zárás előtti percek', timeLabel: '15:35', hour: 15, minute: 35, waveKey: 'CALM', hint: 'Siessen a „befért zárás előtt” trófeáért!' }
];

export const CITIZEN_STAMP_META = [
  { key: 'cat_1', shortCode: 'OKM', title: 'Okmányirodai Pecsét', icon: 'fa-id-card', color: 'blue' },
  { key: 'cat_2', shortCode: 'LAK', title: 'Ingatlan & Lakcím', icon: 'fa-house-chimney', color: 'emerald' },
  { key: 'cat_3', shortCode: 'GEP', title: 'Közlekedésigazgatás', icon: 'fa-car', color: 'blue' },
  { key: 'cat_4', shortCode: 'CSA', title: 'Családtámogatási', icon: 'fa-children', color: 'emerald' },
  { key: 'cat_5', shortCode: 'VAL', title: 'Cég- és Adóügyi', icon: 'fa-briefcase', color: 'blue' },
  { key: 'cat_6', shortCode: 'OKT', title: 'Oktatási & Diák', icon: 'fa-graduation-cap', color: 'emerald' },
  { key: 'cat_7', shortCode: 'KOZ', title: 'E-Ügyintézési', icon: 'fa-landmark', color: 'blue' },
  { key: 'chain_car_import', shortCode: 'LÁNC-1', title: 'Gépjármű Honosító', icon: 'fa-car-side', color: 'indigo' },
  { key: 'chain_business_launch', shortCode: 'LÁNC-2', title: 'Vállalkozás Alapító', icon: 'fa-briefcase', color: 'indigo' },
  { key: 'chain_family_home', shortCode: 'LÁNC-3', title: 'Családi Ügyintéző', icon: 'fa-house-user', color: 'indigo' }
];

export const TOTAL_CITIZEN_STAMPS = CITIZEN_STAMP_META.length;

export const CITIZEN_TROPHIES = [
  {
    id: 'last_minute_entry',
    title: 'Zárás előtti utolsó percben még befért',
    desc: 'Sikeresen lezárt egy ügyet a 16:00-s hivatali záróra előtti utolsó félórában.',
    icon: 'fa-hourglass-end'
  },
  {
    id: 'paperwork_perfection',
    title: 'Minden papír elsőre rendben volt',
    desc: 'Sorszám-eldobás és megszakítás nélkül vitt végig egy teljes ügyintézést.',
    icon: 'fa-file-circle-check'
  },
  {
    id: 'monday_rush_survivor',
    title: 'Túlélte a hétfő reggeli rohamot',
    desc: 'Torlódási hullám vagy távolsági buszroham közben jutott sorra és végzett.',
    icon: 'fa-people-group'
  },
  {
    id: 'e_appointment_pro',
    title: 'Pontos KAÜ Ügyfél',
    desc: 'Előzetesen foglalt E-Időpontját sikeresen aktiválta a kioszkban PIN-kóddal.',
    icon: 'fa-calendar-check'
  },
  {
    id: 'chain_master',
    title: 'Ablaktól Ablakig Túlélő',
    desc: 'Végigvitt egy teljes 3 lépcsős többlépcsős ügyintézési láncot.',
    icon: 'fa-diagram-project'
  },
  {
    id: 'terminal_rater',
    title: 'Aktív Értékelő Állampolgár',
    desc: 'Használta a kijárati 3 gombos elégedettségmérő terminált.',
    icon: 'fa-face-smile-beam'
  }
];
