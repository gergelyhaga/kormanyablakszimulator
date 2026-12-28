import { CATEGORIES } from '../data/categories';
import {
  CLERK_ADDRESS_CITIES,
  CLERK_AUTHORITIES,
  CLERK_BIRTHPLACES,
  CLERK_CASE_SPECS,
  CLERK_CONFLICT_QUOTES,
  CLERK_FEMALE_GIVEN_NAMES,
  CLERK_LICENSE_CATEGORIES,
  CLERK_MALE_GIVEN_NAMES,
  CLERK_PASSPORT_MONTHS,
  CLERK_STREET_NAMES,
  CLERK_SURNAMES
} from '../data/clerkMode';
import { CLERK_NAME_POOL, CLERK_TRAITS } from '../data/gameplay';
import { OFFICE_CAREER_TIERS } from '../data/offices';

export const getOfficeCareerProfile = (office) => {
  let tier = office && office.tier;
  if (!tier && office) {
    if (office.city === 'Budapest') tier = 'capital';
    else if (office.isMajor || (office.defaultDesks && office.defaultDesks >= 9)) tier = 'major';
    else tier = 'rural';
  }
  return OFFICE_CAREER_TIERS[tier] || OFFICE_CAREER_TIERS.major;
};

export const getDailyOverheadCost = (state, cfg, mode = 'normal') => {
  if ((mode !== 'normal' && mode !== 'challenge') || !state) return 0;
  const prof = getOfficeCareerProfile(cfg && cfg.selectedOffice);
  const desksList = Array.isArray(state.desks) ? state.desks : [];
  const activeDeskCount = desksList.filter(d => !!d.clerk && !(d.clerk.sickToday && !d.clerk.substituteActive)).length;
  const extraCats = Math.max(0, ((state.unlockedCategories || [1]).length) - 1);
  const unlockedSpecials = (state.unlockedSpecialDevs || []).length;
  const base = prof.baseRent + (activeDeskCount * prof.deskOverhead) + (extraCats * prof.catLicenceFee) + (unlockedSpecials * 2500);
  const policies = state.officePolicies || {};
  let overheadMult = 1;
  let flatAdd = 0;
  if (policies.service_budget === 'smile_program') flatAdd += 18000;
  else if (policies.service_budget === 'austerity') overheadMult *= 0.80;
  if (policies.channel === 'digital_first') flatAdd += 6000;
  else if (policies.channel === 'paper_traditional') overheadMult *= 0.94;
  return Math.max(0, Math.round(base * overheadMult + flatAdd));
};

export const generateClerkProfile = (usedNames = []) => {
  const available = CLERK_NAME_POOL.filter(n => !usedNames.includes(n));
  const pool = available.length > 0 ? available : CLERK_NAME_POOL;
  const name = pool[Math.floor(Math.random() * pool.length)];
  const traitKeys = Object.keys(CLERK_TRAITS);
  const traitId = traitKeys[Math.floor(Math.random() * traitKeys.length)];
  return { name, traitId, dailyServed: 0, xp: 0, totalServed: 0, daysWorked: 0, morale: 75 };
};

const pickFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const randDigits = (len) => Array.from({ length: len }, () => randInt(0, 9)).join('');
const pickLetters = (len) => {
  const alpha = 'ABCDEFGHJKLMNPRSTUVWXYZ';
  return Array.from({ length: len }, () => alpha[randInt(0, alpha.length - 1)]).join('');
};

const stripAccentsAscii = (str) => String(str || '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toUpperCase()
  .replace(/[^A-Z0-9 ]/g, '');

const calcMrzCheckDigit = (str) => {
  const weights = [7, 3, 1];
  let sum = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    let v = 0;
    if (ch >= '0' && ch <= '9') v = ch.charCodeAt(0) - 48;
    else if (ch >= 'A' && ch <= 'Z') v = ch.charCodeAt(0) - 55;
    sum += v * weights[i % 3];
  }
  return String(sum % 10);
};

