import { memo } from 'react';
import { STORY_CHAPTERS } from '../data/storyCampaign';

export const StoryChapterBanner = memo(({
  activeChapter,
  completedChapterIds = [],
  officeName = '',
  liveGoalText = '',
  goalDone = false,
  compact = false
}) => {
  if (!activeChapter) return null;
  const doneSet = new Set(Array.isArray(completedChapterIds) ? completedChapterIds : []);

  return (
    <div
      data-story-chapter-banner="true"
      data-story-banner-chapter={activeChapter.id}
      className={`bg-slate-900 text-white border-b border-slate-700 ${
        compact ? 'px-2.5 sm:px-4 py-1 text-[10.5px]' : 'px-3 sm:px-4 py-1.5 text-[11px]'
      } flex flex-wrap items-center justify-between gap-x-3 gap-y-1 shrink-0 min-w-0`}
    >
      <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
        <span className="font-mono font-extrabold uppercase tracking-wider bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded-[2px] text-[9px] shrink-0">
          Történet • {activeChapter.chapterTag}
        </span>
        {activeChapter.rankTitle && (
          <span className="hidden sm:inline font-bold text-slate-200 border-l border-slate-600 pl-2 whitespace-nowrap">
            {activeChapter.rankTitle}
          </span>
        )}
        {officeName && (
          <span className="hidden md:inline text-slate-400 border-l border-slate-700 pl-2 truncate max-w-[200px]" title={officeName}>
            <i className="fa-solid fa-building-columns text-[9px] mr-1 text-slate-500"></i>
            {officeName}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 min-w-0 ml-auto">
        {liveGoalText && (
          <span
            className={`truncate max-w-[230px] sm:max-w-[360px] font-semibold ${
              goalDone ? 'text-emerald-300' : 'text-sky-200'
            }`}
            title={liveGoalText}
          >
            {goalDone && <i className="fa-solid fa-circle-check mr-1 text-[10px]"></i>}
            {liveGoalText}
          </span>
        )}
        <div className="hidden sm:flex items-center gap-1 shrink-0" aria-label={`${doneSet.size}/${STORY_CHAPTERS.length} fejezet kész`}>
          {STORY_CHAPTERS.map((ch) => {
            const done = doneSet.has(ch.id);
            const current = ch.id === activeChapter.id;
            return (
              <span
                key={ch.id}
                title={`${ch.chapterTag}: ${ch.shortTitle}`}
                className={`w-2 h-2 rounded-full border ${
                  done
                    ? 'bg-emerald-400 border-emerald-200'
                    : current
                    ? 'bg-amber-400 border-amber-200'
                    : 'bg-slate-700 border-slate-600'
                }`}
              ></span>
            );
          })}
        </div>
      </div>
    </div>
  );
});
