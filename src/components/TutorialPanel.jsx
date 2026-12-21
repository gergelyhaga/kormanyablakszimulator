import React, { memo, useEffect, useMemo, useRef, useState } from 'react';
import { ACHIEVEMENTS } from '../data/gameplay';
import { TUTORIAL_CHARACTER, TUTORIAL_GRADUATION_QUOTE } from '../data/tutorial';
import { OktatasiBagolyIcon } from './BrandIcons';
import { BureaucratAvatar } from './BureaucratAvatar';

export const renderTutorialFormattedText = (text) => {
  if (typeof text !== 'string' || !text.includes('<strong>')) return text;
  return text.split(/(<strong>[\s\S]*?<\/strong>)/g).map((part, idx) => {
    const m = part.match(/^<strong>([\s\S]*?)<\/strong>$/);
    return m ? <strong key={idx} className="font-extrabold text-slate-900">{m[1]}</strong> : part;
  });
};

// Parse text with <strong> tags into segments so typewriter never leaks raw HTML tags
const parseFormattedSegments = (raw) => {
  if (typeof raw !== 'string') return [{ text: '', bold: false }];
  const parts = raw.split(/(<strong>[\s\S]*?<\/strong>)/g).filter(Boolean);
  return parts.map((part) => {
    const m = part.match(/^<strong>([\s\S]*?)<\/strong>$/);
    return m ? { text: m[1], bold: true } : { text: part, bold: false };
  });
};

const renderTypedSegments = (segments, charLimit) => {
  let remaining = charLimit;
  const out = [];
  for (let i = 0; i < segments.length && remaining > 0; i++) {
    const seg = segments[i];
    const slice = seg.text.slice(0, remaining);
    remaining -= slice.length;
    if (seg.bold) {
      out.push(<strong key={i} className="font-extrabold text-slate-900">{slice}</strong>);
    } else {
      out.push(<React.Fragment key={i}>{slice}</React.Fragment>);
    }
  }
  return out;
};

