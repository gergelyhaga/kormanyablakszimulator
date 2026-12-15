import { memo } from 'react';
import { ACHIEVEMENTS } from '../data/gameplay';

export const AchievementsModal = memo(({ isOpen, unlockedAchievements, onClose, onOpenDiploma, onOpenCareerDiploma }) => {
  if (!isOpen) return null;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-2.5 sm:p-4 z-[60] animate-fade-in">
      <div className="modal-panel bg-white border-t-4 border-amber-500 rounded-lg w-full max-w-2xl max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl">
        <div className="p-3.5 sm:p-4 bg-mo-blue text-white flex justify-between items-center gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <i className="fa-solid fa-trophy text-amber-300 text-lg shrink-0"></i>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wide truncate">
                Államigazgatási Kitüntetések és Mérföldkövek
              </h3>
              <p className="text-[11px] text-blue-100">
                Megszerezve: <strong>{unlockedAchievements.length} / {ACHIEVEMENTS.length}</strong> elismerés.
              </p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded hover:bg-white/10 flex items-center justify-center text-white shrink-0">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 sm:p-4 bg-mo-bg scrollbar-thin">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ACHIEVEMENTS.map(ach => {
              const unlocked = unlockedAchievements.includes(ach.id);
              const isHiddenSecret = Boolean(ach.secret && !unlocked);
              return (
                <div
                  key={ach.id}
                  className={`p-3 rounded border flex items-start gap-3 transition-colors ${
                    unlocked
                      ? 'bg-gradient-to-br from-amber-50 to-emerald-50 border-amber-400 shadow-sm'
                      : 'bg-white border-slate-200 opacity-70'
                  }`}
                >
                  <div className={`w-10 h-10 rounded flex items-center justify-center shrink-0 border ${
                    unlocked
                      ? 'bg-amber-400 text-slate-950 border-amber-500'
                      : 'bg-slate-100 text-slate-400 border-slate-300'
                  }`}>
                    <i className={`fa-solid ${unlocked ? ach.icon : (isHiddenSecret ? 'fa-question' : 'fa-lock')} text-base`}></i>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <div className={`text-xs font-extrabold ${unlocked ? 'text-slate-900' : 'text-slate-600'}`}>
                        {isHiddenSecret ? '????' : ach.title}
                      </div>
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                        unlocked ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {unlocked ? '✓ Megszerezve' : 'Zárolt'}
                      </span>
                    </div>
                    {ach.exclusiveChallengeId && !isHiddenSecret && (
                      <div className="mt-1">
                        <span className="inline-block text-[9px] font-bold bg-rose-100 text-rose-800 border border-rose-300 px-1.5 py-0.5 rounded">
                          Exkluzív: Élőben a hivatal
                        </span>
                      </div>
                    )}
                    <p className="text-[11px] text-slate-600 mt-1 leading-snug">{isHiddenSecret ? '????' : ach.desc}</p>
                    {ach.id === 'tutorial_graduate' && unlocked && onOpenDiploma && (
                      <button
                        type="button"
                        onClick={onOpenDiploma}
                        className="mt-2 bg-[#00995d] hover:bg-[#007c4b] text-white font-bold text-[10px] px-2.5 py-1 rounded flex items-center gap-1 a11y-invert"
                      >
                        <i className="fa-solid fa-scroll"></i>
                        <span>Oklevél megtekintése →</span>
                      </button>
                    )}
                    {ach.id === 'career_finale' && unlocked && onOpenCareerDiploma && (
                      <button
                        type="button"
                        onClick={onOpenCareerDiploma}
                        className="mt-2 bg-mo-blue hover:bg-mo-blue-dark text-white font-bold text-[10px] px-2.5 py-1 rounded flex items-center gap-1 a11y-invert"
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

        <div className="p-3 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold text-xs py-1.5 px-5 rounded"
          >
            Bezárás
          </button>
        </div>
      </div>
    </div>
  );
});
