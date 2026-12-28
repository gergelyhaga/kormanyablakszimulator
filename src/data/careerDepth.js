import { DAILY_EVENTS } from './gameplay';
import { CATEGORIES, SPECIAL_CASES } from './categories';

export const WEEKDAYS = [
  {
    index: 0,
    name: 'Hétfő',
    shortName: 'Hét',
    icon: 'fa-bolt',
    quirkTitle: 'Hétfő reggeli roham',
    quirkDesc: 'A hétvége után mindenki egyszerre indul el: +15% reggeli ügyfélforgalom.',
    spawnMult: 1.15,
    morningSpawnMult: 1.25,
    speedMult: 1.0,
    patienceDrainMult: 1.05,
    outageMult: 1.0,
    lateSpeedMult: 1.0,
    badgeClass: 'bg-amber-50 text-amber-950 border-amber-300'
  },
  {
    index: 1,
    name: 'Kedd',
    shortName: 'Kedd',
    icon: 'fa-briefcase',
    quirkTitle: 'Szokásos hivatali ügymenet',
    quirkDesc: 'Kiegyensúlyozott forgalom, ideális nap a bővítésre és az ablakok karbantartására.',
    spawnMult: 1.0,
    morningSpawnMult: 1.0,
    speedMult: 1.02,
    patienceDrainMult: 0.98,
    outageMult: 1.0,
    lateSpeedMult: 1.0,
    badgeClass: 'bg-blue-50 text-mo-blue border-blue-300'
  },
  {
    index: 2,
    name: 'Szerda',
    shortName: 'Szer',
    icon: 'fa-screwdriver-wrench',
    quirkTitle: 'Szerdai rendszerkarbantartás',
    quirkDesc: 'A központi szervereken délelőtt frissítést futtatnak: +20% szerverhiba-esély.',
    spawnMult: 1.0,
    morningSpawnMult: 1.0,
    speedMult: 1.0,
    patienceDrainMult: 1.0,
    outageMult: 1.2,
    lateSpeedMult: 1.0,
    badgeClass: 'bg-indigo-50 text-indigo-950 border-indigo-300'
  },
  {
    index: 3,
    name: 'Csütörtök',
    shortName: 'Csüt',
    icon: 'fa-file-signature',
    quirkTitle: 'Ügyintézési csúcsnap',
    quirkDesc: 'Beérett a heti rutin: +6% pultsebesség, de sokan még péntek előtt mindent el akarnak intézni (+8% forgalom).',
    spawnMult: 1.08,
    morningSpawnMult: 1.0,
    speedMult: 1.06,
    patienceDrainMult: 1.0,
    outageMult: 1.0,
    lateSpeedMult: 1.0,
    badgeClass: 'bg-teal-50 text-teal-950 border-teal-300'
  },
  {
    index: 4,
    name: 'Péntek',
    shortName: 'Pén',
    icon: 'fa-flag-checkered',
    quirkTitle: 'Pénteki zárónap & Heti Értékelés',
    quirkDesc: 'Délután mindenki hamarabb indulna haza (-6% késői tempó, picit fogyó türelem), a nap végén Heti Minisztériumi Értékelés!',
    spawnMult: 0.96,
    morningSpawnMult: 1.05,
    speedMult: 1.0,
    patienceDrainMult: 1.08,
    outageMult: 1.0,
    lateSpeedMult: 0.94,
    badgeClass: 'bg-emerald-50 text-emerald-950 border-emerald-300'
  }
];

export const getWeekdayInfo = (day = 1) => {
  const safeDay = Math.max(1, Math.floor(Number(day) || 1));
  const dayInWeek = (safeDay - 1) % 5;
  const weekNumber = Math.floor((safeDay - 1) / 5) + 1;
  const base = WEEKDAYS[dayInWeek];
  return {
    ...base,
    day: safeDay,
    dayInWeek,
    weekNumber,
    isWeeklyReviewDay: dayInWeek === 4
  };
};

export const ensureCalendarForecast = (existingForecast, currentDay = 1, excludeEventId = null, forcedEventsMap = {}) => {
  const safeDay = Math.max(1, Math.floor(Number(currentDay) || 1));
  const existing = Array.isArray(existingForecast) ? existingForecast : [];
  const byDay = new Map();
  for (const item of existing) {
    if (item && typeof item.day === 'number' && item.day > safeDay && item.day <= safeDay + 3) {
      if (item.eventId === null || DAILY_EVENTS.some(e => e.id === item.eventId)) {
        byDay.set(item.day, item);
      }
    }
  }

  let prevEventId = excludeEventId || null;
  const result = [];
  for (let offset = 1; offset <= 3; offset++) {
    const targetDay = safeDay + offset;
    const forced = forcedEventsMap && forcedEventsMap[targetDay];
    if (forced && DAILY_EVENTS.some(e => e.id === forced)) {
      const ev = DAILY_EVENTS.find(e => e.id === forced);
      result.push({ day: targetDay, eventId: ev.id, label: ev.title, forced: true });
      prevEventId = ev.id;
      continue;
    }
    const existingEntry = byDay.get(targetDay);
    if (existingEntry) {
      result.push(existingEntry);
      prevEventId = existingEntry.eventId;
      continue;
    }

    const weekday = getWeekdayInfo(targetDay);
    const quietChance = weekday.dayInWeek === 1 ? 0.35 : 0.25;
    if (targetDay === 2 || Math.random() < quietChance) {
      result.push({ day: targetDay, eventId: null, label: 'Nyugodt ügyfélforgalom', forced: false });
      prevEventId = null;
      continue;
    }
    const pool = DAILY_EVENTS.filter(e => e.id !== prevEventId);
    const picked = pool[Math.floor(Math.random() * pool.length)] || DAILY_EVENTS[0];
    result.push({ day: targetDay, eventId: picked.id, label: picked.title, forced: false });
    prevEventId = picked.id;
  }
  return result;
};

export const getCalendarDayEvent = (forecast, targetDay) => {
  if (!Array.isArray(forecast)) return null;
  const entry = forecast.find(item => item && item.day === targetDay);
  if (!entry || !entry.eventId) return null;
  return DAILY_EVENTS.find(e => e.id === entry.eventId) || null;
};

