import pmLiveSceneUrl from '../../assets/images/pm_live_scene.jpg';
import pmLivePortraitUrl from '../../assets/images/pm_live_portrait.jpg';

export const PM_LIVE_SCENE_URL = pmLiveSceneUrl;
export const PM_LIVE_PORTRAIT_URL = pmLivePortraitUrl;

export const PM_LIVE_REACTIONS = {
  opening:
    'Élőben vagyunk a Kormányablakból, figyeljenek ide, kedves nézők — itt a kamera előtt nézzük meg, hogyan szolgáljuk ki ma a magyar embereket!',
  high:
    'Látják ezt a pörgést? Hamarosan minden hivatal így fog működni! Ne féljetek — lépésről lépésre, tégláról téglára!',
  zero: 'Vége van, kicsi!',
  lowWarning:
    'Álljunk meg egy pillanatra, nézők — kezd szétesni a sor! Nem ezért küzdöttünk, azonnal össze kell szedni a hivatalt!',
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
      'Látják ezt, kedves nézők? Értik, mi történik itt? Orbán Viktor és a leváltott rendszer tizenhat éven át szétverte a helyi hivatalokat — ezt tették, pontosan ezt tették —, a leváltott rogáni propagandaminisztérium meg mégis azt hazudta, hogy minden tökéletesen működött! Közben egy kétgyermekes édesapa szabadságot vett ki ma reggel, csak hogy kapjon egy pecsétet. Van nekik lelkiismeretük?! Mondja, kolléga, mi tart most ennyi ideig?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, a csúcsidő miatt torlódás alakult ki, de mind a 4 ablak teljes kapacitással dolgozik, és már hívjuk a várakozókat.',
        delta: 8,
        reply:
          'Figyeljenek ide, nézők: ez a különbség a duma meg a munka között! Négy ablak pörög, nulla kifogás — nem fényűzésre költjük a pénzt, hanem gyors ügyintézésre. Lépésről lépésre, tégláról téglára rendbe tesszük a magyar emberek hivatalait!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Igaza van, Miniszterelnök úr, az örökölt tempó kevés volt — azonnal főzzük a friss presszót és felpörgetjük a kiszolgálást!',
        delta: 5,
        reply:
          'Hallják ezt élőben?! Árad a rendszerváltás — még a kávégép is pörög, hogy senki ne álljon itt délutánig! Együtt visszavesszük az államot a dolgozó embereknek!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Éles',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'Ha a stáb nem állna a sorszámhúzó előtt, talán gyorsabban haladna a munka, Miniszterelnök úr.',
        delta: -11,
        reply:
          'Na látják, kedves nézők? Mindig más a hibás — pontosan ezt a kifogáskeresést szoktuk meg az elmúlt évtizedben! De mondok valamit: semmi nem lesz elfelejtve, minden fel lesz jegyezve, és minden el lesz rendezve.'
      }
    ]
  },
  {
    id: 'system_crash',
    triggerContext: 'server_or_broken',
    topicBadge: 'Rendszerhiba • Élő közvetítés',
    question:
      'Mi történt, lefagyott a gép?! Látják a kamerán — áll a képernyő, miközben egy idős bácsi és három kisgyerekes szülő vár a pult előtt! Úgy látszik, Tóni, Barbara és Ádám idejében milliárdokat tapsoltak el a NER-közeli IT-beszállítókra, csak normális szerverre nem jutott. Hogy mertek így gazdálkodni a magyar emberek pénzével?! Mit mondjunk most az itt várakozóknak?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, már indítjuk a központi KEK KH újraindítást és a tartalék rendszert — perceken belül újra teljes gőzzel halad a sor.',
        delta: 9,
        reply:
          'Na ez a nemzeti minimum, kedves nézők! Nem túlárazott NER-cégekre várunk, nem kifogást gyártunk, hanem két perc alatt újraindítjuk a rendszert. Együtt megoldjuk — ne féljetek!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Teljesen igaza van, Miniszterelnök úr, sürgős korszerűsítés kell — addig kézzel egyeztetjük az iratokat, senkit nem küldünk el!',
        delta: 4,
        reply:
          'Pontosan így! A magyar emberek láthatják élőben: ha az örökölt technika cserben hagy is minket, a tisztességes ügyintézők nem hagynak cserben senkit!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Támadó',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'A központi szerverhez nekünk semmi közünk, Miniszterelnök úr, tessék az üzemeltetőnél reklamálni!',
        delta: -12,
        reply:
          'Értik ezt?! Az itt ülő családok megoldást akarnak, nem egymásra mutogatást! Pont az ilyen felelősséghárításnak intettünk búcsút!'
      }
    ]
  },
  {
    id: 'missing_paperwork',
    triggerContext: 'missing_doc',
    topicBadge: 'Hiányzó melléklet • Élő számonkérés',
    question:
      'Álljanak meg — nézzenek ide a pultnál! Egy dolgozó édesanyát azért küldenének vissza holnap reggelre, mert egyetlen pecsétes melléklet hiányzik?! Azok beszéltek itt családbarát államról, a Fidesz–KDNP-frakció meg Rétvári Bence annak idején, akik egymásra halmozták ezt a nyolcvanoldalas bürokráciát! Hogyan segítünk neki most?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, helyben biztosítjuk a pótló adatlapot és segítünk kitölteni, így az ügyfél még ma elintézheti az okmányát.',
        delta: 8,
        reply:
          'Így működik egy normális ország, kedves nézők! Helyben kitöltjük, segítünk, egyetlen anyukát sem küldünk haza feleslegesen. Haza, szeretet, összefogás — még egy formanyomtatványnál is!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Miniszterelnök úr, évek óta küzdünk ezzel a felesleges papírheggyel — alig várjuk, hogy egyetlen digitális kattintássá egyszerűsödjön!',
        delta: 5,
        reply:
          'Ezt üzenjük minden magyar családnak: lépésről lépésre, tégláról téglára leépítjük a hatalmi packázást és a felesleges papírhalmot!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Rideg',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'Aki nem olvassa el a hirdetményt otthon, az sajnos húzzon holnap új sorszámot, Miniszterelnök úr.',
        delta: -10,
        reply:
          'Hallják ezt?! Pont ez a rideg, embertelen szemlélet maradjon a leváltott rendszerrel együtt a múltban! Ezen bizony azonnal változtatnunk kell.'
      }
    ]
  },
  {
    id: 'propaganda_check',
    triggerContext: 'any',
    topicBadge: 'Valóságellenőrzés • Élő kamerák',
    question:
      'Kedves nézők, emlékeznek még arra a képmutatásra? A leváltott Rogán Antal és a Rogán-művek, a Megafon meg a TV2 éveken át milliárdokból hazudta tele az országot azzal, hogy minden ügy öt perc alatt kész volt... Aztán itt maradt ránk a nyers valóság! Ön itt ül a pultnál: mennyi idő valójában egy tisztességes ügyintézés?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, egy alapokmány gyorsan lezárható, de egy összetett tulajdoni vagy hatósági eljárás alapos ellenőrzést igényel.',
        delta: 7,
        reply:
          'Őszinte, világos beszéd — pontosan ez a nemzeti minimum! Nem propaganda kell a nézőknek, hanem tisztességes munka és működő hivatalok.'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Hazug plakátok helyett nálunk valódi eredmények vannak, Miniszterelnök úr — nézzék a kijelzőt, sorra dőlnek a mai ügyek!',
        delta: 8,
        reply:
          'Látják a számokat a képernyőn?! Itt nem a stúdióból hazudozunk, itt az emberekért dolgozunk! Árad a rendszerváltás — és ezt senki sem állíthatja meg!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Kitérő',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'Én nem nyilatkozom kamerának, Miniszterelnök úr, csak a hivatalvezetői utasítást hajtom végre.',
        delta: -9,
        reply:
          'Értem én, kolléga, de elég volt a zárt ajtók mögötti sunyításból! A közszolgálat a magyar emberekért van — álljunk bele nyíltan!'
      }
    ]
  },
  {
    id: 'coffee_and_pace',
    triggerContext: 'any',
    topicBadge: 'Nézői kommentek • Tempó',
    question:
      'Több tízezren néznek minket élőben a YouTube-on! Közben olvasom a kommenteket: amíg a megyei lapok meg az Index fotelből okoskodó propagandistái az elmúlt években csak mocskolódtak, maguk itt ténylegesen tartják a frontot. Hogy bírja a csapat ezt a tempót?',
    options: [
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Pörgős',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Köszönjük a nézők biztatását, Miniszterelnök úr! Ha kell, dupla presszóval is pörgetjük mind a négy ablakot zárásig!',
        delta: 8,
        reply:
          'Talpra, magyarok! Hallják ezt az energiát?! Ilyen tisztességes, elszánt csapatokkal újjáépítjük a teljes közigazgatást!'
      },
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, szervezett műszakokkal és szakvizsgázott ügyintézőkkel tartjuk az ütemet, a minőség rovására nem kapkodunk.',
        delta: 6,
        reply:
          'Profi, nyugodt munka — le a kalappal! A magyar emberek pontosan ilyen biztos, kiszámítható államot érdemelnek.'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Feszült',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'Túl sokan vannak a váróban, a kamerák meg csak felesleges feszültséget okoznak, Miniszterelnök úr!',
        delta: -8,
        reply:
          'A nyilvánosság nem ellenség, kolléga! A nézők azért fizetik az adót, hogy átlátható, működő hivatalokat lássanak — ne féljünk a kamerától!'
      }
    ]
  },
  {
    id: 'waiting_room_comfort',
    triggerContext: 'queue',
    topicBadge: 'Váróterem • Emberi méltóság',
    question:
      'Nézzék meg ezt a várótermet — forduljunk körbe a kamerával! Éveken át egy pohár vízre sem futotta, amíg kisgyerekes családok meg nagymamák álltak itt sorban. Nem luxuspalotákra költjük mostantól a pénzt, nem NER-es kastélyokra, nem haveri tenderekre — hanem a várótermekre! Itt mi a terv?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, ballonos vízautomatát, kényelmes székeket, gyereksarkot és önkiszolgáló terminált telepítünk a váróba.',
        delta: 8,
        reply:
          'Konkrét terv, pontos számok, nulla mellébeszélés! Egyből nő az ügyfelek türelme, rövidül a sor. Lépésről lépésre, tégláról téglára így lesz élhető minden hivatal!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Igaza van, Miniszterelnök úr, itt nemcsak pecsét jár az állampolgárnak, hanem tisztelet és méltó körülmény minden családnak!',
        delta: 5,
        reply:
          'Ezt a mondatot írjuk fel arany betűkkel! Ne féljetek, kedves nézők — véget ért a lenéző hatalom kora, mostantól az emberek az elsők!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Elutasító',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'Ez egy hivatal, nem kávéház, Miniszterelnök úr — mindenki bírja ki állva azt a húsz percet!',
        delta: -10,
        reply:
          'Hogy mer ilyet mondani élő adásban?! Hát hallották ezt, nézők?! Pont ettől a cinikus, embertelen felfogástól kell örökre megszabadulnunk!'
      }
    ]
  },
  {
    id: 'digital_portal',
    triggerContext: 'any',
    topicBadge: 'Digitalizáció • Chat kérdés',
    question:
      'Záporozik egy kérdés a chatben, figyeljenek ide: miért kell még ma is szabadságot kivenni egy sima igazolásért? Az előző rendszer milliárdokat szórt ki NER-közeli szoftvercégeknek működésképtelen rendszerekre — pontosan ezt tették! —, az emberek meg továbbra is papírral futkosnak. Mikor lesz ebből tiszta, valódi digitalizáció?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, a DÁP és az Ügyfélkapu+ már sok ügyet kivált, aki pedig személyesen jön, annak biztos segítséget adunk a pultnál.',
        delta: 8,
        reply:
          'Tökéletes, két lábbal a földön járó válasz! Digitális gyorsaság annak, aki online intézi, emberközeli segítség annak, aki bejön — ez a nemzeti minimum!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Támogató',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Nagyon várjuk a valódi egykattintásos rendszert, Miniszterelnök úr — addig is minden belépő állampolgárt tisztelettel segítünk!',
        delta: 6,
        reply:
          'Haza, szeretet, összefogás és tiszta digitális állam — ezt építjük fel most együtt a korrupt mutyik romjain!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Bizonytalan',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'A papírpecsét a biztos, Miniszterelnök úr, én amúgy sem bízom az elektronikus rendszerekben.',
        delta: -9,
        reply:
          'Ha így gondolkodnánk, sosem lépnénk ki a múltból! Az ország előre akar menni — semmi nem lesz elfelejtve, ezt a szemléletet is lecseréljük!'
      }
    ]
  },
  {
    id: 'high_praise_check',
    triggerContext: 'high_sat',
    topicBadge: 'Dicséret a kamerák előtt',
    question:
      'Nézzék, kedves nézők, mennyire gördülékenyen mennek itt az ablakok! A leváltott rogáni propagandaminisztérium meg a Megafon annak idején el sem hitte volna, hogy valódi munkával — nem hazug plakátokkal, nem lejáratással, hanem becsületes teljesítménnyel — így lehet eredményt felmutatni! Mi a titkuk, kolléga?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, összeszokott csapat, folyamatos szakmai képzés és higgadt ügyfélkezelés — ez minden hivatalban megvalósítható.',
        delta: 7,
        reply:
          'Ne féljetek, hamarosan minden magyar hivatal így fog működni! Lépésről lépésre, tégláról téglára — köszönjük ezt a fantasztikus munkát!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Csapatépítő',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Szívvel-lélekkel dolgozunk a magyar emberekért, Miniszterelnök úr — köszönjük, hogy élőben is megmutatják a csapatunk munkáját!',
        delta: 9,
        reply:
          'Repülnek a szívecskék az élő adásban! Talpra, magyarok — látják, mire vagyunk képesek, ha végre nem ellopják, hanem építik a hazát!'
      },
      {
        id: 'defensive',
        toneLabel: 'Kishitű / Fanyar',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'Ne kiabáljuk el, Miniszterelnök úr, bármelyik pillanatban befuthat egy újabb távolsági busz vagy szerverleállás.',
        delta: -8,
        reply:
          'Egy kicsivel több önbizalmat, kolléga! Több tízezer ember szurkol most nekünk élőben — mutassunk tartást és hitet!'
      }
    ]
  },
  {
    id: 'printer_toner_stamp',
    triggerContext: 'any',
    topicBadge: 'Irodai eszközök • Nyomtató és pecsét',
    question:
      'Hallották ezt a recsegő nyomtatót itt a mikrofon mellett?! Ezt tessék megnézni: a NER-közeli beszállítók annak idején háromszoros áron számlázták ki az államnak a papírt meg a tonert, az ügyintézők meg mégis öreg gépeken kénytelenek egy kisgyermek anyakönyvét kinyomtatni! Hogy bírják az eszközök?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Tárgyilagos',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, folyamatosan karbantartjuk a terminálokat és tartalék nyomtatót állítottunk munkába, így egy irat sem késik.',
        delta: 6,
        reply:
          'Dicséretes helytállás! De a korrupciótól megtisztított közbeszerzéssel végre rendes, tartós eszközöket is adunk a kezekbe — ez a nemzeti minimum!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Határozott',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Bármilyen öreg a vas, nálunk csattan a pecsét, Miniszterelnök úr — ha jönnek a tiszta beszerzésű gépek, duplázzuk a tempót!',
        delta: 8,
        reply:
          'Hallják ezt az elszántságot?! Ha egy őszinte csapat dolgozik, ott a legnehezebb körülmények között is árad a rendszerváltás!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Búsongó',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'Örülünk, hogy egyáltalán papír van a tálcában, Miniszterelnök úr, ne tőlünk várjanak csodát!',
        delta: -9,
        reply:
          'Nem csodát várunk, csak cselekvést! A panaszkodásból az előző garnitúra sem épített semmit — dolgozzuk ki magunkat ebből a helyzetből!'
      }
    ]
  },
  {
    id: 'e_appointment_priority',
    triggerContext: 'any',
    topicBadge: 'E-Időpont • Nézői kérdés',
    question:
      'Figyeljenek csak, mit kérdez most egy néző az élőben: aki online foglal időpontot, valóban előbb jut be a sorban állóknál? A leváltott rendszer félkész portálja sokszor csak káoszt okozott — nálunk ma igazságosan működik a behívás?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, az E-Időpont tervezhetővé teszi a napot, de minden két időpontos ügyfél után automatikusan helyszíni sorszámot hívunk.',
        delta: 9,
        reply:
          'Értik ezt, kedves nézők?! Kettő online, aztán automatikusan a helyszíni sorszám — senki sem szorul hátra igazságtalanul! Ez a valódi rend és figyelem a magyar emberek felé!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Modernizáló',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Bátorítunk mindenkit az online foglalásra, Miniszterelnök úr, így egyszerre rövidül a várótermi sor is!',
        delta: 5,
        reply:
          'Így van, okos szervezéssel mindenkinek jobb lesz — lépésről lépésre modernizáljuk a hivatalokat!'
      },
      {
        id: 'defensive',
        toneLabel: 'Védekező / Karcos',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'Aki nem foglalt előre interneten, az ne méltatlankodjon a sorszámhúzónál, Miniszterelnök úr.',
        delta: -11,
        reply:
          'Álljunk csak meg! Hogy mer ilyet mondani egy idősebb vagy net nélküli embernek?! Aki személyesen bejön, annak ugyanannyi tisztelet jár!'
      }
    ]
  },
  {
    id: 'elderly_citizen_care',
    triggerContext: 'any',
    topicBadge: 'Emberközeli hivatal • Idősek segítése',
    question:
      'Nézzék oda, az egyik idős néni remegő kézzel keresi a szemüvegét meg a nyugdíjas igazolványát a pultnál... Azok beszéltek itt a nagyszüleink megbecsüléséről, akik magukra hagyták a kisnyugdíjasokat a boltokban és a várótermekben! Itt ma a statisztika számít, vagy az emberség?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Emberséges',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, az idős ügyfeleknél sosem siettetünk senkit: segítünk eligazodni az iratok között, még ha két perccel tovább is tart.',
        delta: 9,
        reply:
          'Látják ezt a kamerán, kedves nézők?! Nem hideg Excel-táblákért dolgozunk, hanem a szüleinkért és nagyszüleinkért! Haza, szeretet, összefogás — emberként bánunk mindenkivel!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Szívélyes',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Egy mosoly és egy pohár víz mindig belefér, Miniszterelnök úr — nálunk a nagyszüleink generációja kiemelt tiszteletet kap!',
        delta: 7,
        reply:
          'Meleg szív, egyenes gerinc! Pontosan ilyen új korszakot ígértünk a magyar embereknek — és itt élőben bizonyítjuk!'
      },
      {
        id: 'defensive',
        toneLabel: 'Hideg / Bürokratikus',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'A pultnál haladni kell, Miniszterelnök úr, különben csúszik az átlagidő és minket vesznek elő!',
        delta: -12,
        reply:
          'Van magában egy csepp együttérzés?! A statisztika sosem írhatja felül az emberséget! Ezt bizony komolyan feljegyezzük.'
      }
    ]
  },
  {
    id: 'just_asking_chaos',
    triggerContext: 'interruption',
    topicBadge: 'Pultnál tolongás • Rend és tájékoztatás',
    question:
      'Hoppá — látják, mi történik itt az ablaknál?! Sorszám nélkül hajol be valaki az ügyintéző elé azzal, hogy csak kérdezni jött, közben áll az egész sor! Toroczkai László és a Mi Hazánk üres hangoskodása sem oldott meg soha egyetlen várótermi káoszt sem... Rendet nem kiabálással teszünk! Hogy kezelik ezt tisztességesen?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Határozott',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, udvariasan az információs pulthoz és a sorszámhúzóhoz irányítjuk, így az eligazítást is megkapja és a sor sem áll le.',
        delta: 8,
        reply:
          'Határozott, mégis emberséges fellépés! Nem kiabálással, nem hangulatkeltéssel, hanem világos útbaigazítással és működő infópulttal teremtünk rendet!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Ötletes',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Pont ezért aranyat ér az előtéri infópult és a biztonsági őr, Miniszterelnök úr — másodpercek alatt segítenek és szabaddá válik az ablak!',
        delta: 6,
        reply:
          'Így dolgozik egy szervezett állam! Lépésről lépésre, tégláról téglára számoljuk fel a fejetlenséget!'
      },
      {
        id: 'defensive',
        toneLabel: 'Ideges / Kiabálós',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'Mit lehet tenni, Miniszterelnök úr, ha az emberek képtelenek kivárni a sorukat?!',
        delta: -10,
        reply:
          'Ne az állampolgárt hibáztassa, ha nincs jó tájékoztatás! Nyugalmat, tiszteletet és rendet kérünk a pultnál!'
      }
    ]
  },
  {
    id: 'overtime_and_wages',
    triggerContext: 'any',
    topicBadge: 'Tisztviselők • Élő chat kérdés',
    question:
      'Nézzék a pult mögött ülő ügyintézők arcát, kedves nézők! A Fidesz–KDNP-frakció és Rétvári Bence éveken át megfeledkezett a köztisztviselők béréről és munkakörülményeiről — miközben a haveri magánrepülőkre mindig jutott milliárd! Egy egyedülálló ügyintéző édesanya is itt ül napi nyolc órában. Mire van ma a legnagyobb szükségük?',
    options: [
      {
        id: 'enthusiastic',
        toneLabel: 'Őszinte / Bátor',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Tisztességes bérre, gyors rendszerekre és kevesebb felesleges adminisztrációra, Miniszterelnök úr — akkor öröm lesz a pult mögött ülni!',
        delta: 8,
        reply:
          'Egyenes beszéd, köszönöm! Aki becsülettel szolgálja a magyar embereket, annak jár a megbecsülés és a biztonság — ne féljetek, megcsináljuk!'
      },
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, stabil informatikai háttérre, kiszámítható műszakra és támogató hivatali vezetésre van szükség a csúcsteljesítményhez.',
        delta: 7,
        reply:
          'Pontos, józan diagnózis! Ezt írjuk fel a legelső sorba: működő rendszerek, tiszta munkakörnyezet, megbecsült tisztviselők — ez a nemzeti minimum!'
      },
      {
        id: 'defensive',
        toneLabel: 'Közömbös / Elhárító',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'Felesleges bármit kérni, Miniszterelnök úr, úgysem változik itt semmi.',
        delta: -9,
        reply:
          'Pont erre a csüggedésre játszott rá a régi rendszer! De nézzen szét: már elindult a változás, és együtt visszahozzuk a hitet a közszolgálatba!'
      }
    ]
  },
  {
    id: 'low_satisfaction_crisis',
    triggerContext: 'low_sat',
    topicBadge: 'Krízishelyzet • Zuhanó reakciók',
    question:
      'Vigyázzon, kolléga — álljunk meg egy pillanatra! Záporoznak a mérges fejek az élő közvetítésben! Látja? A TV2 meg a Megafon már dörzsöli a tenyerét, alig várják, hogy egy elégedetlenkedő sort mutogathassanak! Ha nem szedjük össze a hivatalt pillanatokon belül, elúszik minden. Mi a mentőterv most azonnal?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Kríziskezelő',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, azonnal újraindítjuk a hibás ablakokat, kávéval gyorsítjuk a műszakot és minden erőt a sor felszámolására fordítunk!',
        delta: 11,
        reply:
          'Na végre egy gyors, határozott döntés! Nézzék, kedves nézők: már csökken a sor, javulnak az ablakok — innen megfordítjuk az adást, ne féljetek!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Hajrázó',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Ne írjanak le minket, kedves nézők és Miniszterelnök úr — most kapcsolunk csúcsfokozatba, perceken belül látszani fog az eredmény!',
        delta: 7,
        reply:
          'Lássuk a tetteket a szavak után — a nézők és a kamera is figyel minden egyes lezárt ügyet!'
      },
      {
        id: 'defensive',
        toneLabel: 'Pánikoló / Vádaskodó',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'A kommentelők otthonról könnyen kritizálnak, jöjjenek be ők ide a pult mögé, Miniszterelnök úr!',
        delta: -14,
        reply:
          'Óriási hiba, kolléga! A saját nézőinket támadni élő adásban a biztos bukás útja — így nem lehet hivatalt vezetni!'
      }
    ]
  },
  {
    id: 'document_security_check',
    triggerContext: 'missing_doc',
    topicBadge: 'Adatvédelem • Okmányegyeztetés',
    question:
      'Operatőr úr, kérem fordítsa felém a kamerát, az állampolgár iratai védve maradnak — itt az adatvédelem szent! Rogán Antal leváltott megfigyelőgépezete után a magyar emberek joggal érzékenyek arra, ki mit lát a személyes adataikból. Mondja, kolléga: miért kell duplán ellenőrizni ugyanazokat az adatokat a képernyőn?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szakmai',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, egyetlen elütött szám is hónapokra megakaszthatja egy család ügyét, ezért egyeztetjük pontosan az okmány adatait.',
        delta: 8,
        reply:
          'Jogos, felelősségteljes válasz! A tisztesség és a pontosság védi meg a magyar emberek adatait — pontosan ezt várjuk el minden pultnál.'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Figyelmes',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Köszönjük, hogy figyel az adatvédelemre, Miniszterelnök úr! Nálunk minden ügyfél biztos lehet benne, hogy adatai jó kezekben vannak.',
        delta: 6,
        reply:
          'Így van — vége a listázásoknak, vége a megfigyelésnek, mostantól biztonság és tisztelet jár mindenkinek!'
      },
      {
        id: 'defensive',
        toneLabel: 'Flegma / Hanyag',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'Hát ha nem tetszik a szabályzat, legközelebb elnézzük a hibás iratokat is, Miniszterelnök úr.',
        delta: -10,
        reply:
          'Nem a pongyolaság a megoldás, hanem a tiszta, érthető szabályozás! Semmi nem lesz elfelejtve, ezt a hanyagságot is feljegyeztük.'
      }
    ]
  },
  {
    id: 'lunch_rush_bus',
    triggerContext: 'queue',
    topicBadge: 'Csúcsidő • Távolsági busz érkezett',
    question:
      'Nézzék a bejáratot — egyszerre tíz ember lépett be az ajtón! Ez a vidék mindennapos valósága, kedves nézők: a leváltott rendszer szétverte a helyi járatokat és bezárta a kistelepülési pontokat — ezt tették, pontosan ezt tették! —, ezért most az egyetlen távolsági busszal ömlik be minden idős és dolgozó ember egyszerre. Hogyan fogadják ezt a hullámot?',
    options: [
      {
        id: 'calm',
        toneLabel: 'Higgadt / Szervezett',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, az egyszerű ügyeket az önkiszolgálóra tereljük, a négy nyitott ablak pedig folyamatosan hívja a vidékieket.',
        delta: 8,
        reply:
          'Gyors, józan szervezés! Négy ablak, önkiszolgáló terminál — minden vidékről érkező látja, hogy számít az ideje. Lépésről lépésre így építjük újjá a vidéki ellátást!'
      },
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Befogadó',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Minden vidékről érkezőt kiemelt figyelemmel fogadunk, Miniszterelnök úr — senki nem mehet haza elintézetlen üggyel a délutáni buszhoz!',
        delta: 7,
        reply:
          'Szép vállalás élő adásban! Haza, szeretet, összefogás — vidéken és fővárosban egyaránt vigyázunk a magyar emberekre!'
      },
      {
        id: 'defensive',
        toneLabel: 'Fáradt / Elutasító',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'Miért nem osztották be jobban, mikor jönnek, Miniszterelnök úr? Egyszerre lehetetlen mindenkit kiszolgálni!',
        delta: -9,
        reply:
          'A vidéki busz menetrendjéhez kell igazodnia az államnak, nem fordítva! Ezt tanuljuk meg egyszer s mindenkorra!'
      }
    ]
  },
  {
    id: 'closing_sprint',
    triggerContext: 'late_day',
    topicBadge: 'Zárórához közel • Üzenet az országnak',
    question:
      'Mindjárt itt a műszak vége, kedves nézők, de még mindig több tízezren követik velünk a közvetítést! Orbán Viktor tizenhat éves rendszere leépült hivatalokat és kimerült embereket hagyott hátra — mi viszont megmutattuk ma négy nyitott ablakkal, mit ér a tiszta munka és a becsület! Mit üzen itt a záróhajrában az országnak?',
    options: [
      {
        id: 'enthusiastic',
        toneLabel: 'Lelkes / Inspiráló',
        toneClass: 'bg-mo-green-bg hover:bg-[#dfeee2] border-mo-green text-mo-green-dark',
        badgeClass: 'bg-mo-green text-white',
        text: 'Azt üzenjük, hogy az utolsó sorszámig teljes erővel dolgozunk, Miniszterelnök úr — lépésről lépésre, tégláról téglára építjük a tisztességes Magyarországot!',
        delta: 9,
        reply:
          'Talpra, magyarok! Hallják ezt az összetartást?! Árad a rendszerváltás minden hivatalból — ne féljetek, együtt megcsináljuk, és haza, szeretet, összefogás visz minket előre!'
      },
      {
        id: 'calm',
        toneLabel: 'Higgadt / Becsületes',
        toneClass: 'bg-blue-50 hover:bg-blue-100 border-mo-blue text-mo-blue-dark',
        badgeClass: 'bg-mo-blue text-white',
        text: 'Miniszterelnök úr, köszönjük a magyar emberek türelmét — záróráig minden benn lévő állampolgár ügyét maradéktalanul lezárjuk.',
        delta: 7,
        reply:
          'Becsületes, méltó zárás! Semmi nem lesz elfelejtve, minden fel lesz jegyezve, és minden jó munka meg lesz becsülve. Hajrá, Magyarország!'
      },
      {
        id: 'defensive',
        toneLabel: 'Türelmetlen / Óránéző',
        toneClass: 'bg-mo-red-bg hover:bg-[#f7dde0] border-mo-red text-mo-red-dark',
        badgeClass: 'bg-mo-red text-white',
        text: 'Már csak azt üzenem, hogy négykor pontban lejár a munkaidő, Miniszterelnök úr!',
        delta: -10,
        reply:
          'Kolléga, több tízezer ember figyel ránk élőben — a nap végén is mutassunk tartást és elhivatottságot a magyar emberekért!'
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
