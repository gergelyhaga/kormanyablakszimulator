export const CLERK_REF_DATE = { year: 2026, month: 12, day: 7 };
export const CLERK_REF_DATE_LABEL = '2026. 12. 07.';

export const CLERK_SURNAMES = [
  'Szabó', 'Kovács', 'Németh', 'Tóth', 'Horváth', 'Fehér', 'Molnár', 'Varga',
  'Kiss', 'Takács', 'Nagy', 'Juhász', 'Papp', 'Balogh', 'Rácz', 'Simon',
  'Mészáros', 'Oláh', 'Farkas', 'Lakatos', 'Szűcs', 'Vörös', 'Kocsis', 'Orbán',
  'Bíró', 'Hegedűs', 'Király', 'Fodor', 'Sándor', 'Pál', 'Pintér', 'Vincze'
];

export const CLERK_FEMALE_GIVEN_NAMES = [
  'Anna', 'Eszter', 'Zita', 'Katalin', 'Réka', 'Bernadett', 'Orsolya', 'Nóra',
  'Rozália', 'Ildikó', 'Ágnes', 'Borbála', 'Dóra', 'Emese', 'Fanni', 'Gréta',
  'Hajnalka', 'Judit', 'Kinga', 'Lilla', 'Petra', 'Szilvia', 'Veronika', 'Zsófia'
];

export const CLERK_MALE_GIVEN_NAMES = [
  'János', 'László', 'Balázs', 'Ádám', 'Dávid', 'Gergő', 'Kristóf', 'Bence',
  'Zoltán', 'István', 'Ferenc', 'Péter', 'Márton', 'Attila', 'Tamás', 'András',
  'Dániel', 'Gábor', 'Levente', 'Máté', 'Norbert', 'Roland', 'Sándor', 'Viktor'
];

export const CLERK_CUSTOMER_NAMES = [
  'Szabó János', 'Kovács Anna', 'Németh László', 'Tóth Eszter',
  'Horváth Balázs', 'Fehér Zita', 'Molnár Ádám', 'Varga Katalin',
  'Kiss Dávid', 'Takács Réka', 'Nagy Gergő', 'Juhász Bernadett',
  'Papp Kristóf', 'Balogh Orsolya', 'Rácz Bence', 'Simon Nóra'
];

export const CLERK_BIRTHPLACES = [
  'BUDAPEST 07', 'BUDAPEST 13', 'BUDAPEST 11', 'DEBRECEN', 'SZEGED', 'MISKOLC',
  'PÉCS', 'GYŐR', 'NYÍREGYHÁZA', 'KECSKEMÉT', 'SZÉKESFEHÉRVÁR', 'SZOMBATHELY',
  'VESZPRÉM', 'EGER', 'KAPOSVÁR', 'ZALAEGERSZEG', 'SOPRON', 'BÉKÉSCSABA'
];

export const CLERK_ADDRESS_CITIES = [
  { zip: '1013', city: 'Budapest' },
  { zip: '1134', city: 'Budapest' },
  { zip: '1117', city: 'Budapest' },
  { zip: '4024', city: 'Debrecen' },
  { zip: '6720', city: 'Szeged' },
  { zip: '3525', city: 'Miskolc' },
  { zip: '7621', city: 'Pécs' },
  { zip: '9021', city: 'Győr' },
  { zip: '4400', city: 'Nyíregyháza' },
  { zip: '6000', city: 'Kecskemét' },
  { zip: '8000', city: 'Székesfehérvár' },
  { zip: '9700', city: 'Szombathely' },
  { zip: '2100', city: 'Gödöllő' },
  { zip: '2000', city: 'Szentendre' }
];

export const CLERK_STREET_NAMES = [
  'Kossuth Lajos utca', 'Petőfi Sándor utca', 'Rákóczi út', 'Bartók Béla út',
  'Attila út', 'Széchenyi tér', 'Dózsa György út', 'Ady Endre utca',
  'Váci utca', 'József Attila körút', 'Béke sugárút', 'Fő utca',
  'Deák Ferenc utca', 'Arany János utca', 'Vörösmarty utca', 'Hunyadi tér'
];

export const CLERK_AUTHORITIES = [
  'KEK KH', 'BM NYHÁT', 'Budapest Főváros Kormányhivatala',
  'Pest Vármegyei Kormányhivatal', 'Járási Hivatal'
];

export const CLERK_PASSPORT_MONTHS = [
  'JAN/JAN', 'FEB/FEB', 'MÁR/MAR', 'ÁPR/APR', 'MÁJ/MAY', 'JÚN/JUN',
  'JÚL/JUL', 'AUG/AUG', 'SZE/SEP', 'OKT/OCT', 'NOV/NOV', 'DEC/DEC'
];

export const CLERK_LICENSE_CATEGORIES = [
  ['AM', 'B'],
  ['AM', 'B', 'BE'],
  ['AM', 'A2', 'B'],
  ['AM', 'B', 'C1'],
  ['AM', 'B', 'BE', 'CE'],
  ['AM', 'A', 'B']
];

export const CLERK_CONFLICT_QUOTES = {
  guard: [
    'Ha nem adják ki azonnal az okmányomat, átugrom a pulton és szétverem a terminált!',
    'Engem ne küldözgessenek sehova, most azonnal behajítom a sorszámhúzót az ablakon!',
    'Ki itt a főnök?! Addig verem az asztalt, amíg meg nem kapom a pecsétet!',
    'Senki nem fog elindulni innen élve, ha öt percen belül nincs a kezemben az igazolás!',
    'Elegem van ebből az ablakból — ha nem üt rá azonnal, összetöröm a nyomtatót!'
  ],
  calm: [
    'Elnézést kérek, nagyon ideges vagyok, mert már kétszer elveszett a bejelentőm és teljesen elvesztem...',
    'Bocsánat a hangnemért, csak tíz perc múlva indul a vonatom és nem értem ezt a nyomtatványt!',
    'Ne haragudjon, teljesen összezavarodtam a rendszerben, csak egy kis útmutatást szeretnék.',
    'Elnézést, a főnököm ma kirúg, ha nem viszem vissza az igazolást — segítene, melyik rubrikát kell aláírni?',
    'Sajnálom, hogy felemeltem a hangomat, de reggel óta másik három hivatalból küldtek vissza ide...'
  ]
};

