import { memo } from 'react';

export const AchievementUnlockToast = memo(({ item, queueCount = 1, onDismiss, onOpenAchievements }) => {
  if (!item) return null;

  return (
    <div className="fixed top-[max(0.75rem,env(safe-area-inset-top))] sm:top-4 left-1/2 -translate-x-1/2 z-[80] w-[calc(100%-1rem)] sm:w-[calc(100%-1.25rem)] max-w-md pointer-events-none">
      <div
        role="status"
        aria-live="polite"
        data-achievement-toast="true"
        className="pointer-events-auto bg-mo-navy text-white border-2 border-mo-amber-border rounded-sm px-2.5 py-2 sm:px-3.5 sm:py-2.5 flex items-center gap-2 sm:gap-2.5"
      >
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-sm bg-mo-amber-bg text-amber-950 border border-mo-amber-border flex items-center justify-center shrink-0">
          <i className={`fa-solid ${item.icon || 'fa-trophy'} text-sm sm:text-base`}></i>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-amber-300">
              Új kitüntetés megszerezve
            </span>
            {queueCount > 1 && (
              <span className="bg-mo-blue border border-blue-300 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-sm">
                +{queueCount - 1}
              </span>
            )}
          </div>
          <div className="text-xs sm:text-sm font-bold text-white leading-tight truncate mt-0.5">
            {item.title}
          </div>
          <p className="text-[10px] sm:text-[11px] text-slate-200 leading-snug line-clamp-2 mt-0.5">
            {item.desc}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onOpenAchievements}
            className="bg-mo-blue hover:bg-mo-blue-dark border border-blue-300 text-white text-[10px] sm:text-[10.5px] font-bold px-2 py-1 sm:px-2.5 sm:py-1 rounded-sm whitespace-nowrap flex items-center gap-1"
            title="Összes kitüntetés megtekintése"
          >
            <i className="fa-solid fa-trophy text-[9.5px] sm:text-[10px]"></i>
            <span>Kitüntetések</span>
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Kitüntetés értesítés bezárása"
            className="w-7 h-7 rounded-sm border border-slate-500 bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center"
          >
            <i className="fa-solid fa-xmark text-xs"></i>
          </button>
        </div>
      </div>
    </div>
  );
});