export const OFFICE_POLICY_PAIRS = [
  {
    id: 'workflow',
    title: 'Ügymenet-filozófia',
    subtitle: 'Gyors tempó vagy alaposabb, hibamentes ellenőrzés?',
    icon: 'fa-gauge-high',
    options: [
      {
        id: 'fast_track',
        name: 'Gyorsított ügyintézés',
        tag: 'Tempó+',
        pros: '+16% ügyintézési sebesség minden ablaknál',
        cons: '+10% hiányzó melléklet / alaki hiba esély, +10% kopás',
        icon: 'fa-bolt',
        effects: { speedMult: 1.16, missingDocAdd: 0.10, wearMult: 1.10 }
      },
      {
        id: 'strict_buro',
        name: 'Szigorú bürokrácia',
        tag: 'Bevétel+',
        pros: '-14% hiányzó melléklet, +12% illetékbevétel',
        cons: '-12% ügyintézési sebesség, +6% türelemvesztés',
        icon: 'fa-scale-balanced',
        effects: { speedMult: 0.88, feeMult: 1.12, missingDocAdd: -0.14, patienceDrainMult: 1.06 }
      }
    ]
  },
  {
    id: 'service_budget',
    title: 'Szolgáltatási és költségelv',
    subtitle: 'Ügyfélélménybe fektet, vagy spórol a rezsin?',
    icon: 'fa-hand-holding-heart',
    options: [
      {
        id: 'smile_program',
        name: 'Mosolyprogram',
        tag: 'Hírnév+',
        pros: '-18% türelemvesztés, +15% hírnév-nyereség elégedett ügyeknél',
        cons: '+18 000 Ft/nap fix vendéglátási és ügyfélszolgálati rezsi',
        icon: 'fa-face-smile-beam',
        effects: { patienceDrainMult: 0.82, repGainMult: 1.15, flatOverheadAdd: 18000 }
      },
      {
        id: 'austerity',
        name: 'Takarékos üzemmód',
        tag: 'Spórolás+',
        pros: '-20% napi hivatali rezsi, -10% ügyintézői bérköltség',
        cons: '+14% gyorsabb türelemfogyás, -10% napi morálváltozás',
        icon: 'fa-piggy-bank',
        effects: { overheadMult: 0.80, salaryMult: 0.90, patienceDrainMult: 1.14, moraleDelta: -2 }
      }
    ]
  },
  {
    id: 'channel',
    title: 'Kommunikációs csatorna',
    subtitle: 'Digitális előnyben részesítés vagy hagyományos papíralap?',
    icon: 'fa-laptop-file',
    options: [
      {
        id: 'digital_first',
        name: 'Digitális elsőbbség',
        tag: 'DÁP+',
        pros: '+15% önkiszolgáló terminál átterelés, -10% érkezési roham',
        cons: '+25% KEK KH szerverhiba-esély, +6 000 Ft/nap licencdíj',
        icon: 'fa-cloud-arrow-up',
        effects: { spawnMult: 0.90, kioskBonusAdd: 0.15, outageMult: 1.25, flatOverheadAdd: 6000 }
      },
      {
        id: 'paper_traditional',
        name: 'Hagyományos papíralap',
        tag: 'Stabil+',
        pros: '-30% szerverhiba-esély, -6% napi rezsi',
        cons: '-6% tempó, +8% hiányzó nyomtatvány esély',
        icon: 'fa-folder-open',
        effects: { outageMult: 0.70, overheadMult: 0.94, speedMult: 0.94, missingDocAdd: 0.08 }
      }
    ]
  },
  {
    id: 'workforce',
    title: 'Munkaszervezési rend',
    subtitle: 'Hogyan oszlik meg a terhelés a pultok és a háttérszolgálat között?',
    icon: 'fa-people-arrows',
    options: [
      {
        id: 'team_care',
        name: 'Családbarát műszak',
        tag: 'Csapat+',
        pros: '+4 morál/nap, -15% betegszabadság-esély, +10% kávéhatás',
        cons: '+8% bér- és támogatási költség',
        icon: 'fa-mug-saucer',
        effects: { salaryMult: 1.08, sickChanceMult: 0.85, coffeeBonusMult: 1.10, moraleDelta: 4 }
      },
      {
        id: 'overdrive',
        name: 'Maximális kapacitás',
        tag: 'Volumen+',
        pros: '+10% alapsebesség, -15% őr/IT napi költség',
        cons: '+20% ablak- és gépkopás, -3 morál/nap',
        icon: 'fa-fire-flame-curved',
        effects: { speedMult: 1.10, guardItCostMult: 0.85, wearMult: 1.20, moraleDelta: -3 }
      }
    ]
  }
];

export const getEffectivePolicyModifiers = (officePolicies = {}) => {
  const mods = {
    speedMult: 1,
    feeMult: 1,
    missingDocAdd: 0,
    wearMult: 1,
    patienceDrainMult: 1,
    repGainMult: 1,
    overheadMult: 1,
    flatOverheadAdd: 0,
    salaryMult: 1,
    spawnMult: 1,
    kioskBonusAdd: 0,
    outageMult: 1,
    sickChanceMult: 1,
    coffeeBonusMult: 1,
    guardItCostMult: 1,
    moraleDelta: 0
  };
  if (!officePolicies || typeof officePolicies !== 'object') return mods;
  for (const pair of OFFICE_POLICY_PAIRS) {
    const selectedId = officePolicies[pair.id];
    if (!selectedId) continue;
    const opt = pair.options.find(o => o.id === selectedId);
    if (!opt || !opt.effects) continue;
    const e = opt.effects;
    if (typeof e.speedMult === 'number') mods.speedMult *= e.speedMult;
    if (typeof e.feeMult === 'number') mods.feeMult *= e.feeMult;
    if (typeof e.missingDocAdd === 'number') mods.missingDocAdd += e.missingDocAdd;
    if (typeof e.wearMult === 'number') mods.wearMult *= e.wearMult;
    if (typeof e.patienceDrainMult === 'number') mods.patienceDrainMult *= e.patienceDrainMult;
    if (typeof e.repGainMult === 'number') mods.repGainMult *= e.repGainMult;
    if (typeof e.overheadMult === 'number') mods.overheadMult *= e.overheadMult;
    if (typeof e.flatOverheadAdd === 'number') mods.flatOverheadAdd += e.flatOverheadAdd;
    if (typeof e.salaryMult === 'number') mods.salaryMult *= e.salaryMult;
    if (typeof e.spawnMult === 'number') mods.spawnMult *= e.spawnMult;
    if (typeof e.kioskBonusAdd === 'number') mods.kioskBonusAdd += e.kioskBonusAdd;
    if (typeof e.outageMult === 'number') mods.outageMult *= e.outageMult;
    if (typeof e.sickChanceMult === 'number') mods.sickChanceMult *= e.sickChanceMult;
    if (typeof e.coffeeBonusMult === 'number') mods.coffeeBonusMult *= e.coffeeBonusMult;
    if (typeof e.guardItCostMult === 'number') mods.guardItCostMult *= e.guardItCostMult;
    if (typeof e.moraleDelta === 'number') mods.moraleDelta += e.moraleDelta;
  }
  return mods;
};