export const OktatasiTutorialPanel = memo(({
  step,
  day,
  speed,
  serverOffline,
  collapsed,
  onToggleCollapse,
  onOpenGuide,
  onOpenBriefing,
  mobileNeedsDesksTab = false,
  onJumpToDesksTab,
  eodChecklist,
  onScrollToTarget,
  isGraduation = false,
  onStartCareer,
  onFinishTutorial,
  onOpenDiploma,
  onOpenAchievements
}) => {
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  useEffect(() => {
    setMobileDetailOpen(false);
  }, [step?.id]);

  const totalLessons = step?.totalLessons || 13;
  const progressPct = isGraduation
    ? 100
    : Math.min(100, Math.round(((step?.lessonNum || 1) / totalLessons) * 100));

  let dynamicWaitLabel = step?.waitingLabel || 'Kövesse a fenti utasítást';
  let alertWaitTone = false;
  if (!isGraduation && step) {
    if ((step.id === 'day1_wrapping_up' || step.id === 'day2_wrapping_up') && speed !== 60) {
      dynamicWaitLabel = 'Állítsa vissza: kattintson a ⏩ 60× gombra!';
      alertWaitTone = true;
    } else if (step.id === 'server_outage') {
      dynamicWaitLabel = serverOffline
        ? 'RIASZTÁS! Kattintson a piros „Szerver hiba!” gombra!'
        : 'Várakozás a KEK KH szerverhibára...';
      alertWaitTone = serverOffline;
    }
  }

  const isSetupPhase = step?.phase === 'setup';
  const badgeMobile = isSetupPhase
    ? `${step?.lessonNum || 1}/${totalLessons} • Előkészítés`
    : `${step?.lessonNum || 1}/${totalLessons} • ${day}. nap`;
  const badgeDesktop = isSetupPhase
    ? `${step?.lessonNum || 1} / ${totalLessons}. Lépés • Hivatalválasztás`
    : `${step?.lessonNum || 1} / ${totalLessons}. Lépés • ${day}/2. Műszak`;

  return (
    <div className="shrink-0 z-10 shadow-md border-b-2 border-[#00995d] bg-[#d6e4dc] select-none">
      {/* 1. FEHÉR OKTATÁSI FEJLÉCSÁV + BAGOLY JELKÉP */}
      <div className="bg-white px-2.5 sm:px-4 py-1 sm:py-1.5 border-b border-[#c5d7cd] flex flex-nowrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <OktatasiBagolyIcon className="w-7 h-7 sm:w-9 sm:h-9 shrink-0" />
          <div className="min-w-0">
            <div className="text-[11px] sm:text-sm font-black tracking-tight text-slate-900 uppercase leading-none truncate">
              OKTATÁSI KÖZPONT
            </div>
            <div className="hidden sm:block text-[10px] font-bold tracking-wider text-[#007c4b] uppercase mt-0.5 truncate">
              {TUTORIAL_CHARACTER.name} • {TUTORIAL_CHARACTER.role}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="bg-[#00995d] text-white text-[10px] sm:text-[11px] font-extrabold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-[2px] uppercase tracking-wide whitespace-nowrap a11y-invert">
            {isGraduation ? (
              '✓ Záróvizsga Teljesítve'
            ) : (
              <>
                <span className="sm:hidden">{badgeMobile}</span>
                <span className="hidden sm:inline">{badgeDesktop}</span>
              </>
            )}
          </span>
        </div>
      </div>

      {/* 2. SMARAGDZÖLD OKTATÁSI MENÜSZALAG ÉS HALADÁSMÉRŐ */}
      <div className="bg-[#00995d] text-white px-2.5 sm:px-4 py-1 sm:py-1.5 flex items-center justify-between gap-2">
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <div className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wide leading-tight flex items-center gap-1.5">
            <i className={`fa-solid ${isGraduation ? 'fa-award' : 'fa-graduation-cap'} shrink-0`}></i>
            <span className="truncate">
              {isGraduation ? 'ZÁRÓVIZSGA SIKERES — HIVATALVEZETŐI KÉPESÍTÉS MEGSZEREZVE!' : (step?.title || '')}
            </span>
          </div>
          <div className="w-full max-w-md bg-[#006d42] h-1 sm:h-1.5 rounded-[2px] overflow-hidden a11y-progress-track">
            <div
              className="h-full bg-white a11y-progress-fill"
              style={{ width: `${progressPct}%` }}
            ></div>
          </div>
        </div>
        {!isGraduation && (
          <div className="flex items-center gap-1.5 shrink-0">
            {onOpenGuide && step?.id === 'open_menu' && (
              <button
                type="button"
                onClick={onOpenGuide}
                className="bg-white/15 hover:bg-white/25 text-white border border-white/40 font-bold text-[10px] sm:text-[11px] px-2 py-0.5 sm:py-1 rounded-[2px] flex items-center gap-1"
                title="Ikon-segédlet"
                aria-label="Ikon-segédlet"
              >
                <i className="fa-solid fa-icons"></i>
                <span className="hidden sm:inline">Ikon-segédlet</span>
              </button>
            )}
            {onToggleCollapse && (
              <button
                type="button"
                onClick={onToggleCollapse}
                className="bg-[#007c4b] hover:bg-[#00643d] text-white border border-white/40 font-extrabold text-[10px] sm:text-[11px] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-[2px] flex items-center gap-1 uppercase tracking-wider"
              >
                <span>{collapsed ? 'KINYIT' : 'BECSUK'}</span>
                <i className={`fa-solid ${collapsed ? 'fa-chevron-down' : 'fa-chevron-up'}`}></i>
              </button>
            )}
          </div>
        )}
      </div>

      {/* 3. ZSÁLYAZÖLD TEST ÉS AKCIÓKÁRTYÁK */}
      {isGraduation ? (
        <div className="p-2.5 sm:p-4 space-y-2.5 sm:space-y-3">
          <div className="bg-white border border-[#b5cbbd] border-l-4 border-l-[#00995d] rounded-[2px] p-3 sm:p-4 space-y-2.5 sm:space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-start gap-3">
              <div className="flex items-center gap-2.5 sm:block shrink-0">
                <BureaucratAvatar mood="celebrate" size="md" />
                <div className="sm:hidden">
                  <div className="text-xs font-black text-slate-900">{TUTORIAL_CHARACTER.name}</div>
                  <div className="text-[10px] font-bold text-[#007c4b] uppercase">{TUTORIAL_CHARACTER.role}</div>
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs sm:text-base font-black text-slate-900">
                  Gratulálunk! Az Oktatási Központ minden gyakorlati feladatát teljesítette!
                </div>
                <p className="text-[11px] sm:text-xs text-slate-700 mt-1 leading-relaxed italic">
                  „{TUTORIAL_GRADUATION_QUOTE}”
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1 sm:gap-1.5 text-[10px] sm:text-[11px] font-bold">
              {[
                'Hivatalválasztás',
                'Hivatali Menü (Esc)',
                'Szünet & 15× Tempó',
                'Presszókávé (+40%)',
                'Hiánypótlás',
                '„Csak kérdezni jöttem!”',
                '60× Fő tempó',
                'Ügykör-engedély',
                'Várótermi Fejlesztések',
                'Szakvizsga & Beosztás',
                'Háttérszolgálat (Őr/IT)',
                'KEK KH Szerver & E-Időpont'
              ].map((skill, idx) => (
                <span key={idx} className="bg-[#edf5f0] border border-[#00995d]/40 text-[#006d42] px-1.5 sm:px-2 py-0.5 rounded-[2px]">
                  ✓ {skill}
                </span>
              ))}
            </div>
            <div className="bg-amber-50 border border-amber-400 rounded-[2px] px-2.5 sm:px-3 py-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] sm:text-xs">
              <div className="flex items-center gap-2 font-extrabold text-amber-950">
                <i className="fa-solid fa-trophy text-amber-600"></i>
                <span>Új hivatali kitüntetés feloldva: <strong>Okleveles Hivatalvezető</strong></span>
              </div>
              {onOpenAchievements && (
                <button
                  type="button"
                  onClick={onOpenAchievements}
                  className="w-full sm:w-auto text-center bg-white hover:bg-amber-100 text-amber-950 border border-amber-400 font-bold text-[11px] px-2.5 py-1 rounded-[2px]"
                >
                  Kitüntetések ({ACHIEVEMENTS.length}) →
                </button>
              )}
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 pt-1">
              {onOpenDiploma && (
                <button
                  type="button"
                  onClick={onOpenDiploma}
                  className="w-full sm:w-auto justify-center bg-amber-500 hover:bg-amber-600 text-slate-950 border border-amber-700 font-extrabold text-xs px-4 py-2.5 sm:py-2 rounded-[2px] flex items-center gap-1.5 a11y-invert"
                >
                  <i className="fa-solid fa-scroll"></i>
                  <span>Hivatalvezetői Oklevél megtekintése</span>
                </button>
              )}
              {onStartCareer && (
                <button
                  type="button"
                  onClick={onStartCareer}
                  className="w-full sm:w-auto justify-center bg-[#00995d] hover:bg-[#007c4b] text-white border border-[#00643d] font-extrabold text-xs px-4 py-2.5 sm:py-2 rounded-[2px] flex items-center gap-1.5 a11y-invert"
                >
                  <i className="fa-solid fa-briefcase"></i>
                  <span>Indulhat a Hivatalvezetői Karrier! →</span>
                </button>
              )}
              {onFinishTutorial && (
                <button
                  type="button"
                  onClick={onFinishTutorial}
                  className="w-full sm:w-auto justify-center bg-white hover:bg-[#edf5f0] text-[#007c4b] border border-[#00995d] font-bold text-xs px-3.5 py-2.5 sm:py-2 rounded-[2px] flex items-center gap-1.5"
                >
                  <i className="fa-solid fa-check"></i>
                  <span>Betanulás lezárása és Főmenü</span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : collapsed ? (
        <div className="px-2.5 sm:px-4 py-1.5 flex items-center justify-between gap-2 text-[11px] font-bold text-slate-900">
          <div className="flex items-center gap-2 min-w-0">
            <i className="fa-solid fa-play text-[#00995d] text-[10px] shrink-0"></i>
            <span className="truncate">{step?.shortTask || step?.task}</span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {onOpenBriefing && (
              <button
                type="button"
                onClick={onOpenBriefing}
                className="bg-white hover:bg-[#edf5f0] text-[#007c4b] border border-[#00995d] font-extrabold text-[10px] px-2 py-0.5 rounded-[2px] flex items-center gap-1 shrink-0"
              >
                <i className="fa-solid fa-comment-dots"></i>
                <span className="hidden sm:inline">Pecséthy úr</span>
              </button>
            )}
            <span className={`text-[10px] font-extrabold shrink-0 ${alertWaitTone ? 'text-red-700' : 'hidden sm:inline text-[#006d42] whitespace-nowrap'}`}>
              {dynamicWaitLabel}
            </span>
          </div>
        </div>
      ) : (
        <div className="p-2 sm:p-2.5 space-y-1.5 sm:space-y-2">
          <div className="bg-white border border-[#b5cbbd] border-l-4 border-l-[#00995d] rounded-[2px] p-2 sm:p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start gap-2 sm:gap-2.5 min-w-0 flex-1">
              <BureaucratAvatar mood={step?.mood || 'explaining'} size="sm" />
              <div className="min-w-0">
                <div className="text-[11px] sm:text-xs font-extrabold text-slate-900 leading-snug">
                  {step?.shortTask || step?.task}
                </div>
                {step?.detail && (
                  <div className={`${mobileDetailOpen ? 'block' : 'hidden sm:block'} text-[11px] text-slate-700 leading-snug mt-0.5`}>
                    {renderTutorialFormattedText(step.detail)}
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
              <span
                className={`text-[10px] sm:text-[11px] font-extrabold px-2 py-1 rounded-[2px] border flex items-center gap-1.5 whitespace-normal leading-tight ${
                  alertWaitTone
                    ? 'bg-red-50 border-red-400 text-red-700 animate-pulse'
                    : 'bg-[#edf5f0] border-[#00995d]/40 text-[#006d42]'
                }`}
              >
                <span className={`w-2 h-2 rounded-full shrink-0 ${alertWaitTone ? 'bg-red-600' : 'bg-[#00995d] animate-pulse'}`}></span>
                <span>{dynamicWaitLabel}</span>
              </span>
              {onOpenBriefing && (
                <button
                  type="button"
                  onClick={onOpenBriefing}
                  className="bg-white hover:bg-[#edf5f0] text-[#007c4b] border border-[#00995d] text-[10px] sm:text-[11px] font-extrabold px-2.5 py-1 rounded-[2px] flex items-center gap-1"
                >
                  <i className="fa-solid fa-comment-dots text-[10px]"></i>
                  <span>Magyarázat / Hol van?</span>
                </button>
              )}
              {mobileNeedsDesksTab && onJumpToDesksTab && (
                <button
                  type="button"
                  onClick={onJumpToDesksTab}
                  className="md:hidden bg-amber-500 hover:bg-amber-600 text-slate-950 border border-amber-700 font-black text-[10px] px-2.5 py-1 rounded-[2px] flex items-center gap-1 animate-pulse"
                >
                  <span>Ugrás az Ablakok fülre →</span>
                </button>
              )}
              {step?.detail && (
                <button
                  type="button"
                  onClick={() => setMobileDetailOpen(prev => !prev)}
                  className="sm:hidden bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 text-[10px] font-extrabold px-2 py-1 rounded-[2px] flex items-center gap-1"
                >
                  <i className={`fa-solid ${mobileDetailOpen ? 'fa-chevron-up' : 'fa-circle-info'} text-[9px] text-[#007c4b]`}></i>
                  <span>{mobileDetailOpen ? 'Kevesebb' : 'Tipp'}</span>
                </button>
              )}
              {step?.scrollTarget && onScrollToTarget && (
                <button
                  type="button"
                  onClick={() => onScrollToTarget(step.scrollTarget)}
                  className="w-full sm:w-auto text-center bg-[#00995d] hover:bg-[#007c4b] text-white border border-[#00643d] text-[11px] font-extrabold px-3 py-1 rounded-[2px] whitespace-nowrap a11y-invert"
                >
                  {step.scrollLabel || 'Ugrás a feladathoz ↓'}
                </button>
              )}
            </div>
          </div>

          {eodChecklist && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
              {eodChecklist.map((item, idx) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => item.scrollTarget && onScrollToTarget?.(item.scrollTarget)}
                  className={`text-left cursor-pointer hover:bg-[#edf5f0] px-2 py-1.5 rounded-[2px] border text-[10px] sm:text-[11px] font-bold flex items-center justify-between gap-2 ${
                    item.done
                      ? 'bg-white border-[#00995d] text-[#006d42]'
                      : item.active
                      ? 'bg-white border-[#cc1635] text-slate-900 ring-1 ring-[#cc1635]/40'
                      : 'bg-white/75 border-[#b5cbbd] text-slate-600'
                  }`}
                >
                  <span className="truncate">{idx + 1}. {item.label}</span>
                  <span className={`shrink-0 font-extrabold ${item.done ? 'text-[#00995d]' : item.active ? 'text-[#cc1635]' : 'text-slate-400'}`}>
                    {item.done ? '✓ Kész' : item.active ? 'Aktuális ▸' : 'Ugrás ↓'}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
});

export const TutorialBriefingModal = memo(({ isOpen, step, day, onClose }) => {
  const beats = useMemo(() => {
    if (!step) return [];
    if (Array.isArray(step.dialogue) && step.dialogue.length > 0) return step.dialogue;
    return [
      { mood: step.mood || 'explaining', speakerTag: 'Feladat', text: step.task || '' },
      ...(step.why ? [{ mood: 'explaining', speakerTag: 'Magyarázat', text: step.why }] : [])
    ];
  }, [step]);

  const [beatIndex, setBeatIndex] = useState(0);
  const [revealedChars, setRevealedChars] = useState(0);
  const dialogRef = useRef(null);
  const typingTimerRef = useRef(null);

  const clearTypingTimer = () => {
    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }
  };

  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Reset beat index whenever modal opens for a step
  useEffect(() => {
    if (isOpen && step) {
      clearTypingTimer();
      setBeatIndex(0);
      setRevealedChars(0);
    }
  }, [isOpen, step?.id]);

  const currentBeat = beats[beatIndex] || beats[0] || { mood: 'explaining', text: '' };
  const segments = useMemo(() => parseFormattedSegments(currentBeat.text), [currentBeat.text]);
  const totalChars = useMemo(
    () => segments.reduce((sum, seg) => sum + seg.text.length, 0),
    [segments]
  );

  useEffect(() => {
    clearTypingTimer();
    if (!isOpen || !step) return;
    if (reducedMotion) {
      setRevealedChars(totalChars);
      return;
    }
    setRevealedChars(0);
    let idx = 0;
    typingTimerRef.current = setInterval(() => {
      idx += 2;
      if (idx >= totalChars) {
        clearTypingTimer();
        setRevealedChars(totalChars);
      } else {
        setRevealedChars(idx);
      }
    }, 18);
    return clearTypingTimer;
  }, [isOpen, step?.id, beatIndex, totalChars, reducedMotion]);

  if (!isOpen || !step) return null;

  const isTyping = revealedChars < totalChars;
  const isLastBeat = beatIndex >= beats.length - 1;
  const totalLessons = step.totalLessons || 13;
  const progressPct = Math.min(100, Math.round(((step.lessonNum || 1) / totalLessons) * 100));
  const previews = Array.isArray(step.buttonPreviews) ? step.buttonPreviews : [];
  const activeMood = currentBeat.mood || step.mood || 'explaining';

  const handleAdvance = () => {
    if (isTyping) {
      clearTypingTimer();
      setRevealedChars(totalChars);
      return;
    }
    if (!isLastBeat) {
      clearTypingTimer();
      setBeatIndex((prev) => prev + 1);
      return;
    }
    clearTypingTimer();
    onClose?.();
  };

  const handlePrev = () => {
    if (beatIndex > 0) {
      clearTypingTimer();
      setBeatIndex((prev) => prev - 1);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key !== ' ' && e.key !== 'Enter') return;
    const tag = (e.target?.tagName || '').toLowerCase();
    if (tag === 'button') return;
    e.preventDefault();
    handleAdvance();
  };

  const getPreviewClass = (variant) => {
    switch (variant) {
      case 'blue':
        return 'bg-mo-blue text-white border border-mo-blue-dark a11y-invert';
      case 'pause':
        return 'bg-white text-slate-800 border-2 border-slate-400';
      case 'cyan':
        return 'bg-mo-cyan text-white border border-sky-700 a11y-invert';
      case 'coffee':
        return 'bg-amber-600 text-white border border-amber-800 a11y-invert';
      case 'orange':
        return 'bg-orange-600 text-white border border-orange-800 a11y-invert';
      case 'sky':
        return 'bg-sky-600 text-white border border-sky-800 a11y-invert';
      case 'emerald':
        return 'bg-emerald-700 text-white border border-emerald-900 a11y-invert';
      case 'redPulse':
        return 'bg-red-700 text-white border-2 border-red-900 animate-pulse a11y-invert';
      case 'redOutline':
        return 'bg-white text-red-700 border-2 border-red-400';
      default:
        return 'bg-mo-blue text-white border border-mo-blue-dark a11y-invert';
    }
  };

  const renderBtnPreview = (btn, idx) => (
    <React.Fragment key={idx}>
      {idx > 0 && (
        <span className="text-[10px] font-black uppercase text-amber-900 px-1">vagy</span>
      )}
      <span
        aria-hidden="true"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] text-[11px] font-extrabold tutorial-spotlight pointer-events-none select-none ${getPreviewClass(btn.variant)}`}
      >
        {btn.icon && <i className={`fa-solid ${btn.icon}`}></i>}
        <span>{btn.label}</span>
      </span>
    </React.Fragment>
  );

  const shiftBadge = step.phase === 'setup'
    ? 'Hivatalválasztás'
    : `${day}/2. műszak`;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-briefing-title"
      data-tutorial-vn="true"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 bg-slate-900/75 z-[72] flex items-center justify-center p-2 sm:p-4 focus:outline-none"
    >
      <div className="modal-panel bg-white rounded-[2px] border-2 border-[#00995d] w-full max-w-2xl max-h-[94dvh] flex flex-col overflow-hidden text-slate-800 shadow-2xl">
        {/* TOP HEADER */}
        <div className="bg-[#00995d] text-white px-3 sm:px-4 py-2.5 border-b border-[#006d42] flex items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <div className="bg-white rounded-full p-0.5 shrink-0">
              <OktatasiBagolyIcon className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <div className="min-w-0">
              <div className="text-[9.5px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-100 flex flex-wrap items-center gap-1.5">
                <span>OKTATÁSI KÖZPONT • {step.lessonNum || 1}/{totalLessons}. LECKE</span>
                <span className="bg-black/25 px-1.5 py-0.5 rounded-[2px]">{shiftBadge}</span>
              </div>
              <h3 id="tutorial-briefing-title" className="text-[11.5px] sm:text-sm font-black uppercase tracking-tight text-white leading-tight mt-0.5">
                {step.title}
              </h3>
              <div className="w-40 sm:w-64 bg-[#006d42] h-1.5 rounded-[2px] overflow-hidden mt-1 a11y-progress-track">
                <div className="h-full bg-white a11y-progress-fill" style={{ width: `${progressPct}%` }}></div>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Oktató ablak bezárása"
            className="w-7 h-7 rounded-[2px] border border-white/40 bg-black/15 hover:bg-black/30 text-white flex items-center justify-center shrink-0"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* VISUAL NOVEL STAGE */}
        <div className="flex-1 overflow-y-auto bg-[#e8f0eb] p-2.5 sm:p-4 scrollbar-thin">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch">
            {/* MOBILE COMPACT PORTRAIT HEADER */}
            <div className="flex sm:hidden items-center gap-2.5 bg-white border border-[#b5cbbd] rounded-[2px] p-2">
              <BureaucratAvatar mood={activeMood} isSpeaking={isTyping} size="md" />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-black text-slate-900 truncate">{TUTORIAL_CHARACTER.name}</div>
                <div className="text-[10px] font-bold text-[#007c4b] uppercase tracking-wide truncate">{TUTORIAL_CHARACTER.role}</div>
                {currentBeat.speakerTag && (
                  <span className="inline-block mt-1 text-[9.5px] font-mono font-bold bg-[#edf5f0] border border-[#00995d]/40 text-[#006d42] px-1.5 py-0.5 rounded-[2px]">
                    {currentBeat.speakerTag}
                  </span>
                )}
              </div>
            </div>

            {/* DESKTOP PORTRAIT STAGE */}
            <div className="hidden sm:flex flex-col items-center shrink-0 w-44">
              <BureaucratAvatar mood={activeMood} isSpeaking={isTyping} size="lg" />
              <div className="w-full mt-1.5 bg-[#1e2926] text-white border border-[#006d42] rounded-[2px] px-2.5 py-1.5 text-center">
                <div className="text-[11px] font-black tracking-wide leading-tight">{TUTORIAL_CHARACTER.name}</div>
                <div className="text-[9px] font-mono uppercase text-emerald-300 mt-0.5">{TUTORIAL_CHARACTER.role}</div>
              </div>
            </div>

            {/* DIALOGUE COLUMN */}
            <div className="flex-1 min-w-0 flex flex-col justify-between gap-2.5">
              {/* Speech Box */}
              <div
                onClick={handleAdvance}
                role="button"
                tabIndex={0}
                onKeyDown={handleKeyDown}
                title={isTyping ? 'Kattintson a teljes szöveghez' : (isLastBeat ? 'Kattintson a folytatáshoz' : 'Kattintson a következő mondathoz')}
                className="flex-1 bg-white border-2 border-[#00995d] rounded-[2px] p-3 sm:p-4 cursor-pointer flex flex-col justify-between min-h-[128px] sm:min-h-[146px] hover:border-[#006d42]"
              >
                <div>
                  <div className="hidden sm:flex items-center justify-between gap-2 pb-1.5 mb-2 border-b border-slate-200">
                    <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#007c4b]">
                      {currentBeat.speakerTag || TUTORIAL_CHARACTER.name}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-500">
                      {beatIndex + 1} / {beats.length}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-slate-800 leading-relaxed whitespace-pre-line font-medium">
                    {renderTypedSegments(segments, revealedChars)}
                    {isTyping && (
                      <span className="inline-block w-2 h-3.5 bg-[#00995d] ml-0.5 align-middle vn-cursor-blink" aria-hidden="true"></span>
                    )}
                  </p>
                </div>

                {/* Progress dots + continue hint */}
                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {beats.map((_, bIdx) => (
                      <span
                        key={bIdx}
                        className={`h-1.5 rounded-[1px] ${
                          bIdx === beatIndex
                            ? 'w-5 bg-[#00995d]'
                            : bIdx < beatIndex
                            ? 'w-2 bg-[#7ab89c]'
                            : 'w-2 bg-slate-200'
                        }`}
                      ></span>
                    ))}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#007c4b]">
                    {isTyping ? 'Kattintson: teljes szöveg ▸' : (isLastBeat ? 'Kész! ▾' : 'Következő ▸')}
                  </span>
                </div>
              </div>

              {/* Action Box on final beat */}
              {isLastBeat && (
                <div className="bg-amber-50 border-2 border-amber-400 rounded-[2px] p-2.5 sm:p-3 space-y-2">
                  <div className="text-[10px] font-black uppercase tracking-wide text-amber-950 flex items-center justify-between gap-2">
                    <span><i className="fa-solid fa-hand-pointer mr-1"></i>Ezt a gombot keresse most:</span>
                    <span className="text-[9.5px] font-mono text-amber-800 font-bold">Lépés célja</span>
                  </div>
                  {previews.length > 0 && (
                    <div className="bg-white border border-amber-200 rounded-[2px] py-2 px-2 flex flex-wrap items-center justify-center gap-2">
                      {previews.map((btn, idx) => renderBtnPreview(btn, idx))}
                    </div>
                  )}
                  <div className="md:hidden text-[11px] text-slate-800 leading-snug bg-white/80 border border-amber-200 rounded-[2px] px-2 py-1.5">
                    <strong className="text-amber-900 mr-1"><i className="fa-solid fa-mobile-screen-button mr-1"></i>Mobilon:</strong>
                    {step.whereMobile}
                  </div>
                  <div className="hidden md:block text-[11px] text-slate-800 leading-snug bg-white/80 border border-amber-200 rounded-[2px] px-2 py-1.5">
                    <strong className="text-amber-900 mr-1"><i className="fa-solid fa-desktop mr-1"></i>Gépen:</strong>
                    {step.whereDesktop}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* NAVIGATION FOOTER */}
        <div className="px-3 sm:px-4 py-2.5 bg-white border-t border-slate-300 flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            disabled={beatIndex === 0}
            className="bg-white hover:bg-slate-100 disabled:bg-slate-100 disabled:text-slate-400 text-slate-800 border border-slate-300 font-bold text-[11px] sm:text-xs py-2 px-3 rounded-[2px] shrink-0"
          >
            ← Előző
          </button>

          <span className="hidden sm:inline text-[10.5px] font-semibold text-slate-500 text-center truncate">
            {step.phase === 'playing'
              ? 'Az idő áll, amíg Dr. Pecséthy beszél.'
              : step.phase === 'setup'
              ? 'Még a hivatalválasztás előtt is fogjuk a kezét!'
              : 'A végén automatikusan a megfelelő feladathoz görgetünk.'}
          </span>

          <button
            type="button"
            onClick={handleAdvance}
            data-tutorial-vn-next="true"
            className="bg-[#00995d] hover:bg-[#007c4b] text-white border border-[#00643d] font-extrabold text-[11px] sm:text-xs py-2 px-4 rounded-[2px] flex items-center gap-1.5 shrink-0 a11y-invert"
          >
            <span>
              {isTyping
                ? 'Teljes szöveg ▸'
                : !isLastBeat
                ? `Tovább (${beatIndex + 1}/${beats.length}) ▸`
                : (step.ctaLabel || 'Értem, kipróbálom! →')}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
});
