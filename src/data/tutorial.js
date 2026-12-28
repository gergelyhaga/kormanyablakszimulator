export const TUTORIAL_CHARACTER = {
  name: 'Dr. Pecséthy Béla',
  role: 'Főtanácsos • Oktatási Központ'
};

export const TUTORIAL_GRADUATION_QUOTE =
  'Gratulálok, kolléga! Hivatalosan is lepecsételtük a képzettségét — példányonként három aláírással, kék golyóstollal. A pecsétpárna, a kávéfőző és 322 valós Kormányablak immár az ön kezében van. Most pedig induljon a Karrier!';

export const TUTORIAL_STEPS = [
  {
    id: 'setup_welcome',
    phase: 'setup',
    day: 0,
    lessonNum: 1,
    totalLessons: 13,
    showBriefing: true,
    target: 'startGameBtn',
    scrollTarget: 'tutorial-setup-start',
    scrollLabel: 'Ugrás a megnyitáshoz ↓',
    mood: 'proud',
    title: '1. LECKE — KÖSZÖNTÉS ÉS HIVATALVÁLASZTÁS',
    shortTask: 'Válasszon ki egy Kormányablakot, majd kattintson a „Hivatal Megnyitása →” gombra!',
    task: 'Válassza ki a kedvenc magyarországi Kormányablakát (vagy hagyja az alapértelmezettet), majd nyissa meg a „Hivatal Megnyitása →” gombbal!',
    detail: 'A szűrőben vármegye, város, irányítószám és utcanév alapján is kereshet. Karrier és Szabadjáték módban a 10:00–14:00 nyitvatartás ajánlott; a Karrier hétfőtől péntekig tartó munkanap-ciklusban fut!',
    whereMobile: 'A lista alján keresse a villogó kék „Hivatal Megnyitása →” gombot.',
    whereDesktop: 'A jobb alsó sarokban találja a villogó kék „Hivatal Megnyitása →” gombot.',
    ctaLabel: 'Értem, kiválasztom a hivatalt! →',
    buttonPreviews: [
      { variant: 'blue', label: 'Hivatal Megnyitása →' }
    ],
    waitingLabel: 'Nyomja meg a „Hivatal Megnyitása →” gombot',
    dialogue: [
      {
        mood: 'proud',
        speakerTag: 'Bemutatkozás',
        text: 'Üdvözlöm, újdonsült kolléga! <strong>Dr. Pecséthy Béla</strong> vagyok, az Oktatási Központ főtanácsosa. Harminckét éve pecsételek, és csak kétszer fogytam ki tintából — mindkétszer egy szép péntek délutánon.'
      },
      {
        mood: 'explaining',
        speakerTag: 'Hivatalválasztás és munkahét',
        text: 'Mielőtt még egyetlen sorszámot kiadnánk, válasszon helyszínt: <strong>322 valódi magyar Kormányablak</strong> közül böngészhet vármegye, település vagy irányítószám szerint. Karrier és Szabadjáték módban a <strong>10:00–14:00</strong> nyitvatartást ajánljuk (kötetlenül módosítható), a Karrier pedig <strong>Hétfőtől Péntekig</strong> tartó ciklusban fut — péntek délután jön a látványos <strong>Heti Minisztériumi Értékelés</strong>!'
      },
      {
        mood: 'smug',
        speakerTag: 'Indulás',
        text: 'Ma semmit sem tud elrontani: <strong>240 000 Ft</strong> oktatókerettel indulunk, két rövid (13:00–14:00) gyakorló műszak alatt végigjárjuk az egész hivatal működését. Válasszon egy hivatalt (vagy maradjon az alapnál), és nyomja meg a <strong>Hivatal Megnyitása →</strong> gombot!'
      }
    ]
  },
  {
    id: 'open_menu',
    phase: 'playing',
    day: 1,
    lessonNum: 2,
    totalLessons: 13,
    showBriefing: true,
    target: 'menu',
    mood: 'explaining',
    title: '2. LECKE — A KÉPERNYŐ ÉS A HIVATALI MENÜ',
    shortTask: 'Nyissa meg a jobb felső „Menü” (☰) gombot, nézzen körül, majd zárja be a folytatáshoz!',
    task: 'Nyissa meg a Hivatali Menüt (☰) a jobb felső sarokban (PC-n „Esc”), nézzen körül, majd zárja be a „✕” gombbal vagy „Esc”-cel!',
    detail: 'Tipp: PC-n vigye az egeret bármelyik ikonra vagy gombra (telefonon nyomjon rá hosszan), és megjelenik a részletes magyarázat! A Menüben mentheti (.json) az állást, külön némíthatja a zenét/hangeffekteket, és itt találja a Dísztermet is.',
    whereMobile: 'A képernyő legfelső sávjának jobb szélén találja a „Menü” (☰) gombot.',
    whereDesktop: 'A jobb felső sarokban, a sebességválasztó mellett találja a „Menü” (☰) gombot (vagy nyomja meg az „Esc” billentyűt).',
    ctaLabel: 'Értem, megnyitom a menüt! →',
    buttonPreviews: [
      { variant: 'blue', icon: 'fa-bars', label: 'Menü' }
    ],
    waitingLabel: 'Kattintson a villogó Menü (☰) gombra',
    dialogue: [
      {
        mood: 'proud',
        speakerTag: 'Első benyomás',
        text: 'Íme a hivatali birodalom! Balra a <strong>sorszámhívó TV</strong> mutatja, ki vár és kit hívtak be. Középen az ablakoknál dolgoznak a kollégák — mindegyiküknek más a tulajdonsága, mint például a <strong>Gyorsgépelő</strong> vagy a <strong>Kávéfüggő</strong>.'
      },
      {
        mood: 'explaining',
        speakerTag: 'Felső műszerfal',
        text: 'Felül látja a munkahét napját (<strong>Hét • Nap</strong>), a <strong>Nyitvatartást</strong>, a <strong>Napi bevételt</strong>, a forgalmi hullámot és az elégedettséget: ha <strong>85% felett</strong> tartja, minden lezárt ügy után <strong>+15% állami jutalék</strong> üti a markát!'
      },
      {
        mood: 'shocked',
        speakerTag: 'Váratlan fordulatok napközben',
        text: 'Reggelente önkéntes <strong>Napi Különfeladatot</strong> vállalhat extra pénzért és hírnévért. Napközben pedig <strong>Minisztériumi körlevelek</strong> (vezetői dilemmák) és <strong>csapat-események</strong> is megszakíthatják a műszakot — és vigyázat: egy-egy döntés akár <strong>1–3 nap múlva</strong> üthet vissza!'
      },
      {
        mood: 'explaining',
        speakerTag: 'Extra infók (Egér / Hosszú nyomás)',
        text: 'Hasznos hivatali trükk: ha bármelyik ikonra, gombra vagy jelvényre <strong>ráviszi az egeret PC-n</strong> — vagy <strong>telefonon hosszan rajta tartja az ujját</strong> —, rögtön felugrik a részletes magyarázat! Próbálja ki bátran bárhol a játékban.'
      },
      {
        mood: 'smug',
        speakerTag: 'Vezérlőközpont',
        text: 'Első gyakorlatként nyissa meg a <strong>Hivatali Menüt (☰)</strong> — ott lakik a .json mentés, a külön zene/SFX kapcsoló (PC-n az <strong>M</strong> azonnal némítja!), az akadálymentes nézet és a <strong>Díszterem</strong> (kitüntetések, oklevelek, útlevél). PC-n az <strong>Esc</strong> billentyű is azonnal nyitja! Ha körülnézett, <strong>zárja is be a „✕” gombbal (vagy Esc-cel)</strong>, és már ugrunk is a következő leckére!'
      }
    ]
  },
  {
    id: 'pause_sim',
    phase: 'playing',
    day: 1,
    lessonNum: 3,
    totalLessons: 13,
    showBriefing: true,
    target: 'speed0',
    mood: 'explaining',
    title: '3. LECKE — IDŐVEZÉRLÉS: SZÜNET (⏸)',
    shortTask: 'Állítsa meg az időt a felső „⏸ Szünet” gombbal!',
    task: 'Állítsa meg a hivatali időt a „⏸ Szünet” gombra kattintva (PC-n „Szóköz” vagy „1”)!',
    detail: 'Szünet alatt az ügyfelek türelme nem fogy tovább, és nyugodtan átnézheti, melyik ablakban mi zajlik. PC-n a Szóköz a leggyorsabb szünet/folytatás vészfék.',
    whereMobile: 'A felső fejléc 2. sorának bal szélén keresse a villogó „⏸ Szünet” gombot.',
    whereDesktop: 'A sebességválasztó bal szélső „⏸ Szünet” gombjára kattintson (vagy nyomja meg a „Szóköz” / „1” billentyűt).',
    ctaLabel: 'Értem, megállítom az időt! →',
    buttonPreviews: [
      { variant: 'pause', icon: 'fa-pause', label: 'Szünet' }
    ],
    waitingLabel: 'Kattintson a ⏸ Szünet gombra',
    dialogue: [
      {
        mood: 'explaining',
        speakerTag: 'Taktikai levegővétel',
        text: 'Bárcsak a valódi hivatalban is lenne ilyen gomb! Amikor befut egy távolsági busz és három ügyfél egyszerre reklamál, nyomja meg a <strong>Szünetet (⏸)</strong> — az idő megfagy, az ügyfelek türelme pedig nem csökken egy fikarcnyit sem.'
      },
      {
        mood: 'smug',
        speakerTag: 'Feladat',
        text: 'Próbálja ki most: kattintson a bal szélső <strong>⏸ Szünet</strong> gombra (vagy üsse le PC-n a <strong>Szóköz</strong> / <strong>1</strong> billentyűt)! Szünet alatt is nyugodtan szemlélheti a fikuszokat és az ablakokat.'
      }
    ]
  },
  {
    id: 'resume_sim',
    phase: 'playing',
    day: 1,
    lessonNum: 4,
    totalLessons: 13,
    showBriefing: true,
    target: 'speed1',
    mood: 'explaining',
    title: '4. LECKE — LASSÍTOTT TEMPÓ (▶ 15×)',
    shortTask: 'Indítsa újra az időt a középső „▶ 15×” gombbal!',
    task: 'Indítsa újra a műszakot lassított ütemben: kattintson a középső kék „▶ 15×” gombra (PC-n „2”)!',
    detail: 'A 3 sebességfokozat (1 = Szünet, 2 = 15×, 3 = 60×, Szóköz = Szünet/Folytatás) segítségével mindig a saját tempójában irányíthatja a hivatalt.',
    whereMobile: 'A felső fejléc 2. sorában, a piros Szünet mellett középen találja a „▶ 15×” gombot.',
    whereDesktop: 'A sebességválasztó középső „▶ 15×” gombjára kattintson (PC-n a „2” billentyű).',
    ctaLabel: 'Értem, indulunk 15×-ös tempóval! →',
    buttonPreviews: [
      { variant: 'blue', icon: 'fa-play', label: '15×' }
    ],
    waitingLabel: 'Kattintson a középső ▶ 15× gombra',
    dialogue: [
      {
        mood: 'proud',
        speakerTag: 'Lassított üzem',
        text: 'Szép mozdulat! Most indítsuk újra a gépezetet a <strong>15× taktikai tempóval</strong>. Ebben a fokozatban minden elég lassan történik ahhoz, hogy ne verje le a hideg veríték, mégis halad a sor.'
      },
      {
        mood: 'explaining',
        speakerTag: 'Feladat',
        text: 'Kattintson a középső <strong>▶ 15×</strong> gombra (PC-n a <strong>2</strong> billentyűre). A 60× gyorsított fő tempót kicsit később, tiszta asztallal teszteljük!'
      }
    ]
  },
  {
    id: 'coffee_boost',
    phase: 'playing',
    day: 1,
    lessonNum: 5,
    totalLessons: 13,
    showBriefing: true,
    target: 'coffee',
    mood: 'coffee',
    title: '5. LECKE — FRISS KÁVÉ AZ ASZTALOKHOZ (+40%)',
    shortTask: 'Főzzön presszókávét a barna „☕ Kávé (12e Ft)” gombbal!',
    task: 'Vigyen friss presszókávét az ügyintézők asztalához a „☕ Kávé (12e Ft)” gombra kattintva (PC-n „K”)!',
    detail: 'A 4. naptól a nap végén Hivatali Gyakornokot is felvehet, aki roham esetén magától, mindössze 4 500 Ft-ért főzi le ugyanezt a csodaitalt.',
    whereMobile: 'A felső fejléc 2. sorának jobb oldalán találja a barna „☕ Kávé” gombot.',
    whereDesktop: 'A felső fejlécben az óra bal oldalán találja a bögrés „☕ Kávé (12e Ft)” gombot (PC-n a „K” billentyű is lefőzi).',
    ctaLabel: 'Értem, főzök egy kávét! →',
    buttonPreviews: [
      { variant: 'coffee', icon: 'fa-mug-hot', label: 'Kávé (12e Ft)' }
    ],
    waitingLabel: 'Kattintson a barna ☕ Kávé gombra',
    dialogue: [
      {
        mood: 'coffee',
        speakerTag: 'Hivatali üzemanyag',
        text: 'Most pedig jön a magyar közigazgatás valódi motorja: a <strong>dupla presszó</strong>! Egy adag 30 játékpercre <strong>+40%-kal</strong> felpörget MINDEN nyitott ablakot — a Kávéfüggő kollégáknál meg különösen csodát tesz.'
      },
      {
        mood: 'smug',
        speakerTag: 'Bennfentes tipp',
        text: 'Később, a 4. naptól felvehet egy <strong>Hivatali Gyakornokot</strong> is, aki rohamnál magától lefőzi 4 500 Ft-ért. PC-n a <strong>K</strong> billentyűvel bármikor gyorsan kávét főzhet (a sérült ablakok <strong>J</strong> gyorsjavítása csak Szabadjátékban él, Karrierben a nap végén javítunk!). Kattintson most a barna <strong>☕ Kávé</strong> gombra!'
      }
    ]
  },
  {
    id: 'missing_doc',
    phase: 'playing',
    day: 1,
    lessonNum: 6,
    totalLessons: 13,
    showBriefing: true,
    target: 'missingDoc',
    mood: 'shocked',
    title: '6. LECKE — HIÁNYZÓ MELLÉKLET KEZELÉSE',
    shortTask: 'Egy ablaknál papír hiányzik — döntsön a „Segítség” vagy „Elküldés” gombbal!',
    task: 'Oldja meg a sárga dobozban jelzett hiányzó iratot: „Segítség (+1500 Ft)” vagy „Elküldés”!',
    detail: 'Az asztal addig áll, amíg nem dönt. Később az Információs pult várótermi fejlesztés a hiányos papírok ~90%-át már sorban állás előtt kiszűri!',
    whereMobile: 'Az „Ablakok” fülön, a villogó sárga dobozban találja a két gombot.',
    whereDesktop: 'Középen a „Munkaállomások” egyik kártyáján villog a sárga doboz.',
    ctaLabel: 'Értem, megoldom a papírt! →',
    buttonPreviews: [
      { variant: 'blue', label: 'Segítség (+1500 Ft)' },
      { variant: 'redOutline', label: 'Elküldés' }
    ],
    waitingLabel: 'Döntsön a villogó sárga ablak-dobozban',
    dialogue: [
      {
        mood: 'shocked',
        speakerTag: 'Klasszikus helyzet',
        text: 'Ó, hát persze! Az egyik ügyfél otthon felejtette a lakcímkártyája fénymásolatának a fénymásolatát. Ilyenkor az ablak addig <strong>megáll</strong>, amíg ön döntést nem hoz.'
      },
      {
        mood: 'explaining',
        speakerTag: 'Két hivatalos út',
        text: '• <strong>Segítség (+1 500 Ft):</strong> helyben kitöltjük, plusz pénz és <strong>+3% elégedettség</strong> (Karrierben +2%), de tovább tart.\n• <strong>Elküldés:</strong> azonnal felszabadul az ablak, viszont <strong>-4% elégedettség</strong>. Kattintson valamelyikre a sárga dobozban!'
      }
    ]
  },
  {
    id: 'just_asking',
    phase: 'playing',
    day: 1,
    lessonNum: 7,
    totalLessons: 13,
    showBriefing: true,
    target: 'interruption',
    mood: 'shocked',
    title: '7. LECKE — „CSAK KÉRDEZNI JÖTTEM!”',
    shortTask: 'Sorszám nélküli kérdezősködő áll az ablaknál — küldje a sorszámhúzóhoz!',
    task: 'Kattintson a narancssárga „Elküldés a sorszámhúzóhoz” gombra az ablak kártyáján!',
    detail: 'Az ilyen látogatók 20–30 másodpercre feltartják az ügyintézőt. Később a Hivatali Őrség és az Információs Pult automatikusan megállítja őket!',
    whereMobile: 'Az „Ablakok” fülön, a villogó narancssárga kártyán nyomja meg a gombot.',
    whereDesktop: 'Középen a „Munkaállomások” egyik ablakán villog a narancssárga doboz.',
    ctaLabel: 'Értem, elküldöm a kioszkhoz! →',
    buttonPreviews: [
      { variant: 'orange', icon: 'fa-circle-question', label: 'Elküldés a sorszámhúzóhoz' }
    ],
    waitingLabel: 'Kattintson az „Elküldés a sorszámhúzóhoz” gombra',
    dialogue: [
      {
        mood: 'shocked',
        speakerTag: 'Rémálom sorszám nélkül',
        text: 'Te jó ég, a legendás mondat! <strong>„Elnézést, csak egy icipici kérdésem lenne…”</strong> — és máris egy negyedórás sztori következik a szomszéd kerti traktoráról. Közben sorszáma persze nincs!'
      },
      {
        mood: 'smug',
        speakerTag: 'Határozott fellépés',
        text: 'Ha nem avatkozik közbe, egy egész ablakot blokkol. Később az <strong>Őr</strong> és az <strong>Információs pult</strong> automatikusan elhárítja őket, most viszont öné a megtiszteltetés: nyomja meg a narancs <strong>Elküldés a sorszámhúzóhoz</strong> gombot!'
      }
    ]
  },
  {
    id: 'fast_forward_day1',
    phase: 'playing',
    day: 1,
    lessonNum: 8,
    totalLessons: 13,
    showBriefing: true,
    target: 'speed60',
    mood: 'proud',
    title: '8. LECKE — 60× FŐ TEMPÓ ÉS 1. MŰSZAK ZÁRÁSA',
    shortTask: 'Kapcsoljon fő játéktempóra (⏩ 60×) a 14:00-s napzárásig!',
    task: 'Kapcsoljon át 60× fő játéktempóra a „⏩ 60×” gombra kattintva (PC-n „3”)!',
    detail: 'A teljes Kormányablak Szimulátor erre a sebességre van hangolva (1 valós másodperc = 1 játékperc). Karrier/Szabadjáték módban zárás előtt is beeshetnek ügyfelek, így reális túlóra alakulhat ki, amíg ki nem szolgáljuk a sort!',
    whereMobile: 'A felső fejléc 2. sorában, a sebességválasztó jobb szélén van a „⏩ 60×” gomb.',
    whereDesktop: 'A sebességválasztó jobb szélén kattintson a „⏩ 60×” gombra (PC-n a „3” billentyű).',
    ctaLabel: 'Értem, felpörgetem 60×-ra! →',
    buttonPreviews: [
      { variant: 'cyan', icon: 'fa-forward-fast', label: '60×' }
    ],
    waitingLabel: 'Kattintson a jobb oldali ⏩ 60× gombra',
    dialogue: [
      {
        mood: 'proud',
        speakerTag: 'Normál sebesség',
        text: 'Mindenki megkapta a kávéját, a papír rendben, a kérdezősködő már a sorszámkiadó felé ballag. Ideje bekapcsolni a <strong>60× fő tempót</strong> — ezen a sebességen 1 másodperc = 1 játékperc!'
      },
      {
        mood: 'explaining',
        speakerTag: 'Közeleg a záróra',
        text: 'Kattintson a jobb szélső <strong>⏩ 60×</strong> gombra (PC-n a <strong>3</strong> billentyűre). Pillanatokon belül elütjük a 14:00-t, és jöhet a nap végi beruházási értekezlet!'
      }
    ]
  },
  {
    id: 'day1_wrapping_up',
    phase: 'playing',
    day: 1,
    lessonNum: 8,
    totalLessons: 13,
    showBriefing: false,
    target: 'speed60_if_slow',
    mood: 'explaining',
    title: '8. LECKE — 1. MŰSZAK LEZÁRÁSA (14:00)',
    shortTask: 'Hamarosan 14:00 és megnyílik a Nap Végi Irányítópult.',
    task: 'A 60× fő tempó aktív — másodperceken belül zárul az 1. műszak!',
    detail: 'Ha közben lelassította az órát, egyszerűen kapcsoljon vissza ⏩ 60× sebességre.',
    whereMobile: 'Várja meg a 14:00-t (szükség esetén nyomja meg a ⏩ 60× gombot).',
    whereDesktop: 'Várja meg a 14:00-s napzárást (szükség esetén kattintson a ⏩ 60× gombra).',
    ctaLabel: 'Értem! →',
    buttonPreviews: [
      { variant: 'cyan', icon: 'fa-forward-fast', label: '60×' }
    ],
    waitingLabel: 'Műszak pörgetése 14:00-ig...',
    dialogue: [
      {
        mood: 'proud',
        speakerTag: 'Pörög az óra',
        text: 'Remek, 60×-on robogunk 14:00 felé! Mindjárt zárjuk a kaput és átnézzük a napi mérleget.'
      }
    ]
  },
  {
    id: 'eod_unlock_cat',
    phase: 'endOfDay',
    day: 1,
    lessonNum: 9,
    totalLessons: 13,
    showBriefing: true,
    target: 'catUnlock',
    scrollTarget: 'tutorial-eod-categories',
    scrollLabel: 'Ugrás az ügykör-engedélyhez ↓',
    mood: 'explaining',
    title: '9. LECKE — ÚJ ÁLLAMI ÜGYKÖR-ENGEDÉLY',
    shortTask: 'Váltsa ki a „TULAJDON, LAKCÍM” ügykör-engedélyt (35 000 Ft)!',
    task: 'Kattintson a „TULAJDON, LAKCÍM” kártyán a kék „Engedély kiváltása (35 000 Ft)” gombra!',
    detail: 'Karrier módban miniszteri rendeletekkel nyílnak meg újabb ügykörök (és az 5. naptól minden 3. fejlesztés K-9xx szakrendszert is felold!).',
    whereMobile: 'A gombra nyomva odagörgetünk — keresse a zöld keretes kártyában a kék „Engedély kiváltása” gombot.',
    whereDesktop: 'A „Hivatal fejlesztése” fülön, az „Állami Ügykör-engedélyek” dobozban találja a kék gombot.',
    ctaLabel: 'Értem, ugrás az engedélyhez! ↓',
    buttonPreviews: [
      { variant: 'blue', label: 'Engedély kiváltása (35 000 Ft)' }
    ],
    waitingLabel: 'Váltsa ki a TULAJDON, LAKCÍM ügykört',
    dialogue: [
      {
        mood: 'proud',
        speakerTag: '3 füles Nap végi központ',
        text: 'Szép műszak volt! A Nap végi képernyő <strong>3 tiszta fülre</strong> oszlik: <strong>Napi mérleg</strong>, <strong>Ablakok és személyzet</strong>, valamint <strong>Hivatal fejlesztése</strong>. Az első fülön a kiemelt <strong>Felhasználható egyenleg</strong> és a <strong>Hivatali Teljesítménypont</strong> mutatja, mennyiből gazdálkodhat.'
      },
      {
        mood: 'explaining',
        speakerTag: 'Heti állás és 3 napos Naptár',
        text: 'Ugyanitt a bal oszlopban követheti a <strong>Hét állását (H–P)</strong>, és a <strong>3 napos Hivatali Naptár</strong> előre súgja a várható eseményeket (pl. hőhullám, ellenőrzés), hogy már este taktikázhasson!'
      },
      {
        mood: 'explaining',
        speakerTag: 'Hatáskör-bővítés',
        text: 'Az alap Okmányirodai ügyek sajnos szerény illetéket hoznak. A nagyobb bevételhez a <strong>Hivatal fejlesztése</strong> fülön váltsa ki a <strong>TULAJDON, LAKCÍM</strong> engedélyt — holnaptól máris kövérebb díjakat szedhetünk be!'
      },
      {
        mood: 'smug',
        speakerTag: 'Feladat',
        text: 'Karrierben később a <strong>K-9xx különleges eljárások</strong> is feloldódnak. Most viszont kattintson az <strong>Engedély kiváltása (35 000 Ft)</strong> gombra!'
      }
    ]
  },
  {
    id: 'eod_waiting_room',
    phase: 'endOfDay',
    day: 1,
    lessonNum: 10,
    totalLessons: 13,
    showBriefing: true,
    target: 'waitingRoom',
    scrollTarget: 'tutorial-eod-waiting-room',
    scrollLabel: 'Ugrás a váróteremhez ↓',
    mood: 'coffee',
    title: '10. LECKE — VÁRÓTERMI FEJLESZTÉSEK',
    shortTask: 'Vásárolja meg az első elérhető várótermi fejlesztést (Ballonos vízautomata)!',
    task: 'A „Várótermi Fejlesztések” dobozban vásárolja meg a Ballonos vízautomatát!',
    detail: 'A Vízautomata Hőhullám napján teljesen kivédi a forróság miatti türelemvesztést; további fejlesztések a következő munkanapok végén fokozatosan válnak elérhetővé!',
    whereMobile: 'A gombra nyomva rögtön odagörgetünk — nyomja meg a kék „Beszerzés” gombot!',
    whereDesktop: 'A „Hivatal fejlesztése” fülön a „Várótermi Fejlesztések” dobozban vásárolja meg az elérhető fejlesztést.',
    ctaLabel: 'Értem, bővítem a várótermet! ↓',
    buttonPreviews: [
      { variant: 'blue', icon: 'fa-couch', label: 'Beszerzés' }
    ],
    waitingLabel: 'Vásároljon 1 várótermi fejlesztést',
    dialogue: [
      {
        mood: 'explaining',
        speakerTag: 'Ügyfélkomfort',
        text: 'Hiába gyors a pult, ha a váróteremben az emberek műanyag székeken főnek a nyári kánikulában! Elsőként a <strong>Ballonos vízautomata</strong> érhető el — csodákat tesz a türelemmel.'
      },
      {
        mood: 'proud',
        speakerTag: 'Komolyabb gépek',
        text: 'A következő munkanapok végén fokozatosan újabb fejlesztések nyílnak meg: a <strong>Párnázott széksor</strong>, a <strong>Gyereksarok</strong>, az <strong>Önkiszolgáló terminál</strong> és az <strong>Információs pult</strong> — és az Országos Mintahivatal ranghoz is kelleni fognak!'
      },
      {
        mood: 'smug',
        speakerTag: 'Feladat',
        text: 'Egy ballonos vízautomata árából még senki nem ment tönkre. Nyomja meg az elérhető <strong>Várótermi fejlesztés</strong> mellett a <strong>Beszerzés</strong> gombot!'
      }
    ]
  },
  {
    id: 'eod_upgrade_desk',
    phase: 'endOfDay',
    day: 1,
    lessonNum: 11,
    totalLessons: 13,
    showBriefing: true,
    target: 'deskUpgrade',
    scrollTarget: 'tutorial-eod-desks',
    scrollLabel: 'Ugrás a munkaállomásokhoz ↓',
    mood: 'explaining',
    title: '11. LECKE — SZAKVIZSGA ÉS MŰSZAKBEOSZTÁS',
    shortTask: 'Végezzen „Szakvizsga (45 000 Ft)” képzést az egyik ablakon!',
    task: 'Kattintson valamelyik ablak kártyáján a világoskék „Szakvizsga (45 000 Ft)” gombra!',
    detail: 'Az ablakoknál lévő csúszkával a műszakidőket is állíthatja — ha a nap bármely részében 0 működő ablak marad nyitva, a játék indulás előtt figyelmeztet!',
    whereMobile: 'Az ablakok kártyáihoz görgetünk — bármelyik alján nyomja meg a világoskék „Szakvizsga” gombot.',
    whereDesktop: 'Az „Ablakok és személyzet” fülön, az egyik munkaállomás kártyáján kattintson a „Szakvizsga” gombra.',
    ctaLabel: 'Értem, ugrás a Szakvizsgához! ↓',
    buttonPreviews: [
      { variant: 'sky', label: 'Szakvizsga (45 000 Ft)' }
    ],
    waitingLabel: 'Végezzen Szakvizsgát az egyik ablaknál',
    dialogue: [
      {
        mood: 'explaining',
        speakerTag: 'Gyorsabb tisztviselő',
        text: 'A <strong>Szakvizsga</strong> egyszeri befektetés: örökre <strong>+20%-kal</strong> gyorsítja az adott ablak munkáját (max. 3. szintig), miközben a kolléga bére egy forinttal sem nő. Ilyet szeret a pénzügy!'
      },
      {
        mood: 'proud',
        speakerTag: 'Rangok, morál és csapat-események',
        text: 'A kollégák a munkájukkal fejlődnek és rangot lépnek: <strong>Újonc → Gyakorlott → Tapasztalt → Veterán Csoportvezető</strong>! A Veterán Csoportvezető ráadásul <strong>+8% mentor-aurát</strong> ad a szomszédos ablakokra. Figyelje a <strong>moráljukat</strong> is — napközben néha apró <strong>csapat-események</strong> (szabadságkérés, kávéfőző-vita, évforduló) is előfordulnak!'
      },
      {
        mood: 'shocked',
        speakerTag: 'Műszak-csúszka figyelés',
        text: 'Fontos apróság: az ablak kártyáján lévő <strong>műszak-csúszkákkal</strong> órára pontosan állíthatja, mikor dolgozik a kolléga. Vigyázzon, ne hagyjon üres idősávot — szerencsére a rendszer mostantól <strong>figyelmeztet</strong>, ha bármelyik órában nincs nyitva működő ablak!'
      },
      {
        mood: 'smug',
        speakerTag: 'Feladat',
        text: 'Kattintson most bármelyik munkaállomáson a világoskék <strong>Szakvizsga (45 000 Ft)</strong> gombra!'
      }
    ]
  },
  {
    id: 'eod_hire_support',
    phase: 'endOfDay',
    day: 1,
    lessonNum: 12,
    totalLessons: 13,
    showBriefing: true,
    target: 'hireSupport',
    scrollTarget: 'tutorial-eod-support',
    scrollLabel: 'Ugrás a háttérszolgálathoz ↓',
    mood: 'smug',
    title: '12. LECKE — HÁTTÉRSZOLGÁLAT (ŐRSÉG / IT)',
    shortTask: 'Vegyen fel 1 fő Őrt vagy IT Rendszergazdát a zöld „+ Felvesz” gombbal!',
    task: 'A „Hivatali Háttérszolgálat” dobozban vegyen fel 1 fő Hivatali Őrt vagy IT Rendszergazdát!',
    detail: 'Bennfentes tipp: Karrierben 1 őrnél több felesleges, és 3 IT-snál több sem gyorsít már. Reggelente ritkán betegszabadság is jöhet — beugró hívható!',
    whereMobile: 'A gombra nyomva odagörgetünk — nyomja meg valamelyik villogó zöld „+ Felvesz” gombot!',
    whereDesktop: 'A „Hivatal fejlesztése” fülön, a „Hivatali Háttérszolgálat” dobozban kattintson a zöld „+ Felvesz” gombra.',
    ctaLabel: 'Értem, felveszek háttérembert! ↓',
    buttonPreviews: [
      { variant: 'emerald', label: '+ Felvesz' }
    ],
    waitingLabel: 'Kattintson az egyik + Felvesz gombra',
    dialogue: [
      {
        mood: 'explaining',
        speakerTag: 'Két védőbástya',
        text: '• <strong>Hivatali Őr (22 000 Ft/nap):</strong> megfékezi a randalírozókat és elirányítja a sorszám nélküli kérdezősködőket.\n• <strong>IT Rendszergazda (26 000 Ft/nap):</strong> automatikusan újraindítja a lefagyott KEK KH szervert.'
      },
      {
        mood: 'smug',
        speakerTag: 'Bennfentes titok',
        text: 'Kettőnk között: a Karrierben <strong>1 őrnél többnek</strong> nincs értelme (a második már csak a fikusz mellett elemezné a focieredményeket), és <strong>3 informatikusnál</strong> több sem gyorsít tovább (a negyedik már passziánszozna).'
      },
      {
        mood: 'explaining',
        speakerTag: 'Betegszabadság & Feladat',
        text: 'Ja, és ne lepődjön meg, ha később reggelente néha lebetegszik egy kolléga: ilyenkor nincs bére, és hívhat hozzá beugrót. Most vegyen fel 1 fő Őrt vagy IT-st a <strong>+ Felvesz</strong> gombbal!'
      }
    ]
  },
  {
    id: 'eod_start_day2',
    phase: 'endOfDay',
    day: 1,
    lessonNum: 12,
    totalLessons: 13,
    showBriefing: true,
    target: 'nextDayBtn',
    scrollTarget: 'tutorial-eod-nextday',
    scrollLabel: 'Ugrás a 2. nap indításához ↓',
    mood: 'proud',
    title: 'FEJLESZTÉSEK KÉSZEN! — 2. MUNKANAP',
    shortTask: 'Indítsa el a 2. műszakot a zöld „Következő Munkanap Indítása →” gombbal!',
    task: 'Kattintson a zöld „Következő Munkanap Indítása →” gombra a záró gyakorló műszakhoz!',
    detail: 'Már csak egy vészhelyzet-gyakorlat és a kék E-Időpontos VIP ügyfelek maradtak — utána öné a Hivatalvezetői Oklevél!',
    whereMobile: 'Rögtön odagörgetünk — nyomja meg a zöld „Következő Munkanap Indítása →” gombot!',
    whereDesktop: 'A jobb felső sávban (vagy alul a rögzített sávban) kattintson a zöld „Következő Munkanap Indítása →” gombra.',
    ctaLabel: 'Értem, indulhat a 2. nap! ↓',
    buttonPreviews: [
      { variant: 'emerald', label: 'Következő Munkanap Indítása →' }
    ],
    waitingLabel: 'Indítsa el a 2. munkanapot',
    dialogue: [
      {
        mood: 'proud',
        speakerTag: 'Lenyűgöző beruházás',
        text: 'Mind a négy kötelező beruházást lepecsételtük! Ha ezt a minisztérium látná, rögtön meghívnák egy pogácsás sajtótájékoztatóra.'
      },
      {
        mood: 'smug',
        speakerTag: 'Záró műszak',
        text: 'Indítsa el a 2. munkanapot a <strong>Következő Munkanap Indítása →</strong> gombbal — már csak egy szimulált szerverösszeomlás és az E-Időpontos VIP ügyfelek maradtak az Oklevélig!'
      }
    ]
  },
  {
    id: 'server_outage',
    phase: 'playing',
    day: 2,
    lessonNum: 13,
    totalLessons: 13,
    showBriefing: true,
    target: 'serverReboot',
    mood: 'shocked',
    title: '13. LECKE — KEK KH KÖZPONTI SZERVERHIBA!',
    shortTask: 'Leállt a központi szerver! Nyomja meg a piros „Szerver hiba!” gombot!',
    task: 'Indítsa újra kézzel a KEK KH szervert a villogó piros „Szerver hiba!” gombbal (PC-n „R”)!',
    detail: 'Amint bezárja ezt az ablakot, szándékosan leállítjuk a szervert, hogy élesben gyakorolhassa a vészhelyzeti gombot.',
    whereMobile: 'A felső fejléc 2. sorában fog pirosan villogni a „Szerver hiba!” gomb — nyomjon rá!',
    whereDesktop: 'A felső fejlécben az óra bal oldalán fog pirosan villogni a „SZERVER HIBA!” gomb (PC-n az „R” billentyű is újraindítja).',
    ctaLabel: 'Értem, újraindítom a szervert! →',
    buttonPreviews: [
      { variant: 'redPulse', icon: 'fa-server', label: 'Szerver hiba!' }
    ],
    waitingLabel: 'Kattintson a piros „Szerver hiba!” gombra',
    dialogue: [
      {
        mood: 'shocked',
        speakerTag: 'Vészhelyzet a gépházban',
        text: 'Ne ijedjen meg — de mindjárt leáll a <strong>KEK KH központi szerver</strong>! Ilyenkor minden ablak <strong>30%-os sebességre</strong> zuhan, és a váróteremben azonnal elindul a kórusban sóhajtozás.'
      },
      {
        mood: 'explaining',
        speakerTag: 'Azonnali elhárítás',
        text: 'Karrierben az IT Rendszergazda elintézi ön helyett, de egy igazi főnök tudja, hol van a vörös gomb. Zárom a tájékoztatót — kattintson a villogó piros <strong>Szerver hiba!</strong> gombra (vagy üsse le PC-n az <strong>R</strong> billentyűt)!'
      }
    ]
  },
  {
    id: 'fast_forward_day2',
    phase: 'playing',
    day: 2,
    lessonNum: 13,
    totalLessons: 13,
    showBriefing: true,
    target: 'speed60',
    mood: 'proud',
    title: '13. LECKE — E-IDŐPONT (+35%) ÉS ZÁRÓ MŰSZAK',
    shortTask: 'Utolsó kattintás: kapcsoljon „⏩ 60×” fő tempóra!',
    task: 'Kapcsoljon 60× sebességre a „⏩ 60×” gombbal, hogy befejeződjön a 2. műszak!',
    detail: 'A kék E-xxx időpontos VIP ügyfelek előre foglaltak időpontot, ezért a sor elejére kerülnek és +35%-kal magasabb illetéket fizetnek.',
    whereMobile: 'A felső fejléc 2. sorának jobb szélén nyomja meg a „⏩ 60×” gombot.',
    whereDesktop: 'A sebességválasztó jobb szélén érintse meg a „⏩ 60×” gombot (PC-n „3”).',
    ctaLabel: 'Értem, várom az oklevelet! →',
    buttonPreviews: [
      { variant: 'cyan', icon: 'fa-forward-fast', label: '60×' }
    ],
    waitingLabel: 'Kattintson a ⏩ 60× gombra',
    dialogue: [
      {
        mood: 'proud',
        speakerTag: 'Hősies újraindítás',
        text: 'Visszatért a KEK KH! Közben befutott egy kék <strong>E-xxx időpontos VIP ügyfél</strong> is: ők online foglaltak, így a sor elejére kerülnek és <strong>+35% extra illetéket</strong> fizetnek.'
      },
      {
        mood: 'explaining',
        speakerTag: 'Mit hoz a Karrier?',
        text: 'Az éles Karrierben várja a <strong>H–P heti ciklus</strong> pénteki értékeléssel, a <strong>3 napos Hivatali Naptár</strong>, a reggeli önkéntes <strong>Napi Különfeladatok</strong>, valamint a késleltetett következményű <strong>Minisztériumi körlevelek</strong> és <strong>csapat-események</strong>!'
      },
      {
        mood: 'celebrate',
        speakerTag: 'Utolsó lépés',
        text: 'Kapcsoljon vissza <strong>⏩ 60×</strong> sebességre — amint elütjük a 14:00-t, előveszem az aranyozott pecsétet, és öné a névre szóló <strong>Hivatalvezetői Oklevél</strong>!'
      }
    ]
  },
  {
    id: 'day2_wrapping_up',
    phase: 'playing',
    day: 2,
    lessonNum: 13,
    totalLessons: 13,
    showBriefing: false,
    target: 'speed60_if_slow',
    mood: 'celebrate',
    title: '13. LECKE — ZÁRÓ MŰSZAK LEZÁRÁSA (14:00)',
    shortTask: 'Hamarosan 14:00, és ön kiképzett Hivatalvezető lesz!',
    task: 'Figyelje a kék E-xxx időpontos ügyfél és a felújított ablakok munkáját 14:00-ig!',
    detail: 'Ha közben megállította az órát, nyomja meg újra a „⏩ 60×” gombot.',
    whereMobile: 'Várja meg a 14:00-t (szükség esetén nyomja meg a ⏩ 60× gombot).',
    whereDesktop: 'Várja meg a 14:00-s zárást (szükség esetén kattintson a ⏩ 60× gombra).',
    ctaLabel: 'Várom az oklevelet! →',
    buttonPreviews: [
      { variant: 'cyan', icon: 'fa-forward-fast', label: '60×' }
    ],
    waitingLabel: 'Záró műszak pörgetése 14:00-ig...',
    dialogue: [
      {
        mood: 'celebrate',
        speakerTag: 'Mindjárt záróra',
        text: 'A bélyegzőpárna már frissen tintázva, az oklevél szélén még szárad a pecsét — pillanatokon belül 14:00!'
      }
    ]
  }
];

export const getTutorialStepIndex = (id) => {
  const idx = TUTORIAL_STEPS.findIndex((s) => s.id === id);
  return idx >= 0 ? idx : 0;
};

export const getTutorialStepById = (id) =>
  TUTORIAL_STEPS.find((s) => s.id === id) || null;