const buildPassportMrz = (surname, givenName, docNumber, dobObj, sexChar, expObj) => {
  const cleanSur = stripAccentsAscii(surname).replace(/\s+/g, '<');
  const cleanGiv = stripAccentsAscii(givenName).replace(/\s+/g, '<');
  const rawLine1 = `P<HUN${cleanSur}<<${cleanGiv}`;
  const mrzLine1 = rawLine1.slice(0, 44).padEnd(44, '<');

  const doc9 = docNumber.slice(0, 9).padEnd(9, '<');
  const cd1 = calcMrzCheckDigit(doc9);
  const dob6 = `${String(dobObj.year).slice(-2)}${String(dobObj.month).padStart(2, '0')}${String(dobObj.day).padStart(2, '0')}`;
  const cd2 = calcMrzCheckDigit(dob6);
  const exp6 = `${String(expObj.year).slice(-2)}${String(expObj.month).padStart(2, '0')}${String(expObj.day).padStart(2, '0')}`;
  const cd3 = calcMrzCheckDigit(exp6);
  const filler14 = '<<<<<<<<<<<<<<';
  const cdOptional = '0';
  const cdComposite = calcMrzCheckDigit(`${doc9}${cd1}${dob6}${cd2}${exp6}${cd3}${filler14}${cdOptional}`);
  const mrzLine2 = `${doc9}${cd1}HUN${dob6}${cd2}${sexChar}${exp6}${cd3}${filler14}${cdOptional}${cdComposite}`;
  return { mrzLine1, mrzLine2 };
};

const formatDateForDoc = (kind, d) => {
  const dd = String(d.day).padStart(2, '0');
  const mm = String(d.month).padStart(2, '0');
  if (kind === 'id_card') return `${dd} ${mm} ${d.year}`;
  if (kind === 'driver_license') return `${d.year}.${mm}.${dd}.`;
  const monLabel = CLERK_PASSPORT_MONTHS[(d.month - 1) % 12];
  return `${dd} ${monLabel} ${String(d.year).slice(-2)}`;
};

const buildIdentityObject = (kind, person, opts = {}) => {
  const expObj = opts.expired
    ? pickFrom([
        { year: 2023, month: 8, day: 21 },
        { year: 2024, month: 11, day: 2 },
        { year: 2025, month: 3, day: 18 },
        { year: 2026, month: 4, day: 9 }
      ])
    : pickFrom([
        { year: 2028, month: 6, day: 30 },
        { year: 2029, month: 9, day: 22 },
        { year: 2030, month: 3, day: 11 },
        { year: 2031, month: 5, day: 14 },
        { year: 2032, month: 10, day: 18 }
      ]);

  const issueObj = {
    year: Math.max(2016, expObj.year - (kind === 'id_card' ? 6 : 10)),
    month: expObj.month,
    day: expObj.day
  };

  const docNumber = kind === 'id_card'
    ? `${randDigits(6)}${pickLetters(2)}`
    : kind === 'driver_license'
    ? `${pickLetters(2)}${randDigits(6)}`
    : `B${pickFrom(['D', 'P', 'G', 'K'])}${randDigits(7)}`;

  const kindLabel = kind === 'id_card'
    ? 'Személyazonosító igazolvány'
    : kind === 'driver_license'
    ? 'Vezetői engedély'
    : 'Útlevél';

  const holderName = opts.overrideName || person.fullName;
  const parts = holderName.split(' ');
  const surname = parts[0] || person.surname;
  const givenName = parts.slice(1).join(' ') || person.givenName;
  const birthName = opts.overrideName ? `${surname} ${givenName}` : person.birthName;

  const { mrzLine1, mrzLine2 } = buildPassportMrz(
    surname,
    givenName,
    docNumber,
    person.dobObj,
    person.sex,
    expObj
  );

  return {
    kind,
    kindLabel,
    holderName,
    surname,
    givenName,
    birthName,
    sexLabel: person.sex === 'F' ? 'N / F' : 'F / M',
    dobDisplay: formatDateForDoc(kind, person.dobObj),
    issueDisplay: formatDateForDoc(kind, issueObj),
    expiryDisplay: formatDateForDoc(kind, expObj),
    expiryCompareLabel: `${expObj.year}. ${String(expObj.month).padStart(2, '0')}. ${String(expObj.day).padStart(2, '0')}.`,
    docNumber,
    can: randDigits(6),
    authority: pickFrom(CLERK_AUTHORITIES.slice(0, 2)),
    birthPlace: person.birthPlace,
    categories: opts.categories || pickFrom(CLERK_LICENSE_CATEGORIES),
    signatureName: `${surname} ${givenName}`,
    portraitSeed: person.portraitSeed,
    mrzLine1,
    mrzLine2
  };
};

