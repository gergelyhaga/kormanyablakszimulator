import { memo, useEffect, useState } from 'react';
import { InteractiveKeyboardGuide } from './InteractiveKeyboardGuide';

const MONITOR_TABS = [
  { id: 'queue', label: 'Sorszámhívó', shortLabel: 'Hívó', icon: 'fa-bell' },
  { id: 'registry', label: 'KEK KH Nyilvántartó', shortLabel: 'KEK KH', icon: 'fa-database' },
  { id: 'filing', label: 'E-Iktató & Pecsét', shortLabel: 'E-Iktató', icon: 'fa-stamp' },
  { id: 'manual', label: 'Kézikönyv', shortLabel: 'Súgó', icon: 'fa-book-open' }
];

const REJECT_GROUNDS = [
  {
    code: 'expired',
    title: 'Lejárt érvényességű okmány',
    detail: 'Az okmány lejárati dátuma megelőzi a referencia-napot.',
    icon: 'fa-calendar-xmark'
  },
  {
    code: 'mismatch',
    title: 'Adat- vagy okmányszám-eltérés',
    detail: 'Eltérő név a lakcímkártyán/okmányon vagy más okmányszám a KEK KH-ban.',
    icon: 'fa-user-xmark'
  },
  {
    code: 'revoked',
    title: 'Visszavont / fiktivált okmány vagy lakcím',
    detail: 'Letiltott okmány vagy érvénytelenített/fiktivált lakcím a nyilvántartásban.',
    icon: 'fa-ban'
  }
];