export const MANAGER_DILEMMAS = [
  {
    id: 'toner_cartel',
    refCode: 'MK-104/2026',
    title: 'Utángyártott toner-beszerzés',
    sender: 'Központi Ellátó Főosztály',
    icon: 'fa-print',
    body: 'A hivatalos beszállító csak jövő hétre hoz eredeti tonert, ráadásul dupla áron. A sarki irodaszerbolt kínál egy gyanúsan olcsó utángyártott raklapot, amelyről azt mondják: általában nem folyik.',
    options: [
      {
        id: 'cheap_toner',
        label: 'Olcsó utángyártott rendelése',
        immediateSummary: '+22 000 Ft azonnali megtakarítás',
        delayHint: '2 nap múlva lehet egy kellemetlen nyomtató- vagy nyomtatványgond...',
        immediate: { money: 22000 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 60, text: 'A szürke utángyártott toner maszatol! Nyomtatványhiány-káosz ütött ki.', forcedEventId: 'PAPER_SHORTAGE', rep: -3, money: -12000 },
            { weight: 40, text: 'Meglepő módon az olcsó toner hibátlanul muzsikált, még maradt is egy dobozzal.', money: 8000, rep: 2 }
          ]
        }
      },
      {
        id: 'official_toner',
        label: 'Eredeti gyári toner expressz',
        immediateSummary: '-24 000 Ft, de garantált üzembiztonság',
        delayHint: '2 nap múlva a központ értékeli a szabályos beszerzést.',
        immediate: { money: -24000, rep: 1 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 100, text: 'A központi nyilvántartás zöld pipát adott a szabályos tonerbeszerzésre: dicséret és kis visszatérítés!', money: 14000, rep: 3 }
          ]
        }
      },
      {
        id: 'borrow_neighbor',
        label: 'Kölcsönkérés a szomszéd járástól',
        immediateSummary: '0 Ft, de -1% hírnév a feszengés miatt',
        delayHint: '1 nap múlva vissza kell adni a szívességet.',
        immediate: { rep: -1 },
        delayed: {
          delayDays: 1,
          outcomes: [
            { weight: 65, text: 'A szomszéd hivatal visszakérte a tonert két dupla adag papírral együtt (-15 000 Ft).', money: -15000 },
            { weight: 35, text: 'A szomszéd hivatalvezető elfelejtette, sőt hálás volt a jó kapcsolatért!', rep: 3 }
          ]
        }
      }
    ]
  },
  {
    id: 'ac_service',
    refCode: 'MK-118/2026',
    title: 'Klímakarbantartási körlevél',
    sender: 'Ingatlanüzemeltetési Iroda',
    icon: 'fa-wind',
    body: 'A várótermi légkondicionáló gyanúsan kattog. A szerelő most ráér átvizsgálni, de két héttel korábban jött el a karbantartás tervezett idejénél.',
    options: [
      {
        id: 'fix_now',
        label: 'Azonnali nagykarbantartás',
        immediateSummary: '-28 000 Ft, nyugodt működés',
        delayHint: '2 nap múlva megérzi a váróterem a különbséget.',
        immediate: { money: -28000, morale: 4 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 100, text: 'A frissen pucolt klíma példásan működik! Az állampolgárok elégedettek a hűvös váróval.', rep: 4, money: 10000 }
          ]
        }
      },
      {
        id: 'defer',
        label: 'Elhalasztás jövő hónapra',
        immediateSummary: '+0 Ft ma, de a kattogás marad',
        delayHint: '2 nap múlva hőhullám idején üthet vissza...',
        immediate: { money: 0 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 70, text: 'Pont ma adta meg magát a klíma! Beütött a Hőhullám, és az ügyfelek forrnak.', forcedEventId: 'HEATWAVE', rep: -4 },
            { weight: 30, text: 'Szerencsére lehűlt az idő, a klíma átvészelte a hetet.', rep: 1 }
          ]
        }
      }
    ]
  },
  {
    id: 'pilot_software',
    refCode: 'MK-132/2026',
    title: 'KEK KH „Kísérleti” 4.9-es modul',
    sender: 'Állami Informatikai Ügynökség',
    icon: 'fa-server',
    body: 'Önök lehetnek a megye első tesztüzeme az új gyorsított ügyiratkezelőnek. A levél végén apró betűkkel szerepel: „adatmentés saját felelősségre”.',
    options: [
      {
        id: 'join_pilot',
        label: 'Belevágunk a tesztüzembe',
        immediateSummary: '+25 000 Ft innovációs keret',
        delayHint: '1 nap múlva kiderül, mennyire stabil a patch...',
        immediate: { money: 25000, rep: 1 },
        delayed: {
          delayDays: 1,
          outcomes: [
            { weight: 55, text: 'Az éjszakai teszt-patch megfektette a központi szervert! Holnap/ma 2× annyi rendszerhiba.', forcedEventId: 'NIGHT_PATCH', rep: -2 },
            { weight: 45, text: 'Az új modul villámgyors! A minisztérium különdíjjal jutalmazta a bátor tesztelést.', money: 32000, rep: 4 }
          ]
        }
      },
      {
        id: 'wait_stable',
        label: 'Maradunk a régi, stabil verziónál',
        immediateSummary: '0 Ft, biztosabb üzem',
        delayHint: '2 nap múlva kiderül, jól döntött-e.',
        immediate: { morale: 2 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 75, text: 'A kísérleti hivataloknál két napig állt a rendszer — az Önök hivatala kapta a visszajelzések dicséretét!', rep: 3, money: 10000 },
            { weight: 25, text: 'A minisztérium lassúnak ítélte a digitalizációs tempót (-10 000 Ft elmaradt támogatás).', money: -10000 }
          ]
        }
      }
    ]
  },
  {
    id: 'local_journalist',
    refCode: 'MK-149/2026',
    title: 'Riportkérés a helyi hírportáltól',
    sender: 'Városi Hírmondó Szerkesztőség',
    icon: 'fa-video',
    body: 'Egy riporter szeretne egy őszinte riportot készíteni a kormányablak mindennapjairól. Lehet nagy siker — vagy címlapos botrány.',
    options: [
      {
        id: 'welcome_press',
        label: 'Nyitott kapuk: jöhet a stáb!',
        immediateSummary: '+2% átláthatósági hírnév',
        delayHint: '1 nap múlva befut a helyi tévé forgatni!',
        immediate: { rep: 2 },
        delayed: {
          delayDays: 1,
          outcomes: [
            { weight: 100, text: 'A riporter elhívta a városi tévét is: ma élőben forog a kamera a váróteremben!', forcedEventId: 'LOCAL_TV_CREW' }
          ]
        }
      },
      {
        id: 'official_statement',
        label: 'Csak írásos sajtóközlemény',
        immediateSummary: 'Biztonságos válasz, 0 Ft',
        delayHint: '2 nap múlva megjelenik a rövid cikk.',
        immediate: { rep: 0 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 65, text: 'Az újság udvarias, szürke kis cikket írt az utolsó oldalon. Nem lett baj.', rep: 1 },
            { weight: 35, text: 'A cikk címe: „A hivatal falaz a nyilvánosság elől” (-3% hírnév).', rep: -3 }
          ]
        }
      }
    ]
  },
  {
    id: 'vip_relative',
    refCode: 'MK-161/2026',
    title: '„Soron kívüli” telefonhívás',
    sender: 'Ismeretlen megyei főosztályvezető',
    icon: 'fa-phone-volume',
    body: 'Egy fontosnak tűnő hang arra kéri, hogy az unokaöccse délután sorszám nélkül átvehesse a jogosítványát. A váróban már így is húszan ülnek.',
    options: [
      {
        id: 'refuse_vip',
        label: 'Szabály szerint: húzzon sorszámot!',
        immediateSummary: '+3% hírnév a tisztességes ügyintézésért',
        delayHint: '2 nap múlva kiderül, lett-e retorzió...',
        immediate: { rep: 3, morale: 4 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 55, text: 'Váratlan központi ellenőrzést kaptak a nyakukba — de tiszta lelkiismerettel állnak elé!', forcedEventId: 'CENTRAL_AUDIT' },
            { weight: 45, text: 'Az ügyfelek megtapsolták a korrekt hozzáállást, az interneten is dicsérik a hivatalt!', rep: 5, money: 15000 }
          ]
        }
      },
      {
        id: 'let_vip_in',
        label: 'Kivétel „különleges méltányosságból”',
        immediateSummary: '+15 000 Ft „együttműködési keret”',
        delayHint: '1 nap múlva a váróterem biztosan emlékezni fog...',
        immediate: { money: 15000, morale: -4 },
        delayed: {
          delayDays: 1,
          outcomes: [
            { weight: 75, text: 'A sorban állók felháborodott posztot írtak a kivételezésről (-6% hírnév).', rep: -6 },
            { weight: 25, text: 'Csendben elült az ügy, sőt egy későbbi beszerzésnél segítettek.', money: 18000 }
          ]
        }
      }
    ]
  },
  {
    id: 'coffee_supplier',
    refCode: 'MK-175/2026',
    title: 'Kávégép-tender a folyosón',
    sender: 'Munkahelyi Közösségi Bizottság',
    icon: 'fa-mug-hot',
    body: 'A csapat kézműves kávégépet kér a régi zaccos automata helyére. A főkönyvelő szerint viszont a víz is ingyen folyik a csapból.',
    options: [
      {
        id: 'craft_coffee',
        label: 'Prémium kávébab-előfizetés',
        immediateSummary: '-19 000 Ft, +8 morál a csapatnak',
        delayHint: '2 nap múlva megérzi a csapat lendülete.',
        immediate: { money: -19000, morale: 8 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 100, text: 'A kipihent, friss kávét ivó ügyintézők extra gyorsan és kedvesen dolgoznak: dicséretek és bónusz!', rep: 3, money: 22000, morale: 4 }
          ]
        }
      },
      {
        id: 'keep_old',
        label: 'Marad a régi instant por',
        immediateSummary: '+0 Ft, -4 morál',
        delayHint: '2 nap múlva jöhet egy csendes lázadás...',
        immediate: { morale: -4 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 60, text: 'Az ügyintézők morcosabbak, az ügyfelek is megérzik a hangulatot (-2% hírnév, -4 morál).', rep: -2, morale: -4 },
            { weight: 40, text: 'Valaki hozott otthonról egy kotyogóst, így megbékélt a pult.', morale: 2 }
          ]
        }
      }
    ]
  },
  {
    id: 'bonus_redistribution',
    refCode: 'MK-188/2026',
    title: 'Féléves prémiumalap felosztása',
    sender: 'Humánpolitikai Osztály',
    icon: 'fa-coins',
    body: 'A hivatalnak jut egy váratlan 40 000 Ft-os maradék keret. Visszautalja a központnak, szétosztja a csapatnak, vagy várótermi felújításra költi?',
    options: [
      {
        id: 'give_team',
        label: 'Kiosztás a csapatnak jutalomként',
        immediateSummary: '+12 morál az összes ügyintézőnek',
        delayHint: '3 nap múlva meghálálja magát a lojalitás.',
        immediate: { morale: 12 },
        delayed: {
          delayDays: 3,
          outcomes: [
            { weight: 100, text: 'A lelkes csapat rekordhetet futott: plusz teljesítményprémium és +3% hírnév!', money: 28000, rep: 3 }
          ]
        }
      },
      {
        id: 'keep_reserve',
        label: 'Átvezetés a hivatali tartalékba',
        immediateSummary: '+40 000 Ft azonnali egyenleg',
        delayHint: '2 nap múlva a folyosói pletyka utolérheti...',
        immediate: { money: 40000, morale: -5 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 65, text: 'A csapat megtudta, hogy nem kaptak prémiumot (-6 morál, -2% hírnév).', morale: -6, rep: -2 },
            { weight: 35, text: 'Jól jött a tartalék: a központ dicsérte a fegyelmezett gazdálkodást!', rep: 2 }
          ]
        }
      },
      {
        id: 'citizen_comfort',
        label: 'Új növények és újságok a váróba',
        immediateSummary: '+4% hírnév, 0 Ft maradvány',
        delayHint: '2 nap múlva egy nyugodt napra is jó eséllyel hat.',
        immediate: { rep: 4, morale: 3 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 100, text: 'Egy elégedett nyugdíjas olvasói levelet írt a gyönyörű fikuszokról! +15 000 Ft elismerés.', money: 15000, rep: 3 }
          ]
        }
      }
    ]
  },
  {
    id: 'fake_expert',
    refCode: 'MK-203/2026',
    title: 'Külsős „hatékonysági tanácsadó”',
    sender: 'Agilis Közigazgatás Kft.',
    icon: 'fa-chart-line',
    body: 'Egy öltönyös tanácsadó 35 000 Ft-ért ígéri, hogy egyetlen délutános workshop alatt 40%-kal gyorsabb lesz a hivatal — színes öntapadó cetlikkel.',
    options: [
      {
        id: 'hire_consultant',
        label: 'Workshop megrendelése',
        immediateSummary: '-35 000 Ft, cetli-készlet biztosítva',
        delayHint: '2 nap múlva kiderül, használtak-e a cetlik.',
        immediate: { money: -35000 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 45, text: 'Meglepő, de a két okos sorrendi ötlet tényleg gyorsította a pultot (+45 000 Ft értékű hatékonysági díj)!', money: 45000, rep: 3, morale: 4 },
            { weight: 55, text: 'A csapat három napig csak a sárga cetliken nevetett, valódi haszon nélkül (-2% hírnév).', rep: -2, morale: -2 }
          ]
        }
      },
      {
        id: 'decline_consultant',
        label: 'Köszönjük, inkább dolgozunk',
        immediateSummary: '+0 Ft, nyugodt délután',
        delayHint: '2 nap múlva látszik a józan döntés eredménye.',
        immediate: { morale: 2 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 100, text: 'Kiderült, hogy a cég ugyanazt a PowerPointot adta el minden hivatalnak. Megspórolta a botrányt!', rep: 2, money: 10000 }
          ]
        }
      }
    ]
  },
  {
    id: 'paper_archiving',
    refCode: 'MK-217/2026',
    title: 'Iratmegsemmisítési határidő',
    sender: 'Megyei Levéltári Főosztály',
    icon: 'fa-box-archive',
    body: 'A pincében tíz éve halmozódnak a lejárt iktatókönyvek. Most kell dönteni: profi digitalizálás vagy saját kezű hétvégi selejtezés?',
    options: [
      {
        id: 'pro_archive',
        label: 'Szakszerű archiválás és szkennelés',
        immediateSummary: '-26 000 Ft, tiszta pince',
        delayHint: '3 nap múlva egy ellenőrzésen aranyat érhet.',
        immediate: { money: -26000 },
        delayed: {
          delayDays: 3,
          outcomes: [
            { weight: 100, text: 'A levéltár külön elismerést küldött a mintaszerű iratkezelésért!', rep: 4, money: 20000 }
          ]
        }
      },
      {
        id: 'weekend_shred',
        label: 'Mindent a papírdarálóba',
        immediateSummary: '+0 Ft ma, de mi van, ha fontos papír is keveredett közé?',
        delayHint: '2 nap múlva kereshetnek egy régi aktát...',
        immediate: { morale: -2 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 65, text: 'Hoppsz! Ledarálták a tavalyi bélyegző-nyilvántartást is (-20 000 Ft bírság, -3% hírnév).', money: -20000, rep: -3 },
            { weight: 35, text: 'Senki nem kereste a régi papírokat, a pince végre üres!', money: 8000, morale: 3 }
          ]
        }
      }
    ]
  },
  {
    id: 'univ_collab',
    refCode: 'MK-230/2026',
    title: 'Egyetemi hallgatói gyakorlat',
    sender: 'Közigazgatási Kar Tanulmányi Osztály',
    icon: 'fa-user-graduate',
    body: 'Egyetemisták szeretnének egy napos nyílt napot tartani a hivatalban. Sok kérdésük lesz, de szívesen segítenek az irányításban is.',
    options: [
      {
        id: 'host_students',
        label: 'Befogadjuk a hallgatókat',
        immediateSummary: '+18 000 Ft oktatási támogatás',
        delayHint: '1 nap múlva megérkezik az évfolyam!',
        immediate: { money: 18000, rep: 2 },
        delayed: {
          delayDays: 1,
          outcomes: [
            { weight: 100, text: 'Holnap/ma érkeznek az egyetemisták: Gyakornoki Nyílt Nap a hivatalban!', forcedEventId: 'STUDENT_INTERNSHIP_DAY' }
          ]
        }
      },
      {
        id: 'decline_students',
        label: 'Most nincs időnk oktatni',
        immediateSummary: '0 Ft, megszokott tempó',
        delayHint: '2 nap múlva enyhe hírnévvesztés lehet.',
        immediate: { rep: 0 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 70, text: 'Az egyetem másik hivatalt választott, a hivatalról semmi negatív nem jelent meg.', rep: 0 },
            { weight: 30, text: 'Az oktatási főosztály megjegyezte a passzivitást (-2% hírnév).', rep: -2 }
          ]
        }
      }
    ]
  },
  {
    id: 'postal_contract',
    refCode: 'MK-244/2026',
    title: 'Futár vagy hagyományos posta?',
    sender: 'Ügyirat-kézbesítési Osztály',
    icon: 'fa-envelopes-bulk',
    body: 'A központi posta árat emelt, de egy új gyorsfutár cég még csak egy hónapja létezik. Megéri átállni rájuk az értesítőkkel?',
    options: [
      {
        id: 'new_courier',
        label: 'Átállás az új gyorsfutárra',
        immediateSummary: '+20 000 Ft fuvardíj-megtakarítás',
        delayHint: '2 nap múlva kiderül, célba értek-e a levelek...',
        immediate: { money: 20000 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 60, text: 'A futár eltévedt a megyében! Postai káosz, mindenki személyesen jön kérdezni.', forcedEventId: 'POSTAL_STRIKE', rep: -3 },
            { weight: 40, text: 'Minden levél pontosan megérkezett — dupla spórolás és elégedett lakosság!', rep: 3, money: 10000 }
          ]
        }
      },
      {
        id: 'stay_post',
        label: 'Marad a bejáratott posta',
        immediateSummary: '-16 000 Ft postaköltség',
        delayHint: '2 nap múlva várható visszaigazolás.',
        immediate: { money: -16000 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 100, text: 'Minden tértivevény rendben visszaérkezett, elkerülve a reklamációs hullámot!', rep: 2, money: 8000 }
          ]
        }
      }
    ]
  },
  {
    id: 'digital_booth',
    refCode: 'MK-259/2026',
    title: 'DÁP-kampány a piactéren',
    sender: 'Digitális Állampolgársági Programiroda',
    icon: 'fa-mobile-screen-button',
    body: 'Ha két munkatársat egy délelőttre kienged a piactérre segíteni az embereknek a mobilalkalmazás aktiválásában, csökkenhet a jövő heti sor.',
    options: [
      {
        id: 'send_team',
        label: 'Kimegyünk a piactérre',
        immediateSummary: '-14 000 Ft sátorbérlés, +3% hírnév',
        delayHint: '1 nap múlva beindul a digitális kampánynap!',
        immediate: { money: -14000, rep: 3 },
        delayed: {
          delayDays: 1,
          outcomes: [
            { weight: 100, text: 'Sikerült a piaci kampány: ma elindult a Digitális Ügyintézési Kampánynap!', forcedEventId: 'DIGITAL_CAMPAIGN', money: 18000 }
          ]
        }
      },
      {
        id: 'stay_indoor',
        label: 'Maradunk a pult mögött',
        immediateSummary: '0 Ft, nincs kieső ember',
        delayHint: '2 nap múlva talán kicsit nagyobb lesz a roham.',
        immediate: { money: 0 },
        delayed: {
          delayDays: 2,
          outcomes: [
            { weight: 100, text: 'A lakosság személyesen jött kérdezni a digitális ügyekről, de stabilan tartottuk a frontot (+5 000 Ft illeték).', money: 5000 }
          ]
        }
      }
    ]
  }
];

