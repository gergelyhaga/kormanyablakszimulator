import { memo } from 'react';
import { ACHIEVEMENTS } from '../data/gameplay';

export const AchievementsModal = memo(({ isOpen, unlockedAchievements, onClose, onOpenDiploma, onOpenCareerDiploma }) => {
  if (!isOpen) return null;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-2.5 sm:p-4 z-[60]">
      <div className="modal-panel bg-white border-2 border-slate-600 border-t-4 border-t-mo-blue rounded-sm w-full max-w-2xl max-h-[92dvh] flex flex-col overflow-hidden">
        <div className="px-3.5 py-2.5 bg-mo-blue text-white border-b border-mo-blue-dark flex justify-between items-center gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <i className="fa-solid fa-trophy text-amber-300 text-base shrink-0"></i>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wide truncate">
                Államigazgatási Kitüntetések és Mérföldkövek
              </h3>
              <p className="text-[11px] text-blue-100">
                Megszerezve: <strong className="font-mono">{unlockedAchievements.length} / {ACHIEVEMENTS.length}</strong> elismerés.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-sm border border-blue-300/60 hover:bg-mo-blue-dark flex items-center justify-center text-white shrink-0"
            aria-label="Bezárás"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 bg-mo-bg scrollbar-thin">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {ACHIEVEMENTS.map(ach => {
              const unlocked = unlockedAchievements.includes(ach.id);
              const isHiddenSecret = Boolean(ach.secret && !unlocked);
              return (
                <div
                  key={ach.id}
                  className={`p-2.5 rounded-sm border flex items-start gap-2.5 ${
                    unlocked
                      ? 'bg-mo-amber-bg border-mo-amber-border'
                      : 'bg-white border-mo-border'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-sm flex items-center justify-center shrink-0 border ${
                    unlocked
                      ? 'bg-amber-700 text-white border-amber-900'
                      : 'bg-mo-surface text-slate-400 border-mo-border-strong'
                  }`}>
                    <i className={`fa-solid ${unlocked ? ach.icon : (isHiddenSecret ? 'fa-question' : 'fa-lock')} text-sm`}></i>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1 border-b border-mo-border/70 pb-1">
                      <div className={`text-xs font-bold ${unlocked ? 'text-slate-900' : 'text-slate-600'}`}>
                        {isHiddenSecret ? '????' : ach.title}
                      </div>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-sm border ${
                        unlocked ? 'bg-mo-green-bg text-mo-green-dark border-mo-green-border' : 'bg-mo-surface text-slate-600 border-mo-border'
                      }`}>
                        {unlocked ? '✓ Megszerezve' : 'Zárolt'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-700 mt-1 leading-snug">{isHiddenSecret ? '????' : ach.desc}</p>
                    {ach.id === 'tutorial_graduate' && unlocked && onOpenDiploma && (
                      <button
                        type="button"
                        onClick={onOpenDiploma}
                        className="mt-2 bg-mo-green hover:bg-mo-green-dark text-white border border-mo-green-dark font-bold text-[10px] px-2.5 py-1 rounded-sm flex items-center gap-1 a11y-invert"
                      >
                        <i className="fa-solid fa-scroll"></i>
                        <span>Oklevél megtekintése →</span>
                      </button>
                    )}
                    {ach.id === 'career_finale' && unlocked && onOpenCareerDiploma && (
                      <button
                        type="button"
                        onClick={onOpenCareerDiploma}
                        className="mt-2 bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-bold text-[10px] px-2.5 py-1 rounded-sm flex items-center gap-1 a11y-invert"
                      >
                        <i className="fa-solid fa-crown text-amber-300"></i>
                        <span>Kormányablak Oklevél & Díjátadó →</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="px-3 py-2 bg-mo-surface border-t border-mo-border flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-bold text-xs py-1.5 px-5 rounded-sm"
          >
            Bezárás
          </button>
        </div>
      </div>
    </div>
  );
});
