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
  lastPromptAt: 0,
  nextPromptAt: openHour * 3600 + 1200 + Math.floor(Math.random() * 900),
  interruptionsAnswered: 0,
  reactionPulse: { kind: 'positive', seq: 1 }
});

export const PM_LIVE_SCENARIOS = [
  {
    id: 'slow_queue',
    triggerContext: 'queue',
    topicBadge: 'Sorban állás • Élő számonkérés',
    question:
      'Látják ezt, kedves nézők? A magyar emberek órákat állnak sorban egyetlen pecsétért, miközben a leváltott rogáni propagandaminisztérium még azt hazudta, hogy minden tökéletesen működött — máig az ő káoszukat takarítjuk. Mondja, kolléga, mi tart ennyi ideig?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, a csúcsidő miatt torlódás alakult ki, de minden ablak teljes kapacitással dolgozik, és már gyorsítjuk az ügymenetet.',
        delta: 8,
        reply:
          'Így kell ezt! Nem magyarázkodni, hanem dolgozni — lépésről lépésre, tégláról téglára rendbe tesszük a sorokat!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Igaza van, Miniszterelnök úr, az eddigi tempó kevés volt — azonnal friss presszót főzünk és felpörgetjük az ablakokat!',
        delta: 5,
        reply:
          'Nagyszerű, ezt hallják a nézők is! Árad a rendszerváltás, még a kávégép is pörögjön!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Éles',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'Ha a stáb nem állna a sorszámhúzó előtt, talán gyorsabban haladna a munka, Miniszterelnök úr.',
        delta: -11,
        reply:
          'Na látják, kedves nézők? Mindig más a hibás! Pedig semmi nem lesz elfelejtve, minden fel lesz jegyezve, és minden el lesz rendezve.'
      }
    ]
  },
  {
    id: 'system_crash',
    triggerContext: 'server_or_broken',
    topicBadge: 'Rendszerhiba • Technikai kontroll',
    question:
      'Mi történt, lefagyott a gép? Úgy látszik, Tóni, Barbara és Ádám idejében nem jutott pénz normális eszközökre. Mit mondjunk most az itt várakozóknak?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, már indítjuk a központi KEK KH újraindítást és a tartalék nyomtatást — két perc múlva újra teljes gőzzel halad a sor.',
        delta: 9,
        reply:
          'Na ez a nemzeti minimum: ha elromlik a rendszer, nem pánikolunk, hanem azonnal megoldjuk!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Teljesen igaza van, Miniszterelnök úr, korszerűsítés kell — addig kézzel egyeztetjük az iratokat, senkit nem küldünk el!',
        delta: 4,
        reply:
          'Így van, ne féljetek! A magyar emberek számíthatnak a tisztességes ügyintézőkre!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Támadó',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'A központi szerverhez nekünk semmi közünk, Miniszterelnök úr, tessék az üzemeltetőnél reklamálni!',
        delta: -12,
        reply:
          'Mutogatásból már elég volt, kolléga! Az itt várakozó emberek megoldást akarnak, nem kifogásokat!'
      }
    ]
  },
  {
    id: 'missing_paperwork',
    triggerContext: 'missing_doc',
    topicBadge: 'Hiányzó melléklet • Bürokratikus kérdés',
    question:
      'Nézzenek ide! Már megint egy pecsétes melléklet hiányzik, és az ügyfélnek vissza kellene jönnie? Miért kell ennyire túlbonyolítani a magyar emberek életét?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, a jogszabály kötelez rá, de helyben segítünk kitölteni az adatlapot, így senkinek nem kell fölöslegesen visszajönnie.',
        delta: 8,
        reply:
          'Ez az emberséges állam! Haza, szeretet, összefogás — még egy formanyomtatványnál is!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Miniszterelnök úr, nálunk is régóta érthetetlen ez a papírhegy — amint lehet, egyetlen digitális kattintássá egyszerűsítjük!',
        delta: 5,
        reply:
          'Pontosan! Lépésről lépésre, tégláról téglára leépítjük a felesleges bürokráciát!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Rideg',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'Aki nem olvassa el a hirdetményt otthon, az sajnos húzzon holnap új sorszámot, Miniszterelnök úr.',
        delta: -10,
        reply:
          'Hát ez a régi iskola, kedves nézők... Ezen a hozzáálláson bizony sürgősen változtatni fogunk!'
      }
    ]
  },
  {
    id: 'propaganda_check',
    triggerContext: 'any',
    topicBadge: 'Valóságellenőrzés • Élő kamerák',
    question:
      'A leváltott Rogán művek éveken át azzal plakátolta tele az országot, hogy minden ügy öt perc alatt kész volt — aztán itt maradt ránk a valóság. Ön itt ül a pultnál: mi az igazság, kolléga?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, egy alapokmány gyors, de egy összetett tulajdoni vagy hatósági ügy komoly ellenőrzést és időt igényel — ebben nincs csoda.',
        delta: 7,
        reply:
          'Őszinte, tiszta beszéd — pontosan ez a nemzeti minimum! A nézők is értékelik az igazságot.'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'A plakátok helyett nálunk valódi munka folyik, Miniszterelnök úr — nézzék a kijelzőt, sorra dőlnek a mai ügyek!',
        delta: 8,
        reply:
          'Hallják ezt? Árad a rendszerváltás, itt nem a látszat, hanem a teljesítmény számít!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Kitérő',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'Én nem nyilatkozom kamerának, Miniszterelnök úr, csak a hivatalvezetői utasítást hajtom végre.',
        delta: -9,
        reply:
          'Értem én, kolléga, de a közszolgálat nyilvános ügy! A kamerák előtt sem árt egy kis nyitottság.'
      }
    ]
  },
  {
    id: 'coffee_and_pace',
    triggerContext: 'any',
    topicBadge: 'Nézői kommentek • Tempó',
    question:
      'Több tízezren néznek minket élőben! Azt írják kommentben, hogy ilyen tempó mellett dupla presszó járna a csapatnak. Hogy bírják a terhelést?',
    options: [
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Pörgős',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Köszönjük a szurkolást a nézőknek és a bizalmat, Miniszterelnök úr! Ha kell, kávészünet nélkül is tartjuk a pultot záróráig!',
        delta: 8,
        reply:
          'Talpra, magyarok! Ilyen lendülettel tényleg új korszak kezdődik a közszolgáltatásban!'
      },
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, szervezett műszakokkal és szakvizsgázott ügyintézőkkel bírjuk a rohamot, a minőség rovására nem sietünk.',
        delta: 6,
        reply:
          'Profi munka, le a kalappal! A magyar emberek pontosan ilyen kiszolgálást érdemelnek.'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Feszült',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'Túl sokan vannak a váróban, a kamerák meg csak felesleges feszültséget okoznak, Miniszterelnök úr!',
        delta: -8,
        reply:
          'A nézők látni akarják, mire megy el az adójuk! Ezt a figyelmet bizony szokni kell.'
      }
    ]
  },
  {
    id: 'waiting_room_comfort',
    triggerContext: 'queue',
    topicBadge: 'Váróterem • Állampolgári komfort',
    question:
      'Nézzék meg ezt a várótermet! Sok helyen még egy pohár víz sincs, amíg a magyar emberek a sorszámukra várnak. Náluk mi a terv a kényelemre?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, első körben ballonos vízautomatát, kényelmes székeket és gyors önkiszolgáló terminált telepítünk a váróba.',
        delta: 8,
        reply:
          'Konkrét terv, nulla mellébeszélés! Lépésről lépésre, tégláról téglára így lesz modern minden hivatal!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Igaza van, Miniszterelnök úr, itt nemcsak pecsét kell, hanem tisztelet és méltó várakozás minden családnak!',
        delta: 5,
        reply:
          'Ne féljetek, kedves nézők, végre valódi változás jön a várótermekben is!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Elutasító',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'Ez egy hivatal, nem kávéház, Miniszterelnök úr — mindenki bírja ki állva azt a húsz percet!',
        delta: -10,
        reply:
          'Hoppá, hallották ezt a nézők?! Pont ettől a lekezelő szemlélettől kell megszabadulni!'
      }
    ]
  },
  {
    id: 'digital_portal',
    triggerContext: 'any',
    topicBadge: 'Digitalizáció • Chat kérdés',
    question:
      'Sokan kérdezik az élő chatben: miért kell még ma is személyesen bejönni egy egyszerű igazolásért? Mikor működik majd minden egy kattintással?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, a DÁP és az Ügyfélkapu+ már sok ügyet kivált, de aki digitálisan bizonytalan, annak személyesen is biztos kezet nyújtunk.',
        delta: 8,
        reply:
          'Tökéletes válasz! Digitális alapok, emberközeli segítség — ez a nemzeti minimum!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Nagyon várjuk az igazi elektronikus ügyintézést, Miniszterelnök úr — addig is mindenkihez van egy kedves szavunk a pultnál!',
        delta: 6,
        reply:
          'Haza, szeretet, összefogás és tiszta digitális állam — ezt építjük együtt!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Bizonytalan',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'A papírpecsét a biztos, Miniszterelnök úr, én amúgy sem bízom az elektronikus rendszerekben.',
        delta: -9,
        reply:
          'Ezzel a hozzáállással a huszadik században ragadunk! Semmi nem lesz elfelejtve, ezt is feljegyeztük.'
      }
    ]
  },
  {
    id: 'high_praise_check',
    triggerContext: 'high_sat',
    topicBadge: 'Dicséret a kamerák előtt',
    question:
      'Nézzék, mennyire gördülékenyen mennek az ablakok! A leváltott rogáni propagandaminisztérium annak idején el sem hitte volna, hogy valódi munkával is lehet ilyen sikert elérni. Mi a titkuk?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, jól beosztott csapat, folyamatos képzés és figyelmes ügyfélkezelés — ez minden hivatalban megvalósítható.',
        delta: 7,
        reply:
          'Ne féljetek, hamarosan minden hivatal így fog működni! Lépésről lépésre, tégláról téglára!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Csapatépítő',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Szívvel-lélekkel dolgozunk a magyar emberekért, Miniszterelnök úr — köszönjük, hogy élőben is megmutatják a munkánkat!',
        delta: 9,
        reply:
          'Talpra, magyarok! Repülnek a szívecskék az élő adásban, fantasztikus teljesítmény!'
      },
      {
        id: 'defensive',
        toneLabel: 'Kishitű / Fanyar',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'Ne kiabáljuk el, Miniszterelnök úr, bármelyik pillanatban befuthat egy újabb távolsági busz vagy szerverleállás.',
        delta: -8,
        reply:
          'Kicsit több önbizalmat, kolléga! A nézők erőt és elszántságot akarnak látni, nem pesszimizmust!'
      }
    ]
  },
  {
    id: 'printer_toner_stamp',
    triggerContext: 'any',
    topicBadge: 'Irodai eszközök • Nyomtató és pecsét',
    question:
      'Hallották ezt a recsegő nyomtatót, kedves nézők? Milliárdok mentek el látványberuházásokra, közben meg egy rendes tonerért küzdenek a kollégák. Hogy állnak az eszközökkel?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Tárgyilagos',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, karbantartjuk a terminálokat és tartalék nyomtatót állítottunk hadrendbe, hogy egy irat se álljon le.',
        delta: 6,
        reply:
          'Dicséretes találékonyság! De a jó munkához korszerű eszközök is járnak — ez a nemzeti minimum!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Határozott',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Bármilyen öreg a vas, nálunk csattan a pecsét, Miniszterelnök úr — ha megérkeznek az új gépek, duplázzuk a tempót!',
        delta: 8,
        reply:
          'Hallják ezt a lendületet? Semmi nem állíthatja meg a tisztességes munkát, árad a rendszerváltás!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Búsongó',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'Örülünk, hogy egyáltalán papír van a tálcában, Miniszterelnök úr, ne tőlünk várjanak csodát!',
        delta: -9,
        reply:
          'Nem csodát várunk, csak rendet és tartást! A nézők is többre értékelik a cselekvést a panasznál.'
      }
    ]
  },
  {
    id: 'e_appointment_priority',
    triggerContext: 'any',
    topicBadge: 'E-Időpont • Nézői kérdés',
    question:
      'Egy néző azt írja az adás alá, hogy aki online foglal időpontot, előbb jut be a sorszámmal érkezők előtt. Igazságos ez így, vagy sérelmezik a sorban állók?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, az E-Időpont tervezhetővé teszi a napot, de két időpontos ügyfél után automatikusan helyszíni sorszámot hívunk.',
        delta: 9,
        reply:
          'Na kérem, ez a valódi egyensúly! Rend, kiszámíthatóság és figyelem a magyar emberek felé!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Modernizáló',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Bátorítunk mindenkit az online foglalásra, Miniszterelnök úr, így egyszerre rövidül a várótermi sor is!',
        delta: 5,
        reply:
          'Így van, lépésről lépésre okosabban szervezzük meg a közszolgáltatást!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Karcos',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'Aki nem foglalt előre interneten, az ne méltatlankodjon a sorszámhúzónál, Miniszterelnök úr.',
        delta: -11,
        reply:
          'Álljunk meg egy pillanatra! Aki személyesen jön be, annak pontosan ugyanannyi tisztelet jár!'
      }
    ]
  },
  {
    id: 'elderly_citizen_care',
    triggerContext: 'any',
    topicBadge: 'Emberközeli hivatal • Idősek segítése',
    question:
      'Nézzék, ott az egyik idős néni kicsit lassabban találja meg a szemüvegét és az igazolványát a pultnál. Ilyenkor a statisztika számít, vagy a türelem?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Emberséges',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, az idős ügyfeleknél sosem siettetünk senkit: segítünk eligazodni az iratok között, még ha két perccel tovább is tart.',
        delta: 9,
        reply:
          'Ez az, amit a nézők is látni akarnak! Haza, szeretet, összefogás — emberként bánunk mindenkivel!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Szívélyes',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Egy mosoly és egy pohár víz mindig belefér, Miniszterelnök úr — nálunk a nagyszüleink generációja kiemelt tiszteletet kap!',
        delta: 7,
        reply:
          'Szép szó, egyenes gerinc! Pontosan ilyen közszolgálatra van szüksége az országnak!'
      },
      {
        id: 'defensive',
        toneLabel: 'Hideg / Bürokratikus',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'A pultnál haladni kell, Miniszterelnök úr, különben csúszik az átlagidő és minket vesznek elő!',
        delta: -12,
        reply:
          'A számok nem írhatják felül az emberséget! Ezt bizony alaposan meg kell jegyezni!'
      }
    ]
  },
  {
    id: 'just_asking_chaos',
    triggerContext: 'interruption',
    topicBadge: 'Pultnál tolongás • Rendfenntartás',
    question:
      'Hoppá, mi ez a nyüzsgés az ablaknál? Sorszám nélkül hajol be valaki a pult fölé azzal, hogy csak kérdezni jött, miközben feltartja az ügyintézőt?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Határozott',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, udvariasan az információs pulthoz és a sorszámhúzóhoz irányítjuk, így a többi ügyfél sora nem akad el.',
        delta: 8,
        reply:
          'Határozott, mégis udvarias fellépés! Rendnek kell lennie a váróban és a pultnál is.'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Ötletes',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Pont ezért jó az előtéri infópult és a biztonsági őr, Miniszterelnök úr — azonnal útba igazítják, mire a pultnál folytatjuk a munkát!',
        delta: 6,
        reply:
          'Így működik egy jól szervezett csapat! Lépésről lépésre felszámoljuk a fejetlenséget!'
      },
      {
        id: 'defensive',
        toneLabel: 'Ideges / Kiabálós',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'Mit lehet tenni, Miniszterelnök úr, ha az emberek képtelenek kivárni a sorukat?!',
        delta: -10,
        reply:
          'Nem az állampolgár a hibás azért, ha nincs egyértelmű tájékoztatás! Nyugalmat a pultnál!'
      }
    ]
  },
  {
    id: 'overtime_and_wages',
    triggerContext: 'any',
    topicBadge: 'Tisztviselők • Élő chat kérdés',
    question:
      'Nézik a tisztviselők arcát? Mindenki becsülettel teszi a dolgát, miközben a megbecsülés sokszor elmaradt. Ön szerint mire van ma a legnagyobb szüksége az ügyintézőknek?',
    options: [
      {
        id: 'enthusiastic',
        toneLabel: 'Őszinte / Bátor',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Tisztességes bérre, működő rendszerekre és kevesebb felesleges adminisztrációra, Miniszterelnök úr — akkor öröm lesz itt dolgozni!',
        delta: 8,
        reply:
          'Egyenes beszéd, köszönöm! A magyar emberekért dolgozó közszolgák megérdemlik a megbecsülést — ne féljetek!'
      },
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, stabil informatikai háttérre, kiszámítható műszakra és támogató munkakörnyezetre van szükség a magas színvonalhoz.',
        delta: 7,
        reply:
          'Pontos diagnózis! Ezt írjuk fel legelőre: ez a nemzeti minimum a közszolgálatban.'
      },
      {
        id: 'defensive',
        toneLabel: 'Közömbös / Elhárító',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'Felesleges bármit kérni, Miniszterelnök úr, úgysem változik itt semmi.',
        delta: -9,
        reply:
          'Ezzel a beletörődéssel tényleg nem jutunk előre! De a változás már elindult, higgye el!'
      }
    ]
  },
  {
    id: 'low_satisfaction_crisis',
    triggerContext: 'low_sat',
    topicBadge: 'Krízishelyzet • Zuhanó reakciók',
    question:
      'Vigyázzon, kolléga! Záporoznak a mérges fejek a közvetítésben, zuhan a Live elégedettség! Ha nem szedik össze a hivatalt pillanatokon belül, ebből botrány lesz. Mi a mentőterv?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Kríziskezelő',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, azonnal újraindítjuk a hibás ablakokat, kávét főzünk a csapatnak és minden erőt a váró sor felszámolására fordítunk!',
        delta: 11,
        reply:
          'Na végre egy gyors, határozott döntés! Szedjük össze magunkat, kedves nézők, innen még meg lehet fordítani!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Hajrázó',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Ne írjanak le minket, kedves nézők és Miniszterelnök úr — most kapcsolunk csúcsfokozatba, egy perc alatt javulni fog a tempó!',
        delta: 7,
        reply:
          'Lássuk a tetteket a szavak után! A kamera figyel minden mozdulatot!'
      },
      {
        id: 'defensive',
        toneLabel: 'Pánikoló / Vádaskodó',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'A kommentelők otthonról könnyen kritizálnak, jöjjenek be ők ide a pult mögé, Miniszterelnök úr!',
        delta: -14,
        reply:
          'Óriási hiba, kolléga! A nézőkkel vitatkozni élő adásban biztos bukás!'
      }
    ]
  },
  {
    id: 'document_security_check',
    triggerContext: 'missing_doc',
    topicBadge: 'Adatvédelem • Okmányegyeztetés',
    question:
      'Operatőr úr, kérem fordítsa el a kamerát az iratoktól, az adatvédelem szent! De mondja, kolléga: miért kell kétszer is ellenőrizni ugyanazokat az adatokat a képernyőn?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, egyetlen elütés is hónapokra megakaszthatja az ügyfél új okmányát, ezért egyeztetjük pontosan minden adatát.',
        delta: 8,
        reply:
          'Jogos és felelősségteljes válasz! A magyar emberek személyes adatai nem játék.'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Figyelmes',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Köszönjük, hogy figyel az adatvédelemre, Miniszterelnök úr! Nálunk minden ügyfél biztos lehet benne, hogy adatai jó kezekben vannak.',
        delta: 6,
        reply:
          'Így van, a tisztesség és a pontosság kéz a kézben jár!'
      },
      {
        id: 'defensive',
        toneLabel: 'Flegma / Hanyag',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'Hát ha nem tetszik a szabályzat, legközelebb elnézzük a hibás iratokat is, Miniszterelnök úr.',
        delta: -10,
        reply:
          'Nem a pongyolaság a megoldás, hanem az értelmes, átlátható szabályozás! Ezt feljegyeztük.'
      }
    ]
  },
  {
    id: 'lunch_rush_bus',
    triggerContext: 'queue',
    topicBadge: 'Csúcsidő • Távolsági busz érkezett',
    question:
      'Nézzék, egyszerre tíz ember lépett be az ajtón! Ez a vidék valósága: egy távolsági busz mindenkit egyszerre hoz be a hivatalba. Hogyan fogadják ezt a hullámot?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szervezett',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, a gyors ügyeket az önkiszolgálóra tereljük, a négy nyitott ablakunk pedig sorban hívja be a vidékieket.',
        delta: 8,
        reply:
          'Gyors reakció, látszik, hogy kézben tartják a csúcsidőt! A magyar emberek ezért hálásak.'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Befogadó',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Minden vidékről érkezőt külön figyelemmel fogadunk, Miniszterelnök úr — senki nem mehet haza elintézetlen üggyel a délutáni buszhoz!',
        delta: 7,
        reply:
          'Szép vállalás élő adásban! Haza, szeretet, összefogás — így vigyázunk egymásra!'
      },
      {
        id: 'defensive',
        toneLabel: 'Fáradt / Elutasító',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'Miért nem osztották be jobban, mikor jönnek, Miniszterelnök úr? Egyszerre lehetetlen mindenkit kiszolgálni!',
        delta: -9,
        reply:
          'A vidéki busz menetrendjéhez kell igazodnia az államnak, nem fordítva!'
      }
    ]
  },
  {
    id: 'closing_sprint',
    triggerContext: 'late_day',
    topicBadge: 'Zárórához közel • Üzenet a nézőknek',
    question:
      'Mindjárt itt a műszak vége, de még mindig több tízezren követik a közvetítést! Mit üzen a záróhajrában a hivatalukból az országnak?',
    options: [
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Inspiráló',
        toneClass: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
        badgeClass: 'bg-emerald-700 text-white',
        text: 'Azt, hogy az utolsó sorszámig teljes erővel dolgozunk, Miniszterelnök úr — lépésről lépésre építünk egy tisztességesebb közigazgatást!',
        delta: 9,
        reply:
          'Talpra, magyarok! Hallják ezt az elszántságot? Árad a rendszerváltás minden hivatalból!'
      },
      {
        id: 'calm',
        toneLabel: 'Higgadt / Becsületes',
        toneClass: 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-950',
        badgeClass: 'bg-sky-700 text-white',
        text: 'Miniszterelnök úr, köszönjük az állampolgárok türelmét — záróráig minden benn lévő ügyfelet tisztességgel kiszolgálunk.',
        delta: 7,
        reply:
          'Becsületes, méltó zárás! Semmi nem lesz elfelejtve, minden fel lesz jegyezve, és minden jó munka meg lesz becsülve!'
      },
      {
        id: 'defensive',
        toneLabel: 'Türelmetlen / Óránéző',
        toneClass: 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
        badgeClass: 'bg-rose-700 text-white',
        text: 'Már csak azt üzenem, hogy négykor pontban lejár a munkaidő, Miniszterelnök úr!',
        delta: -10,
        reply:
          'Kolléga, egy élő közvetítés végén ennél azért több elhivatottságot várna el a közönség!'
      }
    ]
  }
];