export const ClerkWorkstationScreen = memo(({
  simState,
  activeCust,
  pTask,
  cStats,
  nextWaiting,
  isClerkPaused,
  isEnergyDepleted,
  isFatigued,
  clerkActionsBlocked,
  clerkActionLock,
  refDateLabel,
  onCallNext,
  onClerkAction,
  onDrinkCoffee,
  onResumeSpeed,
  onUiClickSound
}) => {
  const [activeTab, setActiveTab] = useState('queue');
  const [registryQueried, setRegistryQueried] = useState(false);
  const [checks, setChecks] = useState({ photoName: false, validity: false, annex: false });
  const [rejectPanelOpen, setRejectPanelOpen] = useState(false);
  const [selectedCatId, setSelectedCatId] = useState(null);
  const [selectedFormCode, setSelectedFormCode] = useState(null);

  const caseKey = activeCust
    ? `${activeCust.id || activeCust.ticket}-${pTask?.citizenName || ''}-${pTask?.idDoc?.docNumber || 'none'}`
    : 'idle';

  useEffect(() => {
    setRegistryQueried(false);
    setChecks({ photoName: false, validity: false, annex: false });
    setRejectPanelOpen(false);
    setSelectedCatId(null);
    setSelectedFormCode(null);

    if (!activeCust || !pTask) {
      setActiveTab('queue');
    } else if (pTask.step === 'conflict') {
      setActiveTab('queue');
    } else if (pTask.step === 'stamp') {
      setActiveTab('filing');
    } else {
      setActiveTab('registry');
    }
  }, [caseKey]);

  useEffect(() => {
    if (pTask?.step === 'stamp') {
      setActiveTab('filing');
    }
  }, [pTask?.step]);

  const queueLen = simState?.queue?.length || 0;
  const reg = pTask?.registry || null;
  const isRegStatusBad = reg && (
    reg.docStatus.includes('LEJÁRT') ||
    reg.docStatus.includes('ELTÉRÉS') ||
    reg.docStatus.includes('VISSZAVONVA') ||
    reg.docStatus.includes('LETILTVA') ||
    reg.docStatus.includes('FIKTIVÁLT')
  );
  const isAddrStatusBad = reg && reg.addressStatus.includes('FIKTIVÁLT');

  useEffect(() => {
    const onShortcut = (e) => {
      const k = e.detail?.key;
      if (!k || clerkActionsBlocked) return;

      if (k === 'space' || k === 'enter') {
        if (!activeCust || !pTask) {
          if (queueLen > 0) onCallNext?.();
          return;
        }
        if (k === 'enter') {
          if (pTask.step === 'docCheck' && !registryQueried) {
            onUiClickSound?.();
            setRegistryQueried(true);
            return;
          }
          if (pTask.step === 'stamp' && selectedCatId && selectedFormCode) {
            onClerkAction?.('stamp', { categoryId: selectedCatId, formCode: selectedFormCode });
            return;
          }
        }
        return;
      }

      if (!activeCust || !pTask) return;

      if (k === 'a' || k === 's' || k === 'd') {
        if (pTask.step === 'docCheck' && registryQueried) {
          if (k === 'a') onClerkAction?.('approve');
          else if (k === 's') onClerkAction?.('assist');
          else if (k === 'd') {
            onUiClickSound?.();
            setRejectPanelOpen(prev => !prev);
          }
        } else if (pTask.step === 'conflict') {
          if (k === 'a') onClerkAction?.('guard');
          else onClerkAction?.('calm');
        } else if (pTask.step === 'stamp') {
          const idx = k === 'a' ? 0 : (k === 's' ? 1 : 2);
          const code = pTask.formCodeChoices?.[idx];
          if (code) {
            onUiClickSound?.();
            setSelectedFormCode(code);
          }
        }
        return;
      }

      if (k === 'q' || k === 'w' || k === 'e' || k === '1' || k === '2' || k === '3') {
        const idx = (k === 'q' || k === '1') ? 0 : ((k === 'w' || k === '2') ? 1 : 2);
        if (pTask.step === 'stamp') {
          const choice = pTask.stampChoices?.[idx];
          if (choice) {
            onUiClickSound?.();
            setSelectedCatId(choice.id);
          }
        } else if (pTask.step === 'docCheck' && rejectPanelOpen && registryQueried) {
          const ground = REJECT_GROUNDS[idx];
          if (ground) {
            onClerkAction?.('reject', { defectCode: ground.code });
          }
        }
      }
    };
    window.addEventListener('kormanyablak-clerk-shortcut', onShortcut);
    return () => window.removeEventListener('kormanyablak-clerk-shortcut', onShortcut);
  }, [
    activeCust,
    pTask,
    queueLen,
    clerkActionsBlocked,
    registryQueried,
    rejectPanelOpen,
    selectedCatId,
    selectedFormCode,
    onCallNext,
    onClerkAction,
    onUiClickSound
  ]);

  return (
    <div
      data-clerk-monitor="true"
      data-clerk-filing-active={pTask?.step === 'stamp' && activeTab === 'filing' ? 'true' : undefined}
      data-clerk-reject-open={rejectPanelOpen && registryQueried && pTask?.step === 'docCheck' ? 'true' : undefined}
      className="rounded border-4 border-slate-800 bg-slate-900 shadow-lg overflow-hidden animate-fade-in"
    >
      {/* Monitor felső káva / állapotsáv */}
      <div className="bg-slate-800 text-slate-200 px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 text-[11px]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${isClerkPaused ? 'bg-amber-400' : 'bg-emerald-400'}`}
            aria-hidden="true"
          ></span>
          <span className="font-extrabold tracking-tight text-white truncate">
            KEK KH Integrált Ügyintézői Rendszer (IÜR 2026)
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-300 shrink-0">
          <span className="bg-slate-900/90 border border-slate-700 px-1.5 py-0.5 rounded">
            Ref: {refDateLabel}
          </span>
          <span className="hidden sm:inline bg-slate-900/90 border border-slate-700 px-1.5 py-0.5 rounded text-emerald-300">
            Ablak 01 • Online
          </span>
        </div>
      </div>

      {/* Programfülek a monitoron belül */}
      <div className="bg-slate-800/95 px-1.5 sm:px-2 pt-1.5 flex items-center gap-1 border-b border-slate-700">
        {MONITOR_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const showPendingDot =
            (tab.id === 'registry' && activeCust && pTask?.step === 'docCheck' && !registryQueried) ||
            (tab.id === 'filing' && activeCust && pTask?.step === 'stamp') ||
            (tab.id === 'queue' && ((!activeCust && queueLen > 0) || pTask?.step === 'conflict'));

          return (
            <button
              key={tab.id}
              type="button"
              data-monitor-tab={tab.id}
              onClick={() => {
                onUiClickSound?.();
                setActiveTab(tab.id);
              }}
              className={`flex-1 sm:flex-none justify-center px-1.5 sm:px-2.5 py-2 sm:py-1.5 rounded-t text-[10.5px] sm:text-[11px] font-extrabold flex items-center gap-1 sm:gap-1.5 shrink-0 border-t border-x transition-colors min-w-0 ${
                isActive
                  ? 'bg-[#f4f7fb] text-mo-blue border-slate-600'
                  : 'bg-slate-900/60 hover:bg-slate-700/80 text-slate-300 border-transparent'
              }`}
            >
              <i className={`fa-solid ${tab.icon} text-[10px] shrink-0`}></i>
              <span className="sm:hidden truncate">{tab.shortLabel || tab.label}</span>
              <span className="hidden sm:inline">{tab.label}</span>
              {tab.id === 'queue' && (
                <span className={`px-1 sm:px-1.5 py-0.2 rounded-full text-[9px] font-mono shrink-0 ${isActive ? 'bg-blue-100 text-mo-blue' : 'bg-slate-700 text-slate-200'}`}>
                  {queueLen}
                </span>
              )}
              {showPendingDot && (
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" aria-hidden="true"></span>
              )}
            </button>
          );
        })}
      </div>

      {/* Monitor fő munkafelület */}
      <div className="bg-[#f4f7fb] text-slate-900 p-3 sm:p-4 space-y-3 min-h-[245px]">
        {isClerkPaused && (
          <div className="bg-slate-200/80 border border-slate-400 text-slate-900 text-[11px] font-bold px-3 py-2 rounded flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5">
              <i className="fa-solid fa-pause text-red-600"></i>
              <span>Szünet aktív — megállított idő mellett a munkaállomás és a kávészünet zárolva van.</span>
            </span>
            <button
              type="button"
              onClick={onResumeSpeed}
              className="bg-mo-blue hover:bg-mo-blue-dark text-white px-2.5 py-1 rounded text-[10px] font-extrabold shrink-0"
            >
              Folytatás ▶
            </button>
          </div>
        )}

        {!isClerkPaused && isEnergyDepleted && (
          <div className="bg-red-50 border-2 border-red-400 text-red-900 text-[11px] font-bold px-3 py-2 rounded flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5">
              <i className="fa-solid fa-battery-empty text-red-600"></i>
              <span>Teljes kimerülés (0% energia)! Kényszer-kávészünet szükséges a folytatáshoz (+5 perc)!</span>
            </span>
            <button
              type="button"
              onClick={onDrinkCoffee}
              className="bg-amber-700 hover:bg-amber-800 text-white px-2.5 py-1 rounded text-[10px] font-extrabold shrink-0"
            >
              <i className="fa-solid fa-mug-hot mr-1"></i>Kávészünet (+50%)
            </button>
          </div>
        )}

        {!isClerkPaused && isFatigued && (
          <div className="bg-amber-50 border border-amber-300 text-amber-900 text-[11px] font-bold px-2.5 py-1.5 rounded flex items-center gap-1.5">
            <i className="fa-solid fa-battery-quarter text-red-600"></i>
            <span>Kimerült (&lt;20% energia): -25% jutalék és lassított iktatás! Igyon termoszkávét!</span>
          </div>
        )}

        {/* Aktív ügyfél fejlécsáv (ha van pultnál ügyfél) */}
        {activeCust && pTask && activeTab !== 'manual' && (
          <div className="bg-white border border-mo-blue/30 rounded p-2.5 flex flex-wrap items-center justify-between gap-2 shadow-2xs">
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`px-2 py-0.5 rounded text-xs font-mono font-black border ${activeCust.hasAppointment ? 'bg-sky-100 text-mo-blue border-mo-cyan' : 'bg-amber-100 text-amber-900 border-amber-300'}`}>
                  {activeCust.ticket}
                </span>
                <span className="text-xs font-extrabold text-slate-900 truncate">{pTask.citizenName}</span>
                {activeCust.hasAppointment && (
                  <span className="text-[10px] font-bold bg-sky-100 text-sky-800 px-1.5 py-0.5 rounded border border-sky-300">
                    E-Időpont (+35%)
                  </span>
                )}
              </div>
              <div className="text-[11px] font-bold text-mo-blue truncate">{activeCust.type.name}</div>
            </div>
            <div className="text-[10px] font-extrabold uppercase bg-slate-100 border border-slate-300 text-slate-700 px-2 py-1 rounded shrink-0">
              {pTask.step === 'docCheck'
                ? '1. Iratellenőrzés & KEK KH'
                : pTask.step === 'stamp'
                ? '2. E-Iktató & Bélyegzés'
                : 'Konfliktuskezelés'}
            </div>
          </div>
        )}

        {/* 1. FÜL: SORSZÁMHÍVÓ / KONFLIKTUS */}
        {activeTab === 'queue' && (
          !activeCust || !pTask ? (
            <div className="py-4 px-3 bg-white border border-dashed border-slate-300 rounded text-center space-y-3">
              {nextWaiting ? (
                <div className="text-xs text-slate-600">
                  Következő sorszám a váróban:{' '}
                  <strong className={`font-mono px-1.5 py-0.5 rounded border ${nextWaiting.hasAppointment ? 'bg-sky-100 text-mo-blue border-mo-cyan' : 'bg-amber-100 text-amber-900 border-amber-300'}`}>
                    {nextWaiting.ticket}
                  </strong>{' '}
                  <span className="font-bold text-slate-800">({nextWaiting.categoryName})</span>
                </div>
              ) : (
                <div className="text-xs text-slate-500 italic">
                  A váróterem jelenleg üres — hamarosan új állampolgár érkezik!
                </div>
              )}
              <button
                type="button"
                data-clerk-call-next="true"
                onClick={onCallNext}
                disabled={queueLen === 0 || clerkActionsBlocked}
                className="w-full sm:w-auto bg-mo-blue hover:bg-mo-blue-dark disabled:bg-slate-300 disabled:text-slate-500 text-white font-extrabold text-xs sm:text-sm py-2.5 px-6 rounded shadow transition-transform active:scale-95 inline-flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-bell"></i>
                <span>
                  {clerkActionLock
                    ? 'Kimerült — lassított iktatás...'
                    : `Következő sorszám behívása! (${queueLen} várakozik)`}
                </span>
                <kbd className="desktop-shortcut-hint hidden md:inline px-1.5 py-0.5 text-[9px] font-mono bg-black/20 rounded">Szóköz / Enter</kbd>
              </button>
            </div>
          ) : pTask.step === 'conflict' ? (
            <div className="space-y-3 bg-white border border-slate-200 rounded p-3">
              <div className="p-3 rounded border-l-4 bg-slate-50 border-mo-blue text-slate-900 text-xs font-semibold italic leading-relaxed">
                <i className="fa-solid fa-comment-dots text-mo-blue mr-1.5 not-italic"></i>
                „{pTask.quote}”
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onClerkAction('guard')}
                  disabled={clerkActionsBlocked}
                  className="bg-red-600 hover:bg-red-700 disabled:bg-slate-300 disabled:text-slate-500 text-white text-xs font-extrabold py-2.5 px-3 rounded shadow-sm flex items-center justify-center gap-1.5"
                >
                  <i className="fa-solid fa-shield-halved"></i> Hivatali Őr hívása!
                </button>
                <button
                  type="button"
                  onClick={() => onClerkAction('calm')}
                  disabled={clerkActionsBlocked}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:text-slate-500 text-white text-xs font-extrabold py-2.5 px-3 rounded shadow-sm flex items-center justify-center gap-1.5"
                >
                  <i className="fa-solid fa-handshake"></i> Higgadt megnyugtatás (+1 500 Ft)
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-600 font-medium">
                Ügyfél jelenleg a pultnál tartózkodik ({pTask.step === 'docCheck' ? 'iratok ellenőrzés alatt' : 'iktatásra vár'}).
              </span>
              <button
                type="button"
                onClick={() => setActiveTab(pTask.step === 'stamp' ? 'filing' : 'registry')}
                className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold px-3 py-1.5 rounded text-[11px]"
              >
                {pTask.step === 'stamp' ? 'Ugrás az E-Iktatóra →' : 'Ugrás a KEK KH-ba →'}
              </button>
            </div>
          )
        )}

        {/* 2. FÜL: KEK KH NYILVÁNTARTÓ */}
        {activeTab === 'registry' && (
          !activeCust || !pTask ? (
            <div className="py-5 px-3 bg-white border border-dashed border-slate-300 rounded text-center space-y-2 text-xs text-slate-600">
              <div>Nincs aktív ügyfél a pultnál. Hívjon be egy sorszámot a nyilvántartási lekérdezéshez!</div>
              <button
                type="button"
                onClick={() => setActiveTab('queue')}
                className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold px-3.5 py-1.5 rounded text-[11px]"
              >
                Sorszámhívó megnyitása
              </button>
            </div>
          ) : pTask.step === 'conflict' ? (
            <div className="py-4 px-3 bg-white border border-amber-300 rounded text-center space-y-2 text-xs text-amber-900 font-semibold">
              <div>Konfliktuskezelés aktív! Döntsön a Sorszámhívó / Ügyfélkezelés fülön.</div>
              <button
                type="button"
                onClick={() => setActiveTab('queue')}
                className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold px-3.5 py-1.5 rounded text-[11px]"
              >
                Vissza a konfliktuskezelésre
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Lekérdező gomb vagy központi nyilvántartási adatlap */}
              <div className="bg-white border border-slate-300 rounded p-3 space-y-2.5 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                    <i className="fa-solid fa-server text-mo-blue"></i>
                    <span>KEK KH Központi Személyi és Okmány-nyilvántartás</span>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                      registryQueried || pTask.step === 'stamp'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : 'bg-amber-50 text-amber-800 border-amber-300'
                    }`}
                  >
                    {registryQueried || pTask.step === 'stamp' ? 'Adatlap betöltve' : 'Lekérdezés kötelező'}
                  </span>
                </div>

                {!registryQueried && pTask.step === 'docCheck' ? (
                  <div className="py-3 text-center space-y-2">
                    <p className="text-[11px] text-slate-600 max-w-lg mx-auto">
                      Indítsa el a <strong>KEK KH Lekérdezést</strong> az ügyfél nyilvántartott adatainak, személyi azonosítójának, hivatalos okmányszámának és visszavonási riasztásainak megtekintéséhez!
                    </p>
                    <button
                      type="button"
                      data-kekkh-query="true"
                      onClick={() => {
                        onUiClickSound?.();
                        setRegistryQueried(true);
                      }}
                      disabled={clerkActionsBlocked}
                      className="bg-mo-blue hover:bg-mo-blue-dark disabled:bg-slate-300 disabled:text-slate-500 text-white text-xs font-extrabold px-4 py-2 rounded shadow-sm inline-flex items-center gap-2"
                    >
                      <i className="fa-solid fa-magnifying-glass"></i>
                      <span>KEK KH Lekérdezés indítása ({pTask.citizenName})</span>
                      <kbd className="desktop-shortcut-hint hidden md:inline px-1.5 py-0.5 text-[9px] font-mono bg-black/20 rounded">Enter</kbd>
                    </button>
                  </div>
                ) : reg ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div className="bg-slate-50 border border-slate-200 rounded p-2 space-y-1">
                      <div className="text-[9.5px] uppercase font-extrabold text-slate-500">Személyi adatok</div>
                      <div><span className="text-slate-500">Név:</span> <strong className="uppercase">{reg.fullName}</strong></div>
                      <div><span className="text-slate-500">Szül. név:</span> <strong className="uppercase">{reg.birthName}</strong></div>
                      <div><span className="text-slate-500">Született:</span> <strong className="font-mono">{reg.dob}</strong> ({reg.birthPlace})</div>
                      <div><span className="text-slate-500">Személyi azonosító:</span> <strong className="font-mono text-mo-blue">{reg.personalId}</strong></div>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded p-2 space-y-1">
                      <div className="text-[9.5px] uppercase font-extrabold text-slate-500">Okmány és Lakcím rekord</div>
                      <div><span className="text-slate-500">Nyilv. okmány:</span> <strong>{reg.expectedDocKind}</strong></div>
                      <div><span className="text-slate-500">Nyilv. okmányszám:</span> <strong className="font-mono text-mo-blue">{reg.expectedDocNumber}</strong></div>
                      <div><span className="text-slate-500">Érvényesség vége:</span> <strong className="font-mono">{reg.expectedExpiry}</strong></div>
                      <div><span className="text-slate-500">Lakcím:</span> <strong className="break-words">{reg.registeredAddress}</strong></div>
                    </div>
                    <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200 text-[10.5px]">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-500">Okmánystátusz:</span>
                        <span className={`px-2 py-0.5 rounded font-extrabold border ${isRegStatusBad ? 'bg-red-100 text-red-900 border-red-300' : 'bg-emerald-100 text-emerald-900 border-emerald-300'}`}>
                          {reg.docStatus}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-500">Lakcímstátusz:</span>
                        <span className={`px-2 py-0.5 rounded font-extrabold border ${isAddrStatusBad ? 'bg-red-100 text-red-900 border-red-300' : 'bg-emerald-100 text-emerald-900 border-emerald-300'}`}>
                          {reg.addressStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              {pTask.step === 'docCheck' && (
                <>
                  {/* Ellenőrzőlista (vizuális segédlet a döntés előtt) */}
                  <div className="bg-white border border-slate-200 rounded p-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={checks.photoName}
                        onChange={(e) => {
                          onUiClickSound?.();
                          setChecks(prev => ({ ...prev, photoName: e.target.checked }));
                        }}
                        className="rounded border-slate-300 text-mo-blue"
                      />
                      <span className="font-semibold text-slate-700">Név &amp; okmányszám egyezik</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={checks.validity}
                        onChange={(e) => {
                          onUiClickSound?.();
                          setChecks(prev => ({ ...prev, validity: e.target.checked }));
                        }}
                        className="rounded border-slate-300 text-mo-blue"
                      />
                      <span className="font-semibold text-slate-700">Érvényesség ({refDateLabel}) rendben</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={checks.annex}
                        onChange={(e) => {
                          onUiClickSound?.();
                          setChecks(prev => ({ ...prev, annex: e.target.checked }));
                        }}
                        className="rounded border-slate-300 text-mo-blue"
                      />
                      <span className="font-semibold text-slate-700">Kéremlap &amp; aláírás átnézve</span>
                    </label>
                  </div>

                  {/* Döntési gombok (csak KEK KH lekérdezés után aktívak) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      data-clerk-decision="approve"
                      onClick={() => onClerkAction('approve')}
                      disabled={!registryQueried || clerkActionsBlocked}
                      className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:text-slate-500 text-white text-xs font-extrabold py-2.5 px-3 rounded shadow-sm flex items-center justify-center gap-1.5"
                    >
                      <i className="fa-solid fa-check"></i>
                      <span>Adatok rendben → E-Iktató</span>
                      <kbd className="desktop-shortcut-hint hidden md:inline px-1 py-0.5 text-[9px] font-mono bg-black/20 rounded">A</kbd>
                    </button>
                    <button
                      type="button"
                      data-clerk-decision="assist"
                      onClick={() => onClerkAction('assist')}
                      disabled={!registryQueried || clerkActionsBlocked}
                      className="bg-mo-blue hover:bg-mo-blue-dark disabled:bg-slate-300 disabled:text-slate-500 text-white text-xs font-extrabold py-2.5 px-3 rounded shadow-sm flex items-center justify-center gap-1.5"
                    >
                      <i className="fa-solid fa-pen-to-square"></i>
                      <span>Hiánypótlási végzés (+1 500 Ft)</span>
                      <kbd className="desktop-shortcut-hint hidden md:inline px-1 py-0.5 text-[9px] font-mono bg-black/20 rounded">S</kbd>
                    </button>
                    <button
                      type="button"
                      data-clerk-decision="reject"
                      onClick={() => {
                        onUiClickSound?.();
                        setRejectPanelOpen(prev => !prev);
                      }}
                      disabled={!registryQueried || clerkActionsBlocked}
                      className="bg-red-600 hover:bg-red-700 disabled:bg-slate-300 disabled:text-slate-500 text-white text-xs font-extrabold py-2.5 px-3 rounded shadow-sm flex items-center justify-center gap-1.5"
                    >
                      <i className="fa-solid fa-ban"></i>
                      <span>Elutasító határozat</span>
                      <kbd className="desktop-shortcut-hint hidden md:inline px-1 py-0.5 text-[9px] font-mono bg-black/20 rounded">D</kbd>
                    </button>
                  </div>

                  {!registryQueried && (
                    <div className="text-center text-[10.5px] font-bold text-amber-800">
                      Futtassa a KEK KH lekérdezést a döntési gombok feloldásához!
                    </div>
                  )}

                  {rejectPanelOpen && registryQueried && (
                    <div className="bg-red-50 border-2 border-red-300 rounded p-3 space-y-2 animate-fade-in">
                      <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-red-900">
                        <span>Válassza ki az elutasítás jogcímét (+500 Ft pontos jogcím bónusz):</span>
                        <button
                          type="button"
                          onClick={() => setRejectPanelOpen(false)}
                          className="text-red-700 hover:text-red-950 text-[11px] font-bold"
                        >
                          Mégse
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {REJECT_GROUNDS.map((g, gIdx) => (
                          <button
                            key={g.code}
                            type="button"
                            data-clerk-reject-reason={g.code}
                            disabled={clerkActionsBlocked}
                            onClick={() => onClerkAction('reject', { defectCode: g.code })}
                            className="bg-white hover:bg-red-100 disabled:opacity-60 border border-red-300 hover:border-red-500 rounded p-2.5 text-left space-y-1 shadow-2xs"
                          >
                            <div className="text-[11px] font-extrabold text-red-900 flex items-center justify-between gap-1.5">
                              <span className="flex items-center gap-1.5 min-w-0">
                                <i className={`fa-solid ${g.icon} text-red-600`}></i>
                                <span className="truncate">{g.title}</span>
                              </span>
                              <kbd className="desktop-shortcut-hint hidden md:inline px-1 py-0 text-[9px] font-mono bg-red-50 border border-red-300 text-red-700 rounded shrink-0">
                                {['Q', 'W', 'E'][gIdx]}
                              </kbd>
                            </div>
                            <div className="text-[10px] text-slate-600 leading-snug">{g.detail}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {pTask.step === 'stamp' && (
                <div className="bg-emerald-50 border border-emerald-300 rounded p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-emerald-900">
                    Az adategyeztetés jóváhagyva — fejezze be az ügyiratot az E-Iktató &amp; Pecsét fülön!
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('filing')}
                    className="bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold px-3 py-1.5 rounded text-[11px]"
                  >
                    Tovább az E-Iktatóra →
                  </button>
                </div>
              )}
            </div>
          )
        )}

        {/* 3. FÜL: E-IKTATÓ & PECSÉT */}
        {activeTab === 'filing' && (
          !activeCust || !pTask ? (
            <div className="py-5 px-3 bg-white border border-dashed border-slate-300 rounded text-center space-y-2 text-xs text-slate-600">
              <div>Nincs iktatásra váró ügyfél. Hívjon be egy ügyfelet a Sorszámhívó fülön!</div>
              <button
                type="button"
                onClick={() => setActiveTab('queue')}
                className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold px-3.5 py-1.5 rounded text-[11px]"
              >
                Sorszámhívó megnyitása
              </button>
            </div>
          ) : pTask.step === 'conflict' ? (
            <div className="py-4 px-3 bg-white border border-amber-300 rounded text-center space-y-2 text-xs text-amber-900 font-semibold">
              <div>Veszélyhelyzet / konfliktuskezelés aktív a Sorszámhívó fülön!</div>
              <button
                type="button"
                onClick={() => setActiveTab('queue')}
                className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold px-3.5 py-1.5 rounded text-[11px]"
              >
                Vissza a Sorszámhívó fülre
              </button>
            </div>
          ) : pTask.step === 'docCheck' ? (
            <div className="py-4 px-3 bg-white border border-amber-300 rounded text-center space-y-2 text-xs text-amber-950">
              <div className="font-bold">
                Először futtassa a KEK KH lekérdezést és hozza meg a határozatot a KEK KH Nyilvántartó fülön!
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('registry')}
                className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold px-3.5 py-1.5 rounded text-[11px]"
              >
                Ugrás a KEK KH Nyilvántartóra
              </button>
            </div>
          ) : (
            <div className="bg-white border border-slate-300 rounded p-3 space-y-3 shadow-2xs">
              <div>
                <div className="text-xs font-extrabold text-slate-800 mb-1.5 flex items-center gap-1.5">
                  <span className="bg-mo-blue text-white w-5 h-5 rounded-full inline-flex items-center justify-center text-[10px]">1</span>
                  <span>Válassza ki a helyes ügykört (hatósági pecsét):</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(pTask.stampChoices || []).map((choice, sIdx) => {
                    const selected = selectedCatId === choice.id;
                    const keyHint = ['Q', 'W', 'E'][sIdx];
                    return (
                      <button
                        key={choice.id}
                        type="button"
                        data-clerk-stamp-cat={choice.id}
                        disabled={clerkActionsBlocked}
                        onClick={() => {
                          onUiClickSound?.();
                          setSelectedCatId(choice.id);
                        }}
                        className={`border-2 rounded p-2.5 text-left transition-colors shadow-2xs flex items-center gap-2 ${
                          selected
                            ? 'bg-blue-50 border-mo-blue text-mo-blue'
                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <div className={`w-7 h-7 rounded border flex items-center justify-center shrink-0 ${selected ? 'bg-mo-blue text-white border-mo-blue' : 'bg-blue-50 text-mo-blue border-blue-200'}`}>
                          <i className="fa-solid fa-stamp text-xs"></i>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-extrabold leading-tight truncate">{choice.name}</div>
                          <div className="text-[9px] font-mono text-slate-500">Ügykód: {choice.code}</div>
                        </div>
                        {keyHint && (
                          <kbd className="desktop-shortcut-hint hidden md:inline px-1.5 py-0.5 text-[9px] font-mono font-bold bg-slate-100 border border-slate-300 text-slate-600 rounded shrink-0">
                            {keyHint}
                          </kbd>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-xs font-extrabold text-slate-800 mb-1.5 flex flex-wrap items-center gap-1.5">
                  <span className="bg-mo-blue text-white w-5 h-5 rounded-full inline-flex items-center justify-center text-[10px]">2</span>
                  <span>Egyeztesse a pulton lévő kéremlap jobb felső űrlapkódját (+500 Ft bónusz):</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(pTask.formCodeChoices || []).map((code, fIdx) => {
                    const selected = selectedFormCode === code;
                    const formKey = ['A', 'S', 'D'][fIdx];
                    return (
                      <button
                        key={code}
                        type="button"
                        data-clerk-form-code={code}
                        disabled={clerkActionsBlocked}
                        onClick={() => {
                          onUiClickSound?.();
                          setSelectedFormCode(code);
                        }}
                        className={`border-2 rounded px-3 py-2 font-mono text-xs font-extrabold flex items-center justify-center gap-2 transition-colors ${
                          selected
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <span>{code}</span>
                        {formKey && (
                          <kbd className="desktop-shortcut-hint hidden md:inline px-1 py-0 text-[9px] font-mono bg-slate-100 border border-slate-300 text-slate-600 rounded">
                            {formKey}
                          </kbd>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  data-clerk-file-submit="true"
                  disabled={clerkActionsBlocked || !selectedCatId || !selectedFormCode}
                  onClick={() => onClerkAction('stamp', { categoryId: selectedCatId, formCode: selectedFormCode })}
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:text-slate-500 text-white text-xs font-extrabold px-5 py-2.5 rounded shadow-sm inline-flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-file-circle-check"></i>
                  <span>E-Iktató &amp; Pecsét véglegesítése</span>
                  <kbd className="desktop-shortcut-hint hidden md:inline px-1.5 py-0.5 text-[9px] font-mono bg-black/20 rounded">Enter</kbd>
                </button>
              </div>
            </div>
          )
        )}

        {/* 4. FÜL: KÉZIKÖNYV */}
        {activeTab === 'manual' && (
          <div className="bg-white border border-slate-300 rounded p-3.5 space-y-2.5 text-[11px] text-slate-700 leading-relaxed">
            <div className="font-extrabold text-xs text-mo-blue flex items-center gap-1.5 border-b border-slate-200 pb-1.5">
              <i className="fa-solid fa-book-open"></i>
              <span>Ügyintézői Szolgálati Útmutató (IÜR 2026)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="bg-slate-50 border border-slate-200 rounded p-2.5 space-y-1">
                <div className="font-extrabold text-slate-900">1. KEK KH Adategyeztetés</div>
                <p>Minden ügyfélnél kattintson a <strong>KEK KH Lekérdezés</strong> gombra! Hasonlítsa össze a pulton lévő okmányok nevét, okmányszámát, lejáratát (<strong>{refDateLabel}</strong>) és a lakcímkártya személyi azonosítóját a nyilvántartással.</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded p-2.5 space-y-1">
                <div className="font-extrabold text-slate-900">2. Határozat &amp; Elutasítási jogcím</div>
                <p>Lejárt, hibás okmányszámú vagy a KEK KH-ban visszavont okmány esetén válassza az <strong>Elutasító határozatot</strong> és a pontos indokot (<strong>+500 Ft</strong> bónusz). Hiányzó aláírás/mellékletnél <strong>Hiánypótlás (+1 500 Ft)</strong> jár.</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded p-2.5 space-y-1">
                <div className="font-extrabold text-slate-900">3. E-Iktató &amp; Űrlapkód</div>
                <p>A jóváhagyás vagy hiánypótlás után válassza ki a megfelelő ügykört ÉS a papírlap jobb felső sarkában látható űrlapkódot a <strong>+500 Ft E-Iktató</strong> prémiumért!</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded p-2.5 space-y-1">
                <div className="font-extrabold text-slate-900">4. Energia &amp; Tempó</div>
                <p>20% alatt fáradtság (-25% jutalék), 0%-nál kényszer-kávészünet lép életbe. A <strong>K</strong> gyorsbillentyűvel kávét ihat, az <strong>1, 2, 3</strong> gombokkal pedig a szimuláció sebességét szabályozhatja.</p>
              </div>
            </div>
            <InteractiveKeyboardGuide defaultMode="clerk" compact={true} />
          </div>
        )}
      </div>

      {/* Monitor alsó tálca */}
      <div className="bg-slate-800 px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-300 border-t border-slate-700">
        <div className="flex items-center gap-2">
          <span className="font-mono text-slate-400">IÜR-2026 • E-Iktató</span>
          {cStats.streak >= 2 && (
            <span className="bg-amber-900/60 text-amber-200 border border-amber-700/60 px-1.5 py-0.5 rounded font-bold">
              Széria: {cStats.streak}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('manual')}
            className="hover:text-white underline font-semibold"
          >
            Kézikönyv
          </button>
          <button
            type="button"
            onClick={onDrinkCoffee}
            disabled={cStats.energy >= 95 || isClerkPaused}
            className="bg-amber-700 hover:bg-amber-600 disabled:bg-slate-700 disabled:text-slate-500 text-white font-bold px-2 py-0.5 rounded inline-flex items-center gap-1"
          >
            <i className="fa-solid fa-mug-hot text-[9px]"></i>
            <span>Kávé</span>
          </button>
        </div>
      </div>
    </div>
  );
});
