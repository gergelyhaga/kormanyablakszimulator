import { memo } from 'react';
import { AltCoatOfArmsIcon } from './BrandIcons';
import { BureaucratAvatar } from './BureaucratAvatar';
import { STORY_TRANSITIONS } from '../data/storyCampaign';

export const StoryTransitionModal = memo(({
  chapterId,
  homeOfficeName = '',
  nextChallenge = null,
  onClose,
  onStartNextChapter,
  onReplayCutscene,
  onOpenDiploma,
  onOpenNextChallenge,
  onReturnToStoryHub,
  onExitToMenu
}) => {
  if (!chapterId) return null;
  const doc = STORY_TRANSITIONS[chapterId];
  if (!doc) return null;
  const showPecsetyAvatar = chapterId === 'chapter_1' || chapterId === 'chapter_2';

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-story-transition-modal="true"
      data-story-transition-chapter={chapterId}
      onClick={onClose}
      className="fixed inset-0 z-[72] bg-slate-900/80 flex items-center justify-center p-2.5 sm:p-4 animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`modal-panel w-full max-w-xl max-h-[92dvh] flex flex-col bg-white border-2 border-slate-500 border-t-4 ${doc.accentBar} rounded-[2px] shadow-2xl overflow-hidden text-slate-800`}
      >
        {/* Hivatalos fejléc */}
        <div className={`${doc.headerBg} text-white px-3.5 sm:px-5 py-3 flex items-center justify-between gap-2.5 shrink-0`}>
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-[2px] bg-white/95 border border-white/40 flex items-center justify-center shrink-0">
              <AltCoatOfArmsIcon className="w-5 h-7" />
            </div>
            <div className="min-w-0">
              <div className="text-[9.5px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-white/80 truncate">
                {doc.docType}
              </div>
              <div className="text-[11px] font-mono font-extrabold text-amber-300 truncate">
                Iktatószám: {doc.registryCode}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Bezárás"
            className="w-7 h-7 rounded-[2px] border border-white/30 hover:bg-black/20 flex items-center justify-center text-white shrink-0"
          >
            <i className="fa-solid fa-xmark text-xs"></i>
          </button>
        </div>

        {/* Okirat törzsszöveg */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#f7f8fa] space-y-4 scrollbar-thin">
          <div className="flex flex-wrap items-start justify-between gap-2.5 border-b border-slate-300 pb-3">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              {showPecsetyAvatar && (
                <div className="shrink-0" data-transition-pecsety-avatar="true">
                  <BureaucratAvatar mood="celebrate" size="sm" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Feladó / Kiállító:
                </div>
                <div className="text-xs font-extrabold text-slate-900 mt-0.5 leading-snug">
                  {doc.sender}
                </div>
                {homeOfficeName && (
                  <div className="text-[10.5px] font-semibold text-slate-500 mt-0.5 truncate">
                    Kirendeltség: <span className="text-slate-700">{homeOfficeName}</span>
                  </div>
                )}
              </div>
            </div>
            <span className={`inline-block px-2.5 py-1 border-2 font-mono font-black text-[10px] uppercase tracking-wider rounded-[2px] -rotate-2 shrink-0 ${doc.stampColor}`}>
              {doc.stampText}
            </span>
          </div>

          <h3 className="text-base sm:text-xl font-black text-slate-900 leading-snug tracking-tight">
            {doc.headline}
          </h3>

          <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 sm:p-4 space-y-2.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
            {doc.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Feloldott bónusz sáv */}
          <div className="bg-emerald-50 border border-emerald-300 border-l-4 border-l-emerald-600 rounded-[2px] px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-emerald-950">
            <i className="fa-solid fa-gift text-emerald-700 mt-0.5 shrink-0"></i>
            <span className="font-bold leading-snug">{doc.bonusUnlockedText}</span>
          </div>

          {/* Extra gyors gombok (animáció újranézése, oklevél, következő bevetés) */}
          <div className="flex flex-wrap gap-2">
            {onReplayCutscene && (
              <button
                type="button"
                data-story-replay-cutscene="true"
                onClick={() => onReplayCutscene(chapterId)}
                className="h-9 px-3 rounded-[2px] bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <i className="fa-solid fa-film text-amber-300 text-[11px]"></i>
                <span>Animáció újranézése</span>
              </button>
            )}
            {chapterId === 'chapter_2' && onOpenDiploma && (
              <button
                type="button"
                onClick={onOpenDiploma}
                className="h-9 px-3 rounded-[2px] bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-400 font-bold text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <i className="fa-solid fa-scroll text-[11px]"></i>
                <span>Oklevél megtekintése</span>
              </button>
            )}
            {chapterId === 'chapter_4' && nextChallenge && onOpenNextChallenge && (
              <button
                type="button"
                onClick={() => onOpenNextChallenge(nextChallenge.id)}
                className="h-9 px-3 rounded-[2px] bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-400 font-bold text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <i className={`fa-solid ${nextChallenge.icon || 'fa-trophy'} text-amber-600 text-[11px]`}></i>
                <span>Következő bevetés: {nextChallenge.title}</span>
              </button>
            )}
          </div>
        </div>

        {/* Lábléc */}
        <div className="px-3.5 sm:px-5 py-3 bg-white border-t border-slate-300 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            data-story-transition-close="true"
            onClick={doc.nextMode ? (onReturnToStoryHub || onClose) : (onReturnToStoryHub || onExitToMenu || onClose)}
            className="h-9 px-3.5 rounded-[2px] bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 font-bold text-xs inline-flex items-center justify-center whitespace-nowrap"
          >
            {onReturnToStoryHub ? 'Fejezet-áttekintő' : (doc.nextMode ? 'Bezárás' : 'Bezárás')}
          </button>

          {doc.nextMode ? (
            <button
              type="button"
              data-story-next-chapter="true"
              onClick={() => onStartNextChapter?.(doc.nextMode)}
              className="h-9 px-4 rounded-[2px] bg-mo-blue hover:bg-mo-blue-dark text-white font-extrabold text-xs shadow-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <span>{doc.nextCtaLabel}</span>
            </button>
          ) : (
            <button
              type="button"
              data-story-next-chapter="true"
              onClick={onReturnToStoryHub || onExitToMenu || onClose}
              className="h-9 px-4 rounded-[2px] bg-mo-blue hover:bg-mo-blue-dark text-white font-extrabold text-xs shadow-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <i className="fa-solid fa-route text-[11px]"></i>
              <span>{doc.nextCtaLabel}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
});
