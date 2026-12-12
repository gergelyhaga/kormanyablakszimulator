import React, { memo, useEffect, useState } from 'react';
import { OktatasiBagolyIcon } from './BrandIcons';

export const renderTutorialFormattedText = (text) => {
  if (typeof text !== 'string' || !text.includes('<strong>')) return text;
  return text.split(/(<strong>[\s\S]*?<\/strong>)/g).map((part, idx) => {
    const m = part.match(/^<strong>([\s\S]*?)<\/strong>$/);
    return m ? <strong key={idx} className="font-extrabold text-slate-900">{m[1]}</strong> : part;
  });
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

  const progressPct = isGraduation
    ? 100
    : Math.min(100, Math.round(((step?.lessonNum || 1) / (step?.totalLessons || 11)) * 100));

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

  return (
    <div className="shrink-0 z-10 shadow-md border-b-2 border-[#00995d] bg-[#d6e4dc] select-none">
      {/* 1. FEHÉR OKTATÁSI FEJLÉCSÁV + BAGOLY JELKÉP */}
      <div className="bg-white px-2.5 sm:px-4 py-1 sm:py-2 border-b border-[#c5d7cd] flex flex-nowrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <OktatasiBagolyIcon className="w-7 h-7 sm:w-11 sm:h-11 shrink-0" />
          <div className="min-w-0">
            <div className="text-[11px] sm:text-sm font-black tracking-tight text-slate-900 uppercase leading-none truncate">
              OKTATÁSI KÖZPONT
            </div>
            <div className="hidden sm:block text-[10px] font-bold tracking-wider text-[#007c4b] uppercase mt-0.5 truncate">
              Hivatalvezetői Képző • Interaktív Gyakorlati Modulfelület
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="bg-[#00995d] text-white text-[10px] sm:text-[11px] font-extrabold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-sm uppercase tracking-wide shadow-sm whitespace-nowrap a11y-invert">
            {isGraduation ? (
              '✓ Záróvizsga Teljesítve'
            ) : (
              <>
                <span className="sm:hidden">{step?.lessonNum || 1}/{step?.totalLessons || 11} • {day}. nap</span>
                <span className="hidden sm:inline">{`${step?.lessonNum || 1} / ${step?.totalLessons || 11}. Lépés • ${day}/2. Műszak`}</span>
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
          <div className="w-full max-w-md bg-[#006d42] h-1 sm:h-1.5 rounded-full overflow-hidden a11y-progress-track">
            <div
              className="h-full bg-white rounded-full a11y-progress-fill"
              style={{ width: `${progressPct}%` }}
            ></div>
          </div>
        </div>
        {!isGraduation && (
          <div className="flex items-center gap-1.5 shrink-0">
            {onOpenGuide && step?.lessonNum === 1 && (
              <button
                type="button"
                onClick={onOpenGuide}
                className="bg-white/15 hover:bg-white/25 text-white border border-white/40 font-bold text-[10px] sm:text-[11px] px-2 py-0.5 sm:py-1 rounded-sm flex items-center gap-1"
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
                className="bg-[#007c4b] hover:bg-[#00643d] text-white border border-white/40 font-extrabold text-[10px] sm:text-[11px] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-sm flex items-center gap-1 uppercase tracking-wider"
              >
                <span>{collapsed ? 'KINYIT' : 'BECSUK'}</span>
                <i className={`fa-solid ${collapsed ? 'fa-chevron-down' : 'fa-chevron-up'}`}></i>
              </button>
            )}
          </div>
        )}
      </div>

      {/* 3. ZSÁLYAZÖLD TEST ÉS FEHÉR AKCIÓKÁRTYÁK */}
      {isGraduation ? (
        <div className="p-2.5 sm:p-4 space-y-2.5 sm:space-y-3">
          <div className="bg-white border border-[#b5cbbd] border-l-4 border-l-[#00995d] rounded-sm shadow-sm p-3 sm:p-4 space-y-2.5 sm:space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-xs sm:text-base font-black text-slate-900">
                  Gratulálunk! Az Oktatási Központ minden gyakorlati feladatát sikeresen teljesítette!
                </div>
                <p className="text-[11px] sm:text-xs text-slate-700 mt-0.5 leading-relaxed">
                  Mindkét gyakorlati műszakot lezárta, kipróbálta a vezérlést, a nap végi beruházásokat és a kritikus vészhelyzetek elhárítását. Készen áll a <strong>Hivatalvezetői Karrier</strong> elindítására!
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1 sm:gap-1.5 text-[10px] sm:text-[11px] font-bold">
              {[
                'Napló & Menü',
                'Szünet & 15× Lassított tempó',
                'Presszókávé (+40%)',
                'Hiánypótlás',
                '60× Fő tempó',
                'Ügykör-engedély',
                'Ablak Szakvizsga',
                'Háttérszolgálat (Őr/IT)',
                'KEK KH Szerver & E-Időpont'
              ].map((skill, idx) => (
                <span key={idx} className="bg-[#edf5f0] border border-[#00995d]/40 text-[#006d42] px-1.5 sm:px-2 py-0.5 rounded-sm">
                  ✓ {skill}
                </span>
              ))}
            </div>
            <div className="bg-amber-50 border border-amber-400 rounded-sm px-2.5 sm:px-3 py-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] sm:text-xs">
              <div className="flex items-center gap-2 font-extrabold text-amber-950">
                <i className="fa-solid fa-trophy text-amber-600"></i>
                <span>Új hivatali kitüntetés feloldva: <strong>Okleveles Hivatalvezető</strong></span>
              </div>
              {onOpenAchievements && (
                <button
                  type="button"
                  onClick={onOpenAchievements}
                  className="w-full sm:w-auto text-center bg-white hover:bg-amber-100 text-amber-950 border border-amber-400 font-bold text-[11px] px-2.5 py-1 rounded-sm"
                >
                  Kitüntetések ({10}) →
                </button>
              )}
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 pt-1">
              {onOpenDiploma && (
                <button
                  type="button"
                  onClick={onOpenDiploma}
                  className="w-full sm:w-auto justify-center bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs px-4 py-2.5 sm:py-2 rounded-sm shadow-sm flex items-center gap-1.5 a11y-invert"
                >
                  <i className="fa-solid fa-scroll"></i>
                  <span>Hivatalvezetői Oklevél megtekintése</span>
                </button>
              )}
              {onStartCareer && (
                <button
                  type="button"
                  onClick={onStartCareer}
                  className="w-full sm:w-auto justify-center bg-[#00995d] hover:bg-[#007c4b] text-white font-extrabold text-xs px-4 py-2.5 sm:py-2 rounded-sm shadow-sm flex items-center gap-1.5 a11y-invert"
                >
                  <i className="fa-solid fa-briefcase"></i>
                  <span>Indulhat a Hivatalvezetői Karrier! →</span>
                </button>
              )}
              {onFinishTutorial && (
                <button
                  type="button"
                  onClick={onFinishTutorial}
                  className="w-full sm:w-auto justify-center bg-white hover:bg-[#edf5f0] text-[#007c4b] border border-[#00995d] font-bold text-xs px-3.5 py-2.5 sm:py-2 rounded-sm flex items-center gap-1.5"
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
                className="bg-white hover:bg-[#edf5f0] text-[#007c4b] border border-[#00995d] font-extrabold text-[10px] px-2 py-0.5 rounded-sm flex items-center gap-1 shrink-0"
              >
                <i className="fa-solid fa-circle-question"></i>
                <span className="hidden sm:inline">Magyarázat</span>
              </button>
            )}
            <span className={`text-[10px] font-extrabold shrink-0 ${alertWaitTone ? 'text-red-700' : 'hidden sm:inline text-[#006d42] whitespace-nowrap'}`}>
              {dynamicWaitLabel}
            </span>
          </div>
        </div>
      ) : (
        <div className="p-2 sm:p-3 space-y-1.5 sm:space-y-2">
          <div className="bg-white border border-[#b5cbbd] border-l-4 border-l-[#00995d] rounded-sm shadow-sm p-2 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start gap-2 sm:gap-2.5 min-w-0 flex-1">
              <i className="fa-solid fa-bullseye text-[#00995d] text-xs sm:text-base mt-0.5 shrink-0"></i>
              <div className="min-w-0">
                <div className="text-[11px] sm:text-sm font-extrabold text-slate-900 leading-snug">
                  {step?.shortTask || step?.task}
                </div>
                {step?.detail && (
                  <div className={`${mobileDetailOpen ? 'block' : 'hidden sm:block'} text-[11px] sm:text-xs text-slate-700 leading-snug mt-1`}>
                    {renderTutorialFormattedText(step.detail)}
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
              <span
                className={`text-[10px] sm:text-[11px] font-extrabold px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-sm border flex items-center gap-1.5 whitespace-normal leading-tight ${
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
                  className="bg-white hover:bg-[#edf5f0] text-[#007c4b] border border-[#00995d] text-[10px] sm:text-[11px] font-extrabold px-2.5 py-1 sm:py-1.5 rounded-sm flex items-center gap-1 shadow-sm"
                >
                  <i className="fa-solid fa-circle-question text-[10px]"></i>
                  <span>Magyarázat / Hol van?</span>
                </button>
              )}
              {mobileNeedsDesksTab && onJumpToDesksTab && (
                <button
                  type="button"
                  onClick={onJumpToDesksTab}
                  className="md:hidden bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-[10px] px-2.5 py-1 rounded-sm shadow-sm flex items-center gap-1 animate-pulse"
                >
                  <span>Ugrás az Ablakok fülre →</span>
                </button>
              )}
              {step?.detail && (
                <button
                  type="button"
                  onClick={() => setMobileDetailOpen(prev => !prev)}
                  className="sm:hidden bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 text-[10px] font-extrabold px-2 py-1 rounded-sm flex items-center gap-1"
                >
                  <i className={`fa-solid ${mobileDetailOpen ? 'fa-chevron-up' : 'fa-circle-info'} text-[9px] text-[#007c4b]`}></i>
                  <span>{mobileDetailOpen ? 'Kevesebb' : 'Tipp'}</span>
                </button>
              )}
              {step?.scrollTarget && onScrollToTarget && (
                <button
                  type="button"
                  onClick={() => onScrollToTarget(step.scrollTarget)}
                  className="w-full sm:w-auto text-center bg-[#00995d] hover:bg-[#007c4b] text-white text-[11px] font-extrabold px-3 py-1.5 rounded-sm shadow-sm whitespace-nowrap a11y-invert"
                >
                  {step.scrollLabel || 'Ugrás a feladathoz ↓'}
                </button>
              )}
            </div>
          </div>

          {eodChecklist && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-2">
              {eodChecklist.map((item, idx) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => item.scrollTarget && onScrollToTarget?.(item.scrollTarget)}
                  className={`text-left cursor-pointer hover:bg-[#edf5f0] px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-sm border text-[10px] sm:text-[11px] font-bold flex items-center justify-between gap-2 ${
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
  if (!isOpen || !step) return null;
  const progressPct = Math.min(100, Math.round(((step.lessonNum || 1) / (step.totalLessons || 11)) * 100));
  const previews = Array.isArray(step.buttonPreviews) ? step.buttonPreviews : [];

  const getPreviewClass = (variant) => {
    switch (variant) {
      case 'bell':
        return 'bg-white text-mo-blue border-2 border-mo-blue/50';
      case 'blue':
        return 'bg-mo-blue text-white border border-mo-blue-dark a11y-invert';
      case 'pause':
        return 'bg-white text-slate-800 border-2 border-slate-400';
      case 'cyan':
        return 'bg-mo-cyan text-white border border-sky-600 a11y-invert';
      case 'coffee':
        return 'bg-amber-600 text-white border border-amber-800 a11y-invert';
      case 'sky':
        return 'bg-sky-600 text-white border border-sky-800 a11y-invert';
      case 'emerald':
        return 'bg-emerald-600 text-white border border-emerald-800 a11y-invert';
      case 'redPulse':
        return 'bg-red-600 text-white border-2 border-red-800 animate-pulse a11y-invert';
      case 'redOutline':
        return 'bg-white text-red-700 border-2 border-red-400';
      default:
        return 'bg-mo-blue text-white border border-mo-blue-dark a11y-invert';
    }
  };

  const renderBtnPreview = (btn, idx) => (
    <React.Fragment key={idx}>
      {idx > 0 && (
        <span className="text-[11px] font-black uppercase text-amber-800 px-1">vagy</span>
      )}
      <span
        aria-hidden="true"
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold shadow-sm tutorial-spotlight pointer-events-none select-none ${getPreviewClass(btn.variant)}`}
      >
        {btn.icon && <i className={`fa-solid ${btn.icon}`}></i>}
        <span>{btn.label}</span>
      </span>
    </React.Fragment>
  );

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="tutorial-briefing-title" className="fixed inset-0 bg-slate-950/80 z-[72] flex items-center justify-center p-2 sm:p-4 animate-fade-in">
      <div className="modal-panel bg-white rounded-2xl border-2 border-[#00995d] w-full max-w-lg max-h-[94dvh] flex flex-col overflow-hidden shadow-2xl text-slate-800">
        <div className="bg-[#00995d] text-white px-3.5 sm:px-5 py-3 flex items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="bg-white rounded-full p-0.5 shrink-0 shadow-sm">
              <OktatasiBagolyIcon className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-black uppercase tracking-wider text-emerald-100 flex items-center gap-1.5">
                <span>OKTATÁSI KÖZPONT • {step.lessonNum || 1}/{step.totalLessons || 11}. LECKE</span>
                <span className="bg-black/20 px-1.5 py-0.5 rounded">{day}/2. műszak</span>
              </div>
              <h3 id="tutorial-briefing-title" className="text-xs sm:text-sm font-black uppercase tracking-tight text-white truncate mt-0.5">
                {step.title}
              </h3>
              <div className="w-40 sm:w-56 bg-[#006d42] h-1.5 rounded-full overflow-hidden mt-1.5 a11y-progress-track">
                <div className="h-full bg-white rounded-full a11y-progress-fill" style={{ width: `${progressPct}%` }}></div>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Oktató ablak bezárása"
            className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/35 text-white flex items-center justify-center shrink-0"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#f4f8f5] p-3.5 sm:p-5 space-y-3 scrollbar-thin">
          {step.welcomeIntro && (
            <div className="bg-emerald-50 border border-[#00995d]/50 rounded-xl p-3 text-xs text-slate-800 leading-relaxed flex items-start gap-2.5">
              <i className="fa-solid fa-graduation-cap text-[#007c4b] text-base mt-0.5 shrink-0"></i>
              <div>
                <div className="font-black text-[#006d42] mb-0.5">Üdvözli az Oktatási Központ!</div>
                <p>{step.welcomeIntro}</p>
              </div>
            </div>
          )}

          <div className="bg-white border border-[#b5cbbd] border-l-4 border-l-[#00995d] rounded-xl p-3 sm:p-3.5 shadow-sm space-y-1">
            <div className="text-[11px] font-black uppercase tracking-wide text-[#007c4b]">
              🎯 Mit gyakorlunk most?
            </div>
            <p className="text-xs sm:text-sm font-extrabold text-slate-900 leading-relaxed">
              {step.task}
            </p>
          </div>

          <div className="bg-white border border-blue-200 border-l-4 border-l-mo-blue rounded-xl p-3 sm:p-3.5 shadow-sm space-y-1.5">
            <div className="text-[11px] font-black uppercase tracking-wide text-mo-blue">
              💡 Miért fontos ez a játékban?
            </div>
            <p className="text-xs text-slate-800 leading-relaxed font-medium whitespace-pre-line">
              {renderTutorialFormattedText(step.why)}
            </p>
            {step.detail && (
              <div className="bg-blue-50/80 border border-blue-200 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-700 leading-snug">
                <strong className="text-mo-blue">Tipp:</strong> {renderTutorialFormattedText(step.detail)}
              </div>
            )}
          </div>

          <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-3 sm:p-3.5 space-y-2.5">
            <div className="text-[11px] font-black uppercase tracking-wide text-amber-900 text-center">
              👆 Ezt a gombot keresse és nyomja meg:
            </div>
            {previews.length > 0 && (
              <div className="bg-white/90 border border-amber-200 rounded-lg py-3 px-2 flex flex-wrap items-center justify-center gap-2.5">
                {previews.map((btn, idx) => renderBtnPreview(btn, idx))}
              </div>
            )}
            <div className="md:hidden bg-white/80 border border-amber-200 rounded-lg px-2.5 py-2 text-xs text-slate-800 leading-snug">
              <span className="font-black text-amber-900 block mb-0.5">
                <i className="fa-solid fa-mobile-screen-button mr-1"></i>Hol találja mobilon:
              </span>
              {step.whereMobile}
            </div>
            <div className="hidden md:block bg-white/80 border border-amber-200 rounded-lg px-2.5 py-2 text-xs text-slate-800 leading-snug">
              <span className="font-black text-amber-900 block mb-0.5">
                <i className="fa-solid fa-desktop mr-1"></i>Hol találja gépen:
              </span>
              {step.whereDesktop}
            </div>
          </div>
        </div>

        <div className="p-3 sm:p-4 bg-white border-t border-slate-200 space-y-1.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-[#00995d] hover:bg-[#007c4b] text-white font-black text-xs sm:text-sm py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 a11y-invert"
          >
            <span>{step.ctaLabel || 'Értem, kipróbálom! →'}</span>
          </button>
          <div className="text-[10px] sm:text-[11px] text-center text-slate-500 font-semibold">
            {step.phase === 'playing'
              ? 'Az idő megállt, amíg olvas — a gomb után rögtön kipróbálhatja!'
              : 'A gombra nyomva automatikusan a megfelelő feladathoz görgetünk!'}
          </div>
        </div>
      </div>
    </div>
  );
});
