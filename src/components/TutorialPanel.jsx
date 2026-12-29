import React, { memo, useEffect, useMemo, useRef, useState } from 'react';
import { STORY_TUTORIAL_GRADUATION_QUOTE } from '../data/storyCampaign';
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
  onOpenAchievements,
  onStartChallenges,
  onOpenProfile,
  storySessionActive = false,
  onStoryContinue,
  onReturnToStoryHub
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
                  „{storySessionActive ? STORY_TUTORIAL_GRADUATION_QUOTE : TUTORIAL_GRADUATION_QUOTE}”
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
              {onOpenProfile && (
                <button
                  type="button"
                  onClick={onOpenProfile}
                  className="w-full sm:w-auto text-center bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-[11px] px-2.5 py-1 rounded-[2px]"
                >
                  Díszterem →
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
              {storySessionActive ? (
                <>
                  {onStoryContinue && (
                    <button
                      type="button"
                      data-tutorial-story-next="true"
                      onClick={onStoryContinue}
                      className="w-full sm:w-auto justify-center bg-[#00995d] hover:bg-[#007c4b] text-white border border-[#00643d] font-extrabold text-xs px-4 py-2.5 sm:py-2 rounded-[2px] flex items-center gap-1.5 a11y-invert"
                    >
                      <i className="fa-solid fa-stamp"></i>
                      <span>Tovább a 2. fejezetre: Ügyintézői Szolgálat →</span>
                    </button>
                  )}
                  {onReturnToStoryHub && (
                    <button
                      type="button"
                      onClick={onReturnToStoryHub}
                      className="w-full sm:w-auto justify-center bg-white hover:bg-[#edf5f0] text-[#007c4b] border border-[#00995d] font-bold text-xs px-3.5 py-2.5 sm:py-2 rounded-[2px] flex items-center gap-1.5"
                    >
                      <i className="fa-solid fa-route"></i>
                      <span>Vissza a Történet módba</span>
                    </button>
                  )}
                </>
              ) : (
                <>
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
                  {onStartChallenges && (
                    <button
                      type="button"
                      onClick={onStartChallenges}
                      className="w-full sm:w-auto justify-center bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-400 font-bold text-xs px-3.5 py-2.5 sm:py-2 rounded-[2px] flex items-center gap-1.5"
                    >
                      <i className="fa-solid fa-trophy text-amber-600"></i>
                      <span>Küldetések kipróbálása</span>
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
                </>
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

  const shiftBadge = step.phase === 'setup'
    ? 'Hivatalválasztás'
    : `${day}/2. műszak`;

  const footerNote = step.phase === 'playing'
    ? 'Az idő áll, amíg Dr. Pecséthy beszél.'
    : (step.phase === 'endOfDay' && step.scrollTarget)
    ? 'Bezáráskor a megfelelő feladathoz görgetünk.'
    : null;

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
      <div className="modal-panel bg-white rounded-[2px] border-2 border-[#00995d] w-full max-w-2xl max-h-[96dvh] flex flex-col overflow-hidden text-slate-800 shadow-2xl">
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
            {/* MOBILE FULL ANIMATED PORTRAIT STAGE */}
            <div className="flex sm:hidden flex-col items-center">
              <BureaucratAvatar mood={activeMood} isSpeaking={isTyping} size="mobileStage" />
              <div className="w-full max-w-[220px] mt-1.5 bg-[#1e2926] text-white border border-[#006d42] rounded-[2px] px-2.5 py-1 text-center">
                <div className="text-[11px] font-black tracking-wide leading-tight">{TUTORIAL_CHARACTER.name}</div>
                <div className="text-[8.5px] font-mono uppercase text-emerald-300 mt-0.5">{TUTORIAL_CHARACTER.role}</div>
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
                className="flex-1 bg-white border-2 border-[#00995d] rounded-[2px] p-3 sm:p-4 cursor-pointer flex flex-col justify-between min-h-[124px] sm:min-h-[168px] hover:border-[#006d42]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-1.5 mb-2 border-b border-slate-200">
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

          {footerNote && (
            <span className="hidden sm:inline text-[10.5px] font-semibold text-slate-500 text-center truncate">
              {footerNote}
            </span>
          )}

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

const findVisibleTutorialSpotlight = () => {
  if (typeof document === 'undefined' || typeof window === 'undefined') return null;
  const candidates = Array.from(document.querySelectorAll('.tutorial-spotlight'));
  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) continue;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue;
    return el;
  }
  return null;
};

export const TutorialInactivityOverlay = memo(({
  isOpen,
  step,
  speed,
  serverOffline,
  onDismiss,
  onOpenBriefing
}) => {
  const [targetRect, setTargetRect] = useState(null);

  useEffect(() => {
    if (!isOpen || !step) {
      setTargetRect(null);
      return;
    }

    let rafId = null;
    let scrolledOnce = false;

    const measure = () => {
      const el = findVisibleTutorialSpotlight();
      if (!el) {
        setTargetRect(null);
        return;
      }
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 640;
      if (!scrolledOnce && (rect.top < 12 || rect.bottom > vh - 12)) {
        scrolledOnce = true;
        try {
          el.scrollIntoView({ behavior: 'auto', block: 'center' });
        } catch (_) {}
        rafId = requestAnimationFrame(() => {
          const el2 = findVisibleTutorialSpotlight();
          if (!el2) {
            setTargetRect(null);
            return;
          }
          const r2 = el2.getBoundingClientRect();
          setTargetRect({
            top: r2.top,
            left: r2.left,
            bottom: r2.bottom,
            right: r2.right,
            width: r2.width,
            height: r2.height
          });
        });
        return;
      }
      setTargetRect({
        top: rect.top,
        left: rect.left,
        bottom: rect.bottom,
        right: rect.right,
        width: rect.width,
        height: rect.height
      });
    };

    measure();
    const timer = setTimeout(measure, 120);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      clearTimeout(timer);
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [isOpen, step?.id]);

  if (!isOpen || !step) return null;

  const vw = typeof window !== 'undefined' ? (window.innerWidth || 360) : 1280;
  const vh = typeof window !== 'undefined' ? (window.innerHeight || 640) : 720;

  let reminderTaskText = step.shortTask || step.task || 'Folytassa a kijelölt művelettel.';
  if ((step.id === 'day1_wrapping_up' || step.id === 'day2_wrapping_up') && speed !== 60) {
    reminderTaskText = 'Állítsa vissza az órát a „⏩ 60×” gombra kattintva!';
  } else if (step.id === 'server_outage' && serverOffline) {
    reminderTaskText = 'Kattintson a villogó piros „Szerver hiba!” gombra!';
  }

  let cardAlignClass = 'items-center';
  if (targetRect) {
    const overlapsMiddle = targetRect.top < vh * 0.65 && targetRect.bottom > vh * 0.35;
    if (overlapsMiddle) {
      const targetCenterY = targetRect.top + targetRect.height / 2;
      cardAlignClass = targetCenterY < vh / 2 ? 'items-end pb-6' : 'items-start pt-6';
    }
  }

  let tagStyle = null;
  let tagAbove = false;
  if (targetRect) {
    const tagLeft = Math.max(12, Math.min(vw - 180, targetRect.left + targetRect.width / 2 - 84));
    const roomBelow = vh - targetRect.bottom;
    if (roomBelow >= 44) {
      tagStyle = { left: tagLeft, top: Math.min(vh - 36, targetRect.bottom + 12) };
      tagAbove = false;
    } else {
      tagStyle = { left: tagLeft, top: Math.max(8, targetRect.top - 36) };
      tagAbove = true;
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Oktatói emlékeztető"
      className="fixed inset-0 z-[71]"
    >
      {/* Háttér elsötétítés + célzott spotlight kivágás */}
      {targetRect ? (
        <>
          <div
            onClick={onDismiss}
            className="fixed inset-0 bg-transparent cursor-pointer"
            aria-hidden="true"
          />
          <div
            data-tutorial-spotlight-cutout="true"
            className="fixed pointer-events-none border-[3px] border-amber-400 rounded-[4px]"
            style={{
              left: Math.max(0, targetRect.left - 6),
              top: Math.max(0, targetRect.top - 6),
              width: targetRect.width + 12,
              height: targetRect.height + 12,
              boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.78)'
            }}
            aria-hidden="true"
          />
          {tagStyle && (
            <div
              className="fixed pointer-events-none bg-amber-400 text-slate-950 border border-amber-600 font-black text-[11px] px-2.5 py-1 rounded-[2px] shadow-lg whitespace-nowrap"
              style={tagStyle}
              aria-hidden="true"
            >
              {tagAbove ? '👇 Itt található a gomb!' : '👆 Itt található a gomb!'}
            </div>
          )}
        </>
      ) : (
        <div
          onClick={onDismiss}
          className="fixed inset-0 bg-slate-900/80 cursor-pointer"
          aria-hidden="true"
        />
      )}

      {/* Emlékeztető kártya */}
      <div className={`fixed inset-0 pointer-events-none flex justify-center p-3 ${cardAlignClass}`}>
        <div
          data-tutorial-inactivity-reminder="true"
          className="pointer-events-auto modal-panel bg-white border-2 border-[#00995d] border-t-4 rounded-[2px] shadow-2xl max-w-md w-full overflow-hidden text-slate-800"
        >
          <div className="bg-[#00995d] text-white px-3.5 py-2 flex items-center justify-between gap-2 border-b border-[#006d42]">
            <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider min-w-0">
              <i className="fa-solid fa-lightbulb text-amber-300 shrink-0"></i>
              <span className="truncate">Oktatási Központ • Emlékeztető</span>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Emlékeztető bezárása"
              className="w-6 h-6 rounded-[2px] border border-white/40 bg-black/15 hover:bg-black/30 text-white flex items-center justify-center shrink-0"
            >
              <i className="fa-solid fa-xmark text-xs"></i>
            </button>
          </div>

          <div className="p-3.5 space-y-2.5 bg-[#f4f8f5]">
            <div className="flex items-start gap-2.5">
              <BureaucratAvatar mood="explaining" size="sm" />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-xs sm:text-sm font-black text-slate-900 leading-tight">
                  Elakadt? Mutatom, merre keresse!
                </div>
                <p className="text-[11.5px] sm:text-xs font-semibold text-slate-700 leading-snug">
                  {reminderTaskText}
                </p>
              </div>
            </div>

            {(step.whereMobile || step.whereDesktop) && (
              <div className="bg-white border border-[#b5cbbd] border-l-4 border-l-amber-500 rounded-[2px] px-2.5 py-2 text-[11px] text-slate-700 leading-snug">
                <div className="md:hidden">
                  <strong className="text-slate-900">Hol találja: </strong>
                  {step.whereMobile || step.whereDesktop}
                </div>
                <div className="hidden md:block">
                  <strong className="text-slate-900">Hol találja: </strong>
                  {step.whereDesktop || step.whereMobile}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2 pt-0.5">
              <button
                type="button"
                data-tutorial-inactivity-dismiss="true"
                onClick={onDismiss}
                className="flex-1 bg-[#00995d] hover:bg-[#007c4b] text-white border border-[#00643d] font-extrabold text-xs py-2 px-3 rounded-[2px] a11y-invert"
              >
                Értem, megvan! →
              </button>
              {onOpenBriefing && (
                <button
                  type="button"
                  onClick={() => {
                    onDismiss?.();
                    onOpenBriefing();
                  }}
                  className="bg-white hover:bg-[#edf5f0] text-[#007c4b] border border-[#00995d] font-bold text-xs py-2 px-3 rounded-[2px] whitespace-nowrap"
                >
                  Dr. Pecséthy magyarázata
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