export const pickNextDilemma = (day = 1, resolvedIds = []) => {
  const used = new Set(Array.isArray(resolvedIds) ? resolvedIds : []);
  const fresh = MANAGER_DILEMMAS.filter(d => !used.has(d.id));
  const pool = fresh.length > 0 ? fresh : MANAGER_DILEMMAS;
  return pool[Math.floor(Math.random() * pool.length)] || null;
};

export const resolveDilemmaOption = (dilemma, optionId, currentDay = 1) => {
  if (!dilemma) return null;
  const opt = dilemma.options.find(o => o.id === optionId) || dilemma.options[0];
  if (!opt) return null;
  let pendingConsequence = null;
  if (opt.delayed && Array.isArray(opt.delayed.outcomes) && opt.delayed.outcomes.length > 0) {
    const totalWeight = opt.delayed.outcomes.reduce((s, o) => s + (o.weight || 1), 0);
    let r = Math.random() * totalWeight;
    let picked = opt.delayed.outcomes[0];
    for (const o of opt.delayed.outcomes) {
      r -= (o.weight || 1);
      if (r <= 0) {
        picked = o;
        break;
      }
    }
    pendingConsequence = {
      id: `${dilemma.id}_${currentDay}_${Math.random().toString(36).slice(2, 7)}`,
      dilemmaTitle: dilemma.title,
      optionLabel: opt.label,
      triggerDay: currentDay + Math.max(1, opt.delayed.delayDays || 1),
      text: picked.text,
      money: picked.money || 0,
      rep: picked.rep || 0,
      morale: picked.morale || 0,
      forcedEventId: picked.forcedEventId || null
    };
  }
  return {
    option: opt,
    immediate: opt.immediate || {},
    pendingConsequence
  };
};

