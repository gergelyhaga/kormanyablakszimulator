import { memo } from 'react';
import { ACHIEVEMENTS } from '../data/gameplay';

export const AchievementsModal = memo(({ isOpen, unlockedAchievements, onClose, onOpenDiploma, onOpenCareerDiploma }) => {
  if (!isOpen) return null;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-2.5 sm:p-4 z-[60]">
      <div className="modal-panel bg-white border-2 border-slate-500 border-t-4 border-t-mo-blue rounded-[2px] w-full max-w-2xl max-h-[92dvh] flex flex-col overflow-hidden">
        <div className="px-4 py-3 bg-mo-blue text-white border-b border-mo-blue-dark flex justify-between items-center gap-3 shrink-0">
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
            aria-label="Bezárás"
            className="w-7 h-7 rounded-[2px] border border-white/30 hover:bg-mo-blue-dark flex items-center justify-center text-white shrink-0"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 sm:p-4 bg-[#eef1f5] scrollbar-thin">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ACHIEVEMENTS.map(ach => {
              const unlocked = unlockedAchievements.includes(ach.id);
              const isHiddenSecret = Boolean(ach.secret && !unlocked);
              return (
                <div
                  key={ach.id}
                  className={`p-2.5 sm:p-3 rounded-[2px] border flex items-start gap-2.5 ${
                    unlocked
                      ? 'bg-white border-slate-400 border-l-4 border-l-emerald-700'
                      : 'bg-[#f8f9fa] border-slate-300'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-[2px] flex items-center justify-center shrink-0 border ${
                    unlocked
                      ? 'bg-amber-50 text-amber-700 border-amber-300'
                      : 'bg-slate-100 text-slate-400 border-slate-300'
                  }`}>
                    <i className={`fa-solid ${unlocked ? ach.icon : (isHiddenSecret ? 'fa-question' : 'fa-lock')} text-sm`}></i>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1 border-b border-slate-200 pb-1">
                      <div className={`text-xs font-bold ${unlocked ? 'text-slate-900' : 'text-slate-600'}`}>
                        {isHiddenSecret ? '????' : ach.title}
                      </div>
                      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-[2px] border ${
                        unlocked ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-slate-100 text-slate-500 border-slate-300'
                      }`}>
                        {unlocked ? '✓ Megszerezve' : 'Zárolt'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 leading-snug">{isHiddenSecret ? '????' : ach.desc}</p>
                    {ach.id === 'tutorial_graduate' && unlocked && onOpenDiploma && (
                      <button
                        type="button"
                        onClick={onOpenDiploma}
                        className="mt-2 bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-900 font-bold text-[10px] px-2.5 py-1 rounded-[2px] flex items-center gap-1 a11y-invert"
                      >
                        <i className="fa-solid fa-scroll"></i>
                        <span>Oklevél megtekintése →</span>
                      </button>
                    )}
                    {ach.id === 'career_finale' && unlocked && onOpenCareerDiploma && (
                      <button
                        type="button"
                        onClick={onOpenCareerDiploma}
                        className="mt-2 bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-bold text-[10px] px-2.5 py-1 rounded-[2px] flex items-center gap-1 a11y-invert"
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

        <div className="px-3.5 py-2.5 bg-[#f4f6f8] border-t border-slate-300 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-bold text-xs py-1.5 px-5 rounded-[2px]"
          >
            Bezárás
          </button>
        </div>
      </div>
    </div>
  );
});