export const CLERK_CASE_SPECS = {
  'Személyazonosító igazolvány igénylése': {
    requiresAddressCard: true,
    formCode: 'BM-SZI-01',
    paperTitle: 'Személyazonosító igazolvány kérelem (SZI-ADATLAP)',
    issuerLine: 'Belügyminisztérium • Személyiadat-nyilvántartó',
    buildFields: (c) => [
      { label: 'Igénylés oka', value: c.pick(['Lejárat miatti csere', 'Új e-SZIG igénylés', 'Adatváltozás']) },
      { label: 'Ujjlenyomat / biometria', value: 'Rögzítésre vár a pultnál' },
      { label: 'Kézbesítési mód', value: c.pick(['Személyes átvétel hivatalban', 'Postai kézbesítés lakcímre']) }
    ],
    validStamp: { label: 'Kérelmező nyilatkozata', value: 'Aláírva • Fotó jóváhagyva' },
    missingDefect: { fieldLabel: 'Kérelmező nyilatkozata', missingValue: '— (hiányzik az ügyfél aláírása)', reason: 'A személyi igazolvány kérelemről hiányzik az ügyfél aláírása!' }
  },
  'Útlevél igénylése (normál eljárás)': {
    requiresAddressCard: false,
    formCode: 'BM-UTL-02',
    paperTitle: 'Magánútlevél iránti kérelem és illetékbizonylat',
    issuerLine: 'Közigazgatási és Elektronikus Közszolgáltatások',
    buildFields: (c) => [
      { label: 'Érvényességi tartam', value: c.pick(['5 év (14 000 Ft)', '10 év (17 000 Ft)']) },
      { label: 'Illetékbefizetés', value: `VPOS-${c.randDigits(6)} • Rendezve` },
      { label: 'Előző útlevél', value: c.pick(['Leadva / érvénytelenítve', 'Első igénylés']) }
    ],
    validStamp: { label: 'Illeték és aláírás', value: 'Befizetve • Ügyfél aláírta' },
    missingDefect: { fieldLabel: 'Illeték és aláírás', missingValue: '— (hiányzó illetékbizonylat-szám)', reason: 'Az útlevélkérelemhez nincs csatolva a VPOS illetékfizetési bizonylat!' }
  },
  'Útlevél pótlása (elveszett vagy lopott)': {
    requiresAddressCard: false,
    allowedIdTypes: ['id_card', 'driver_license'],
    formCode: 'REND-JZK-03',
    paperTitle: 'Elvesztési nyilatkozat / Rendőrségi jegyzőkönyv',
    issuerLine: 'Rendőrkapitányság • Okmánykörözési Osztály',
    buildFields: (c) => [
      { label: 'Bejelentés típusa', value: c.pick(['Eltűnés bejelentése', 'Lopás miatti jegyzőkönyv']) },
      { label: 'Ügyiratszám', value: `RK-${c.randDigits(4)}/2026` },
      { label: 'Körözési rögzítés', value: 'SIS / Interpol körözés elrendelve' }
    ],
    validStamp: { label: 'Hatósági záradék', value: 'Ügyeletes tiszt aláírta + pecsét' },
    missingDefect: { fieldLabel: 'Hatósági záradék', missingValue: '— (hiányzik az ügyeleti pecsét)', reason: 'A rendőrségi jegyzőkönyvről hiányzik a hatósági pecsét!' }
  },
  'Vezetői engedély első kiállítása': {
    requiresAddressCard: true,
    allowedIdTypes: ['id_card', 'passport'],
    formCode: 'KAV-ORV-01',
    paperTitle: 'KAV Vizsgaigazolás és Orvosi Alkalmassági Vélemény',
    issuerLine: 'Közlekedési Alkalmassági és Vizsgaközpont',
    buildFields: (c) => [
      { label: 'Sikeres vizsga', value: `B kategória • KAV-${c.randDigits(6)}` },
      { label: 'Elsősegély-igazolás', value: `MVK-${c.randDigits(5)} • Megfelelt` },
      { label: 'Egészségügyi csoport', value: '1. csoport • Alkalmas (2036-ig)' }
    ],
    validStamp: { label: 'Orvosi bélyegző', value: 'Dr. Balázs P. (orvosi pecsét) • Rendben' },
    missingDefect: { fieldLabel: 'Orvosi bélyegző', missingValue: '— (hiányzik az orvosi bélyegző)', reason: 'Az orvosi alkalmassági véleményen nincs rajta a háziorvos pecsétje!' }
  },
  'Vezetői engedély hosszabbítása': {
    requiresAddressCard: false,
    allowedIdTypes: ['id_card', 'passport'],
    formCode: 'EÜ-ALK-104',
    paperTitle: 'Egészségi alkalmassági orvosi vélemény (4102)',
    issuerLine: 'Háziorvosi Szolgálat • Gépjárművezetői Vizsgálat',
    buildFields: (c) => [
      { label: 'Régi jogosítvány sz.', value: `${c.pickLetters(2)}${c.randDigits(6)}` },
      { label: 'Alkalmassági csoport', value: c.pick(['1. csoport (AM/B)', '2. csoport (C/CE)']) },
      { label: 'Korlátozási kód', value: c.pick(['01.06 (Szemüveg/kontaktlencse)', 'Nincs korlátozás']) }
    ],
    validStamp: { label: 'Orvosi aláírás és pecsét', value: 'Háziorvos hitelesítette • 41209' },
    missingDefect: { fieldLabel: 'Orvosi aláírás és pecsét', missingValue: '— (üres orvosi pecséthely)', reason: 'Az egészségi alkalmassági papírról hiányzik a háziorvosi bélyegző!' }
  },
  'Ideiglenes személyi igazolvány kiállítása': {
    requiresAddressCard: false,
    allowedIdTypes: ['driver_license', 'passport'],
    formCode: 'BM-ISZ-09',
    paperTitle: 'Kérelem és okmánykiadási jegyzőkönyv',
    issuerLine: 'BM Nyilvántartások • Sürgősségi Pult',
    buildFields: (c) => [
      { label: 'Kiadás indoka', value: c.pick(['Elvesztés miatti azonnali pótlás', 'Sürgős utazás']) },
      { label: 'Vállalt érvényesség', value: '30 napig hatályos papíralapú' },
      { label: 'Arckép felvételezve', value: 'Képazonosság igazolva' }
    ],
    validStamp: { label: 'Kérelmező aláírása', value: 'Saját kezűleg aláírva' },
    missingDefect: { fieldLabel: 'Kérelmező aláírása', missingValue: '— (hiányzó aláírás a 2. sorban)', reason: 'Az ideiglenes személyi kérelmen hiányzik az ügyfél aláírása!' }
  },
  'Elkészült okmány személyes átvétele': {
    requiresAddressCard: false,
    formCode: 'ERT-ATV-12',
    paperTitle: 'Értesítő / Átvételi elismervény elkészült okmányról',
    issuerLine: 'Központi Okmánygyártó • Kézbesítési Iroda',
    buildFields: (c) => [
      { label: 'Értesítési kód', value: `OKM-2026-${c.randDigits(5)}` },
      { label: 'Elkészült okmány', value: c.pick(['e-Személyi igazolvány', 'Útlevél (10 év)', 'Vezetői engedély']) },
      { label: 'Tárolási hely', value: `Páncélfiók B-${c.randDigits(2)}` }
    ],
    validStamp: { label: 'Átvételi nyilatkozat', value: 'Átvevő aláírása csatolva' },
    missingDefect: { fieldLabel: 'Átvételi nyilatkozat', missingValue: '— (nincs értesítési kód / meghatalmazás)', reason: 'Hiányzik a meghatalmazotti / átvételi nyilatkozat kitöltése!' }
  },
  'Lakcímbejelentési eljárás (új lakóhely)': {
    requiresAddressCard: true,
    formCode: 'BM-LKC-21',
    paperTitle: 'Lakcímbejelentő lap és Szállásadói hozzájárulás',
    issuerLine: 'Népesség-nyilvántartási Hatóság',
    buildFields: (c) => [
      { label: 'Új ingatlan címe', value: c.altAddress },
      { label: 'Jogcím', value: c.pick(['Tulajdonos (1/1)', 'Bérleti szerződés alapján', 'Befogadó nyilatkozat']) },
      { label: 'Helyrajzi szám', value: `hrsz. ${c.randDigits(4)}/${c.pick(['1', '2', 'A'])}` }
    ],
    validStamp: { label: 'Szállásadó hozzájárulása', value: 'Szállásadó + 2 tanú aláírta' },
    missingDefect: { fieldLabel: 'Szállásadó hozzájárulása', missingValue: '— (hiányzik a szállásadó aláírása)', reason: 'A lakcímbejelentő lapról hiányzik a szállásadó/tulajdonos aláírása!' }
  },
  'Tartózkodási hely létesítése / megújítása': {
    requiresAddressCard: true,
    formCode: 'BM-TAR-22',
    paperTitle: 'Tartózkodási hely bejelentőlap és bérleti igazolás',
    issuerLine: 'Népesség-nyilvántartási Hatóság',
    buildFields: (c) => [
      { label: 'Tartózkodási cím', value: c.altAddress },
      { label: 'Eljárás típusa', value: c.pick(['Új létesítés (5 évre)', 'Megújítás (+5 év)']) },
      { label: 'Szerződés azonosító', value: `BÉR-${c.randDigits(4)}/26` }
    ],
    validStamp: { label: 'Bérbeadói ellenjegyzés', value: 'Bérbeadó aláírása rendben' },
    missingDefect: { fieldLabel: 'Bérbeadói ellenjegyzés', missingValue: '— (hiányzó 2. tanú aláírás)', reason: 'A tartózkodási lapon hiányzik a második tanú aláírása!' }
  },
  'Lakcímkártya pótlása (elveszett, sérült)': {
    requiresAddressCard: false,
    formCode: 'BM-LKP-23',
    paperTitle: 'Lakcímkártya-pótlási kérelem és illetéknyugta',
    issuerLine: 'Lakcím-nyilvántartási Pult',
    buildFields: (c) => [
      { label: 'Nyilvántartott lakcím', value: c.address },
      { label: 'Pótlás oka', value: c.pick(['Elvesztés', 'Mágnescsík/plasztik sérülés']) },
      { label: 'Igazgatási díj', value: '3 700 Ft • Befizetve' }
    ],
    validStamp: { label: 'Nyilatkozat / Díj', value: 'Ügyfél aláírta • Befizetés rendben' },
    missingDefect: { fieldLabel: 'Nyilatkozat / Díj', missingValue: '— (hiányzó illeték-átutalási bizonylat)', reason: 'Hiányzik a 3 700 Ft-os igazgatási szolgáltatási díj befizetési bizonylata!' }
  },
  'Kényszerkijelentési eljárás indítása': {
    requiresAddressCard: true,
    formCode: 'BM-KJK-24',
    paperTitle: 'Tulajdonosi kérelem lakcím fiktiválására',
    issuerLine: 'Járási Hivatal • Hatósági Osztály',
    buildFields: (c) => [
      { label: 'Érintett ingatlan', value: c.address },
      { label: 'Kiköltözött személy', value: c.otherPersonName },
      { label: 'Tulajdoni viszony', value: `1/1 tulajdonos (hrsz. ${c.randDigits(4)})` }
    ],
    validStamp: { label: 'Két tanú igazolása', value: 'Mindkét tanú aláírása és lakcíme megvan' },
    missingDefect: { fieldLabel: 'Két tanú igazolása', missingValue: '— (csak 1 tanú szerepel a nyilatkozaton)', reason: 'A kényszerkijelentési jegyzőkönyvről hiányzik a második tanú aláírása!' }
  },
  'Tulajdoni lap hiteles másolat lekérése': {
    requiresAddressCard: false,
    formCode: 'TAK-TUL-25',
    paperTitle: 'Földhivatali TAKARNET adatszolgáltatási kérelem',
    issuerLine: 'Földhivatali Főosztály • TAKARNET',
    buildFields: (c) => [
      { label: 'Kért település', value: c.pick(['Budapest XII. ker.', 'Debrecen', 'Szeged', 'Gödöllő']) },
      { label: 'Helyrajzi szám', value: `hrsz. ${c.randDigits(4)}/${c.randDigits(1)}/${c.pick(['A', 'B'])}/${c.randDigits(1)}` },
      { label: 'Másolat típusa', value: c.pick(['Teljes szemle (hiteles)', 'Részleges szemle']) }
    ],
    validStamp: { label: 'Igazgatási díj (10 000 Ft)', value: 'Csekk/kártyás bizonylat csatolva' },
    missingDefect: { fieldLabel: 'Igazgatási díj (10 000 Ft)', missingValue: '— (hiányzik a pontos albetét/hrsz)', reason: 'A TAKARNET igénylőlapról hiányzik az albetét pontos jelölése!' }
  },
  'Szállásadói nyilatkozat rögzítése': {
    requiresAddressCard: true,
    formCode: 'BM-SZA-26',
    paperTitle: 'Tulajdonosi / Haszonélvezői Befogadó Nyilatkozat',
    issuerLine: 'Népesség-nyilvántartási Osztály',
    buildFields: (c) => [
      { label: 'Befogadott személy', value: c.otherPersonName },
      { label: 'Ingatlan címe', value: c.address },
      { label: 'Befogadás jellege', value: 'Állandó lakóhely létesítése' }
    ],
    validStamp: { label: 'Szállásadói aláírás', value: 'Tulajdonos aláírta • Tanúk rendben' },
    missingDefect: { fieldLabel: 'Szállásadói aláírás', missingValue: '— (társtulajdonos aláírása hiányzik)', reason: 'Osztatlan közös tulajdonnál a társtulajdonos aláírása még hiányzik!' }
  },
  'Használt gépjármű átírás (tulajdonosváltás)': {
    requiresAddressCard: true,
    formCode: 'KEK-GEP-31',
    paperTitle: 'Adásvételi szerződés + Eredetiségvizsgálat + KGFB',
    issuerLine: 'Közlekedésigazgatási Pult',
    buildFields: (c) => [
      { label: 'Forgalmi rendszám', value: `${c.pickLetters(2)}-${c.pickLetters(2)}-${c.randDigits(3)}` },
      { label: 'Alvázszám (VIN)', value: `WVWZZZ1JZXW${c.randDigits(6)}` },
      { label: 'Eredetiségvizsga', value: `ERED-${c.randDigits(6)} • Kifogástalan` }
    ],
    validStamp: { label: 'KGFB + Vagyonszerzési illeték', value: 'Érvényes KGFB kötvény és illetékbizonylat rendben' },
    missingDefect: { fieldLabel: 'KGFB + Vagyonszerzési illeték', missingValue: '— (hiányzik a KGFB biztosítási kötvényszám)', reason: 'Az átíráshoz hiányzik az új kötelező biztosítás (KGFB) ajánlata/kötvényszáma!' }
  },
  'Új gépjármű első forgalomba helyezése': {
    requiresAddressCard: true,
    formCode: 'KEK-GEP-32',
    paperTitle: 'Megfelelőségi tanúsítvány (CoC) és Forgalmi műszaki lap',
    issuerLine: 'Járműforgalmazó • Közlekedési Hatóság',
    buildFields: (c) => [
      { label: 'Alvázszám (VIN)', value: `TMBAE6NJ7PZ${c.randDigits(6)}` },
      { label: 'CoC / Műszaki adatlap', value: `MH-${c.randDigits(6)} • Euro 6d` },
      { label: 'Kereskedői számla', value: `SZLA-2026/${c.randDigits(4)} • Kifizetve` }
    ],
    validStamp: { label: 'Márkaképviseleti bélyegző', value: 'Hivatalos márkakereskedő hitelesítette' },
    missingDefect: { fieldLabel: 'Márkaképviseleti bélyegző', missingValue: '— (CoC záradék nincs lepecsételve)', reason: 'A műszaki adatlapról hiányzik a márkakereskedői hitelesítő pecsét!' }
  },
  'Forgalmi engedély vagy törzskönyv pótlása': {
    requiresAddressCard: false,
    formCode: 'KEK-FOR-33',
    paperTitle: 'Okmánypótlási kérelem és KGFB érvényességi igazolás',
    issuerLine: 'Közlekedésigazgatási Nyilvántartás',
    buildFields: (c) => [
      { label: 'Rendszám', value: `${c.pickLetters(3)}-${c.randDigits(3)}` },
      { label: 'Pótolt okmány', value: c.pick(['Forgalmi engedély', 'Jármű törzskönyv']) },
      { label: 'Műszaki érvényesség', value: '2027. 10. 18. (JSZP lekérdezve)' }
    ],
    validStamp: { label: 'Díj (6 000 Ft) + Nyilatkozat', value: 'Elvesztési nyilatkozat aláírva' },
    missingDefect: { fieldLabel: 'Díj (6 000 Ft) + Nyilatkozat', missingValue: '— (hiányzó elvesztési dátum/hely)', reason: 'Az okmánypótlási nyilatkozatból kimaradt az elvesztés pontos helye és ideje!' }
  },
  'Gépjármű ideiglenes kivonása a forgalomból': {
    requiresAddressCard: false,
    formCode: 'KEK-KIV-34',
    paperTitle: 'Ideiglenes forgalomból kivonási kérelem (max. 6–12 hó)',
    issuerLine: 'Közlekedésigazgatási Hatóság',
    buildFields: (c) => [
      { label: 'Rendszám', value: `${c.pickLetters(3)}-${c.randDigits(3)}` },
      { label: 'Törzskönyv száma', value: `TK-${c.pickLetters(1)}${c.randDigits(6)}` },
      { label: 'Kivonás időtartama', value: c.pick(['6 hónap (téli szünet)', '12 hónap']) }
    ],
    validStamp: { label: 'Tulajdonosi nyilatkozat', value: 'Kérelem aláírva • Igazgatási díj 2 300 Ft' },
    missingDefect: { fieldLabel: 'Tulajdonosi nyilatkozat', missingValue: '— (hiányzik a kivonás vége dátum)', reason: 'A kérelmen nem szerepel a kivonás kért lejárati dátuma!' }
  },
  'Megrongálódott rendszámtábla utángyártása': {
    requiresAddressCard: false,
    formCode: 'KEK-RND-35',
    paperTitle: 'Rendszámtábla-utángyártási adatlap és műszaki átvétel',
    issuerLine: 'Járműnyilvántartási Szolgálat',
    buildFields: (c) => [
      { label: 'Érintett rendszám', value: `${c.pickLetters(2)}-${c.pickLetters(2)}-${c.randDigits(3)}` },
      { label: 'Leadott tábla', value: c.pick(['Első megrongálódott tábla', 'Hátsó sérült tábla']) },
      { label: 'Forgalmi engedély sz.', value: `FE-${c.randDigits(6)}` }
    ],
    validStamp: { label: 'Leadási igazolás', value: 'Sérült tábla bemutatva • Díj 12 300 Ft' },
    missingDefect: { fieldLabel: 'Leadási igazolás', missingValue: '— (hiányzik az ügyfél telefonszáma az értesítéshez)', reason: 'Az utángyártási lapról hiányzik az értesítési aláírás és elérhetőség!' }
  },
  'JSZP jármű előéleti adatszolgáltatás': {
    requiresAddressCard: false,
    formCode: 'KEK-JSZ-36',
    paperTitle: 'JSZP Kibővített Járműtörténeti Adatigénylő Lap',
    issuerLine: 'Jármű Szolgáltatási Platform (JSZP)',
    buildFields: (c) => [
      { label: 'Lekérdezett rendszám', value: `${c.pickLetters(3)}-${c.randDigits(3)}` },
      { label: 'Alvázszám ellenőrzés', value: `WAUZZZ8V1KA${c.randDigits(6)}` },
      { label: 'Igényelt adatkör', value: 'Km-óra állások + műszaki + kártörténet' }
    ],
    validStamp: { label: 'Kérelmezői jóváhagyás', value: 'Díjmentes / Hatósági kivonat aláírva' },
    missingDefect: { fieldLabel: 'Kérelmezői jóváhagyás', missingValue: '— (hiányzó alvázszám utolsó 4 jegye)', reason: 'A JSZP adatlapon hiányos az alvázszám megerősítő mezője!' }
  },
  'Családi pótlék és GYES megállapítási kérelem': {
    requiresAddressCard: true,
    formCode: 'MÁK-CS-41',
    paperTitle: 'MÁK Családtámogatási Kérelem (CSP / GYES)',
    issuerLine: 'Magyar Államkincstár • Családtámogatási Főosztály',
    buildFields: (c) => [
      { label: 'Gyermek TAJ-száma', value: `${c.randDigits(3)}-${c.randDigits(3)}-${c.randDigits(3)}` },
      { label: 'Születési anyakönyv', value: `AK-2026/${c.randDigits(5)}` },
      { label: 'Folyósítási bankszámla', value: `11773009-${c.randDigits(8)}-00000000` }
    ],
    validStamp: { label: 'Másik szülő lemondása', value: 'Szülőtárs nyilatkozata aláírva' },
    missingDefect: { fieldLabel: 'Másik szülő lemondása', missingValue: '— (hiányzó bankszámla-igazolás / szülői nyilatkozat)', reason: 'A MÁK kérelemről hiányzik a folyósításhoz szükséges nyilatkozat!' }
  },
  'Anyasági támogatás igénylése': {
    requiresAddressCard: false,
    formCode: 'MÁK-ANY-42',
    paperTitle: 'Anyasági támogatási kérelem + Terhesgondozási igazolás',
    issuerLine: 'Szülész-nőgyógyászati Gondozó / MÁK',
    buildFields: (c) => [
      { label: 'Terhesgondozási alkalmak', value: '4/4 kötelező vizsgálat teljesítve' },
      { label: 'Szülés várható/tény ideje', value: '2026. 10. 19.' },
      { label: 'Gyermek anyakönyvi sz.', value: `ANY-26/${c.randDigits(4)}` }
    ],
    validStamp: { label: 'Szülész-nőgyógyász pecsét', value: 'Szakorvosi pecsét és dátum rendben' },
    missingDefect: { fieldLabel: 'Szülész-nőgyógyász pecsét', missingValue: '— (hiányzik a 4. vizsgálat pecsétje)', reason: 'A terhesgondozási igazolásról hiányzik a szakorvosi pecsét!' }
  },
  'Iskolakezdési támogatás egyedülálló szülőknek': {
    requiresAddressCard: true,
    formCode: 'SZOC-ISK-43',
    paperTitle: 'Önkormányzati / MÁK Iskolakezdési Támogatási Adatlap',
    issuerLine: 'Köznevelési Intézmény • Igazolás',
    buildFields: (c) => [
      { label: 'Tanulói jogviszony', value: `OM-${c.randDigits(6)} • Aktív nappali` },
      { label: 'Családi állapot igazolás', value: 'Egyedülálló nevelő nyilatkozat' },
      { label: 'Háztartási jövedelemhatár', value: 'Igazolva (munkáltatói csatolva)' }
    ],
    validStamp: { label: 'Iskolatitkársági pecsét', value: 'Intézményvezető aláírásával hitelesítve' },
    missingDefect: { fieldLabel: 'Iskolatitkársági pecsét', missingValue: '— (hiányzik az iskola körbélyegzője)', reason: 'Az iskolalátogatási igazoláson nincs rajta az intézmény bélyegzője!' }
  },
  'Közgyógyellátási igazolvány igénylése': {
    requiresAddressCard: true,
    formCode: 'KGY-EÜ-44',
    paperTitle: 'Közgyógyellátási kérelem + Háziorvosi gyógyszerköltség-lap',
    issuerLine: 'Járási Hivatal • Szociális és Gyámügyi Osztály',
    buildFields: (c) => [
      { label: 'Kérelmező TAJ-száma', value: `${c.randDigits(3)}-${c.randDigits(3)}-${c.randDigits(3)}` },
      { label: 'Havi gyógyszerköltség', value: '18 450 Ft / hó (szükséglet igazolva)' },
      { label: 'Nyugdíj / jövedelem', value: 'MÁK igazolás csatolva' }
    ],
    validStamp: { label: 'Háziorvosi igazolás', value: 'Lepecsételve és aláírva (Dr. Nagy K.)' },
    missingDefect: { fieldLabel: 'Háziorvosi igazolás', missingValue: '— (hiányzó jövedelemigazolás-lap)', reason: 'A közgyógyellátási csomagból hiányzik a havi jövedelemigazolási melléklet!' }
  },
  'Babakötvény és Életkezdési letéti számla': {
    requiresAddressCard: false,
    formCode: 'MÁK-BK-45',
    paperTitle: 'Start-értékpapírszámla és Babakötvény Nyitási Adatlap',
    issuerLine: 'Magyar Államkincstár • Állampapír-forgalmazás',
    buildFields: (c) => [
      { label: 'Gyermek adóazonosítója', value: `8${c.randDigits(9)}` },
      { label: 'Állami életkezdési letét', value: '42 500 Ft alapbetét aktiválható' },
      { label: 'Szülői meghatalmazás', value: 'Törvényes képviselőként rögzítve' }
    ],
    validStamp: { label: 'Törvényes képviselő', value: 'Kétoldalas szerződés aláírva' },
    missingDefect: { fieldLabel: 'Törvényes képviselő', missingValue: '— (hiányzik a 2. oldal aláírása)', reason: 'A Start-számla szerződés második oldalán hiányzik az ügyfél aláírása!' }
  },
  'Egyéni vállalkozás indítása / szüneteltetése': {
    requiresAddressCard: true,
    formCode: 'NAV-EV-51',
    paperTitle: 'Egyéni Vállalkozói Tevékenység Bejelentő (EV-NY)',
    issuerLine: 'NAV / Járási Hivatal • Vállalkozás-nyilvántartás',
    buildFields: (c) => [
      { label: 'Adóazonosító jel', value: `8${c.randDigits(9)}` },
      { label: 'Főtevékenység (ÖVTJ)', value: c.pick(['620101 Szoftverfejlesztés', '432101 Villanyszerelés', '741001 Tervezés']) },
      { label: 'Adózási mód', value: c.pick(['Átalányadózás (SZJA)', 'KATA kisadózó']) }
    ],
    validStamp: { label: 'Székhely-nyilatkozat', value: 'Székhely-hozzájárulás csatolva • Kész' },
    missingDefect: { fieldLabel: 'Székhely-nyilatkozat', missingValue: '— (hiányzó ÖVTJ tevékenységi kód)', reason: 'Az egyéni vállalkozói adatlapon hiányzik a pontos ÖVTJ szakmakód!' }
  },
  'NAV Ügyfélportál adóigazolás és nullás igazolás': {
    requiresAddressCard: false,
    formCode: 'NAV-IG-52',
    paperTitle: 'IGAZOL Kérelem Nemleges (Nullás) Adóigazoláshoz',
    issuerLine: 'Nemzeti Adó- és Vámhivatal • Adóalany-szolgálat',
    buildFields: (c) => [
      { label: 'Adószám / Adóazonosító', value: `${c.randDigits(8)}-1-42` },
      { label: 'Igazolás fajtája', value: 'Köztartozásmentes (KOMA) / Nullás' },
      { label: 'Felhasználás célja', value: c.pick(['Banki hitelbírálat', 'Közbeszerzési pályázat']) }
    ],
    validStamp: { label: 'Kérelem aláírása', value: 'Ügyfél aláírta • Adatvédelmi pipák OK' },
    missingDefect: { fieldLabel: 'Kérelem aláírása', missingValue: '— (felhasználási cél nincs bejelölve)', reason: 'Az IGAZOL adatlapon üresen maradt a felhasználási cél mező!' }
  },
  'Adókártya pótlása (adóazonosító jel)': {
    requiresAddressCard: true,
    formCode: 'NAV-T34-53',
    paperTitle: "'26T34 Adatlap adóigazolvány pótlásához (NAV)",
    issuerLine: 'Nemzeti Adó- és Vámhivatal',
    buildFields: (c) => [
      { label: 'Adóazonosító jel', value: `8${c.randDigits(9)}` },
      { label: 'Igénylés oka', value: c.pick(['Elveszett plasztikkártya', 'Névváltozás miatti csere']) },
      { label: 'Illeték', value: 'Díjmentes (pótlás 1. alkalommal)' }
    ],
    validStamp: { label: 'Adóalany aláírása', value: '26T34 nyilatkozat aláírva' },
    missingDefect: { fieldLabel: 'Adóalany aláírása', missingValue: '— (hiányzik az édesanya születési neve)', reason: "A '26T34 adatlapon hiányzik az anyja születési neve rovat!" }
  },
  'Őstermelői igazolvány érvényesítése': {
    requiresAddressCard: false,
    formCode: 'NAK-OST-54',
    paperTitle: 'Mezőgazdasági Őstermelői Adatlap (NAK Nyilvántartás)',
    issuerLine: 'Nemzeti Agrárgazdasági Kamara (NAK)',
    buildFields: (c) => [
      { label: 'FELIR azonosító', value: `AA${c.randDigits(7)}` },
      { label: 'NAK tagsági azonosító', value: `NAK-${c.randDigits(6)}` },
      { label: 'Földterület / ágazat', value: c.pick(['Zöldség-gyümölcs (2,4 ha)', 'Méhészet (48 család)']) }
    ],
    validStamp: { label: 'Falugazdász ellenjegyzés', value: 'Éves értékesítési betétlap hitelesítve' },
    missingDefect: { fieldLabel: 'Falugazdász ellenjegyzés', missingValue: '— (hiányzó FELIR regisztrációs szám)', reason: 'Az őstermelői adatlapról hiányzik a NÉBIH/FELIR azonosító!' }
  },
  'Cégkapu regisztráció és képviselet rögzítése': {
    requiresAddressCard: false,
    formCode: 'NISZ-CK-55',
    paperTitle: 'Cégkapu Regisztrációs Adatlap és Cégkivonat-minta',
    issuerLine: 'Cégbíróság / NISZ Üzleti Kapu',
    buildFields: (c) => [
      { label: 'Cégjegyzékszám', value: `01-09-${c.randDigits(6)}` },
      { label: 'Képviselet jogosultság', value: 'Önálló aláírási jog (ügyvezető)' },
      { label: 'Cégkapu tárhely', value: 'Aktív 1 GB alapcsomag igénylés' }
    ],
    validStamp: { label: 'Aláírási címpéldány', value: 'Közjegyzői címpéldány csatolva' },
    missingDefect: { fieldLabel: 'Aláírási címpéldány', missingValue: '— (hiányzó aláírási címpéldány-másolat)', reason: 'A cégkapus kérelemhez nincs csatolva az aláírási címpéldány!' }
  },
  'NEK adatlap felvétele diákigazolványhoz': {
    requiresAddressCard: true,
    formCode: 'OH-NEK-61',
    paperTitle: 'Nemzeti Egységes Kártyarendszer (NEK) Regisztrációs Kérelem',
    issuerLine: 'Oktatási Hivatal • Diákigazolvány Rendszer',
    buildFields: (c) => [
      { label: 'Oktatási azonosító', value: `7${c.randDigits(10)}` },
      { label: 'Képzés típusa', value: c.pick(['Felsőoktatás nappali', 'Köznevelés gimnázium']) },
      { label: 'Kártyagyártási státusz', value: 'Fénykép + aláírás rögzítése szükséges' }
    ],
    validStamp: { label: 'Kérelmező hozzájárulása', value: 'Adatkezelési hozzájárulás aláírva' },
    missingDefect: { fieldLabel: 'Kérelmező hozzájárulása', missingValue: '— (16 év alatti szülői aláírás hiányzik)', reason: 'A NEK adatlapon hiányzik a szülői/törvényes képviselői aláírás!' }
  },
  'Ideiglenes diákigazolvány igazolás kiadása': {
    requiresAddressCard: false,
    formCode: 'OH-IDK-62',
    paperTitle: 'Oktatási Intézményi Aktív Hallgatói Jogviszony-igazolás',
    issuerLine: 'Tanulmányi Osztály • Egyetemi / Iskolai Titkárság',
    buildFields: (c) => [
      { label: 'Intézmény OM kódja', value: `FI${c.randDigits(5)}` },
      { label: 'NEK adatlap kódja', value: `NEK-${c.randDigits(8)}` },
      { label: 'Igazolás érvényessége', value: '2026/2027 I. félév (nappali tagozat)' }
    ],
    validStamp: { label: 'Tanulmányi osztály pecsét', value: 'Intézményi körbélyegző • Hiteles' },
    missingDefect: { fieldLabel: 'Tanulmányi osztály pecsét', missingValue: '— (hiányzó intézményi bélyegző)', reason: 'A tanulmányi jogviszony-igazolásról hiányzik a tanulmányi osztály pecsétje!' }
  },
  'Külföldi bizonyítvány és diploma honosítása': {
    requiresAddressCard: false,
    formCode: 'OH-MEV-63',
    paperTitle: 'MEV Hiteles Fordítás és Külföldi Oklevél-csomag',
    issuerLine: 'Oktatási Hivatal • Magyar Ekvivalencia Központ (MEV)',
    buildFields: (c) => [
      { label: 'Külföldi oklevél azonosító', value: `EU-DIP-${c.randDigits(5)}/2023` },
      { label: 'OFÉK hiteles fordítás', value: `OFEK-${c.randDigits(5)} • Csatolva` },
      { label: 'Szakmai szint', value: 'MSc / MA (EQF 7. szint)' }
    ],
    validStamp: { label: 'Hiteles fordítás záradék', value: 'OFFI záradék és apostille pecsét OK' },
    missingDefect: { fieldLabel: 'Hiteles fordítás záradék', missingValue: '— (hiányzó OFFI hiteles fordítási záradék)', reason: 'A külföldi diplomához nincs csatolva hiteles magyar fordítás!' }
  },
  'Diákhitel szerződés hitelesítése': {
    requiresAddressCard: false,
    formCode: 'DHK-SZR-64',
    paperTitle: 'Diákhitel Központ Kölcsönszerződés-hitelesítési Adatlap',
    issuerLine: 'Diákhitel Központ Zrt.',
    buildFields: (c) => [
      { label: 'Hitelkonstrukció', value: c.pick(['Diákhitel1 (szabad felhasználású)', 'Diákhitel2 (képzési díjra)']) },
      { label: 'Szerződésszám', value: `DH-2026-${c.randDigits(6)}` },
      { label: 'Hallgatói OM azonosító', value: `7${c.randDigits(10)}` }
    ],
    validStamp: { label: 'Kölcsönfelvevő aláírása', value: 'Mindkét fél adatai ellenőrizve' },
    missingDefect: { fieldLabel: 'Kölcsönfelvevő aláírása', missingValue: '— (hiányzó hallgatói aláírás az 1. lapon)', reason: 'A Diákhitel szerződés első oldaláról hiányzik az ügyfél aláírása!' }
  },
  'Ügyfélkapu+ és DÁP mobilalkalmazás regisztráció': {
    requiresAddressCard: false,
    formCode: 'KAÜ-DAP-71',
    paperTitle: 'DÁP / Ügyfélkapu+ Digitális Azonosítási Adatlap',
    issuerLine: 'Digitális Állampolgárság Ügyfélszolgálat',
    buildFields: (c) => [
      { label: 'Igényelt csatorna', value: c.pick(['DÁP mobilalkalmazás aktiválás', 'Ügyfélkapu+ 2FA']) },
      { label: 'Regisztrációs e-mail', value: `ugyfel${c.randDigits(3)}@posta.hu` },
      { label: 'Telefon / NFC készség', value: 'Eszköz párosításra kész' }
    ],
    validStamp: { label: 'ÁSZF elfogadás', value: 'Adatvédelmi nyilatkozat aláírva' },
    missingDefect: { fieldLabel: 'ÁSZF elfogadás', missingValue: '— (nincs megadva értesítési e-mail / telefon)', reason: 'A regisztrációs lapról hiányzik az értesítési e-mail-cím vagy aláírás!' }
  },
  'Ügyfélkapu elfelejtett jelszó visszaállítása': {
    requiresAddressCard: false,
    formCode: 'KAÜ-JLS-72',
    paperTitle: 'Személyes KAÜ-fiók helyreállítási és újrakulcsolási adatlap',
    issuerLine: 'Kormányzati Hitelesítési Ügynökség (KAÜ)',
    buildFields: (c) => [
      { label: 'Felhasználónév / e-mail', value: `azonosito.${c.randDigits(4)}@levelezes.hu` },
      { label: 'Helyreállítás típusa', value: 'Ideiglenes egyszeri aktiváló kód' },
      { label: 'Személyes megjelenés', value: 'Kötelező okmányellenőrzéssel' }
    ],
    validStamp: { label: 'Ügyféli nyilatkozat', value: 'Fióktulajdonos saját kezű aláírása OK' },
    missingDefect: { fieldLabel: 'Ügyféli nyilatkozat', missingValue: '— (üresen hagyott felhasználónév)', reason: 'A helyreállítási adatlapból hiányzik a regisztrált felhasználónév!' }
  },
  'EESZT lakossági hozzáférés és TB-igazolás': {
    requiresAddressCard: false,
    formCode: 'EESZT-TB-73',
    paperTitle: 'EESZT és NEAK Jogviszony-igazolási Adatlap',
    issuerLine: 'Nemzeti Egészségbiztosítási Alapkezelő (NEAK)',
    buildFields: (c) => [
      { label: 'TAJ-szám', value: `${c.randDigits(3)}-${c.randDigits(3)}-${c.randDigits(3)}` },
      { label: 'Biztosítási státusz', value: 'Zöld lámpás (rendezett jogviszony)' },
      { label: 'Kért kivonat', value: 'EESZT + EU Egészségbiztosítási kártya' }
    ],
    validStamp: { label: 'NEAK / Ügyfél záradék', value: 'Adatkezelési hozzájárulás aláírva' },
    missingDefect: { fieldLabel: 'NEAK / Ügyfél záradék', missingValue: '— (hiányzó TAJ-kártya / igazolási melléklet)', reason: 'Az EESZT adatlapnál nincs csatolva a TAJ-számot igazoló irat!' }
  },
  'EPAPÍR beadvány hitelesítése és továbbítása': {
    requiresAddressCard: false,
    formCode: 'EPAPIR-74',
    paperTitle: 'e-Papír Kormányzati Ügyfélszolgálati Beadvány (AVDH)',
    issuerLine: 'Elektronikus Postahivatal • AVDH Hitelesítés',
    buildFields: (c) => [
      { label: 'Címzett hatóság', value: c.pick(['Budapest Kormányhivatal', 'Fővárosi Ítélőtábla', 'MÁK']) },
      { label: 'Csatolmányok', value: `2 db PDF melléklet (AVDH-${c.randDigits(5)})` },
      { label: 'Ügytárgy', value: 'Méltányossági kérelem továbbítása' }
    ],
    validStamp: { label: 'AVDH hitelesítés', value: 'Kézbesítési aláírás rendben' },
    missingDefect: { fieldLabel: 'AVDH hitelesítés', missingValue: '— (hiányzó PDF/papír csatolmány sorszám)', reason: 'Az e-Papír továbbításához hiányzik a becsatolt melléklet!' }
  },
  'Hatósági erkölcsi bizonyítvány igénylése': {
    requiresAddressCard: true,
    formCode: 'BM-ERK-75',
    paperTitle: 'Hatósági Erkölcsi Bizonyítvány Kérőlappal (Bűnügyi Nyilv.)',
    issuerLine: 'Belügyminisztérium • Bűnügyi Nyilvántartó Hatóság',
    buildFields: (c) => [
      { label: 'Felhasználás jellege', value: c.pick(['Munkavállalás (általános)', 'Közszolgálati kinevezés']) },
      { label: 'Kézbesítés', value: c.pick(['Postai tértivevénnyel', 'Hivatalos tárhelyre']) },
      { label: 'Illetékmentesség', value: 'Évi 4 alkalomig díjmentes' }
    ],
    validStamp: { label: 'Kérelmező aláírása', value: 'Személyes adatok egyeztetve + aláírva' },
    missingDefect: { fieldLabel: 'Kérelmező aláírása', missingValue: '— (hiányzik az ügyfél aláírása)', reason: 'Az erkölcsi bizonyítvány kérőlapról hiányzik a kérelmező aláírása!' }
  }
};