export const DAILY_BONUS_TASKS = [
  {
    id: 'zero_left',
    title: 'Makulátlan fogadónap',
    desc: 'Egyetlen ügyfél se távozzon ma dühösen a váróteremből (0 távozó)!',
    icon: 'fa-shield-heart',
    difficulty: 'Nehéz',
    targetType: 'max_left',
    targetValue: 0,
    rewardMoney: 26000,
    rewardRep: 4,
    penaltyMoney: 9000,
    penaltyRep: 1
  },
  {
    id: 'noon_sprint',
    title: 'Déli rohamteljesítés',
    desc: 'Zárjon le legalább 10 ügyet déli 12:00 előtt!',
    icon: 'fa-stopwatch',
    difficulty: 'Közepes',
    targetType: 'served_before_noon',
    targetValue: 10,
    rewardMoney: 22000,
    rewardRep: 3,
    penaltyMoney: 8000,
    penaltyRep: 1
  },
  {
    id: 'rep_85',
    title: 'Példás elégedettség',
    desc: 'Zárja a műszakot legalább 85%-os elégedettségi indexszel!',
    icon: 'fa-face-smile',
    difficulty: 'Közepes',
    targetType: 'min_rep',
    targetValue: 85,
    rewardMoney: 20000,
    rewardRep: 3,
    penaltyMoney: 7000,
    penaltyRep: 1
  },
  {
    id: 'serve_20',
    title: 'Nagyüzemi ügyfélfogadás',
    desc: 'Szolgáljon ki legalább 20 ügyfelet a mai nap végéig!',
    icon: 'fa-users-gear',
    difficulty: 'Közepes',
    targetType: 'min_served',
    targetValue: 20,
    rewardMoney: 24000,
    rewardRep: 2,
    penaltyMoney: 8000,
    penaltyRep: 1
  },
  {
    id: 'doc_assist_2',
    title: 'Segítőkész hivatal',
    desc: 'Segítsen legalább 2 hiányzó mellékletű ügyiratnál a helyszínen!',
    icon: 'fa-file-circle-check',
    difficulty: 'Könnyű',
    targetType: 'min_doc_assists',
    targetValue: 2,
    rewardMoney: 16000,
    rewardRep: 3,
    penaltyMoney: 5000,
    penaltyRep: 0
  },
  {
    id: 'no_broken_desk',
    title: 'Műszaki fegyelem',
    desc: 'Egyetlen ablak se hibásodjon meg napközben (javítsa vagy előzze meg időben)!',
    icon: 'fa-screwdriver-wrench',
    difficulty: 'Közepes',
    targetType: 'no_broken_desk',
    targetValue: 1,
    rewardMoney: 20000,
    rewardRep: 2,
    penaltyMoney: 6000,
    penaltyRep: 1
  },
  {
    id: 'profit_35k',
    title: 'Pluszos kassza',
    desc: 'Termeljen legalább 35 000 Ft napi bruttó illetékbevételt!',
    icon: 'fa-coins',
    difficulty: 'Könnyű',
    targetType: 'min_revenue',
    targetValue: 35000,
    rewardMoney: 15000,
    rewardRep: 2,
    penaltyMoney: 5000,
    penaltyRep: 0
  },
  {
    id: 'serve_28_strict',
    title: 'Minisztériumi csúcsnap',
    desc: 'Zárjon le legalább 28 ügyet úgy, hogy legfeljebb 1 ügyfél távozik!',
    icon: 'fa-trophy',
    difficulty: 'Extra nehéz',
    targetType: 'served_and_max_left',
    targetValue: 28,
    maxLeft: 1,
    rewardMoney: 38000,
    rewardRep: 6,
    penaltyMoney: 14000,
    penaltyRep: 2
  }
];

