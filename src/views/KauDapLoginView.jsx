import { memo, useEffect, useRef, useState } from 'react';
import { AltCoatOfArmsIcon } from '../components/BrandIcons';
import { DAP_QR_RECTS } from '../data/portal';

export const DapIdBadge = ({ size = 'md', gray = false }) => {
  const sizeClass =
    size === 'xs'
      ? 'w-5 h-5'
      : size === 'lg'
      ? 'w-12 h-12'
      : 'w-10 h-10';
  return (
    <svg viewBox="0 0 40 40" className={`${sizeClass} shrink-0`} aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" rx="10" fill={gray ? '#64748b' : '#4f46e5'} stroke="#0f172a" strokeWidth="2.5" />
      <rect x="5.5" y="5.5" width="29" height="29" rx="7" fill="none" stroke={gray ? '#cbd5e1' : '#a5b4fc'} strokeWidth="1.2" strokeDasharray="3 2.5" />
      <circle cx="13" cy="12.5" r="2.1" fill="#ffffff" />
      <rect x="10.8" y="16.4" width="4.4" height="12.2" rx="1.6" fill="#ffffff" />
      <path
        d="M18.2 12 H24 C28.8 12 31.8 15 31.8 20 C31.8 25 28.8 28 24 28 H18.2 Z M22.2 15.6 V24.4 H23.9 C26.6 24.4 27.8 22.8 27.8 20 C27.8 17.2 26.6 15.6 23.9 15.6 Z"
        fill="#ffffff"
      />
      <circle cx="30" cy="10" r="2.2" fill={gray ? '#e2e8f0' : '#fbbf24'} />
    </svg>
  );
};

export const DapFooterBar = memo(({ onShowInfo, onOpenPrivacy }) => (
  <footer className="w-full bg-white/95 border-t-2 border-slate-300 py-3 px-4 sm:px-8 shrink-0">
    <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-600">
      <div className="flex items-center gap-2.5 text-slate-500">
        <DapIdBadge size="xs" gray />
        <AltCoatOfArmsIcon className="w-3.5 h-6 inline-block shrink-0 opacity-80" />
        <span className="font-bold text-slate-500 tracking-tight">Nem valódi azonosítás</span>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="underline hover:text-indigo-700 transition-colors"
        >
          Adatkezelési és Cookie-tájékoztató
        </button>
        <span aria-hidden="true">•</span>
        <button
          type="button"
          onClick={() => onShowInfo('Akadálymentesítési nyilatkozat', 'A szimulátor teljes billentyűzetes navigációval (Esc kilépés) és az akadálymentesített nagykontrasztú móddal is használható.')}
          className="underline hover:text-indigo-700 transition-colors"
        >
          Akadálymentesítési nyilatkozat
        </button>
        <span aria-hidden="true">•</span>
        <button
          type="button"
          onClick={() => onShowInfo('Általános szerződési feltételek', 'Kormányablak Szimulátor — jó szórakozást az ügyintézéshez (és türelmet a hétfő reggeli rohamokhoz)!')}
          className="underline hover:text-indigo-700 transition-colors"
        >
          Általános szerződési feltételek
        </button>
      </div>
    </div>
  </footer>
));

