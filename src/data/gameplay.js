import bgmAudioUrl from '../../assets/audio/audio_1808fbf07a.mp3';

export const TRAFFIC_WAVES = {
  LULL: { key: 'LULL', name: 'Ebédidő / Átmeneti szünet', shortName: 'Ebédidő / Szünet', mult: 0.2, badge: 'bg-sky-50 text-sky-800 border-sky-300', icon: 'fa-mug-saucer' },
  CALM: { key: 'CALM', name: 'Csendes ügymenet', shortName: 'Csendes forgalom', mult: 0.45, badge: 'bg-emerald-50 text-emerald-800 border-emerald-300', icon: 'fa-feather' },
  STEADY: { key: 'STEADY', name: 'Átlagos ügyfélforgalom', shortName: 'Átlagos forgalom', mult: 1.0, badge: 'bg-blue-50 text-mo-blue border-blue-300', icon: 'fa-users' },
  RUSH: { key: 'RUSH', name: 'Torlódási hullám!', shortName: 'Torlódási hullám!', mult: 1.85, badge: 'bg-amber-50 text-amber-900 border-amber-400', icon: 'fa-people-group' },
  BUS_ARRIVED: { key: 'BUS_ARRIVED', name: 'Beérkezett a távolsági busz!', shortName: 'Távolsági busz!', mult: 2.25, badge: 'bg-red-50 text-red-800 border-red-400', icon: 'fa-bus' }
};

export const DAILY_EVENTS = [
  {
    id: 'EXPIRED_DOCS',
    title: 'Lejárt okmányok hete',
    desc: 'Országos okmánycsere-kampány: ma lényegesen több az Okmányok-ügyfél, de +15% az illeték!',
    icon: 'fa-id-card',
    badge: 'bg-blue-50 text-mo-blue border-blue-300'
  },
  {
    id: 'HEATWAVE',
    title: 'Hőhullám / Légkondi-hiba',
    desc: 'Leállt a várótermi klimatizáció: az állampolgárok türelme 15%-kal gyorsabban fogy.',
    icon: 'fa-temperature-high',
    badge: 'bg-amber-50 text-amber-950 border-amber-400'
  },
  {
    id: 'CENTRAL_AUDIT',
    title: 'Központi Ellenőrzés (ÁSZ / Kormányhivatal)',
    desc: 'Helyszíni vizsgálat! Ha a nap végén 85%+ az elégedettség: +25 000 Ft jutalom; 60% alatt 18 000 Ft bírság.',
    icon: 'fa-magnifying-glass-chart',
    badge: 'bg-purple-50 text-purple-950 border-purple-300'
  },
  {
    id: 'NIGHT_PATCH',
    title: 'Éjszakai KEK KH rendszerfrissítés',
    desc: 'Központi frissítés utóhatása: ma 2× gyakoribb a szerverhiba, de az IT Rendszergazda duplán gyorsan elhárítja!',
    icon: 'fa-server',
    badge: 'bg-red-50 text-red-950 border-red-300'
  },
  {
    id: 'ONLINE_OUTAGE',
    title: 'Ügyfélkapu+ / E-ügyintézés leállás',
    desc: 'Akadozik az online felület, ezért +25%-kal több állampolgár érkezik személyesen — cserébe ma minden lezárt ügy +10% extra illetéket hoz!',
    icon: 'fa-globe',
    badge: 'bg-orange-50 text-orange-950 border-orange-400'
  },
  {
    id: 'PAPER_SHORTAGE',
    title: 'Nyomtatvány- és tonerhiány',
    desc: 'Összekeveredtek a formanyomtatványok: gyakoribb a hiányzó melléklet (+10%), de a helyszíni segítség ma +2 500 Ft-ot fizet (+1 000 Ft bónusz)!',
    icon: 'fa-print',
    badge: 'bg-teal-50 text-teal-950 border-teal-400'
  }
];

export const CLERK_TRAITS = {
  FAST_TYPER: {
    id: 'FAST_TYPER',
    name: 'Gyorsgépelő',
    shortDesc: '+10% ügyintézési sebesség minden ügynél.',
    icon: 'fa-keyboard',
    badge: 'bg-sky-100 text-sky-900 border-sky-300'
  },
  COFFEE_ADDICT: {
    id: 'COFFEE_ADDICT',
    name: 'Kávéfüggő',
    shortDesc: 'Kávészünetben +60% sebesség, nélküle -5% tempó.',
    icon: 'fa-mug-hot',
    badge: 'bg-amber-100 text-amber-900 border-amber-300'
  },
  CALM_NATURE: {
    id: 'CALM_NATURE',
    name: 'Nyugodt természet',
    shortDesc: 'Lassítja a várótermi türelemvesztést, és gyakran lecsendesíti a hőbörgőket.',
    icon: 'fa-dove',
    badge: 'bg-emerald-100 text-emerald-900 border-emerald-300'
  },
  BUREAUCRAT: {
    id: 'BUREAUCRAT',
    name: 'Bürokrata',
    shortDesc: '+500 Ft extra illeték ügynként, de +10% esély hiányzó mellékletre.',
    icon: 'fa-stamp',
    badge: 'bg-indigo-100 text-indigo-900 border-indigo-300'
  }
};

