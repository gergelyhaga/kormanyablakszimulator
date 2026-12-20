import { memo } from 'react';
import { ACHIEVEMENTS } from '../data/gameplay';

export const AchievementsModal = memo(({ isOpen, unlockedAchievements, onClose, onOpenDiploma, onOpenCareerDiploma }) => {
  if (!isOpen) return null;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-[#121411]/80 flex items-center justify-center p-2.5 sm:p-4 z-[60]">
      <div className="modal-panel paper-sheet rounded-[3px] w-full max-w-2xl max-h-[92dvh] flex flex-col overflow-hidden">
        <div className="px-3.5 sm:px-4 py-3 bg-[#1e221d] text-[#faf6ec] border-b-2 border-mo-red flex justify-between items-center gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-[2px] bg-[#2a2f28] border border-[#f5c84c] flex items-center justify-center shrink-0">
              <i className="fa-solid fa-trophy text-[#f5c84c] text-sm"></i>
            </div>
            <div className="min-w-0">
              <div className="text-[9px] font-mono uppercase tracking-[0.14em] text-[#bfb49d] leading-none">
                Kitüntetési Anyakönyv • KA-EL/2026
              </div>
              <h3 className="gov-serif text-xs sm:text-sm font-bold tracking-wide truncate mt-0.5">
                Államigazgatási Kitüntetések és Mérföldkövek
              </h3>
              <p className="text-[10.5px] font-mono text-[#ded4be]">
                Megszerezve: <strong className="text-[#f5c84c]">{unlockedAchievements.length} / {ACHIEVEMENTS.length}</strong> elismerés.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-[2px] border border-[#5c5546] hover:bg-[#2f342d] flex items-center justify-center text-[#faf6ec] shrink-0"
            aria-label="Bezárás"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 sm:p-4 bg-mo-bg scrollbar-thin">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ACHIEVEMENTS.map(ach => {
              const unlocked = unlockedAchievements.includes(ach.id);
              const isHiddenSecret = Boolean(ach.secret && !unlocked);
              return (
                <div
                  key={ach.id}
                  className={`p-2.5 rounded-[2px] border-[1.5px] flex items-start gap-2.5 ${
                    unlocked
                      ? 'bg-[#f6ead0] border-[#a87928] shadow-[2px_2px_0_rgba(158,90,16,0.2)]'
                      : 'bg-paper border-mo-border'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-[2px] flex items-center justify-center shrink-0 border-[1.5px] ${
                    unlocked
                      ? 'bg-[#1e221d] text-[#f5c84c] border-ink'
                      : 'bg-paper-warm text-[#8c7f68] border-mo-border-strong'
                  }`}>
                    <i className={`fa-solid ${unlocked ? ach.icon : (isHiddenSecret ? 'fa-question' : 'fa-lock')} text-sm`}></i>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1 border-b border-mo-border pb-1">
                      <div className={`gov-serif text-xs font-extrabold ${unlocked ? 'text-ink' : 'text-[#5b5242]'}`}>
                        {isHiddenSecret ? '????' : ach.title}
                      </div>
                      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-[2px] border ${
                        unlocked ? 'bg-mo-green-bg text-mo-green-dark border-mo-green-border' : 'bg-paper-warm text-[#6d624d] border-mo-border'
                      }`}>
                        {unlocked ? '✓ Megszerezve' : 'Zárolt'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#453d30] mt-1 leading-snug">{isHiddenSecret ? '????' : ach.desc}</p>
                    {ach.id === 'tutorial_graduate' && unlocked && onOpenDiploma && (
                      <button
                        type="button"
                        onClick={onOpenDiploma}
                        className="tactile-btn mt-2 bg-mo-green hover:bg-mo-green-dark text-[#faf6ec] border border-ink font-mono font-bold text-[10px] px-2.5 py-1 rounded-[2px] flex items-center gap-1 a11y-invert"
                      >
                        <i className="fa-solid fa-scroll"></i>
                        <span>Oklevél megtekintése →</span>
                      </button>
                    )}
                    {ach.id === 'career_finale' && unlocked && onOpenCareerDiploma && (
                      <button
                        type="button"
                        onClick={onOpenCareerDiploma}
                        className="tactile-btn mt-2 bg-[#1e221d] hover:bg-mo-blue-dark text-[#faf6ec] border border-ink font-mono font-bold text-[10px] px-2.5 py-1 rounded-[2px] flex items-center gap-1 a11y-invert"
                      >
                        <i className="fa-solid fa-crown text-[#f5c84c]"></i>
                        <span>Kormányablak Oklevél & Díjátadó →</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="px-3.5 py-2.5 bg-paper-warm border-t-[1.5px] border-ink flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="tactile-btn bg-[#1e221d] hover:bg-mo-red-dark text-[#faf6ec] border border-ink font-mono font-bold uppercase tracking-wider text-xs py-1.5 px-5 rounded-[2px]"
          >
            Bezárás
          </button>
        </div>
      </div>
    </div>
  );
});