const DEFAULT_CLERK_CASE_SPEC = {
  requiresAddressCard: false,
  formCode: 'KOZ-UGY-00',
  paperTitle: 'Kormányablak Általános Ügyfélszolgálati Adatlap',
  issuerLine: 'Járási Hivatal • Általános Iktató',
  buildFields: (c) => [
    { label: 'Iktatási szám', value: `JH-2026/${c.randDigits(5)}` },
    { label: 'Kérelem típusa', value: 'Egyedi hatósági beadvány' },
    { label: 'Befizetett illeték', value: 'Igazolás mellékelve' }
  ],
  validStamp: { label: 'Kérelmező aláírása', value: 'Saját kezűleg aláírva' },
  missingDefect: {
    fieldLabel: 'Kérelmező aláírása',
    missingValue: '— (hiányzik az ügyfél aláírása)',
    reason: 'Az ügyiratról hiányzik a kérelmező aláírása!'
  }
};

const makeRandomPerson = (excludeFullName = null) => {
  let surname, givenName, fullName;
  do {
    const isFemale = Math.random() < 0.5;
    surname = pickFrom(CLERK_SURNAMES);
    givenName = pickFrom(isFemale ? CLERK_FEMALE_GIVEN_NAMES : CLERK_MALE_GIVEN_NAMES);
    const hasSecond = Math.random() < 0.22;
    if (hasSecond) {
      const extra = pickFrom(isFemale ? CLERK_FEMALE_GIVEN_NAMES : CLERK_MALE_GIVEN_NAMES);
      if (extra !== givenName) givenName = `${givenName} ${extra}`;
    }
    fullName = `${surname} ${givenName}`;
    var sex = isFemale ? 'F' : 'M';
  } while (excludeFullName && fullName === excludeFullName);

  const dobObj = {
    year: randInt(1958, 2006),
    month: randInt(1, 12),
    day: randInt(1, 28)
  };
  const birthPlace = pickFrom(CLERK_BIRTHPLACES);
  const cityA = pickFrom(CLERK_ADDRESS_CITIES);
  const cityB = pickFrom(CLERK_ADDRESS_CITIES);
  const address = `${cityA.zip} ${cityA.city}, ${pickFrom(CLERK_STREET_NAMES)} ${randInt(2, 94)}.`;
  const altAddress = `${cityB.zip} ${cityB.city}, ${pickFrom(CLERK_STREET_NAMES)} ${randInt(2, 94)}.`;
  const birthSurname = (sex === 'F' && Math.random() < 0.25) ? pickFrom(CLERK_SURNAMES) : surname;
  const hairTones = ['#1e293b', '#451a03', '#78350f', '#64748b', '#52525b'];
  const skinTones = ['#e2e8f0', '#d4d4d8', '#cbd5e1'];
  const shirtTones = ['#334155', '#475569', '#1e293b', '#3f3f46'];

  const centurySexDigit = dobObj.year >= 2000 ? (sex === 'F' ? '4' : '3') : (sex === 'F' ? '2' : '1');
  const personalId = `${centurySexDigit}-${String(dobObj.year).slice(-2)}${String(dobObj.month).padStart(2, '0')}${String(dobObj.day).padStart(2, '0')}-${randDigits(4)}`;

  return {
    sex,
    surname,
    givenName,
    fullName,
    birthName: `${birthSurname} ${givenName}`,
    dobObj,
    birthPlace,
    personalId,
    address,
    altAddress,
    portraitSeed: {
      sex,
      hairStyle: randInt(0, 5),
      hairTone: pickFrom(hairTones),
      skinTone: pickFrom(skinTones),
      glasses: Math.random() < 0.28,
      facialHair: sex === 'M' && Math.random() < 0.35,
      shirtTone: pickFrom(shirtTones)
    }
  };
};

