import memeFlagFireImg from '../../assets/images/loading/meme_flag_fire.jpg';
import memePaperStairsImg from '../../assets/images/loading/meme_paper_stairs.jpg';
import memeSlothCounterImg from '../../assets/images/loading/meme_sloth_counter.jpg';
import memeMunkaugyekBlindsImg from '../../assets/images/loading/meme_munkaugyek_blinds.jpg';
import memeMunkaugyekOfficeImg from '../../assets/images/loading/meme_munkaugyek_office.jpg';
import memeComicBureaucracyImg from '../../assets/images/loading/meme_comic_bureaucracy.jpg';

export const LOADING_POSTERS = [
  {
    id: 'meme_eu_flag',
    type: 'news_meme',
    outlet: 'KÖZIGAZGATÁSI HÍRADÓ',
    kicker: 'RENDKÍVÜLI • SZABVÁNYÜGY',
    headline: 'Ügyfél megpróbálta elégetni az EU-s zászlót — nem gyulladt meg az EU-s égésgátló rendelet miatt',
    subline: 'A helyszínen készített jegyzőkönyv két példányban, hitelesítve megőrzésre került.',
    image: memeFlagFireImg,
    imageAlt: 'Maszkos állampolgár öngyújtóval egy tűzálló csillagos zászló előtt'
  },
  {
    id: 'meme_paper_stairs',
    type: 'art_full',
    image: memePaperStairsImg,
    imageAlt: 'Szatirikus karikatúra egy aktatornyokból épült lépcső tetején ülő hivatalnokról és az alul álló ügyfélről',
    captionTag: 'ÜGYINTÉZÉSI LÉPCSŐFOKOK'
  },
  {
    id: 'meme_sloth_counter',
    type: 'caption_meme',
    image: memeSlothCounterImg,
    imageAlt: 'Álmos lajhár hivatalnok fehér ingben és nyakkendőben egy kormányablak pultja mögött',
    topText: 'Hivatali ügyintézés',
    bottomText: 'Magyarországon EVER!!',
    badgeText: '01. ABLAK'
  },
  {
    id: 'meme_varkapu',
    type: 'varkapu_billboard',
    title: 'VÁRKAPU',
    subtitle: 'INTEGRÁLT ISPÁNSÁGI ÜGYFÉLSZOLGÁLAT',
    footerLeft: 'ÚTMENTI TÁJÉKOZTATÓ',
    footerRight: 'SORSZÁMKIADÁS • PECSÉTELÉS'
  },
  {
    id: 'meme_munkaugyek_blinds',
    type: 'munkaugyek_poster',
    image: memeMunkaugyekBlindsImg,
    imageAlt: 'Hét hivatalnok karba tett kézzel iratkötegek mögött, irodai reluxa előtt',
    title: 'MUNKAÜGYEK',
    subtitle: 'IRREALITY-SHOW'
  },
  {
    id: 'meme_munkaugyek_office',
    type: 'munkaugyek_office',
    image: memeMunkaugyekOfficeImg,
    imageAlt: 'Hivatali csapatkép biztonsági őrrel és fénymásolóval a háttérben',
    title: 'MUNKAÜGYEK'
  },
  {
    id: 'meme_bureaucracy_comic',
    type: 'comic_2panel',
    image: memeComicBureaucracyImg,
    imageAlt: 'Kétkockás fekete-fehér hivatali képregény a bürokráciacsökkentésről',
    panel1Left: 'Reggel mondták a rádióban, hogy csökkenteni fogják a bürokráciát.',
    panel1Right: 'Hallgattad?',
    panel2Main: 'Nem. Az új fémkazetta-igénylőlap fénymásolási engedélyéhez kerestem két tanút az iktató mellett, és a sorszámosztó totemet hitelesítő fickó mesélte.'
  },
  {
    id: 'blue_sorszam',
    type: 'blue_billboard',
    variant: 'command',
    headlineTop: 'HA A KORMÁNYABLAKBA JÖSSZ,',
    headlineBottom: 'BE KELL TARTANOD A SORSZÁMRENDET!',
    footerBrand: 'HIVATALI TÁJÉKOZTATÁS',
    footerSub: 'a várakozásról és a sorszámkiadásról'
  },
  {
    id: 'blue_stop_leallas',
    type: 'blue_billboard',
    variant: 'stop',
    headlineTop: 'ÁLLÍTSUK MEG',
    headlineBottom: 'A RENDSZERLEÁLLÁST!',
    footerBrand: 'HIVATALI KONZULTÁCIÓ',
    footerSub: 'KEK KH Üzemeltetési Főosztály'
  },
  {
    id: 'blue_duhiti',
    type: 'blue_billboard',
    variant: 'angry',
    headlineTop: 'DÜHÍTI ÖNT',
    headlineBottom: 'A VÁRAKOZÁS?',
    callout: 'TÖLTSE KI A PANASZKÖNYVET!',
    footerBrand: 'ÜGYFÉL-TÁJÉKOZTATÁS',
    footerSub: 'Várótermi Közvélemény-kutatás'
  },
  {
    id: 'blue_97_melleklet',
    type: 'blue_billboard',
    variant: 'percent',
    percentText: '97%',
    headlineTop: 'NEM A HIÁNYOS',
    headlineBottom: 'MELLÉKLETEKRE',
    stampText: 'HIÁNYPÓTLÁS!',
    subTag: 'A váróterem döntött!',
    footerBrand: 'HIVATALI KONZULTÁCIÓ',
    footerSub: 'Eredmények a faliújságon'
  },
  {
    id: 'blue_kekkh',
    type: 'blue_billboard',
    variant: 'message',
    headlineTop: 'ÜZENJÜNK A KEK KH SZERVERNEK,',
    headlineBottom: 'HOGY Ő IS MEGÉRTSE!',
    stripText: 'Érvényes lakcímkártya  •  Két tanú  •  Friss kávé',
    footerBrand: 'KÖZIGAZGATÁSI TÁJÉKOZTATÁS',
    footerSub: 'Tájékoztatási Főosztály'
  },
  {
    id: 'blue_uj_arculat',
    type: 'blue_billboard',
    variant: 'new_era_blue',
    headlineTop: '100% ÚJ ARCULAT',
    headlineMid: 'ISMERT KÉK HÁTTÉRREL,',
    headlineBottom: 'MEGSZOKOTT PLAKÁTHELYEKEN',
    crestLine1: 'KÖZIGAZGATÁSI',
    crestLine2: 'TÁJÉKOZTATÁS',
    detailsText: 'RÉSZLETEK: HIVATAL.HU/ARNYALAT'
  }
];