export const buildDynamicBonusTask = (template, simState) => {
  if (!template) return null;
  const stats = simState?.stats || {};
  const eod = simState?.endOfDaySummary || {};
  const prevRevenue = Math.max(0, Math.round(Number(stats.dailyIncome ?? eod.income ?? 0)));
  const prevServed = Math.max(0, Math.round(Number(stats.dailyServed ?? eod.served ?? 0)));
  const prevLeft = Math.max(0, Math.round(Number(stats.dailyWalkouts ?? stats.dailyLeft ?? eod.walkouts ?? 0)));
  const prevBeforeNoon = Math.max(0, Math.round(Number(stats.dailyServedBeforeNoon || 0)));
  const prevDocAssists = Math.max(0, Math.round(Number(stats.dailyDocAssists || 0)));
  const prevRep = Math.max(0, Math.min(100, Math.round(Number(simState?.reputation ?? 80))));
  const desksOpen = Math.max(1, (simState?.desks || []).filter(d => d.clerk && !d.clerk.sickToday).length);

  const task = { ...template };

  switch (template.targetType) {
    case 'min_revenue': {
      if (prevRevenue > 0) {
        const target = Math.max(10000, Math.round((prevRevenue * 1.2) / 1000) * 1000);
        task.targetValue = target;
        task.desc = `Termeljen az előző napi bevételhez (${prevRevenue.toLocaleString('hu-HU')} Ft) képest +20%-kal többet: legalább ${target.toLocaleString('hu-HU')} Ft napi bruttó illetékbevételt!`;
      } else {
        const target = Math.max(20000, Math.round((desksOpen * 12000) / 1000) * 1000);
        task.targetValue = target;
        task.desc = `Termeljen legalább ${target.toLocaleString('hu-HU')} Ft napi bruttó illetékbevételt!`;
      }
      break;
    }
    case 'min_served': {
      if (prevServed > 0) {
        const target = Math.max(prevServed + 2, Math.round(prevServed * 1.15));
        task.targetValue = target;
        task.desc = `Szolgáljon ki az előző naphoz (${prevServed} ügy) képest +15%-kal több ügyfelet: legalább ${target} lezárt ügyet a nap végéig!`;
      } else {
        const target = Math.max(8, desksOpen * 6);
        task.targetValue = target;
        task.desc = `Szolgáljon ki legalább ${target} ügyfelet a mai nap végéig!`;
      }
      break;
    }
    case 'served_before_noon': {
      if (prevBeforeNoon > 0) {
        const target = Math.max(prevBeforeNoon + 2, Math.round(prevBeforeNoon * 1.2));
        task.targetValue = target;
        task.desc = `Zárjon le déli 12:00 előtt az előző napi délelőtti eredményhez (${prevBeforeNoon} ügy) képest +20%-kal többet: legalább ${target} ügyet!`;
      } else {
        const target = Math.max(4, Math.round((prevServed || desksOpen * 6) * 0.45));
        task.targetValue = target;
        task.desc = `Zárjon le legalább ${target} ügyet déli 12:00 előtt!`;
      }
      break;
    }
    case 'min_rep': {
      if (prevRep < 92) {
        const target = Math.min(96, prevRep + 4);
        task.targetValue = target;
        task.desc = `Növelje a hivatali elégedettséget a jelenlegi ${prevRep}%-ról legalább ${target}%-ra (+${target - prevRep}%) a műszak végére!`;
      } else {
        const target = Math.min(96, Math.max(prevRep, 94));
        task.targetValue = target;
        task.desc = `Tartsa csúcsformában a hivatalt: zárja a műszakot legalább ${target}%-os elégedettséggel (jelenlegi: ${prevRep}%)!`;
      }
      break;
    }
    case 'max_left': {
      if (prevLeft >= 3) {
        const target = Math.max(0, Math.floor(prevLeft / 2));
        task.targetValue = target;
        task.desc = `Csökkentse legalább a felére a távozók számát az előző naphoz (${prevLeft} fő) képest: ma legfeljebb ${target} ügyfél távozhat dühösen!`;
      } else if (prevLeft > 0) {
        task.targetValue = 0;
        task.desc = `Javítson az előző napi eredményen (${prevLeft} távozó): ma egyetlen ügyfél se távozzon dühösen (0 távozó)!`;
      } else {
        task.targetValue = 0;
        task.desc = 'Ismételje meg a hibátlan sorozatot: ma se távozzon egyetlen ügyfél sem dühösen (0 távozó)!';
      }
      break;
    }
    case 'min_doc_assists': {
      if (prevDocAssists > 0) {
        const target = Math.min(8, prevDocAssists + 1);
        task.targetValue = target;
        task.desc = `Segítsen az előző napinál (${prevDocAssists} eset) legalább eggyel több hiányzó mellékletű ügyiratnál: összesen legalább ${target} alkalommal!`;
      } else {
        task.targetValue = 2;
        task.desc = 'Segítsen legalább 2 hiányzó mellékletű ügyiratnál a helyszínen!';
      }
      break;
    }
    case 'served_and_max_left': {
      const maxLeft = prevLeft >= 3 ? Math.max(1, Math.floor(prevLeft / 2)) : 1;
      task.maxLeft = maxLeft;
      if (prevServed > 0) {
        const target = Math.max(prevServed + 4, Math.round(prevServed * 1.25));
        task.targetValue = target;
        task.desc = `Törjön csúcsra az előző naphoz (${prevServed} ügy) képest +25%-kal: zárjon le legalább ${target} ügyet úgy, hogy legfeljebb ${maxLeft} ügyfél távozik!`;
      } else {
        const target = Math.max(14, desksOpen * 7);
        task.targetValue = target;
        task.desc = `Zárjon le legalább ${target} ügyet úgy, hogy legfeljebb ${maxLeft} ügyfél távozik!`;
      }
      break;
    }
    case 'no_broken_desk': {
      if (simState?.hadBrokenDeskToday) {
        task.desc = 'Tegnap volt leállt ablak — ma javítson rajta: egyetlen ablak se hibásodjon meg napközben!';
      }
      break;
    }
    default:
      break;
  }

  return task;
};

export const pickDailyBonusTask = (simState, dailyEvent, openHour = 10) => {
  const desksOpen = (simState?.desks || []).filter(d => d.clerk && !d.clerk.sickToday).length;
  const eventId = dailyEvent?.id || null;
  let preferredIds = [];
  if (eventId === 'PAPER_SHORTAGE' || eventId === 'POSTAL_STRIKE') preferredIds = ['doc_assist_2', 'rep_85'];
  else if (eventId === 'HEATWAVE') preferredIds = ['zero_left', 'rep_85'];
  else if (eventId === 'LOCAL_TV_CREW' || eventId === 'CENTRAL_AUDIT') preferredIds = ['zero_left', 'rep_85'];
  else if (eventId === 'ONLINE_OUTAGE') preferredIds = ['serve_20', 'profit_35k'];

  const pool = DAILY_BONUS_TASKS.filter(t => {
    if (t.id === 'serve_28_strict' && desksOpen < 2) return false;
    if (t.id === 'serve_20' && desksOpen < 2) return false;
    if (t.id === 'noon_sprint' && (desksOpen < 2 || openHour >= 12)) return false;
    return true;
  });

  let chosen = null;
  if (preferredIds.length > 0 && Math.random() < 0.65) {
    const pref = pool.filter(t => preferredIds.includes(t.id));
    if (pref.length > 0) chosen = pref[Math.floor(Math.random() * pref.length)];
  }
  if (!chosen) {
    chosen = pool[Math.floor(Math.random() * pool.length)] || DAILY_BONUS_TASKS[0];
  }
  return buildDynamicBonusTask(chosen, simState);
};

export const evaluateDailyBonusTask = (task, simState) => {
  if (!task || !simState) return null;
  const stats = simState.stats || {};
  const served = stats.dailyServed || 0;
  const left = stats.dailyWalkouts ?? stats.dailyLeft ?? 0;
  const revenue = stats.dailyIncome ?? stats.dailyRevenue ?? 0;
  const rep = Math.round(simState.reputation || 0);
  const beforeNoon = stats.dailyServedBeforeNoon || 0;
  const docAssists = stats.dailyDocAssists || 0;
  const hadBroken = Boolean(simState.hadBrokenDeskToday);

  let success = false;
  let progressLabel = '';
  switch (task.targetType) {
    case 'max_left':
      success = left <= task.targetValue;
      progressLabel = `${left} távozó (cél: ≤${task.targetValue})`;
      break;
    case 'served_before_noon':
      success = beforeNoon >= task.targetValue;
      progressLabel = `${beforeNoon} ügy dél előtt (cél: ${task.targetValue})`;
      break;
    case 'min_rep':
      success = rep >= task.targetValue;
      progressLabel = `${rep}% elégedettség (cél: ${task.targetValue}%+)`;
      break;
    case 'min_served':
      success = served >= task.targetValue;
      progressLabel = `${served} lezárt ügy (cél: ${task.targetValue})`;
      break;
    case 'min_doc_assists':
      success = docAssists >= task.targetValue;
      progressLabel = `${docAssists} iratsegítség (cél: ${task.targetValue})`;
      break;
    case 'no_broken_desk':
      success = !hadBroken;
      progressLabel = hadBroken ? 'Volt leállt ablak ma' : 'Hibátlan műszaki nap';
      break;
    case 'min_revenue':
      success = revenue >= task.targetValue;
      progressLabel = `${revenue.toLocaleString('hu-HU')} Ft (cél: ${task.targetValue.toLocaleString('hu-HU')} Ft)`;
      break;
    case 'served_and_max_left':
      success = served >= task.targetValue && left <= (task.maxLeft ?? 1);
      progressLabel = `${served} ügy, ${left} távozó (cél: ${task.targetValue}+, ≤${task.maxLeft ?? 1})`;
      break;
    default:
      success = false;
  }

  return {
    task,
    success,
    progressLabel,
    moneyDelta: success ? task.rewardMoney : -task.penaltyMoney,
    repDelta: success ? task.rewardRep : -task.penaltyRep
  };
};

