import pmLiveSceneUrl from '../../assets/images/pm_live_scene.jpg';
import pmLivePortraitUrl from '../../assets/images/pm_live_portrait.jpg';

export const PM_LIVE_SCENE_URL = pmLiveSceneUrl;
export const PM_LIVE_PORTRAIT_URL = pmLivePortraitUrl;

export const PM_LIVE_REACTIONS = {
  opening:
    'Köszöntöm a kedves nézőket! Itt vagyunk a Kormányablakban — most élőben megnézzük, hogyan szolgálják ki a magyar embereket!',
  high:
    'Ne féljetek, hamarosan minden hivatal így fog működni! Lépésről lépésre, tégláról téglára!',
  zero: 'Vége van, kicsi!',
  lowWarning:
    'Figyelem, kedves nézők, kezd szétesni a sor! Így nem maradhat, gyorsan össze kell szedni a hivatalt!',
  positiveEmojis: ['❤️', '👍', '🔥', '👏'],
  negativeEmojis: ['😡', '👎', '😤', '💢']
};

export const createInitialPmLiveState = (openHour = 8) => ({
  satisfaction: 50,
  peakSatisfaction: 50,
  viewers: 14800,
  peakViewers: 14800,
  highMoodTriggered: false,
  lastQuote: PM_LIVE_REACTIONS.opening,
  lastDelta: 0,
  usedScenarioIds: [],
  nextPromptAt: openHour * 3600 + 3600 + Math.floor(Math.random() * 1800),
  interruptionsAnswered: 0,
  reactionPulse: { kind: 'positive', seq: 1 }
});