export const buildClerkTask = (customer) => {
  const person = makeRandomPerson();
  const otherPerson = makeRandomPerson(person.fullName);
  const citizenName = person.fullName;
  const correctCategoryId = customer.categoryId || 1;
  const correctCat = CATEGORIES.find(c => c.id === correctCategoryId) || CATEGORIES[0];
  const distractorCats = CATEGORIES.filter(c => c.id !== correctCat.id);

  const shuffledDistractors = [...distractorCats];
  for (let i = shuffledDistractors.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledDistractors[i], shuffledDistractors[j]] = [shuffledDistractors[j], shuffledDistractors[i]];
  }

  const stampPool = [correctCat, shuffledDistractors[0], shuffledDistractors[1]]
    .filter(Boolean)
    .map(c => ({ id: c.id, name: c.name, code: c.code }));
  for (let i = stampPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [stampPool[i], stampPool[j]] = [stampPool[j], stampPool[i]];
  }

  const isConflict = customer.isProblematic || Math.random() < 0.18;
  if (isConflict) {
    const needsGuard = Math.random() < 0.5;
    const expectedAction = needsGuard ? 'guard' : 'calm';
    const quotes = CLERK_CONFLICT_QUOTES[expectedAction];
    return {
      citizenName,
      step: 'conflict',
      idDoc: null,
      addressCard: null,
      casePaper: null,
      requiresAddressCard: false,
      defectReason: '',
      defectCode: null,
      formCode: null,
      formCodeChoices: [],
      registry: null,
      docExpectedAction: null,
      expectedAction,
      quote: quotes[Math.floor(Math.random() * quotes.length)],
      stampChoices: stampPool,
      correctCategoryId,
      hadAssist: false
    };
  }

  const caseName = customer.type?.name || '';
  const caseSpec = CLERK_CASE_SPECS[caseName] || DEFAULT_CLERK_CASE_SPEC;
  const allowedIds = caseSpec.allowedIdTypes || ['id_card', 'driver_license', 'passport'];
  const idType = pickFrom(allowedIds);
  const formCode = caseSpec.formCode || DEFAULT_CLERK_CASE_SPEC.formCode;

  const allFormCodes = Array.from(new Set([
    ...Object.values(CLERK_CASE_SPECS).map(s => s?.formCode).filter(Boolean),
    DEFAULT_CLERK_CASE_SPEC.formCode,
    'BEL-OKM-02',
    'KOZ-LAK-01',
    'KGF-JOG-04'
  ])).filter(code => code !== formCode);
  for (let i = allFormCodes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allFormCodes[i], allFormCodes[j]] = [allFormCodes[j], allFormCodes[i]];
  }
  const formCodeChoices = [formCode, allFormCodes[0], allFormCodes[1]].filter(Boolean);
  for (let i = formCodeChoices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [formCodeChoices[i], formCodeChoices[j]] = [formCodeChoices[j], formCodeChoices[i]];
  }

  const roll = Math.random();
  let docExpectedAction = 'approve';
  if (roll < 0.24) docExpectedAction = 'reject';
  else if (roll < 0.48 || customer.hasMissingDoc) docExpectedAction = 'assist';

  let idDoc = buildIdentityObject(idType, person, { expired: false });
  let addressCard = caseSpec.requiresAddressCard
    ? {
        holderName: person.fullName,
        personalId: person.personalId,
        address: person.address,
        docNo: `${randDigits(6)}${pickLetters(2)}`,
        issueDate: `${randInt(2019, 2025)}. ${String(randInt(1, 12)).padStart(2, '0')}. ${String(randInt(1, 28)).padStart(2, '0')}.`,
        statusText: 'Aktív állandó lakóhely'
      }
    : null;

  const paperCtx = {
    address: person.address,
    altAddress: person.altAddress,
    otherPersonName: otherPerson.fullName,
    pick: pickFrom,
    randDigits,
    pickLetters
  };

  let casePaper = {
    formCode,
    paperTitle: caseSpec.paperTitle,
    issuerLine: caseSpec.issuerLine,
    applicantName: person.fullName,
    fields: caseSpec.buildFields(paperCtx),
    stampRow: { ...caseSpec.validStamp }
  };

  let defectReason = '';
  let defectCode = null;
  let registryDocStatus = 'ÉRVÉNYES / AKTÍV';
  let registryDocNumber = idDoc.docNumber;
  let registryExpiryLabel = idDoc.expiryCompareLabel;

  if (docExpectedAction === 'reject') {
    const defectRoll = Math.random();
    if (defectRoll < 0.40) {
      defectCode = 'expired';
      idDoc = buildIdentityObject(idType, person, { expired: true });
      registryDocNumber = idDoc.docNumber;
      registryExpiryLabel = idDoc.expiryCompareLabel;
      registryDocStatus = 'LEJÁRT ÉRVÉNYESSÉG (2026. 12. 07. előtt)';
      defectReason = `A bemutatott ${idDoc.kindLabel.toLowerCase()} lejárt (${idDoc.expiryCompareLabel})!`;
    } else if (defectRoll < 0.70) {
      defectCode = 'mismatch';
      const mismatchKind = Math.random();
      if (mismatchKind < 0.45) {
        idDoc = buildIdentityObject(idType, person, { expired: false, overrideName: otherPerson.fullName });
        registryDocNumber = idDoc.docNumber;
        registryExpiryLabel = idDoc.expiryCompareLabel;
        registryDocStatus = 'ELTÉRŐ OKMÁNYTULAJDONOS';
        defectReason = `Személyazonossági néveltérés: a bemutatott okmány ${otherPerson.fullName} nevére szól, nem ${person.fullName} nevére!`;
      } else if (addressCard && mismatchKind < 0.75) {
        addressCard.holderName = otherPerson.fullName;
        registryDocStatus = 'LAKCÍMKÁRTYA NÉVELTÉRÉS';
        defectReason = `A lakcímkártya más személy (${otherPerson.fullName}) nevére van kiállítva!`;
      } else {
        const fakeAlt = buildIdentityObject(idType, person, { expired: false });
        registryDocNumber = fakeAlt.docNumber !== idDoc.docNumber ? fakeAlt.docNumber : `${idDoc.docNumber.slice(0, -2)}XZ`;
        registryDocStatus = 'OKMÁNYSZÁM-ELTÉRÉS A NYILVÁNTARTÁSBAN';
        defectReason = `A bemutatott okmányszám (${idDoc.docNumber}) nem egyezik a KEK KH nyilvántartással (${registryDocNumber})!`;
      }
    } else {
      defectCode = 'revoked';
      if (addressCard && Math.random() < 0.5) {
        addressCard.statusText = 'ÉRVÉNYTELENÍTETT (fiktivált lakcím)';
        registryDocStatus = 'ÉRVÉNYES OKMÁNY / FIKTIVÁLT LAKCÍM';
        defectReason = 'A bemutatott lakcímkártya érvénytelenített / fiktivált státuszú!';
      } else {
        registryDocStatus = 'VISSZAVONVA / LETILTVA (KEK KH RIASZTÁS)';
        defectReason = `A(z) ${idDoc.docNumber} számú ${idDoc.kindLabel.toLowerCase()} a KEK KH nyilvántartásban visszavonva / letiltva szerepel!`;
      }
    }
  } else if (docExpectedAction === 'assist') {
    const missingSpec = caseSpec.missingDefect || DEFAULT_CLERK_CASE_SPEC.missingDefect;
    casePaper.stampRow = {
      label: missingSpec.fieldLabel,
      value: missingSpec.missingValue
    };
    defectReason = missingSpec.reason;
  }

  const dobFormatted = `${person.dobObj.year}. ${String(person.dobObj.month).padStart(2, '0')}. ${String(person.dobObj.day).padStart(2, '0')}.`;
  const registry = {
    fullName: person.fullName,
    birthName: person.birthName,
    dob: dobFormatted,
    birthPlace: person.birthPlace,
    personalId: person.personalId,
    registeredAddress: person.address,
    expectedDocKind: idDoc.kindLabel,
    expectedDocNumber: registryDocNumber,
    expectedExpiry: registryExpiryLabel,
    docStatus: registryDocStatus,
    addressStatus: addressCard?.statusText?.includes('ÉRVÉNYTELENÍTETT')
      ? 'FIKTIVÁLT / ÉRVÉNYTELENÍTETT LAKCÍM'
      : 'BEJELENTETT ÁLLANDÓ LAKCÍM'
  };

  return {
    citizenName,
    step: 'docCheck',
    idDoc,
    addressCard,
    casePaper,
    requiresAddressCard: !!caseSpec.requiresAddressCard,
    defectReason,
    defectCode,
    formCode,
    formCodeChoices,
    registry,
    docExpectedAction,
    expectedAction: null,
    quote: '',
    stampChoices: stampPool,
    correctCategoryId,
    hadAssist: false
  };
};