export const DapPromoIllustration = memo(() => (
  <svg viewBox="0 0 320 198" className="w-full h-auto block select-none mt-2" aria-hidden="true">
    {/* Színes képregényes konfetti és geometriai pecsétek */}
    <circle cx="48" cy="48" r="10" fill="#fbbf24" stroke="#0f172a" strokeWidth="2.5" />
    <polygon points="88,28 100,48 76,48" fill="#34d399" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
    <rect x="234" y="34" width="16" height="16" rx="4" transform="rotate(18 242 42)" fill="#f472b6" stroke="#0f172a" strokeWidth="2.2" />
    <circle cx="278" cy="76" r="8" fill="#fbbf24" stroke="#0f172a" strokeWidth="2.2" />
    <circle cx="28" cy="168" r="14" fill="#34d399" stroke="#0f172a" strokeWidth="2.5" />
    <polygon points="282,160 302,174 276,184" fill="#f472b6" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />

    {/* Bal oldali lebegő sárga sorszámjegy (A-042) */}
    <g transform="translate(52, 106) rotate(-14)">
      <rect x="-30" y="-22" width="60" height="44" rx="5" fill="#fef08a" stroke="#0f172a" strokeWidth="2.5" />
      <line x1="-22" y1="-8" x2="22" y2="-8" stroke="#ca8a04" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="0" y="10" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900" fontFamily="monospace">A-042</text>
    </g>

    {/* Középen döntött rajzfilmes okostelefon stilizált QR-kóddal */}
    <g transform="translate(162, 108) rotate(-7)">
      <rect x="-46" y="-66" width="92" height="156" rx="15" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
      <rect x="-40" y="-58" width="80" height="140" rx="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
      <rect x="-36" y="-52" width="72" height="17" rx="5" fill="#4f46e5" stroke="#0f172a" strokeWidth="1.5" />
      <text x="0" y="-41" textAnchor="middle" fill="#ffffff" fontSize="7.2" fontWeight="800" fontFamily="sans-serif">PECSÉT-APP</text>

      {/* Stilizált mini QR-kód a kijelzőn */}
      <rect x="-22" y="-24" width="44" height="44" rx="5" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
      <rect x="-17" y="-19" width="13" height="13" rx="2.5" fill="none" stroke="#0f172a" strokeWidth="2.5" />
      <rect x="-13" y="-15" width="5" height="5" rx="1" fill="#0f172a" />
      <rect x="4" y="-19" width="13" height="13" rx="2.5" fill="none" stroke="#0f172a" strokeWidth="2.5" />
      <rect x="8" y="-15" width="5" height="5" rx="1" fill="#0f172a" />
      <rect x="-17" y="2" width="13" height="13" rx="2.5" fill="none" stroke="#0f172a" strokeWidth="2.5" />
      <rect x="-13" y="6" width="5" height="5" rx="1" fill="#0f172a" />
      <rect x="3" y="1" width="6.5" height="6.5" rx="1.5" fill="#0f172a" />
      <rect x="11.5" y="1" width="6.5" height="6.5" rx="1.5" fill="#4f46e5" />
      <rect x="11.5" y="9.5" width="6.5" height="6.5" rx="1.5" fill="#0f172a" />
      <rect x="4" y="10.5" width="5" height="5" rx="1.2" fill="#4f46e5" />

      {/* Alsó állapotjelző sáv */}
      <rect x="-28" y="30" width="56" height="12" rx="6" fill="#34d399" stroke="#0f172a" strokeWidth="1.8" />
      <text x="0" y="38.5" textAnchor="middle" fill="#0f172a" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">OKÉ • 0 MB</text>
    </g>

    {/* Jobb oldali stilizált piros pecsétnyomó */}
    <g transform="translate(254, 128) rotate(14)">
      <path d="M-7,-26 C-7,-32 7,-32 7,-26 L5,-10 L17,-5 L17,2 L-17,2 L-17,-5 L-5,-10 Z" fill="#ef4444" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="-18" y="2" width="36" height="6" rx="2" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
      <rect x="-14" y="12" width="28" height="10" rx="2" fill="#fecaca" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 2" />
    </g>
  </svg>
));

export const DapQrCodeSvg = memo(({ className = "w-40 h-40 block" }) => (
  <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Stilizált bejelentkező QR-kód">
    <rect width="100" height="100" fill="#ffffff" />
    {/* 3 vastag, kerekített QR sarokkereső jel */}
    <rect x="10" y="10" width="31" height="31" rx="6" fill="none" stroke="#0f172a" strokeWidth="5.5" />
    <rect x="19.5" y="19.5" width="12" height="12" rx="3" fill="#0f172a" />
    <rect x="59" y="10" width="31" height="31" rx="6" fill="none" stroke="#0f172a" strokeWidth="5.5" />
    <rect x="68.5" y="19.5" width="12" height="12" rx="3" fill="#0f172a" />
    <rect x="10" y="59" width="31" height="31" rx="6" fill="none" stroke="#0f172a" strokeWidth="5.5" />
    <rect x="19.5" y="68.5" width="12" height="12" rx="3" fill="#0f172a" />
    {/* Stilizált kerekített adatblokkok */}
    {DAP_QR_RECTS.map(([x, y, sz, fill], idx) => (
      <rect key={idx} x={x} y={y} width={sz} height={sz} rx={sz > 10 ? 3.5 : 2} fill={fill} />
    ))}
  </svg>
));

export const DAP_SCAN_STEPS = [
  'Nyissa meg a szimulált Digitális Állampolgár appot.',
  'Válassza ki a QR-olvasás funkciót.',
  'Olvassa be a QR-kódot a virtuális kamerával.',
  'Engedélyezze a játékbeli bejelentkezést.'
];

export const generateSixDigitCode = (prevCode = '') => {
  let code = '';
  do {
    code = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  } while (code === prevCode);
  return code;
};