export const PM_LIVE_SCENARIOS = [
  {
    id: 'slow_queue',
    triggerContext: 'queue',
    topicBadge: 'Sorban állás • Élő számonkérés',
    question:
      '„Látják ezt, kedves nézők? A magyar emberek órákat állnak sorban egyetlen pecsétért, miközben a leváltott rogáni propagandaminisztérium szerint minden tökéletesen működik. Mondja, kolléga, mi tart ennyi ideig?”',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: '„Miniszterelnök úr, a csúcsidő miatt torlódás alakult ki, de minden ablak teljes kapacitással dolgozik, és már gyorsítjuk az ügymenetet.”',
        delta: 8,
        reply:
          '„Így kell ezt! Nem magyarázkodni, hanem dolgozni — lépésről lépésre, tégláról téglára rendbe tesszük a sorokat!”'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: '„Igaza van, Miniszterelnök úr, az eddigi tempó kevés volt — azonnal friss presszót főzünk és felpörgetjük az ablakokat!”',
        delta: 5,
        reply:
          '„Nagyszerű, ezt hallják a nézők is! Árad a rendszerváltás, még a kávégép is pörögjön!”'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Éles',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: '„Ha a stáb nem állna a sorszámhúzó előtt, talán gyorsabban haladna a munka, Miniszterelnök úr.”',
        delta: -11,
        reply:
          '„Na látják, kedves nézők? Mindig más a hibás! Pedig semmi nem lesz elfelejtve, minden fel lesz jegyezve, és minden el lesz rendezve.”'
      }
    ]
  },
  {
    id: 'system_crash',
    triggerContext: 'server_or_broken',
    topicBadge: 'Rendszerhiba • Technikai kontroll',
    question:
      '„Mi történt, lefagyott a gép? Úgy látszik, Tóni, Barbara és Ádám idejében nem jutott pénz normális eszközökre. Mit mondjunk most az itt várakozóknak?”',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: '„Miniszterelnök úr, már indítjuk a központi KEK KH újraindítást és a tartalék nyomtatást — két perc múlva újra teljes gőzzel halad a sor.”',
        delta: 9,
        reply:
          '„Na ez a nemzeti minimum: ha elromlik a rendszer, nem pánikolunk, hanem azonnal megoldjuk!”'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: '„Teljesen igaza van, Miniszterelnök úr, korszerűsítés kell — addig kézzel egyeztetjük az iratokat, senkit nem küldünk el!”',
        delta: 4,
        reply:
          '„Így van, ne féljetek! A magyar emberek számíthatnak a tisztességes ügyintézőkre!”'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Támadó',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: '„A központi szerverhez nekünk semmi közünk, Miniszterelnök úr, tessék az üzemeltetőnél reklamálni!”',
        delta: -12,
        reply:
          '„Mutogatásból már elég volt, kolléga! Az itt várakozó emberek megoldást akarnak, nem kifogásokat!”'
      }
    ]
  },
  {
    id: 'missing_paperwork',
    triggerContext: 'missing_doc',
    topicBadge: 'Hiányzó melléklet • Bürokratikus kérdés',
    question:
      '„Nézzenek ide! Már megint egy pecsétes melléklet hiányzik, és az ügyfélnek vissza kellene jönnie? Miért kell ennyire túlbonyolítani a magyar emberek életét?”',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: '„Miniszterelnök úr, a jogszabály kötelez rá, de helyben segítünk kitölteni az adatlapot, így senkinek nem kell fölöslegesen visszajönnie.”',
        delta: 8,
        reply:
          '„Ez az emberséges állam! Haza, szeretet, összefogás — még egy formanyomtatványnál is!”'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: '„Miniszterelnök úr, nálunk is régóta érthetetlen ez a papírhegy — amint lehet, egyetlen digitális kattintássá egyszerűsítjük!”',
        delta: 5,
        reply:
          '„Pontosan! Lépésről lépésre, tégláról téglára leépítjük a felesleges bürokráciát!”'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Rideg',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: '„Aki nem olvassa el a hirdetményt otthon, az sajnos húzzon holnap új sorszámot, Miniszterelnök úr.”',
        delta: -10,
        reply:
          '„Hát ez a régi iskola, kedves nézők... Ezen a hozzáálláson bizony sürgősen változtatni fogunk!”'
      }
    ]
  },
  {
    id: 'propaganda_check',
    triggerContext: 'any',
    topicBadge: 'Valóságellenőrzés • Élő kamerák',
    question:
      '„A Rogán művek teleplakátolta az országot azzal, hogy minden ügy öt perc alatt kész. Ön itt ül a pultnál: mi az igazság, kolléga?”',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: '„Miniszterelnök úr, egy alapokmány gyors, de egy összetett tulajdoni vagy hatósági ügy komoly ellenőrzést és időt igényel — ebben nincs csoda.”',
        delta: 7,
        reply:
          '„Őszinte, tiszta beszéd — pontosan ez a nemzeti minimum! A nézők is értékelik az igazságot.”'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: '„A plakátok helyett nálunk valódi munka folyik, Miniszterelnök úr — nézzék a kijelzőt, sorra dőlnek a mai ügyek!”',
        delta: 6,
        reply:
          '„Hallják ezt? Árad a rendszerváltás, itt nem a látszat, hanem a teljesítmény számít!”'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Kitérő',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: '„Én nem nyilatkozom kamerának, Miniszterelnök úr, csak a hivatalvezetői utasítást hajtom végre.”',
        delta: -9,
        reply:
          '„Értem én, kolléga, de a közszolgálat nyilvános ügy! A kamerák előtt sem árt egy kis nyitottság.”'
      }
    ]
  },
  {
    id: 'coffee_and_pace',
    triggerContext: 'any',
    topicBadge: 'Nézői kommentek • Tempó',
    question:
      '„Több tízezren néznek minket élőben! Azt írják kommentben, hogy ilyen tempó mellett dupla presszó járna a csapatnak. Hogy bírják a terhelést?”',
    options: [
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Pörgős',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: '„Köszönjük a szurkolást a nézőknek és a bizalmat, Miniszterelnök úr! Ha kell, kávészünet nélkül is tartjuk a pultot záróráig!”',
        delta: 8,
        reply:
          '„Talpra, magyarok! Ilyen lendülettel tényleg új korszak kezdődik a közszolgáltatásban!”'
      },
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: '„Miniszterelnök úr, szervezett műszakokkal és szakvizsgázott ügyintézőkkel bírjuk a rohamot, a minőség rovására nem sietünk.”',
        delta: 6,
        reply:
          '„Profi munka, le a kalappal! A magyar emberek pontosan ilyen kiszolgálást érdemelnek.”'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Feszült',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: '„Túl sokan vannak a váróban, a kamerák meg csak felesleges feszültséget okoznak, Miniszterelnök úr!”',
        delta: -8,
        reply:
          '„A nézők látni akarják, mire megy el az adójuk! Ezt a figyelmet bizony szokni kell.”'
      }
    ]
  },
  {
    id: 'waiting_room_comfort',
    triggerContext: 'queue',
    topicBadge: 'Váróterem • Állampolgári komfort',
    question:
      '„Nézzék meg ezt a várótermet! Sok helyen még egy pohár víz sincs, amíg a magyar emberek a sorszámukra várnak. Náluk mi a terv a kényelemre?”',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: '„Miniszterelnök úr, első körben ballonos vízautomatát, kényelmes székeket és gyors önkiszolgáló terminált telepítünk a váróba.”',
        delta: 8,
        reply:
          '„Konkrét terv, nulla mellébeszélés! Lépésről lépésre, tégláról téglára így lesz modern minden hivatal!”'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: '„Igaza van, Miniszterelnök úr, itt nemcsak pecsét kell, hanem tisztelet és méltó várakozás minden családnak!”',
        delta: 5,
        reply:
          '„Ne féljetek, kedves nézők, végre valódi változás jön a várótermekben is!”'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Elutasító',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: '„Ez egy hivatal, nem kávéház, Miniszterelnök úr — mindenki bírja ki állva azt a húsz percet!”',
        delta: -10,
        reply:
          '„Hoppá, hallották ezt a nézők?! Pont ettől a lekezelő szemlélettől kell megszabadulni!”'
      }
    ]
  },
  {
    id: 'digital_portal',
    triggerContext: 'any',
    topicBadge: 'Digitalizáció • Chat kérdés',
    question:
      '„Sokan kérdezik az élő chatben: miért kell még ma is személyesen bejönni egy egyszerű igazolásért? Mikor működik majd minden egy kattintással?”',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: '„Miniszterelnök úr, a DÁP és az Ügyfélkapu+ már sok ügyet kivált, de aki digitálisan bizonytalan, annak személyesen is biztos kezet nyújtunk.”',
        delta: 8,
        reply:
          '„Tökéletes válasz! Digitális alapok, emberközeli segítség — ez a nemzeti minimum!”'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: '„Nagyon várjuk az igazi elektronikus ügyintézést, Miniszterelnök úr — addig is mindenkihez van egy kedves szavunk a pultnál!”',
        delta: 6,
        reply:
          '„Haza, szeretet, összefogás és tiszta digitális állam — ezt építjük együtt!”'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Bizonytalan',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: '„A papírpecsét a biztos, Miniszterelnök úr, én amúgy sem bízom az elektronikus rendszerekben.”',
        delta: -9,
        reply:
          '„Ezzel a hozzáállással a huszadik században ragadunk! Semmi nem lesz elfelejtve, ezt is feljegyeztük.”'
      }
    ]
  },
  {
    id: 'high_praise_check',
    triggerContext: 'high_sat',
    topicBadge: 'Dicséret a kamerák előtt',
    question:
      '„Nézzék, mennyire gördülékenyen mennek az ablakok! Ha a rogáni propagandaminisztérium látná, hogy valódi munkával is lehet sikert elérni, csak néznének. Mi a titkuk?”',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: '„Miniszterelnök úr, jól beosztott csapat, folyamatos képzés és figyelmes ügyfélkezelés — ez minden hivatalban megvalósítható.”',
        delta: 9,
        reply:
          '„Ne féljetek, hamarosan minden hivatal így fog működni! Lépésről lépésre, tégláról téglára!”'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Csapatépítő',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: '„Szívvel-lélekkel dolgozunk a magyar emberekért, Miniszterelnök úr — köszönjük, hogy élőben is megmutatják a munkánkat!”',
        delta: 7,
        reply:
          '„Talpra, magyarok! Repülnek a szívecskék az élő adásban, fantasztikus teljesítmény!”'
      },
      {
        id: 'defensive',
        toneLabel: 'Kishitű / Fanyar',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: '„Ne kiabáljuk el, Miniszterelnök úr, bármelyik pillanatban befuthat egy újabb távolsági busz vagy szerverleállás.”',
        delta: -8,
        reply:
          '„Kicsit több önbizalmat, kolléga! A nézők erőt és elszántságot akarnak látni, nem pesszimizmust!”'
      }
    ]
  }
];