export const LOADING_STATUS_MESSAGES = [
  'KEK KH központi törzsadatbázis csatlakozása...',
  'Ügyfélkapu+ hitelesítési modul inicializálása...',
  'Sorszámkiadó kioszk hőpapír-állapotának ellenőrzése...',
  'Ügyintézői pecsétpárnák és tintaszint kalibrálása...',
  'Várótermi LED-kijelző protokoll szinkronizálása...',
  'Hivatali irattár és űrlapsablonok előtöltése...',
  'Közigazgatási naplózó és iktató modul indítása...',
  'Okmányirodai munkaállomások készenléti tesztje...',
  'Ügyfélforgalmi előrejelzés frissítése...',
  'Napi szolgálati beosztás és ablakrend betöltése...',
  'Központi nyomtatási sor ellenőrzése...',
  'Ügyfélfogadási környezet véglegesítése...'
];

export const EXIT_LOADING_STATUS_MESSAGES = [
  'Munkamenet adatainak szinkronizálása...',
  'Aktív munkaállomás-kapcsolatok bontása...',
  'Hivatali pecsétek és irattár lezárása...',
  'KEK KH munkamenet-napló véglegesítése...',
  'Kijelentkeztetés az ügyintézői modulból...',
  'Központi főportál előkészítése...'
];

export const PACING_PROFILES = [
  'steady',
  'bursty',
  'bureaucratic_stall',
  'slow_start_sprint'
];

export const MODE_LOADING_LABELS = {
  normal: 'Hivatalvezetői Karrier',
  tutorial: 'Oktatási Központ',
  customer: 'Állampolgári Mód',
  clerk: 'Ügyintézői Szolgálat',
  challenge: 'Küldetés',
  sandbox: 'Szabad Mód',
  exitToMenu: 'Visszatérés a főmenübe'
};

export function pickNextLoadingPoster(recentIds = []) {
  const excluded = new Set(recentIds.slice(-4));
  const candidates = LOADING_POSTERS.filter(p => !excluded.has(p.id));
  const pool = candidates.length > 0 ? candidates : LOADING_POSTERS;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function createLoadingSessionConfig(gameMode, officeName, challengeTitle, recentIds = []) {
  const poster = pickNextLoadingPoster(recentIds);
  const durationMs = 8000 + Math.floor(Math.random() * 7000);
  const pacingProfile = PACING_PROFILES[Math.floor(Math.random() * PACING_PROFILES.length)];
  const baseLabel = MODE_LOADING_LABELS[gameMode] || 'Hivatali Modul';
  const modeLabel = gameMode === 'challenge' && challengeTitle
    ? `${baseLabel}: ${challengeTitle}`
    : baseLabel;

  return {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    durationMs,
    pacingProfile,
    poster,
    modeLabel,
    officeName: officeName || 'Kormányablak Ügyfélszolgálat',
    isExit: gameMode === 'exitToMenu'
  };
}

export function evaluateLoadingProgress(tRaw, profile) {
  const t = Math.max(0, Math.min(1, tRaw));
  if (t >= 1) return 1;

  const evalPiecewise = (stops) => {
    for (let i = 1; i < stops.length; i++) {
      const [t0, p0] = stops[i - 1];
      const [t1, p1] = stops[i];
      if (t <= t1) {
        const local = t1 === t0 ? 1 : (t - t0) / (t1 - t0);
        const smooth = local * local * (3 - 2 * local);
        return p0 + (p1 - p0) * smooth;
      }
    }
    return 1;
  };

  let base;
  switch (profile) {
    case 'bursty':
      base = evalPiecewise([
        [0, 0],
        [0.14, 0.24],
        [0.24, 0.26],
        [0.40, 0.56],
        [0.54, 0.59],
        [0.72, 0.84],
        [0.86, 0.86],
        [0.95, 0.98],
        [1, 1]
      ]);
      break;
    case 'bureaucratic_stall':
      base = evalPiecewise([
        [0, 0],
        [0.18, 0.34],
        [0.34, 0.36],
        [0.52, 0.68],
        [0.70, 0.71],
        [0.82, 0.93],
        [0.94, 0.96],
        [1, 1]
      ]);
      break;
    case 'slow_start_sprint':
      base = evalPiecewise([
        [0, 0],
        [0.25, 0.12],
        [0.48, 0.28],
        [0.62, 0.54],
        [0.76, 0.79],
        [0.90, 0.95],
        [1, 1]
      ]);
      break;
    case 'steady':
    default:
      base = evalPiecewise([
        [0, 0],
        [0.20, 0.21],
        [0.45, 0.48],
        [0.70, 0.72],
        [0.92, 0.94],
        [1, 1]
      ]);
      break;
  }

  return Math.max(0, Math.min(1, base));
}
