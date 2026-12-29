import { memo } from 'react';
import { CHAPTER_3_STORY_ACTS } from '../data/storyCampaign';
import { BureaucratAvatar } from './BureaucratAvatar';

export const StoryMilestoneModal = memo(({ milestone, onClose }) => {
  if (!milestone) return null;
  const currentIdx = CHAPTER_3_STORY_ACTS.findIndex((a) => a.id === milestone.id);
  const nextAct = milestone.nextAct || (currentIdx >= 0 ? CHAPTER_3_STORY_ACTS[currentIdx + 1] : null);

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-story-milestone-modal="true"
      data-story-milestone-act={milestone.id}
      onClick={onClose}
      className="fixed inset-0 z-[74] bg-slate-900/80 flex items-center justify-center p-2.5 sm:p-4 animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-panel w-full max-w-lg max-h-[92dvh] flex flex-col bg-white border-2 border-emerald-700 border-t-4 border-t-amber-500 rounded-[2px] shadow-2xl overflow-hidden text-slate-800"
      >
        {/* Fejléc */}
        <div className="bg-emerald-800 text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
          <div className="min-w-0">
            <div className="text-[9.5px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-100">
              Történet mód • {milestone.tag} teljesítve
            </div>
            <div className="text-xs sm:text-sm font-black text-amber-300 truncate">
              {milestone.title}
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

        {/* Tartalom */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-[#f7f8fa] space-y-3.5 scrollbar-thin">
          <div className="flex flex-wrap items-start justify-between gap-2.5 border-b border-slate-300 pb-3">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="shrink-0">
                <BureaucratAvatar mood="celebrate" size="sm" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Minisztériumi üzenet:
                </div>
                <div className="text-xs font-extrabold text-slate-900 mt-0.5 leading-snug">
                  {milestone.sender}
                </div>
              </div>
            </div>
            <span className="inline-block px-2 py-0.5 border-2 border-emerald-700 bg-emerald-50 text-emerald-900 font-mono font-black text-[10px] uppercase tracking-wider rounded-[2px] -rotate-2 shrink-0">
              {milestone.stampText}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
            {milestone.headline}
          </h3>

          <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 space-y-2 text-xs text-slate-700 leading-relaxed">
            {(milestone.paragraphs || []).map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {milestone.rewardLabel && (
            <div className="bg-emerald-50 border border-emerald-300 border-l-4 border-l-emerald-600 rounded-[2px] px-3 py-2 flex items-center gap-2 text-xs text-emerald-950 font-bold">
              <i className="fa-solid fa-gift text-emerald-700 shrink-0"></i>
              <span>{milestone.rewardLabel}</span>
            </div>
          )}

          {/* 4 felvonás jelző */}
          <div className="bg-white border border-slate-200 rounded-[2px] p-2.5 space-y-1.5">
            <div className="grid grid-cols-4 gap-1">
              {CHAPTER_3_STORY_ACTS.map((act, idx) => {
                const done = currentIdx >= idx;
                const next = nextAct && act.id === nextAct.id;
                return (
                  <div
                    key={act.id}
                    className={`h-2 rounded-[1px] ${
                      done ? 'bg-emerald-500' : next ? 'bg-mo-blue' : 'bg-slate-200'
                    }`}
                    title={`${act.tag}: ${act.title}`}
                  ></div>
                );
              })}
            </div>
            {nextAct && (
              <div className="text-[11px] text-slate-600 leading-snug">
                <strong className="text-mo-blue">Következő felvonás ({nextAct.tag}):</strong>{' '}
                {nextAct.title} — {nextAct.goalSummary}
              </div>
            )}
          </div>
        </div>

        {/* Lábléc */}
        <div className="px-4 py-2.5 bg-white border-t border-slate-300 flex justify-end shrink-0">
          <button
            type="button"
            data-story-milestone-close="true"
            onClick={onClose}
            className="h-9 px-4 rounded-[2px] bg-mo-blue hover:bg-mo-blue-dark text-white font-extrabold text-xs shadow-sm inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Tovább a napzáráshoz →</span>
          </button>
        </div>
      </div>
    </div>
  );
});