export const CLERK_XP_RANKS = [
  { level: 0, title: 'Újonc', shortTitle: 'Új', minXp: 0, speedBonus: 0, mentorAura: 0, badge: 'bg-slate-100 text-slate-700 border-slate-300' },
  { level: 1, title: 'Gyakorlott', shortTitle: 'Gyak.', minXp: 110, speedBonus: 0.06, mentorAura: 0, badge: 'bg-sky-50 text-sky-900 border-sky-300' },
  { level: 2, title: 'Tapasztalt', shortTitle: 'Tap.', minXp: 260, speedBonus: 0.12, mentorAura: 0, badge: 'bg-indigo-50 text-indigo-900 border-indigo-300' },
  { level: 3, title: 'Veterán Csoportvezető', shortTitle: 'Vet.', minXp: 460, speedBonus: 0.18, mentorAura: 0.08, badge: 'bg-amber-50 text-amber-950 border-amber-400' }
];

export const getClerkRankInfo = (xp = 0) => {
  const safeXp = Math.max(0, Math.floor(Number(xp) || 0));
  let current = CLERK_XP_RANKS[0];
  let next = null;
  for (let i = 0; i < CLERK_XP_RANKS.length; i++) {
    if (safeXp >= CLERK_XP_RANKS[i].minXp) {
      current = CLERK_XP_RANKS[i];
      next = CLERK_XP_RANKS[i + 1] || null;
    }
  }
  const progressPct = next
    ? Math.max(0, Math.min(100, Math.round(((safeXp - current.minXp) / (next.minXp - current.minXp)) * 100)))
    : 100;
  return { ...current, xp: safeXp, nextMinXp: next ? next.minXp : current.minXp, progressPct, isMax: !next };
};

export const getDeskMentorBonus = (desks = [], deskId) => {
  if (!Array.isArray(desks)) return 0;
  const idx = desks.findIndex(d => d.id === deskId);
  if (idx < 0) return 0;
  const neighbors = [desks[idx - 1], desks[idx + 1]].filter(Boolean);
  for (const n of neighbors) {
    if (!n.clerk || (n.clerk.sickToday && !n.clerk.substituteActive)) continue;
    const rank = getClerkRankInfo(n.clerk.xp || 0);
    if (rank.mentorAura > 0) return rank.mentorAura;
  }
  return 0;
};

export const STAFF_EVENTS = [
  {
    id: 'coffee_feud',
    title: 'Kávéfőző-vita a konyhában',
    icon: 'fa-mug-hot',
    buildText: (name) => `${name} szerint valaki mindig üresen hagyja a víztartályt a kávégépben. A fél pult a két különböző pörkölésű kapszulán vitázik.`,
    options: [
      { id: 'buy_caps', label: 'Veszek közös prémium készletet (-12 000 Ft)', money: -12000, morale: 12, rep: 1, resultText: 'Béke lett a konyhában, mindenki vidámabban kezdi a reggelt!' },
      { id: 'rules_note', label: 'Kiteszek egy laminált szabálylapot (0 Ft)', money: 0, morale: -4, rep: 0, resultText: 'A csapat sóhajtott egyet, de holnap már nem vitáznak nyíltan.' }
    ]
  },
  {
    id: 'poaching_offer',
    title: 'Átcsábítási ajánlat másik hivatalból',
    icon: 'fa-envelope-open-text',
    buildText: (name) => `A szomszéd járási hivatal jobb fizetéssel csábítja ${name} kollégát. Ma még itt van, de választ vár a holnapi indulás előtt!`,
    options: [
      { id: 'match_offer', label: 'Fizetésemelési bónusz (-26 000 Ft)', money: -26000, morale: 15, xp: 15, rep: 1, resultText: `${'Kollégánk'} marad, sőt még nagyobb lendülettel segíti az újakat!` },
      { id: 'team_appeal', label: 'Csapat-összetartásra hivatkozom (0 Ft)', money: 0, morale: -10, rep: 0, resultText: 'Maradt a jó közösség miatt, de láthatóan csalódott lett.' },
      { id: 'let_go_replace', label: 'Sok sikert! Új kolléga felvétele (-10 000 Ft)', money: -10000, replaceClerk: true, resultText: 'Méltósággal búcsúztunk, reggelre új, lelkes ügyintéző ül az ablakhoz.' }
    ]
  },
  {
    id: 'birthday_cake',
    title: 'Kerek évforduló a pultnál',
    icon: 'fa-cake-candles',
    buildText: (name) => `${name} ma pontosan egy éve dolgozik (vagy tartja magát töretlenül) az ügyfélszolgálatban. A kollégák összegyűltek egy kis ünneplésre!`,
    options: [
      { id: 'buy_cake', label: 'Cukrászda-torta és virág (-14 000 Ft)', money: -14000, morale: 16, rep: 2, xp: 10, resultText: 'Még két várakozó ügyfél is kapott egy szeletet, remek lett a hangulat!' },
      { id: 'just_card', label: 'Aláírt üdvözlőlap (0 Ft)', money: 0, morale: 4, rep: 0, resultText: 'Kedves gesztus, mindenki mosolygott egy percet.' }
    ]
  },
  {
    id: 'burnout_warning',
    title: 'Kimerültség jelei',
    icon: 'fa-battery-quarter',
    buildText: (name) => `${name} már több kemény napot vitt végig pihenés nélkül, ma kétszer is rossz ablakra kattintott. Érdemes reagálni, mielőtt lebetegszik.`,
    options: [
      { id: 'paid_day_off', label: 'Fizetett pihenőnap holnapra (-16 000 Ft)', money: -16000, morale: 22, resultText: 'A kolléga hálásan köszönte — feltöltődve tér majd vissza!' },
      { id: 'coffee_and_pep', label: 'Dupla kávé és bíztatás (0 Ft)', money: 0, morale: -6, resultText: 'Hősként viseli, de érezhetően fáradt marad.' }
    ]
  },
  {
    id: 'training_request',
    title: 'Továbbképzési kérés',
    icon: 'fa-graduation-cap',
    buildText: (name) => `${name} talált egy egynapos gyorsított iktatási és ügyfélkommunikációs tanfolyamot, amelyből az egész pult profitálhat.`,
    options: [
      { id: 'fund_course', label: 'Tanfolyam támogatása (-22 000 Ft)', money: -22000, morale: 10, xp: 30, rep: 2, resultText: 'Látványos szakmai ugrás! Jelentős tapasztalatot szerzett.' },
      { id: 'self_study', label: 'Elküldöm a 180 oldalas PDF-et (0 Ft)', money: 0, morale: -3, xp: 8, resultText: 'Elolvasta az első 12 oldalt, de többet remélt.' }
    ]
  },
  {
    id: 'citizen_praise',
    title: 'Különleges ügyféldicséret',
    icon: 'fa-award',
    buildText: (name) => `Egy elégedett állampolgár háromoldalas dicsérő levelet hagyott ${name} nevére a Panaszkönyvben! Nem mindennapi pillanat.`,
    options: [
      { id: 'share_bonus', label: 'Kiemelt dicséret és jutalom (-10 000 Ft)', money: -10000, morale: 14, rep: 4, xp: 15, resultText: 'A hivatal híre gyorsan terjed, a kolléga motivációja az egekben!' },
      { id: 'frame_it', label: 'Bekeretezem a falra (0 Ft)', money: 0, morale: 6, rep: 2, xp: 8, resultText: 'Ott lóg a sorszámhúzó mellett — mindenki büszke rá!' }
    ]
  },
  {
    id: 'chair_squeak',
    title: 'Nyikorgó forgószék',
    icon: 'fa-chair',
    buildText: (name) => `${name} forgószéke minden mozdulatnál szirénázva nyikorog. A szomszédos ablaknál már az ügyfelek is összerezzennek.`,
    options: [
      { id: 'new_chair', label: 'Ergonomikus új szék (-18 000 Ft)', money: -18000, morale: 11, rep: 1, resultText: 'Csend és kényelem! A hátfájás is eltűnt.' },
      { id: 'wd40', label: 'Olajozókanna a műhelyből (0 Ft)', money: 0, morale: 3, resultText: 'Két napig biztosan bírja, bár enyhe gépolaj-szag terjeng.' }
    ]
  }
];