export const generateBookingPin = () => {
  const partA = Math.floor(100 + Math.random() * 900);
  const partB = Math.floor(100 + Math.random() * 900);
  return `${partA}-${partB}`;
};

export const formatTime = (seconds) => {
  const safeSec = Math.max(0, Math.floor(seconds));
  const h = Math.floor(safeSec / 3600);
  const m = Math.floor((safeSec % 3600) / 60);
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
};

export const formatElapsedTime = (seconds) => {
  const safeSec = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safeSec / 60);
  const s = safeSec % 60;
  return `${m}p ${s}mp`;
};

// Szándékosan stilizált, nem beolvasható szimulációs QR-kód blokkok ([x, y, size, fill])

export const samplePoisson = (lambda) => {
  if (lambda <= 0) return 0;
  let total = 0;
  let remaining = Math.min(lambda, 50);
  while (remaining > 0) {
    const chunk = Math.min(remaining, 10);
    const L = Math.exp(-chunk);
    let k = 0;
    let p = 1;
    do {
      k++;
      p *= Math.random();
    } while (p > L);
    total += (k - 1);
    remaining -= chunk;
  }
  return total;
};

export const getTimeOfDayTrafficProfile = (timeSeconds, openHour, closeHour) => {
  const hour = timeSeconds / 3600;
  const span = Math.max(1, closeHour - openHour);
  const progress = Math.max(0, Math.min(1, (hour - openHour) / span));
  if (progress < 0.15) {
    return { mult: 1.15, label: 'Nyitási hullám (+15%)', shortLabel: 'Nyitási roham (+15%)' };
  }
  if (progress < 0.38) {
    return { mult: 1.0, label: 'Egyenletes ügymenet', shortLabel: 'Normál műszak' };
  }
  if (progress < 0.66) {
    return { mult: 1.25, label: 'Műszak közepi csúcs (+25%)', shortLabel: 'Műszak csúcs (+25%)' };
  }
  if (progress < 0.85) {
    return { mult: 0.90, label: 'Műszak végi lecsengés (-10%)', shortLabel: 'Lecsengés (-10%)' };
  }
  return { mult: 0.75, label: 'Zárás előtti hajrá (-25%)', shortLabel: 'Zárás előtt (-25%)' };
};