export const CLERK_NAME_POOL = [
  'Kovács Ilona', 'Dr. Nagy Béla', 'Szabóné Marika', 'Tóth Gábor',
  'Horváth Éva', 'Kiss László', 'Molnár Zsuzsanna', 'Varga Ferenc',
  'Farkas Katalin', 'Balogh János', 'Papp Judit', 'Takács István',
  'Juhász Andrea', 'Lakatos Zoltán', 'Mészáros Krisztina', 'Oláh Péter',
  'Simon Erzsébet', 'Rácz Tamás', 'Fehér Mónika', 'Szűcs Sándor',
  'Borbély Gabriella', 'Kerekes Attila'
];

export const IMPATIENT_QUOTES = [
  'Már a harmadik sorszámom lejárt, csak egy lakcímkártyát szeretnék!',
  'Reggel óta itt ülök, az unokám addigra leérettségizik!',
  'Elnézést, a 2-es ablak nyitva van, vagy csak a fikuszt öntözik?',
  'Online foglaltam időpontot... három hete a múlt keddre.',
  'Csak egy pecsétet kérnék a papírra, mielőtt lejár a parkolójegyem!',
  'A KEK KH szerver gyorsabb volt 2004-ben betárcsázós modemmel!',
  'Ha még húsz percet várok, bejelentkezem állandó lakosnak a váróba.',
  'Minden iratom megvan, kivéve a legutolsó 2019-es melléklet másolatát...',
  'Valaki látott ma már mozgást a pult mögött?',
  'A vérnyomásom már túllépte az ügyintézési határidőt!'
];

export const ACHIEVEMENTS = [
  {
    id: 'tutorial_graduate',
    title: 'Okleveles Hivatalvezető',
    desc: 'Sikeresen teljesítette az Oktatási Központ Hivatalvezetői Betanulás képzését és átvette a hivatalvezetői oklevelét.',
    icon: 'fa-graduation-cap'
  },
  {
    id: 'first_day',
    title: 'Első Túlélőnap',
    desc: 'Sikeresen lezárta az 1. munkanapot Hivatalvezetői Karrier módban.',
    icon: 'fa-sun'
  },
  {
    id: 'first_million',
    title: 'Első Millió',
    desc: 'Elérte az 1 000 000 Ft hivatali tőkeállományt Karrier módban.',
    icon: 'fa-coins'
  },
  {
    id: 'stamp_king',
    title: 'Pecsétkirály',
    desc: '100+ lezárt ügyirat 0 távozó ügyféllel egyetlen munkanap alatt Karrier módban.',
    icon: 'fa-stamp'
  },
  {
    id: 'survived_bankruptcy',
    title: 'Túléltük a Csődöt',
    desc: 'Visszaküzdötte a hivatalt a 2/2-es kincstári csődfelszólításból pozitív egyenlegre.',
    icon: 'fa-life-ring'
  },
  {
    id: 'all_specials',
    title: 'Mindenre Van Emberünk',
    desc: 'Mind a 3 K-9xx szakrendszer kifejlesztve, és mindegyikhez van kiképzett tisztviselő.',
    icon: 'fa-star'
  },
  {
    id: 'full_jurisdiction',
    title: 'Teljes Hatáskör',
    desc: 'Mind a 7 állami ügykör engedélyét kiváltotta Karrier módban.',
    icon: 'fa-folder-tree'
  },
  {
    id: 'audit_passed',
    title: 'Feddhetetlen Hivatal',
    desc: 'ÁSZ / Központi Ellenőrzés napján 85%+ elégedettséggel dicséretet és jutalmat kapott.',
    icon: 'fa-magnifying-glass-chart'
  },
  {
    id: 'career_survivor_7',
    title: 'Veterán Hivatalvezető',
    desc: 'Eljutott legalább a 7. munkanap zárásáig Hivatalvezetői Karrier módban.',
    icon: 'fa-award'
  },
  {
    id: 'veteran_clerk',
    title: 'Minta-Ügyintéző',
    desc: 'Ügyintézői Szolgálat módban egy műszak alatt 10+ ügyet zárt le 0 alaki hibával.',
    icon: 'fa-user-tie'
  },
  {
    id: 'career_finale',
    title: 'Országos Mintahivatal',
    desc: 'Teljesítette a Karrier mód 4 pontos Főigazgatói Fináléját.',
    icon: 'fa-crown'
  },
  {
    id: 'privacy_reader',
    title: 'Ügyvédjelölt',
    desc: 'Végigolvasta az Adatkezelési és Cookie-tájékoztatót, és rányomott az „Elolvastam” gombra.',
    icon: 'fa-scale-balanced',
    secret: true
  }
];

export const COSTS = {
  CLERK_HOURLY_WAGE: 3500,
  GUARD_HIRE: 22000,
  IT_ADMIN_HIRE: 26000,
  REPAIR_BASE: 5000,
  REPAIR_ALL_FEE: 15000,
  NEW_DESK: 145000,
  COFFEE_BREW: 12000,
  INTERN_COFFEE_BREW: 4500,
  AUTO_COFFEE_UPGRADE: 85000,
  DESK_UPGRADE: 45000
};

export const BGM_URL = bgmAudioUrl;

export const MAX_DESKS = 20;