export const pickPmLiveScenario = (simState) => {
  const used = Array.isArray(simState?.pmLive?.usedScenarioIds) ? simState.pmLive.usedScenarioIds : [];
  const unused = PM_LIVE_SCENARIOS.filter((s) => !used.includes(s.id));
  const pool = unused.length > 0 ? unused : PM_LIVE_SCENARIOS;
  const resetUsed = unused.length === 0;

  const hasBrokenDesk = Array.isArray(simState?.desks) && simState.desks.some((d) => d.condition === 0);
  const hasDeskInterruption = Array.isArray(simState?.desks) && simState.desks.some((d) => Boolean(d.interruption));
  const hasMissingDoc = Array.isArray(simState?.desks) && simState.desks.some((d) => d.activeCustomer?.docPending);
  const queueLen = simState?.queue?.length || 0;
  const liveSat = simState?.pmLive?.satisfaction ?? 50;
  const timeSec = simState?.time || 0;

  let preferredContext = 'any';
  if (simState?.serverStatus !== 'online' || hasBrokenDesk) {
    preferredContext = 'server_or_broken';
  } else if (liveSat <= 35) {
    preferredContext = 'low_sat';
  } else if (hasDeskInterruption) {
    preferredContext = 'interruption';
  } else if (hasMissingDoc) {
    preferredContext = 'missing_doc';
  } else if (queueLen >= 5) {
    preferredContext = 'queue';
  } else if (timeSec >= 14 * 3600) {
    preferredContext = 'late_day';
  } else if (liveSat >= 75) {
    preferredContext = 'high_sat';
  }

  const contextual = pool.filter((s) => s.triggerContext === preferredContext);
  if (contextual.length > 0) {
    return {
      scenario: contextual[Math.floor(Math.random() * contextual.length)],
      resetUsed
    };
  }

  const anyPool = pool.filter((s) => s.triggerContext === 'any');
  if (anyPool.length > 0) {
    return {
      scenario: anyPool[Math.floor(Math.random() * anyPool.length)],
      resetUsed
    };
  }

  return {
    scenario: pool[Math.floor(Math.random() * pool.length)],
    resetUsed
  };
};