export const enqueueCustomer = (queue, customer) => {
  if (customer.hasAppointment) {
    const idx = queue.findIndex(c => !c.hasAppointment);
    if (idx === -1) return [...queue, customer];
    return [...queue.slice(0, idx), customer, ...queue.slice(idx)];
  }
  return [...queue, customer];
};

export const buildClerkEvaluation = (cStats) => {
  const st = cStats || { served: 0, perfect: 0, mistakes: 0, commission: 0, bestStreak: 0 };
  const served = st.served || 0;
  const perfect = st.perfect || 0;
  const mistakes = st.mistakes || 0;
  const commission = st.commission || 0;
  const bestStreak = st.bestStreak || 0;
  const accuracy = served > 0 ? Math.round((perfect / served) * 100) : 100;

  let rankTitle = 'Próbaidős Pecsétkezelő';
  let verdict = 'Az okmányok többsége iktatásra került, bár a főpecsételő gyanakodva nézte a papírokat.';
  if (served >= 14 && accuracy >= 95 && mistakes === 0) {
    rankTitle = 'Miniszteri Főpecsételő (Kiváló)';
    verdict = 'Legendás közszolgálati teljesítmény! A Járási Hivatalvezető felajánlotta az aranyozott bélyegzőpárnát és egy díszoklevelet.';
  } else if (served >= 9 && accuracy >= 85) {
    rankTitle = 'Kiváló Közszolgálati Főtanácsos';
    verdict = 'Határozott iktatás, nyugodt ügyfélkezelés! A hivatal vezetése elismeréssel adózott munkájának.';
  } else if (served >= 5 && accuracy >= 70) {
    rankTitle = 'Megbízható Ablak-ügyintéző';
    verdict = 'Stabil délelőtti műszak: a sor fogyott, a kávé meleg maradt, és csak kevés jegyzőkönyvet kellett újraírni.';
  } else if (served === 0) {
    rankTitle = 'Csendes Bélyegzőőrző';
    verdict = 'Ma egyetlen ügyirat sem került iktatásra az 1. ablaknál — de legalább a nyomtató sem akadt el.';
  } else if (accuracy < 65) {
    rankTitle = 'Továbbképzésre Javasolt Gyakornok';
    verdict = 'Több alaki hiba is becsúszott a délelőtt folyamán. A Minisztérium holnap reggelre frissítő jogszabály-olvasást ír elő!';
  }

  return { served, perfect, mistakes, commission, bestStreak, accuracy, rankTitle, verdict };
};

