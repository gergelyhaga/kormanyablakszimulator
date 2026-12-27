import { memo, useEffect, useRef, useState } from 'react';
import { AltCoatOfArmsIcon } from './BrandIcons';
import { CATEGORIES } from '../data/categories';
import { CITIZEN_CASE_CHAINS } from '../data/citizenMode';
import { formatTime } from '../engine/simulation';

export const KIOSK_CAT_ICONS = {
  1: 'fa-id-card',
  2: 'fa-house-chimney',
  3: 'fa-car',
  4: 'fa-children',
  5: 'fa-briefcase',
  6: 'fa-graduation-cap',
  7: 'fa-landmark'
};

export const TicketKioskModal = memo(({
  isOpen,
  initialView,
  blockedByOverlay,
  officeName,
  timeLabel,
  queueLength,
  estWaitMin,
  gameMode,
  a11yMode,
  activeBooking,
  activeCitizenChain,
  hasActiveUnfinishedTicket,
  citizenStamps,
  onClose,
  onToggleA11y,
  onNotify,
  onLanguageEasterEgg,
  onDrawTicket,
  onStartChain,
  onContinueChain,
  onRedeemEAppointment,
  onSwitchMobileTicketTab
}) => {
  const [kioskView, setKioskView] = useState(initialView || 'home');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [kioskPinInput, setKioskPinInput] = useState('');
  const [kioskPinError, setKioskPinError] = useState('');
  const [printedTicketPreview, setPrintedTicketPreview] = useState(null);

  const pinRef = useRef('');
  pinRef.current = kioskPinInput;

  const applyActionResult = (res) => {
    if (!res) return;
    if (res.close) {
      onClose();
      return;
    }
    if (res.error) {
      setKioskPinError(res.error);
      return;
    }
    if (res.ok && res.preview) {
      setSelectedCategory(null);
      setKioskPinError('');
      setPrintedTicketPreview(res.preview);
      setKioskView('printing');
    }
  };

  const redeemCurrentPin = (pinOverride) => {
    const code = typeof pinOverride === 'string' ? pinOverride : pinRef.current;
    applyActionResult(onRedeemEAppointment(code));
  };
  const redeemRef = useRef(redeemCurrentPin);
  redeemRef.current = redeemCurrentPin;

  useEffect(() => {
    if (isOpen) {
      setKioskView(initialView || 'home');
      setSelectedCategory(null);
      setKioskPinInput('');
      setKioskPinError('');
      setPrintedTicketPreview(null);
    }
  }, [isOpen, initialView]);

  useEffect(() => {
    if (!isOpen || kioskView !== 'eAppointment' || blockedByOverlay) return;
    const handlePinKeyDown = (e) => {
      if (e.key === 'Escape') return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        setKioskPinError('');
        setKioskPinInput(prev => ((prev || '').replace(/\D/g, '') + e.key).slice(0, 6));
        return;
      }
      if (e.key === 'Backspace') {
        e.preventDefault();
        setKioskPinError('');
        setKioskPinInput(prev => (prev || '').replace(/\D/g, '').slice(0, -1));
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        redeemRef.current();
      }
    };
    window.addEventListener('keydown', handlePinKeyDown);
    return () => window.removeEventListener('keydown', handlePinKeyDown);
  }, [isOpen, kioskView, blockedByOverlay]);

  useEffect(() => {
    if (!isOpen || blockedByOverlay || kioskView === 'eAppointment') return;
    const handleKioskActionKey = (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key !== 'Enter' && e.key !== ' ' && e.code !== 'Space') return;

      if (kioskView === 'printing') {
        e.preventDefault();
        onClose?.();
        if (window.innerWidth < 768) onSwitchMobileTicketTab?.();
        return;
      }
      const hasPendingChain = activeCitizenChain && !hasActiveUnfinishedTicket
        ? CITIZEN_CASE_CHAINS.find(c => c.id === activeCitizenChain.chainId)
        : null;
      if (hasPendingChain && hasPendingChain.steps[activeCitizenChain.stepIndex || 0]) {
        e.preventDefault();
        const res = onContinueChain?.();
        if (res) {
          setPrintedTicketPreview(res);
          setKioskView('printing');
        }
      }
    };
    window.addEventListener('keydown', handleKioskActionKey);
    return () => window.removeEventListener('keydown', handleKioskActionKey);
  }, [isOpen, blockedByOverlay, kioskView, activeCitizenChain, hasActiveUnfinishedTicket, onClose, onSwitchMobileTicketTab, onContinueChain]);

  if (!isOpen) return null;

  const rawDigits = (kioskPinInput || '').replace(/\D/g, '').slice(0, 6);
  const paddedDigits = rawDigits.padEnd(6, '_');
  const formattedLedPin = `${paddedDigits.slice(0, 3)} - ${paddedDigits.slice(3, 6)}`;
  const pendingChain = activeCitizenChain && !hasActiveUnfinishedTicket
    ? CITIZEN_CASE_CHAINS.find(c => c.id === activeCitizenChain.chainId)
    : null;
  const pendingChainStep = pendingChain ? pendingChain.steps[activeCitizenChain.stepIndex || 0] : null;

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-950/85 flex items-center justify-center p-1.5 sm:p-4 z-50 animate-fade-in">
      <div className="modal-panel kiosk-bezel w-full max-w-3xl max-h-[94dvh] rounded flex flex-col overflow-hidden p-1.5 sm:p-3.5 text-slate-100">
        <div className="flex items-center justify-between gap-2 pb-2 px-1 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-600 shadow-inner hidden sm:inline-block" title="Közelségérzékelő szenzor"></span>
            <span className="inline-flex flex-col w-6 h-2 rounded-sm overflow-hidden border border-slate-500/60 shrink-0">
              <span className="h-1/3 bg-red-600"></span>
              <span className="h-1/3 bg-white"></span>
              <span className="h-1/3 bg-emerald-600"></span>
            </span>
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-300 uppercase truncate">
              KORMÁNYABLAK • KIOSZK TERMINÁL KABL-T01
            </span>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              ONLINE
            </span>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-slate-700/80 hover:bg-red-600 text-slate-200 hover:text-white flex items-center justify-center text-xs transition-colors"
              title="Kioszk bezárása"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>

        <div className="kiosk-lcd rounded border-2 border-slate-950 flex-1 flex flex-col overflow-hidden relative text-slate-800">
          <div className="bg-gradient-to-r from-mo-blue-dark via-mo-blue to-sky-700 text-white px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 shrink-0 border-b-2 border-mo-cyan relative z-10">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded bg-white/95 flex items-center justify-center shrink-0 shadow-sm">
                <AltCoatOfArmsIcon className="w-4 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wide truncate">
                  {officeName || 'Kormányablak Ügyfélszolgálat'}
                </div>
                <div className="text-[10px] text-sky-100 flex items-center gap-2 font-mono">
                  <span><i className="fa-regular fa-clock mr-1"></i>{timeLabel}</span>
                  <span>•</span>
                  <span><i className="fa-solid fa-users mr-1"></i>{queueLength} fő várakozik (~{estWaitMin}p)</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <div className="flex items-center bg-slate-950/35 border border-white/25 rounded-md p-0.5 text-[10px] font-extrabold">
                <button
                  onClick={() => onNotify('Ügyfélirányító terminál: Magyar nyelv aktív.', 'info')}
                  className="px-2 py-1 rounded bg-white text-mo-blue shadow-sm a11y-invert"
                  title="Magyar nyelv (Aktív)"
                >
                  HU
                </button>
                <button
                  onClick={() => onLanguageEasterEgg('EN')}
                  className="px-2 py-1 rounded text-blue-100 hover:bg-white/15 transition-colors"
                  title="English interface"
                >
                  EN
                </button>
                <button
                  onClick={() => onLanguageEasterEgg('DE')}
                  className="px-2 py-1 rounded text-blue-100 hover:bg-white/15 transition-colors"
                  title="Deutsche Oberfläche"
                >
                  DE
                </button>
              </div>
              <button
                onClick={onToggleA11y}
                className={`w-7 h-7 rounded flex items-center justify-center border transition-colors ${a11yMode ? 'bg-yellow-400 text-black border-black a11y-invert' : 'bg-white/15 hover:bg-white/25 text-white border-white/25'}`}
                title="Akadálymentesített nagykontrasztú kijelző"
              >
                <i className="fa-solid fa-wheelchair text-xs"></i>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 scrollbar-thin relative z-10">
            {pendingChain && pendingChainStep && kioskView !== 'printing' && (
              <div className="bg-indigo-50 border-2 border-indigo-500 rounded p-3 shadow-sm space-y-2 animate-fade-in">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase text-indigo-900 flex items-center gap-1.5">
                    <i className="fa-solid fa-arrows-turn-to-dots text-indigo-700"></i>
                    Folyamatban lévő ügyintézési lánc — {(activeCitizenChain.stepIndex || 0) + 1}/{pendingChain.steps.length}. lépés
                  </span>
                  <span className="text-[10px] font-bold bg-indigo-200 text-indigo-950 px-2 py-0.5 rounded">
                    {pendingChain.title}
                  </span>
                </div>
                {activeCitizenChain.lastHandover && (
                  <p className="text-xs text-slate-700 bg-white border border-indigo-200 rounded px-2.5 py-1.5 italic">
                    „{activeCitizenChain.lastHandover}”
                  </p>
                )}
                <button
                  onClick={() => applyActionResult(onContinueChain())}
                  className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-extrabold text-xs py-2.5 px-4 rounded shadow flex items-center justify-center gap-2 transition-colors"
                >
                  <i className="fa-solid fa-print"></i>
                  <span>{pendingChainStep.stepTitle} ({pendingChainStep.subCaseName}) — Sorszám nyomtatása →</span>
                </button>
              </div>
            )}

            {kioskView === 'home' && (
              <div className="space-y-3">
                {gameMode === 'customer' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      onClick={() => { setKioskPinError(''); setKioskView('eAppointment'); }}
                      className="bg-gradient-to-br from-sky-600 to-mo-blue hover:from-sky-700 hover:to-mo-blue-dark text-white rounded p-3.5 text-left shadow-md border border-sky-400/50 transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide">
                          <i className="fa-solid fa-calendar-check text-amber-300"></i>
                          <span>E-Időpont Aktiválása</span>
                        </div>
                        <div className="text-[11px] text-sky-100 mt-1 leading-snug">
                          {activeBooking && !activeBooking.redeemed
                            ? <>Aktív kód: <strong className="font-mono text-amber-200">{activeBooking.pin}</strong> ({activeBooking.slotLabel})</>
                            : 'Előzetes időpontfoglalás 6 jegyű KAÜ PIN-kóddal'}
                        </div>
                      </div>
                      <div className="w-9 h-9 rounded bg-white/15 flex items-center justify-center shrink-0">
                        <i className="fa-solid fa-keyboard text-base"></i>
                      </div>
                    </button>

                    <button
                      onClick={() => setKioskView('chains')}
                      className="bg-gradient-to-br from-indigo-700 to-purple-800 hover:from-indigo-800 hover:to-purple-900 text-white rounded p-3.5 text-left shadow-md border border-indigo-400/50 transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide">
                          <i className="fa-solid fa-diagram-project text-amber-300"></i>
                          <span>Ügyintézési Láncok</span>
                        </div>
                        <div className="text-[11px] text-indigo-100 mt-1 leading-snug">
                          Összetett, 3 ablakon átívelő eljárások (+különleges pecsét)
                        </div>
                      </div>
                      <div className="w-9 h-9 rounded bg-white/15 flex items-center justify-center shrink-0">
                        <i className="fa-solid fa-route text-base"></i>
                      </div>
                    </button>
                  </div>
                )}

                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-2 flex items-center justify-between">
                    <span>Érintse meg a kívánt ügycsoportot:</span>
                    <span className="font-mono text-mo-blue">Helyszíni sorszámhúzás</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CATEGORIES.map(cat => {
                      const hasStamp = gameMode === 'customer' && !!citizenStamps?.[`cat_${cat.id}`];
                      return (
                        <button
                          key={cat.id}
                          onClick={() => { setSelectedCategory(cat); setKioskView('category'); }}
                          className="bg-white hover:bg-blue-50 border-2 border-slate-200 hover:border-mo-blue rounded p-3 text-left transition-colors shadow-sm flex items-center justify-between gap-2.5 group"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-10 h-10 rounded bg-blue-50 group-hover:bg-mo-blue text-mo-blue group-hover:text-white border border-blue-200 flex items-center justify-center shrink-0 transition-colors">
                              <i className={`fa-solid ${KIOSK_CAT_ICONS[cat.id] || 'fa-folder'} text-base`}></i>
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[9px] font-mono font-extrabold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{cat.code}</span>
                                <span className="text-xs font-extrabold text-slate-800 group-hover:text-mo-blue truncate">{cat.name}</span>
                              </div>
                              <div className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-2">
                                <span>~{estWaitMin} perc várakozás</span>
                                {hasStamp && (
                                  <span className="text-emerald-700 font-extrabold">✓ Pecsét</span>
                                )}
                              </div>
                            </div>
                          </div>
                          <i className="fa-solid fa-chevron-right text-slate-400 group-hover:text-mo-blue shrink-0"></i>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {kioskView === 'category' && selectedCategory && (
              <div className="space-y-3 animate-fade-in">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 pb-2">
                  <button
                    onClick={() => { setSelectedCategory(null); setKioskView('home'); }}
                    className="text-xs font-extrabold text-mo-blue hover:underline flex items-center gap-1.5"
                  >
                    <i className="fa-solid fa-arrow-left"></i> Vissza a főképernyőre
                  </button>
                  <span className="text-xs font-extrabold text-slate-700 bg-white border border-slate-300 px-2.5 py-1 rounded">
                    {selectedCategory.code} — {selectedCategory.name}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedCategory.cases.map((subCase, idx) => (
                    <button
                      key={idx}
                      onClick={() => applyActionResult(onDrawTicket(selectedCategory, subCase))}
                      className="bg-white hover:bg-emerald-50 border-2 border-slate-200 hover:border-emerald-500 rounded p-3.5 text-left transition-colors shadow-sm"
                    >
                      <div className="text-xs font-extrabold text-slate-800">{subCase.name}</div>
                      <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1.5 pt-1.5 border-t border-slate-100">
                        <span>Ügyintézés: ~{Math.max(2, Math.round(subCase.minTime / 60))}–{Math.max(3, Math.round(subCase.maxTime / 60))} perc</span>
                        <span className="font-mono font-bold text-mo-blue">{subCase.baseReward.toLocaleString()} Ft illeték</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {kioskView === 'chains' && (
              <div className="space-y-3 animate-fade-in">
                <div className="flex items-center justify-between border-b border-slate-300 pb-2">
                  <button
                    onClick={() => setKioskView('home')}
                    className="text-xs font-extrabold text-mo-blue hover:underline flex items-center gap-1.5"
                  >
                    <i className="fa-solid fa-arrow-left"></i> Vissza a főképernyőre
                  </button>
                  <span className="text-[11px] font-extrabold text-indigo-800 uppercase">Összetett Ügyintézési Láncok</span>
                </div>

                <div className="space-y-2.5">
                  {CITIZEN_CASE_CHAINS.map(chain => {
                    const hasChainStamp = !!citizenStamps?.[`chain_${chain.id}`];
                    return (
                      <div key={chain.id} className="bg-white border-2 border-indigo-200 rounded p-3.5 shadow-sm space-y-2.5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded bg-indigo-100 text-indigo-800 flex items-center justify-center shrink-0">
                              <i className={`fa-solid ${chain.icon} text-base`}></i>
                            </div>
                            <div>
                              <div className="text-xs font-extrabold text-slate-900">{chain.title}</div>
                              <div className="text-[11px] text-slate-500">{chain.desc}</div>
                            </div>
                          </div>
                          {hasChainStamp && (
                            <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded-full">
                              ✓ Lánc-pecsét megszerezve
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-[10px]">
                          {chain.steps.map((st, sIdx) => {
                            const stCat = CATEGORIES.find(c => c.id === st.categoryId);
                            return (
                              <div key={sIdx} className="bg-slate-50 border border-slate-200 rounded p-2">
                                <div className="font-extrabold text-indigo-800">{sIdx + 1}. {st.stepTitle}</div>
                                <div className="text-slate-600 truncate mt-0.5">{stCat?.name}</div>
                              </div>
                            );
                          })}
                        </div>

                        <button
                          onClick={() => applyActionResult(onStartChain(chain))}
                          disabled={!!activeCitizenChain || hasActiveUnfinishedTicket}
                          className="w-full bg-indigo-700 hover:bg-indigo-800 disabled:bg-slate-300 disabled:text-slate-500 text-white font-extrabold text-xs py-2 px-4 rounded shadow-sm flex items-center justify-center gap-2"
                        >
                          <i className="fa-solid fa-play"></i>
                          <span>{activeCitizenChain ? 'Már van folyamatban lévő lánca' : 'Ügyintézési lánc indítása (1. sorszám húzása) →'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {kioskView === 'eAppointment' && (
              <div className="space-y-3 animate-fade-in">
                <div className="flex items-center justify-between border-b border-slate-300 pb-2">
                  <button
                    onClick={() => { setKioskView('home'); setKioskPinError(''); }}
                    className="text-xs font-extrabold text-mo-blue hover:underline flex items-center gap-1.5"
                  >
                    <i className="fa-solid fa-arrow-left"></i> Vissza a főképernyőre
                  </button>
                  <span className="text-[11px] font-extrabold text-sky-900 uppercase">KAÜ E-Időpont Bejelentkezés</span>
                </div>

                {activeBooking && !activeBooking.redeemed ? (
                  <div className="bg-amber-50 border border-amber-300 rounded p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="text-amber-950">
                      <i className="fa-solid fa-ticket text-amber-700 mr-1.5"></i>
                      Előzetes foglalása: <strong className="font-mono text-sm">{activeBooking.pin}</strong> • Idősáv: <strong>{activeBooking.slotLabel}</strong>
                    </div>
                    <button
                      onClick={() => { setKioskPinInput(activeBooking.pin.replace(/\D/g, '')); setKioskPinError(''); }}
                      className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-2.5 py-1 rounded text-[11px]"
                    >
                      Kód beillesztése
                    </button>
                  </div>
                ) : (
                  <div className="bg-slate-100 border border-slate-300 rounded p-2.5 text-[11px] text-slate-600">
                    Nincs aktív előzetes E-Időpont foglalása erre a látogatásra — új E-Időpontot a belépés előtti képernyőn foglalhat!
                  </div>
                )}

                <div className="max-w-xs mx-auto bg-white border-2 border-slate-300 rounded p-3 sm:p-4 shadow-md space-y-2.5 sm:space-y-3">
                  <div className="bg-slate-950 text-emerald-400 font-mono text-xl sm:text-2xl font-black text-center tracking-widest py-2.5 sm:py-3 rounded border-2 border-slate-700 shadow-inner">
                    {formattedLedPin}
                  </div>

                  {kioskPinError && (
                    <div className="bg-red-50 border border-red-300 text-red-700 text-[11px] font-bold px-2.5 py-1.5 rounded text-center">
                      {kioskPinError}
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(digit => (
                      <button
                        key={digit}
                        onClick={() => {
                          setKioskPinError('');
                          setKioskPinInput(prev => ((prev || '').replace(/\D/g, '') + digit).slice(0, 6));
                        }}
                        className="bg-slate-100 hover:bg-mo-blue hover:text-white border border-slate-300 font-mono font-black text-lg py-2 sm:py-2.5 rounded shadow-sm transition-colors"
                      >
                        {digit}
                      </button>
                    ))}
                    <button
                      onClick={() => { setKioskPinInput(''); setKioskPinError(''); }}
                      className="bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 font-extrabold text-sm py-2 sm:py-2.5 rounded"
                      title="Törlés"
                    >
                      C
                    </button>
                    <button
                      onClick={() => {
                        setKioskPinError('');
                        setKioskPinInput(prev => ((prev || '').replace(/\D/g, '') + '0').slice(0, 6));
                      }}
                      className="bg-slate-100 hover:bg-mo-blue hover:text-white border border-slate-300 font-mono font-black text-lg py-2 sm:py-2.5 rounded shadow-sm transition-colors"
                    >
                      0
                    </button>
                    <button
                      onClick={() => {
                        setKioskPinError('');
                        setKioskPinInput(prev => (prev || '').replace(/\D/g, '').slice(0, -1));
                      }}
                      className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-extrabold text-sm py-2 sm:py-2.5 rounded"
                      title="Visszatörlés"
                    >
                      ⌫
                    </button>
                  </div>

                  <button
                    onClick={() => redeemCurrentPin()}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2.5 rounded shadow flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-check-double"></i>
                    <span>E-Időpont Ellenőrzése és Nyomtatása</span>
                  </button>
                </div>
              </div>
            )}

            {kioskView === 'printing' && printedTicketPreview && (
              <div className="py-1 sm:py-2 flex flex-col items-center space-y-2.5 sm:space-y-3 animate-fade-in">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-emerald-700 bg-emerald-50 border border-emerald-300 px-3 py-1 rounded-full">
                  <i className="fa-solid fa-print"></i>
                  <span>Hőpapír sorszám kiadva — Kérjük, tépje le!</span>
                </div>

                <div className="ticket-dispense w-full max-w-xs bg-white border-2 border-dashed border-slate-400 rounded-md p-3 sm:p-4 shadow-xl text-center text-slate-800 space-y-2">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1.5">
                    {officeName || 'Kormányablak'}
                  </div>
                  {printedTicketPreview.hasAppointment && (
                    <div className="inline-block bg-sky-100 text-mo-blue border border-mo-cyan px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase">
                      E-IDŐPONT • ELSŐBBSÉGI
                    </div>
                  )}
                  <div className="text-[10px] uppercase font-bold text-slate-400">Az Ön hívószáma:</div>
                  <div className="text-4xl sm:text-5xl font-mono font-black tracking-widest text-slate-900">
                    {printedTicketPreview.ticket}
                  </div>
                  <div className="text-xs font-extrabold text-mo-blue">{printedTicketPreview.categoryName}</div>
                  <div className="text-[11px] text-slate-600 leading-snug">{printedTicketPreview.caseName}</div>
                  <div className="text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-200 flex justify-between">
                    <span>Idő: {formatTime(printedTicketPreview.joinedTime)}</span>
                    <span>Előtte: {printedTicketPreview.queueBefore} fő</span>
                  </div>
                  <div className="pt-1 flex justify-center gap-0.5 h-6 items-end opacity-75" aria-hidden="true">
                    {[3, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 3, 1, 2, 2, 1].map((w, bIdx) => (
                      <span key={bIdx} className="bg-slate-900 h-full inline-block" style={{ width: `${w * 2}px` }} />
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    if (window.innerWidth < 768) onSwitchMobileTicketTab();
                  }}
                  className="bg-mo-blue hover:bg-mo-blue-dark text-white font-extrabold text-xs py-2.5 px-6 rounded shadow-md flex items-center gap-2"
                >
                  <i className="fa-solid fa-hand-holding-hand"></i>
                  <span>Sorszám eltépése és várakozás →</span>
                  <kbd className="desktop-shortcut-hint hidden md:inline px-1.5 py-0.5 text-[9px] font-mono bg-black/20 rounded">Enter</kbd>
                </button>
              </div>
            )}
          </div>

          <div className="bg-slate-200 border-t border-slate-300 px-3 sm:px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[9px] sm:text-[10px] font-mono text-slate-600 shrink-0 relative z-10">
            <span>Papírszalag: 94% (OK) • Nyomtató: KÉSZENLÉT • KEK KH: ONLINE</span>
            <span>Sorszámkiadás: 08:00–15:55</span>
          </div>
        </div>

        <div className="pt-2.5 px-2 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
            <span className="border border-slate-600 bg-slate-800/80 px-2 py-0.5 rounded flex items-center gap-1.5">
              <i className="fa-solid fa-wifi rotate-90 text-mo-cyan"></i> eSzemélyi / NFC (hamarosan)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${kioskView === 'printing' ? 'bg-emerald-400' : 'bg-slate-500'}`}></span>
            <div className={`kiosk-printer-slot w-36 sm:w-44 h-3 rounded-sm flex items-center justify-center ${kioskView === 'printing' ? 'ring-1 ring-emerald-400/80' : ''}`}>
              <div className={`w-28 sm:w-36 h-0.5 ${kioskView === 'printing' ? 'bg-emerald-300' : 'bg-slate-900'}`}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