export const pickPmLiveScenario = (simState) => {
  const used = Array.isArray(simState?.pmLive?.usedScenarioIds) ? simState.pmLive.usedScenarioIds : [];
  const unused = PM_LIVE_SCENARIOS.filter((s) => !used.includes(s.id));
  const pool = unused.length > 0 ? unused : PM_LIVE_SCENARIOS;

  const hasBrokenDesk = Array.isArray(simState?.desks) && simState.desks.some((d) => d.condition === 0);
  const hasMissingDoc = Array.isArray(simState?.desks) && simState.desks.some((d) => d.activeCustomer?.docPending);
  const queueLen = simState?.queue?.length || 0;
  const liveSat = simState?.pmLive?.satisfaction ?? 50;

  let preferredContext = 'any';
  if (simState?.serverStatus !== 'online' || hasBrokenDesk) {
    preferredContext = 'server_or_broken';
  } else if (hasMissingDoc) {
    preferredContext = 'missing_doc';
  } else if (queueLen >= 5) {
    preferredContext = 'queue';
  } else if (liveSat >= 75) {
    preferredContext = 'high_sat';
  }

  const contextual = pool.filter((s) => s.triggerContext === preferredContext);
  if (contextual.length > 0) {
    return {
      scenario: contextual[Math.floor(Math.random() * contextual.length)],
      resetUsed: unused.length === 0
    };
  }
  return {
    scenario: pool[Math.floor(Math.random() * pool.length)],
    resetUsed: unused.length === 0
  };
};