export const pickStaffEvent = (simState) => {
  const candidates = (simState?.desks || []).filter(d => d.clerk && !d.clerk.sickToday);
  if (candidates.length === 0) return null;
  const desk = candidates[Math.floor(Math.random() * candidates.length)];
  const lowMorale = (desk.clerk.morale ?? 75) < 50;
  let tpl;
  if (lowMorale && Math.random() < 0.6) {
    tpl = STAFF_EVENTS.find(e => e.id === 'burnout_warning') || STAFF_EVENTS[0];
  } else {
    tpl = STAFF_EVENTS[Math.floor(Math.random() * STAFF_EVENTS.length)];
  }
  const text = tpl.buildText(desk.clerk.name);
  return {
    id: `${tpl.id}_${Date.now()}`,
    templateId: tpl.id,
    deskId: desk.id,
    clerkName: desk.clerk.name,
    title: tpl.title,
    icon: tpl.icon,
    text,
    options: tpl.options.map(o => ({ ...o, resultText: o.resultText.replace('Kollégánk', desk.clerk.name) }))
  };
};

export const OFFICE_PERFORMANCE_RANKS = [
  { min: 92, rank: 'S+', title: 'Országos Mintahivatal', badge: 'bg-amber-100 text-amber-950 border-amber-400', bonus: 60000, rep: 6 },
  { min: 80, rank: 'S', title: 'Kiváló Közszolgálat', badge: 'bg-emerald-100 text-emerald-950 border-emerald-400', bonus: 42000, rep: 4 },
  { min: 65, rank: 'A', title: 'Példás Ügyintézés', badge: 'bg-sky-100 text-sky-950 border-sky-400', bonus: 25000, rep: 2 },
  { min: 48, rank: 'B', title: 'Megfelelő Működés', badge: 'bg-blue-50 text-mo-blue border-blue-300', bonus: 10000, rep: 0 },
  { min: 30, rank: 'C', title: 'Fejlesztendő Hivatal', badge: 'bg-orange-50 text-orange-950 border-orange-300', bonus: 0, rep: -2 },
  { min: 0, rank: 'D', title: 'Minisztériumi Figyelmeztetés', badge: 'bg-red-50 text-red-900 border-red-300', bonus: -15000, rep: -4 }
];

export const getPerformanceRank = (score = 0) => {
  const s = Math.max(0, Math.min(100, Math.round(Number(score) || 0)));
  for (const r of OFFICE_PERFORMANCE_RANKS) {
    if (s >= r.min) return { ...r, score: s };
  }
  return { ...OFFICE_PERFORMANCE_RANKS[OFFICE_PERFORMANCE_RANKS.length - 1], score: s };
};

export const calculateWeeklyEvaluation = (weeklyStats = {}, simState = {}) => {
  const day = Math.max(1, Number(simState.day) || 5);
  const weekNumber = Math.max(1, Math.ceil(day / 5));
  const served = Math.max(0, Number(weeklyStats.served) || 0);
  const left = Math.max(0, Number(weeklyStats.left) || 0);
  const revenue = Math.max(0, Number(weeklyStats.revenue) || 0);
  const netProfit = Number(weeklyStats.netProfit) || 0;
  const bonusTasksDone = Math.max(0, Number(weeklyStats.bonusTasksDone) || 0);
  const dilemmasDone = Math.max(0, Number(weeklyStats.dilemmasDone) || 0);
  const rep = Math.max(0, Math.min(100, Number(simState.reputation) || 0));

  const serveRatio = served / Math.max(1, served + left);
  const score = Math.round(
    Math.min(100, Math.max(0,
      rep * 0.38 +
      serveRatio * 34 +
      Math.min(14, (served / 75) * 14) +
      Math.min(8, bonusTasksDone * 3) +
      (netProfit > 0 ? Math.min(6, (netProfit / 120000) * 6) : Math.max(-8, netProfit / 40000))
    ))
  );

  const rankObj = getPerformanceRank(score);
  return {
    weekNumber,
    day,
    served,
    left,
    revenue,
    netProfit,
    bonusTasksDone,
    dilemmasDone,
    reputation: Math.round(rep),
    score: rankObj.score,
    rank: rankObj.rank,
    rankTitle: rankObj.title,
    rankBadge: rankObj.badge,
    bonusMoney: rankObj.bonus,
    repDelta: rankObj.rep,
    summaryNote:
      rankObj.rank === 'S+' ? 'A minisztériumban példaképként vetítik ki a heti grafikonjukat!'
      : rankObj.rank === 'S' ? 'Kiemelkedő teljesítmény: kevés sor, elégedett ügyfelek, stabil kassza.'
      : rankObj.rank === 'A' ? 'Szilárd, megbízható heti mérleg, dicsérő körlevéllel.'
      : rankObj.rank === 'B' ? 'A hivatal tartja a szintet, de egy kis finomhangolással sokkal több is kijönne.'
      : rankObj.rank === 'C' ? 'Érezhető a torlódás és a feszültség — érdemes fejlesztésekben vagy házirendben lépni.'
      : 'Komoly minisztériumi figyelmeztetés: sürgős beavatkozásra van szükség!'
  };
};

export const calculateCampaignScore = (simState = {}) => {
  const stats = simState.stats || {};
  const rep = Math.max(0, Math.min(100, Number(simState.reputation) || 0));
  const totalServed = Math.max(0, Number(stats.totalServed) || 0);
  const totalLeft = Math.max(0, Number(stats.totalWalkouts ?? stats.totalLeft) || 0);
  const serveRatio = totalServed / Math.max(1, totalServed + totalLeft);
  const desksCount = Array.isArray(simState.desks) ? simState.desks.length : 0;
  const catRatio = Math.min(1, ((simState.unlockedCategories || []).length) / CATEGORIES.length);
  const specRatio = Math.min(1, ((simState.unlockedSpecialDevs || []).length) / SPECIAL_CASES.length);
  const waitingCount = (simState.waitingRoomUpgrades || []).length;
  const bonusDone = Math.max(0, Number(stats.totalBonusTasksCompleted) || 0);
  const dilemmasDone = Math.max(0, Number(stats.totalDilemmasResolved) || 0);
  const moneyPts = Math.min(12, Math.max(0, ((simState.money || 0) / 800000) * 12));

  const score = Math.round(
    Math.min(100, Math.max(0,
      rep * 0.28 +
      serveRatio * 24 +
      catRatio * 12 +
      specRatio * 10 +
      Math.min(8, (waitingCount / 5) * 8) +
      Math.min(6, (desksCount / 8) * 6) +
      Math.min(6, bonusDone * 1.5 + dilemmasDone * 0.6) +
      moneyPts
    ))
  );
  const rankObj = getPerformanceRank(score);
  return {
    score: rankObj.score,
    rank: rankObj.rank,
    rankTitle: rankObj.title,
    rankBadge: rankObj.badge,
    totalServed,
    totalLeft,
    reputation: Math.round(rep),
    bonusTasksCompleted: bonusDone,
    dilemmasResolved: dilemmasDone
  };
};