export const adaptClerkShiftToHours = (clerk, nextOpen, nextClose, prevOpen = null, prevClose = null) => {
  if (!clerk) return clerk;
  const safeOpen = Number.isFinite(nextOpen) ? Math.floor(nextOpen) : 8;
  const safeClose = Number.isFinite(nextClose) ? Math.max(safeOpen + 1, Math.floor(nextClose)) : Math.max(safeOpen + 1, 16);
  const rawStart = Number.isFinite(clerk.shiftStart) ? Math.floor(clerk.shiftStart) : safeOpen;
  const rawEnd = Number.isFinite(clerk.shiftEnd) ? Math.floor(clerk.shiftEnd) : safeClose;
  const oldOpen = Number.isFinite(prevOpen) ? Math.floor(prevOpen) : null;
  const oldClose = Number.isFinite(prevClose) ? Math.floor(prevClose) : null;

  const wasFullShift = oldOpen !== null && oldClose !== null && rawStart <= oldOpen && rawEnd >= oldClose;
  let start;
  let end;
  if (wasFullShift) {
    start = safeOpen;
    end = safeClose;
  } else {
    start = (oldOpen !== null && rawStart === oldOpen) ? safeOpen : rawStart;
    end = (oldClose !== null && rawEnd === oldClose) ? safeClose : rawEnd;
  }

  start = Math.max(safeOpen, Math.min(start, safeClose - 1));
  end = Math.min(safeClose, Math.max(end, start + 1));

  if (start === clerk.shiftStart && end === clerk.shiftEnd) return clerk;
  return { ...clerk, shiftStart: start, shiftEnd: end };
};

export const getUncoveredOfficeIntervals = (desks = [], openHour = 8, closeHour = 16) => {
  const safeOpen = Number.isFinite(openHour) ? Math.floor(openHour) : 8;
  const safeClose = Number.isFinite(closeHour) ? Math.floor(closeHour) : 16;
  if (safeClose <= safeOpen) {
    return { uncoveredHours: [], intervals: [], formatted: '' };
  }

  const desksList = Array.isArray(desks) ? desks : [];
  const uncoveredHours = [];

  for (let h = safeOpen; h < safeClose; h++) {
    const covered = desksList.some((d) => {
      if (!d || !d.clerk) return false;
      const cond = d.condition ?? 100;
      if (cond <= 0) return false;
      const norm = adaptClerkShiftToHours(d.clerk, safeOpen, safeClose);
      const effStart = norm.shiftStart;
      const effEnd = norm.shiftEnd;
      return effStart < effEnd && effStart <= h && effEnd > h;
    });
    if (!covered) uncoveredHours.push(h);
  }

  const intervals = [];
  for (const h of uncoveredHours) {
    const last = intervals[intervals.length - 1];
    if (last && last.end === h) {
      last.end = h + 1;
    } else {
      intervals.push({ start: h, end: h + 1 });
    }
  }

  const padHour = (hr) => `${String(hr).padStart(2, '0')}:00`;
  const formatted = intervals.map((iv) => `${padHour(iv.start)}–${padHour(iv.end)}`).join(', ');

  return { uncoveredHours, intervals, formatted };
};

