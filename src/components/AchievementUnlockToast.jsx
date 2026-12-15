import { memo } from 'react';

export const AchievementUnlockToast = memo(({ item, queueCount = 1, onDismiss, onOpenAchievements }) => {
  if (!item) return null;

  return (
    <div className="fixed top-[max(0.75rem,env(safe-area-inset-top))] sm:top-4 left-1/2 -translate-x-1/2 z-[80] w-[calc(100%-1rem)] sm:w-[calc(100%-1.25rem)] max-w-md pointer-events-none">
      <div
        role="status"
        aria-live="polite"
        data-achievement-toast="true"
        className="pointer-events-auto bg-slate-900 text-white border-2 border-amber-400 rounded-xl shadow-2xl px-2.5 py-2 sm:px-4 sm:py-3 flex items-center gap-2 sm:gap-3 animate-fade-in"
      >
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-amber-400 text-slate-950 border border-amber-300 flex items-center justify-center shrink-0">
          <i className={`fa-solid ${item.icon || 'fa-trophy'} text-sm sm:text-base`}></i>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
              Új kitüntetés megszerezve
            </span>
            {queueCount > 1 && (
              <span className="bg-amber-400/20 border border-amber-300/50 text-amber-200 text-[9px] font-extrabold px-1.5 py-0.5 rounded-full">
                +{queueCount - 1}
              </span>
            )}
          </div>
          <div className="text-xs sm:text-sm font-black text-white leading-tight truncate mt-0.5">
            {item.title}
          </div>
          <p className="text-[10px] sm:text-[11px] text-slate-300 leading-snug line-clamp-2 mt-0.5">
            {item.desc}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onOpenAchievements}
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-amber-200 hover:text-white text-[10px] sm:text-[10.5px] font-bold px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg whitespace-nowrap flex items-center gap-1 transition-colors"
            title="Összes kitüntetés megtekintése"
          >
            <i className="fa-solid fa-trophy text-[9.5px] sm:text-[10px]"></i>
            <span>Kitüntetések</span>
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Kitüntetés értesítés bezárása"
            className="w-7 h-7 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center"
          >
            <i className="fa-solid fa-xmark text-xs"></i>
          </button>
        </div>
      </div>
    </div>
  );
});
