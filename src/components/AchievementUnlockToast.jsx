import { memo } from 'react';

export const AchievementUnlockToast = memo(({ item, queueCount = 1, onDismiss, onOpenAchievements }) => {
  if (!item) return null;

  return (
    <div className="fixed top-[max(0.75rem,env(safe-area-inset-top))] sm:top-4 left-1/2 -translate-x-1/2 z-[80] w-[calc(100%-1rem)] sm:w-[calc(100%-1.25rem)] max-w-md pointer-events-none">
      <div
        role="status"
        aria-live="polite"
        data-achievement-toast="true"
        className="pointer-events-auto bg-[#1e221d] text-[#faf6ec] border-2 border-[#f5c84c] border-l-4 border-l-mo-red shadow-[4px_4px_0_rgba(18,20,17,0.45)] rounded-[2px] px-2.5 py-2 sm:px-3.5 sm:py-2.5 flex items-center gap-2 sm:gap-2.5"
      >
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-[2px] bg-[#f6ead0] text-ink border border-[#a87928] flex items-center justify-center shrink-0">
          <i className={`fa-solid ${item.icon || 'fa-trophy'} text-sm sm:text-base text-mo-amber`}></i>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[9.5px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-[#f5c84c]">
              Új kitüntetés megszerezve
            </span>
            {queueCount > 1 && (
              <span className="bg-mo-red border border-[#faf6ec]/40 text-[#faf6ec] text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-[2px]">
                +{queueCount - 1}
              </span>
            )}
          </div>
          <div className="gov-serif text-xs sm:text-sm font-bold text-[#faf6ec] leading-tight truncate mt-0.5">
            {item.title}
          </div>
          <p className="text-[10px] sm:text-[11px] text-[#ded4be] leading-snug line-clamp-2 mt-0.5">
            {item.desc}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onOpenAchievements}
            className="tactile-btn bg-mo-red hover:bg-mo-red-dark border border-[#faf6ec]/40 text-[#faf6ec] text-[10px] sm:text-[10.5px] font-mono font-bold px-2 py-1 sm:px-2.5 sm:py-1 rounded-[2px] whitespace-nowrap flex items-center gap-1"
            title="Összes kitüntetés megtekintése"
          >
            <i className="fa-solid fa-trophy text-[9.5px] sm:text-[10px] text-[#f5c84c]"></i>
            <span>Kitüntetések</span>
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Kitüntetés értesítés bezárása"
            className="w-7 h-7 rounded-[2px] border border-[#5c5546] bg-[#2a2f28] hover:bg-[#3a4037] text-[#ded4be] flex items-center justify-center"
          >
            <i className="fa-solid fa-xmark text-xs"></i>
          </button>
        </div>
      </div>
    </div>
  );
});