export const KauDapLoginView = memo(({ onCancel, onAuthComplete, onShowInfo, onOpenPrivacy, onScanSuccessSound }) => {
  const [phase, setPhase] = useState('redirect_in');
  const [authMethod, setAuthMethod] = useState('dap');
  const [scanStage, setScanStage] = useState(0);
  const [qrZoomed, setQrZoomed] = useState(false);

  const [ukpExpanded, setUkpExpanded] = useState(false);
  const [ukpCode, setUkpCode] = useState(() => generateSixDigitCode(''));
  const [ukpRound, setUkpRound] = useState(0);
  const [ukpInput, setUkpInput] = useState('');
  const [ukpError, setUkpError] = useState('');

  const onAuthCompleteRef = useRef(onAuthComplete);
  onAuthCompleteRef.current = onAuthComplete;
  const onScanSoundRef = useRef(onScanSuccessSound);
  onScanSoundRef.current = onScanSuccessSound;
  const authMethodRef = useRef(authMethod);
  authMethodRef.current = authMethod;
  const ukpDoneRef = useRef(false);
  const ukpInputRef = useRef(null);

  const startUkpChallenge = () => {
    ukpDoneRef.current = false;
    setAuthMethod('ukp');
    setUkpCode(generateSixDigitCode(''));
    setUkpRound(0);
    setUkpInput('');
    setUkpError('');
    setPhase('ukp_code');
  };

  const handleUkpInputChange = (rawVal) => {
    if (ukpDoneRef.current) return;
    const digits = (rawVal || '').replace(/\D/g, '').slice(0, 6);
    setUkpInput(digits);
    setUkpError('');
    if (digits.length === 6) {
      if (digits === ukpCode) {
        ukpDoneRef.current = true;
        onScanSoundRef.current?.();
        setPhase('redirect_out');
      } else {
        setUkpError('Hibás biztonsági kód! Ellenőrizze a telefon kijelzőjét.');
      }
    }
  };

  const handleUkpSubmit = (e) => {
    e.preventDefault();
    if (ukpDoneRef.current) return;
    if (ukpInput.length < 6) {
      setUkpError('Kérjük, írja be mind a 6 számjegyet!');
      return;
    }
    if (ukpInput === ukpCode) {
      ukpDoneRef.current = true;
      onScanSoundRef.current?.();
      setPhase('redirect_out');
    } else {
      setUkpError('Hibás biztonsági kód! Ellenőrizze a telefon kijelzőjét.');
    }
  };

  useEffect(() => {
    const timers = [];
    if (phase === 'redirect_in') {
      timers.push(setTimeout(() => setPhase('choose_method'), 600));
    } else if (phase === 'qr_scan') {
      setScanStage(0);
      timers.push(setTimeout(() => setScanStage(1), 550));
      timers.push(setTimeout(() => setScanStage(2), 1250));
      timers.push(setTimeout(() => {
        setScanStage(3);
        onScanSoundRef.current?.();
      }, 2250));
      timers.push(setTimeout(() => setScanStage(4), 3000));
      timers.push(setTimeout(() => setPhase('redirect_out'), 3650));
    } else if (phase === 'ukp_code') {
      ukpInputRef.current?.focus();
      timers.push(setTimeout(() => {
        if (ukpDoneRef.current) return;
        if (ukpRound < 5) {
          setUkpCode(prev => generateSixDigitCode(prev));
          setUkpRound(r => r + 1);
          setUkpInput('');
          setUkpError('A kód lejárt — új egyszer használatos kód generálódott!');
        } else {
          setPhase('ukp_failed');
        }
      }, 5000));
    } else if (phase === 'redirect_out') {
      timers.push(setTimeout(() => onAuthCompleteRef.current?.(authMethodRef.current), 650));
    }
    return () => timers.forEach(clearTimeout);
  }, [phase, ukpRound]);

  if (phase === 'redirect_in' || phase === 'redirect_out') {
    return (
      <div className="min-h-screen flex flex-col dap-sim-bg text-slate-800">
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="bg-white rounded-2xl border-2 border-slate-900 shadow-[5px_5px_0_#1e293b] px-7 py-6 flex flex-col items-center space-y-4 max-w-sm w-full">
            <span className="bg-amber-100 text-amber-900 border border-amber-400 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
              KAÜ-SIM • JÁTÉKBELI BELÉPÉS
            </span>
            <div className="flex items-center gap-3">
              <DapIdBadge size="md" />
              <span className="text-indigo-700 font-extrabold text-base sm:text-lg tracking-tight text-left leading-tight">
                Központi Azonosítási Szimulátor
              </span>
            </div>
            <div className="w-8 h-8 rounded-full border-[3px] border-indigo-200 border-t-indigo-600 animate-spin" aria-hidden="true"></div>
            <p className="text-xs sm:text-sm font-semibold text-slate-600">
              {phase === 'redirect_out'
                ? (authMethod === 'ukp'
                    ? 'Sikeres Ügyfélkapu+ azonosítás! Átirányítás...'
                    : 'Sikeres DÁP azonosítás! Átirányítás...')
                : 'Átirányítás...'}
            </p>
          </div>
        </main>
        <DapFooterBar onShowInfo={onShowInfo} onOpenPrivacy={onOpenPrivacy} />
      </div>
    );
  }

  if (phase === 'choose_method') {
    return (
      <div className="min-h-screen flex flex-col dap-sim-bg max-md:bg-white text-slate-800">
        <main className="flex-1 flex items-center justify-center p-2 sm:p-4 md:p-6">
          <div className="modal-panel bg-white rounded-none border-0 shadow-none md:rounded-2xl md:border-2 md:border-slate-900 md:shadow-[6px_6px_0_#1e293b] w-full max-w-[880px] p-3 sm:p-5 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 animate-fade-in">
            {/* BAL OSZLOP: DÁP + ÜGYFÉLKAPU+ LENYÍLÓ ALTERNATÍVA */}
            <div className="md:col-span-6 flex flex-col justify-between py-1 sm:px-3">
              <div>
                <button
                  type="button"
                  onClick={onCancel}
                  className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-indigo-700 transition-colors"
                >
                  <i className="fa-solid fa-arrow-left text-[11px]"></i>
                  <span>Azonosítás megszakítása</span>
                </button>
              </div>

              <div className="my-7 sm:my-10 space-y-5">
                <DapIdBadge size="lg" />
                <div className="space-y-1.5">
                  <h1 className="text-2xl sm:text-[32px] font-extrabold text-slate-900 tracking-tight leading-tight">
                    Bejelentkezés
                  </h1>
                  <p className="text-sm text-slate-600 font-medium">
                    Válasszon szimulált azonosítási módot!
                  </p>
                </div>

                <div className="pt-1 space-y-4">
                  <button
                    type="button"
                    onClick={() => { setAuthMethod('dap'); setPhase('qr_scan'); }}
                    className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 active:translate-y-[1px] text-white border-2 border-slate-900 shadow-[3px_3px_0_#0f172a] font-extrabold text-sm py-3.5 px-6 transition-colors a11y-invert flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-qrcode text-xs"></i>
                    <span>DÁP mobilalkalmazás</span>
                  </button>

                  <div className="flex flex-col items-center space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setUkpExpanded(prev => !prev)}
                      aria-expanded={ukpExpanded}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-700 hover:text-indigo-900 px-3 py-1 rounded transition-colors"
                    >
                      <span>Ügyfélkapu+</span>
                      <i className={`fa-solid ${ukpExpanded ? 'fa-chevron-up' : 'fa-chevron-down'} text-[11px]`}></i>
                    </button>

                    {ukpExpanded && (
                      <div className="w-full animate-fade-in pt-0.5">
                        <button
                          type="button"
                          onClick={startUkpChallenge}
                          className="w-full rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 border-2 border-slate-900 shadow-[2px_2px_0_#0f172a] font-bold text-sm py-2.5 px-5 transition-colors flex items-center justify-center gap-2"
                        >
                          <i className="fa-solid fa-shield-halved text-xs"></i>
                          <span>Ügyfélkapu+ hitelesítő alkalmazással</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onShowInfo('Azonosítási súgó', 'Választhatja a „DÁP mobilalkalmazás” QR-kódos bejelentkezést, vagy lenyithatja az „Ügyfélkapu+” opciót a telefonos kódgenerátoros minijátékhoz!')}
                  className="text-xs font-bold text-slate-600 hover:text-indigo-700 underline"
                >
                  Súgó
                </button>
              </div>
            </div>

            {/* JOBB OSZLOP: HUMOROS PECSÉT-APP MEMÓRIAVÉDŐ PARÓDIA KÁRTYA */}
            <div className="md:col-span-6">
              <div className="rounded-2xl bg-indigo-600 border-2 border-slate-900 shadow-[4px_4px_0_#0f172a] text-white pt-5 sm:pt-6 px-5 sm:px-6 pb-0 flex flex-col justify-between overflow-hidden h-full min-h-[360px] sm:min-h-[430px]">
                <div className="space-y-3 relative z-10">
                  <span className="bg-amber-300 text-slate-900 border border-slate-900 rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase inline-block w-fit">
                    🧠 MEMÓRIAVÉDŐ KAMPÁNY • NE TÖLTSE LE!
                  </span>
                  <h2 className="text-lg sm:text-[21px] font-extrabold leading-snug tracking-tight">
                    Ne töltse le a Pecsét-App mobilalkalmazást!
                  </h2>
                  <p className="text-xs sm:text-[13px] text-indigo-100 leading-relaxed">
                    Miért fosztaná meg az agyát a mindennapi tornától? Egy halom teljesen felesleges azonosító, 18 karakteres, speciális jelszó és rég elfeledett PIN-kód fejben tartása igazi kincs a memóriának! Az alkalmazás letöltői nem szeretik megdolgoztatni az elméjüket: szellemi edzés helyett csak lustán, buta QR-kódokat olvasgatnak be.
                  </p>
                  <div>
                    <button
                      type="button"
                      onClick={() => onShowInfo('Hivatali Memóriafejlesztő Kiáltvány', 'Szakértő szimulátorunk szerint a 90 naponta kötelezően lecserélt, három felkiáltójellel végződő jelszavak tartják igazán frissen az elmét! Valódi alkalmazás letöltésére itt amúgy sincs szükség: bal oldalon a „DÁP mobilalkalmazás” gombbal a virtuális kéz automatikusan beolvassa a QR-kódot, az Ügyfélkapu+ opcióval pedig a reflexeit is próbára teheti.')}
                      className="text-xs font-bold text-amber-200 underline hover:text-white"
                    >
                      Miért jobb tucatnyi jelszót fejből tudni?
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onShowInfo('Pecsétbolt', 'A Pecsétbolt jelenleg ebédszüneten van (12:00–12:00). Kattintson inkább a bal oldali „DÁP mobilalkalmazás” gombra a belépéshez!')}
                      className="bg-slate-900 hover:bg-slate-800 border-2 border-slate-950 rounded-xl px-3 py-1.5 shadow-[2px_2px_0_#0f172a] flex items-center gap-2 text-left transition-colors"
                    >
                      <i className="fa-solid fa-stamp text-lg text-amber-300"></i>
                      <div className="leading-none">
                        <div className="text-[8px] text-slate-300 font-semibold">NEM KAPHATÓ A</div>
                        <div className="text-[11px] font-bold text-white mt-0.5">Pecsétboltban</div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onShowInfo('Gémkapocs Store', 'A letöltéshez három példányban, kék tollal kéne kérvényezni — szerencsére a bal oldali gombbal enélkül is beléphet!')}
                      className="bg-slate-900 hover:bg-slate-800 border-2 border-slate-950 rounded-xl px-3 py-1.5 shadow-[2px_2px_0_#0f172a] flex items-center gap-2 text-left transition-colors"
                    >
                      <i className="fa-solid fa-paperclip text-lg text-emerald-300"></i>
                      <div className="leading-none">
                        <div className="text-[8px] text-slate-300 uppercase font-semibold">CSAK KÉRVÉNNYEL</div>
                        <div className="text-[11px] font-bold text-white mt-0.5">Gémkapocs Store</div>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="-mx-5 sm:-mx-6 mt-3">
                  <DapPromoIllustration />
                </div>
              </div>
            </div>
          </div>
        </main>
        <DapFooterBar onShowInfo={onShowInfo} onOpenPrivacy={onOpenPrivacy} />
      </div>
    );
  }

  if (phase === 'ukp_code') {
    return (
      <div className="min-h-screen flex flex-col dap-sim-bg text-slate-800">
        <main className="flex-1 flex flex-col items-center justify-center p-2.5 sm:p-5 gap-3 sm:gap-4 overflow-hidden">
          {/* FELSŐ KAÜ ÜGYFÉLKAPU+ KÁRTYA */}
          <div className="modal-panel bg-white rounded-2xl border-2 border-slate-900 shadow-[6px_6px_0_#1e293b] w-full max-w-[420px] overflow-hidden animate-fade-in">
            <div className="px-5 pt-4 pb-3 border-b-2 border-slate-200 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onCancel}
                  className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-indigo-700 transition-colors"
                >
                  <i className="fa-solid fa-arrow-left text-[11px]"></i>
                  <span>Azonosítás megszakítása</span>
                </button>
                <span className="bg-amber-100 text-amber-900 border border-amber-400 rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider shrink-0">
                  SZIMULÁLT 2FA MINIJÁTÉK
                </span>
              </div>
              <div className="flex items-center gap-3">
                <DapIdBadge size="md" />
                <div className="leading-tight min-w-0">
                  <div className="text-base font-extrabold text-slate-900">Ügyfélkapu+</div>
                  <div className="text-xs text-slate-600 font-medium truncate">
                    Kétfaktoros hitelesítő kód megadása
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleUkpSubmit} className="px-5 py-4 space-y-3">
              <div className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 flex items-center justify-between text-xs">
                <span className="text-slate-600 font-medium flex items-center gap-1.5">
                  <i className="fa-regular fa-user text-slate-500"></i>
                  <strong className="font-mono text-slate-800">minta.janos</strong>
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-full">
                  Jelszó rendben ✓
                </span>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ukp-otp-input" className="block text-xs font-bold text-slate-700">
                  Írja be az alul látható telefonon megjelenő 6 jegyű kódot:
                </label>
                <input
                  id="ukp-otp-input"
                  ref={ukpInputRef}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={ukpInput}
                  onChange={(e) => handleUkpInputChange(e.target.value)}
                  placeholder="••••••"
                  className="w-full text-center font-mono text-2xl font-black tracking-[0.35em] py-2.5 px-3 border-2 border-slate-900 focus:border-indigo-600 rounded-xl outline-none bg-slate-50 text-slate-900"
                />
              </div>

              {ukpError && (
                <div className="bg-red-50 border border-red-300 text-red-700 rounded-lg px-3 py-1.5 text-[11px] font-bold text-center flex items-center justify-center gap-1.5">
                  <i className="fa-solid fa-circle-exclamation shrink-0"></i>
                  <span>{ukpError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 active:translate-y-[1px] text-white border-2 border-slate-900 shadow-[3px_3px_0_#0f172a] font-extrabold text-sm py-3 px-6 transition-colors a11y-invert"
              >
                Bejelentkezés
              </button>
            </form>
          </div>

          {/* ALULRÓL FELJÖVŐ TELEFON — KÓDGENERÁTOR ALKALMAZÁS ÉS SZÓ NÉLKÜLI FOGYÓ KÖR */}
          <div className="ukp-phone-rise w-full max-w-[300px] select-none">
            <div className="bg-slate-900 rounded-t-[26px] rounded-b-2xl p-2 border-2 border-slate-950 shadow-[5px_5px_0_#1e293b]">
              <div className="flex justify-center mb-1.5">
                <div className="w-16 h-1.5 rounded-full bg-slate-700"></div>
              </div>
              <div className="bg-slate-100 rounded-[18px] overflow-hidden border border-slate-800">
                <div className="bg-slate-900 text-slate-200 px-3.5 py-1 flex items-center justify-between text-[9px] font-mono">
                  <span>09:41</span>
                  <span className="flex items-center gap-1.5">
                    <i className="fa-solid fa-signal text-[8px]"></i>
                    <i className="fa-solid fa-wifi text-[8px]"></i>
                    <i className="fa-solid fa-battery-three-quarters text-[9px]"></i>
                  </span>
                </div>
                <div className="bg-indigo-600 text-white px-3.5 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <i className="fa-solid fa-shield-halved text-indigo-200 text-xs"></i>
                    <span className="text-[11px] font-extrabold tracking-wide truncate">KAÜ-SIM Hitelesítő</span>
                  </div>
                  <span className="text-[9px] font-bold bg-slate-900/35 px-1.5 py-0.5 rounded uppercase shrink-0">Kódgenerátor</span>
                </div>

                <div className="p-3 bg-white flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wide truncate">
                      Ügyfélkapu+
                    </div>
                    <div className="text-[10px] text-slate-400 truncate mb-1">
                      kormanyablak-szimulator
                    </div>
                    <div
                      key={ukpRound}
                      className="ukp-code-swap text-2xl sm:text-[26px] font-mono font-black tracking-wider text-slate-900"
                    >
                      {ukpCode.slice(0, 3)} {ukpCode.slice(3, 6)}
                    </div>
                  </div>

                  {/* CSAK EGY FOGYÓ KÖR — SZÁMSZERŰ IDŐ ÉS PRÓBASZÁM NÉLKÜL */}
                  <div className="w-12 h-12 shrink-0 flex items-center justify-center" aria-hidden="true">
                    <svg viewBox="0 0 44 44" className="w-12 h-12 -rotate-90">
                      <circle
                        cx="22"
                        cy="22"
                        r="16"
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="4.5"
                      />
                      <circle
                        key={ukpRound}
                        cx="22"
                        cy="22"
                        r="16"
                        fill="none"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        className="ukp-ring-progress"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        <DapFooterBar onShowInfo={onShowInfo} onOpenPrivacy={onOpenPrivacy} />
      </div>
    );
  }

  if (phase === 'ukp_failed') {
    return (
      <div className="min-h-screen flex flex-col dap-sim-bg text-slate-800">
        <main className="flex-1 flex items-center justify-center p-3 sm:p-6">
          <div className="modal-panel bg-white rounded-2xl border-2 border-slate-900 shadow-[6px_6px_0_#991b1b] w-full max-w-[430px] p-6 sm:p-8 text-center space-y-5 animate-fade-in">
            <div className="mx-auto w-14 h-14 rounded-full bg-red-100 border-2 border-red-400 text-red-600 flex items-center justify-center text-2xl">
              <i className="fa-solid fa-xmark"></i>
            </div>
            <div className="space-y-2">
              <h1 className="text-xl font-extrabold text-slate-900">Azonosítás sikertelen</h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Az egyszer használatos biztonsági kódok ismételten lejártak, ezért a Központi Azonosítási Szimulátor biztonsági okokból megszakította a belépést. A játékmódok választása sikeres azonosítás nélkül nem lehetséges.
              </p>
            </div>
            <button
              type="button"
              onClick={onCancel}
              className="w-full rounded-xl bg-slate-800 hover:bg-slate-900 text-white border-2 border-slate-900 shadow-[3px_3px_0_#0f172a] font-extrabold text-sm py-3 px-6 transition-colors a11y-invert"
            >
              ← Vissza a főmenübe
            </button>
          </div>
        </main>
        <DapFooterBar onShowInfo={onShowInfo} onOpenPrivacy={onOpenPrivacy} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col dap-sim-bg max-md:bg-white text-slate-800">
      <main className="flex-1 flex items-center justify-center p-2 sm:p-4 md:p-6">
        <div className="modal-panel bg-white rounded-none border-0 shadow-none md:rounded-2xl md:border-2 md:border-slate-900 md:shadow-[6px_6px_0_#1e293b] w-full max-w-[430px] overflow-hidden animate-fade-in">
          {/* FEJLÉC */}
          <div className="px-5 sm:px-6 pt-5 pb-4 border-b-2 border-slate-200 space-y-3.5">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-indigo-700 transition-colors"
            >
              <i className="fa-solid fa-arrow-left text-[11px]"></i>
              <span>Azonosítás megszakítása</span>
            </button>
            <div className="flex items-center gap-3">
              <DapIdBadge size="md" />
              <div className="leading-tight min-w-0">
                <div className="text-base font-extrabold text-slate-900">Bejelentkezés</div>
                <div className="text-xs text-slate-600 font-medium truncate">
                  Digitális Állampolgár (Szimulátor)
                </div>
              </div>
            </div>
          </div>

          {/* QR BEOLVASÁS ÉS ANIMÁLT KÉZ */}
          <div className="px-5 sm:px-6 py-5 space-y-4">
            <div className="space-y-1">
              <h1 className="text-base sm:text-lg font-extrabold text-slate-900">QR-kód beolvasása</h1>
              <p className="text-xs text-slate-600 leading-relaxed">
                Nyissa meg a szimulált Digitális Állampolgár appot, és olvassa be a QR-kódot!
              </p>
            </div>

            <div className="bg-indigo-50 border-2 border-dashed border-indigo-300 rounded-xl p-4 sm:p-5 flex items-center justify-center relative min-h-[228px] overflow-hidden select-none">
              <div className={`bg-white p-2 rounded-lg border-2 border-slate-900 shadow-[3px_3px_0_#1e293b] transition-transform duration-200 ${qrZoomed ? 'scale-110' : 'scale-100'}`}>
                <DapQrCodeSvg className="w-40 h-40 sm:w-44 sm:h-44 block" />
              </div>

              {/* KARAKTERTELEN ANIMÁLT KÉZ OKOSTELEFONNAL */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-20" aria-hidden="true">
                <div className={`dap-hand-rig dap-hand-stage-${scanStage} w-52 h-52 flex items-center justify-center`}>
                  <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-lg">
                    {/* Bal oldali tartó ujjak */}
                    <rect x="44" y="54" width="20" height="11" rx="5.5" fill="#e7a474" />
                    <rect x="42" y="69" width="22" height="11" rx="5.5" fill="#e7a474" />
                    <rect x="44" y="84" width="20" height="11" rx="5.5" fill="#e7a474" />

                    {/* Telefon ház */}
                    <rect x="54" y="16" width="106" height="156" rx="16" fill="#0f172a" stroke="#334155" strokeWidth="2.5" />
                    <rect x="94" y="21" width="26" height="3" rx="1.5" fill="#334155" />

                    {/* Telefon felső sáv */}
                    <rect x="60" y="29" width="94" height="133" rx="10" fill="#1e293b" />
                    <rect x="66" y="34" width="82" height="14" rx="4" fill="#4f46e5" />
                    <text x="107" y="44" textAnchor="middle" fill="#ffffff" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">DÁP-SIM olvasó</text>

                    {/* Átlátszó kamera keresőablak */}
                    <rect
                      x="66"
                      y="52"
                      width="82"
                      height="84"
                      rx="6"
                      fill={scanStage === 3 ? 'rgba(16, 185, 129, 0.24)' : 'rgba(255, 255, 255, 0.14)'}
                    />

                    {/* Kereső sarkok */}
                    <g stroke={scanStage === 3 ? '#34d399' : '#38bdf8'} strokeWidth="2.6" fill="none" strokeLinecap="round">
                      <path d="M71 62 V57 H76" />
                      <path d="M138 57 H143 V62" />
                      <path d="M71 126 V131 H76" />
                      <path d="M138 131 H143 V126" />
                    </g>

                    {/* Lézer fénysugár olvasás közben (2. fázis) */}
                    {scanStage === 2 && (
                      <g className="dap-scan-beam">
                        <rect x="69" y="54" width="76" height="2.6" rx="1.3" fill="#38bdf8" />
                        <rect x="69" y="51" width="76" height="9" fill="rgba(56, 189, 248, 0.22)" />
                      </g>
                    )}

                    {/* Telefon alsó státusz / jóváhagyó sáv */}
                    <rect
                      x="66"
                      y="141"
                      width="82"
                      height="15"
                      rx="7.5"
                      fill={scanStage === 3 ? '#10b981' : '#334155'}
                    />
                    <text x="107" y="151" textAnchor="middle" fill="#ffffff" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                      {scanStage === 3 ? '✓ Engedélyezve' : scanStage === 2 ? 'Beolvasás...' : 'Kamerakép'}
                    </text>

                    {/* Kézfej, csukló és sötét ruhaujj */}
                    <path d="M150 96 C168 100 176 122 174 150 L185 215 L112 215 L100 176 C96 156 122 138 148 134 Z" fill="#f6b685" />
                    {/* Jóváhagyó hüvelykujj (3. fázisban aranyosan rábök) */}
                    <g className={scanStage === 3 ? 'dap-thumb-tap' : ''}>
                      <path d="M153 116 C143 118 129 128 122 141 C118 147 125 153 134 148 C143 142 153 135 158 130 Z" fill="#f9c49b" stroke="#e7a474" strokeWidth="1" />
                    </g>
                    <path d="M108 182 L182 172 L195 220 L118 220 Z" fill="#1e293b" />
                  </svg>
                </div>
              </div>

              {/* SIKERES BEOLVASÁS JELZÉS */}
              {scanStage === 4 && (
                <div className="dap-check-pop absolute z-30 bg-white/95 border-2 border-emerald-500 rounded-xl px-4 py-3 shadow-lg flex flex-col items-center gap-1.5 text-center">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center text-lg shadow-sm">
                    <i className="fa-solid fa-check"></i>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-800">Bejelentkezés engedélyezve!</span>
                </div>
              )}
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setQrZoomed(prev => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900 text-indigo-700 hover:bg-indigo-50 font-bold text-xs px-4 py-1.5 transition-colors"
              >
                <i className={`fa-solid ${qrZoomed ? 'fa-magnifying-glass-minus' : 'fa-magnifying-glass-plus'} text-[11px]`}></i>
                <span>{qrZoomed ? 'Normál méret' : 'QR-kód nagyítása'}</span>
              </button>
            </div>

            <div className="space-y-2 pt-1">
              <h2 className="text-xs font-extrabold text-slate-900">Hogyan működik?</h2>
              <ol className="space-y-1.5 text-xs text-slate-700">
                {DAP_SCAN_STEPS.map((stepText, idx) => {
                  const stepNum = idx + 1;
                  const isDone = scanStage >= stepNum;
                  const isCurrent = scanStage === idx;
                  return (
                    <li
                      key={idx}
                      className={`flex items-start gap-2 rounded px-1.5 py-0.5 transition-colors ${
                        isDone
                          ? 'text-emerald-700 font-bold'
                          : isCurrent
                          ? 'text-indigo-700 font-bold bg-indigo-50'
                          : 'text-slate-600'
                      }`}
                    >
                      <span className="font-mono font-bold shrink-0">{stepNum}.</span>
                      <span className="flex-1">{stepText}</span>
                      {isDone && <i className="fa-solid fa-check text-[10px] text-emerald-600 mt-1 shrink-0"></i>}
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="rounded-lg border-2 border-amber-400 bg-amber-50/60 px-3.5 py-2.5 flex items-start gap-2.5 text-xs">
              <i className="fa-solid fa-circle-info text-indigo-600 text-sm mt-0.5 shrink-0"></i>
              <div className="min-w-0 leading-snug">
                <div className="font-extrabold text-slate-900">Még nincs meg a képzeletbeli Pecsét-App?</div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Semmi gond: a szimulátor beépített virtuális keze pár pillanat alatt automatikusan beolvassa a QR-kódot, és máris választhat játékmódot.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <DapFooterBar onShowInfo={onShowInfo} onOpenPrivacy={onOpenPrivacy} />
    </div>
  );
});
