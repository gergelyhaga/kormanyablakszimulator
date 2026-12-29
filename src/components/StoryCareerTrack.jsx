import { memo } from 'react';
import { getRecommendedChapter, STORY_CHAPTERS } from '../data/storyCampaign';

const ACCENT_STYLES = {
  sky: {
    activeBorder: 'border-sky-500 bg-sky-50/70',
    iconBg: 'bg-sky-100 text-sky-700 border-sky-300',
    tagText: 'text-sky-800'
  },
  emerald: {
    activeBorder: 'border-emerald-500 bg-emerald-50/70',
    iconBg: 'bg-emerald-100 text-emerald-700 border-emerald-300',
    tagText: 'text-emerald-800'
  },
  indigo: {
    activeBorder: 'border-indigo-500 bg-indigo-50/70',
    iconBg: 'bg-indigo-100 text-indigo-700 border-indigo-300',
    tagText: 'text-indigo-800'
  },
  blue: {
    activeBorder: 'border-mo-blue bg-blue-50/70',
    iconBg: 'bg-blue-100 text-mo-blue border-blue-300',
    tagText: 'text-mo-blue'
  },
  amber: {
    activeBorder: 'border-amber-500 bg-amber-50/70',
    iconBg: 'bg-amber-100 text-amber-700 border-amber-300',
    tagText: 'text-amber-900'
  },
  violet: {
    activeBorder: 'border-purple-500 bg-purple-50/70',
    iconBg: 'bg-purple-100 text-purple-700 border-purple-300',
    tagText: 'text-purple-800'
  }
};

export const StoryCareerTrack = memo(({
  layout = 'compact',
  storyProgress,
  completedChallengesCount = 0,
  careerAutosave = null,
  onToggleFreePlay,
  onOpenIntro,
  onLaunchMode
}) => {
  const completedIds = Array.isArray(storyProgress?.completedChapters)
    ? storyProgress.completedChapters
    : [];
  const freePlayMode = Boolean(storyProgress?.freePlayMode);
  const doneSet = new Set(completedIds);
  const doneCount = STORY_CHAPTERS.filter((c) => doneSet.has(c.id)).length;
  const recommended = getRecommendedChapter(completedIds);
  const allDone = doneCount >= STORY_CHAPTERS.length;

  if (layout === 'compact') {
    return (
      <section
        data-story-career-track="compact"
        className="bg-white border border-slate-300 border-t-4 border-t-mo-blue rounded-[2px] shadow-sm overflow-hidden"
      >
        {/* Fejléc */}
        <div className="px-3 sm:px-4 py-2.5 bg-[#f4f6f8] border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <i className="fa-solid fa-route text-mo-blue text-sm shrink-0"></i>
            <div className="min-w-0">
              <h2 className="text-xs sm:text-[13px] font-extrabold text-slate-900 leading-tight truncate">
                Karrierút — A Sorszámtól a Főigazgatóig
              </h2>
            </div>
            <span className="text-[10px] font-mono font-extrabold bg-white text-mo-blue border border-mo-blue/30 px-1.5 py-0.5 rounded-[2px] shrink-0 whitespace-nowrap">
              {doneCount}/6 fejezet
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onOpenIntro && (
              <button
                type="button"
                data-story-open-intro="true"
                onClick={() => onOpenIntro('opening')}
                className="h-7 px-2.5 rounded-[2px] bg-white hover:bg-blue-50 border border-slate-300 text-slate-700 hover:text-mo-blue text-[10.5px] font-bold inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                title="Bevezető kisfilm újranézése"
              >
                <i className="fa-solid fa-film text-[9.5px] text-mo-blue"></i>
                <span>Intró</span>
              </button>
            )}
            <button
              type="button"
              data-story-freeplay-toggle="true"
              aria-pressed={freePlayMode}
              onClick={onToggleFreePlay}
              className={`h-7 px-2.5 rounded-[2px] border text-[10.5px] font-bold inline-flex items-center gap-1 whitespace-nowrap transition-colors ${
                freePlayMode
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
              }`}
              title="Kapcsold be, ha a sztori sorrendjétől függetlenül szeretnél bármit indítani"
            >
              <i className={`fa-solid ${freePlayMode ? 'fa-lock-open' : 'fa-compass'} text-[9.5px]`}></i>
              <span>{freePlayMode ? 'Szabad mód: BE' : 'Szabad mód'}</span>
            </button>
          </div>
        </div>

        {/* 6 lépéses vizuális sáv */}
        <div className="p-2.5 sm:p-3.5 space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 sm:gap-2">
            {STORY_CHAPTERS.map((ch, idx) => {
              const done = doneSet.has(ch.id);
              const isNext = !allDone && recommended.id === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  data-story-step={ch.id}
                  onClick={() => onLaunchMode?.(ch.mode)}
                  className={`text-left p-2 rounded-[2px] border transition-colors flex flex-col gap-1 min-w-0 ${
                    done
                      ? 'bg-emerald-50/70 border-emerald-300 hover:border-emerald-500 text-emerald-950'
                      : isNext && !freePlayMode
                      ? 'bg-blue-50 border-2 border-mo-blue shadow-sm text-slate-900'
                      : 'bg-slate-50 border-slate-200 hover:border-mo-blue/60 hover:bg-white text-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className={`text-[9px] font-mono font-extrabold uppercase truncate ${
                      done ? 'text-emerald-800' : isNext && !freePlayMode ? 'text-mo-blue' : 'text-slate-500'
                    }`}>
                      {idx === 0 ? 'Prol.' : idx === 5 ? 'Vég.' : `${idx}. fej.`}
                    </span>
                    {done ? (
                      <i className="fa-solid fa-circle-check text-emerald-600 text-[11px] shrink-0"></i>
                    ) : isNext && !freePlayMode ? (
                      <span className="w-2 h-2 rounded-full bg-mo-blue animate-pulse shrink-0" aria-hidden="true"></span>
                    ) : (
                      <i className={`fa-solid ${ch.icon} text-slate-400 text-[10px] shrink-0`}></i>
                    )}
                  </div>
                  <div className="text-[11px] font-extrabold leading-tight truncate">
                    {ch.shortTitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Aktuális ajánlott fejezet összegzése + indítógomb */}
          <div className="pt-2 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className={`font-extrabold uppercase text-[9.5px] px-1.5 py-0.5 rounded-[2px] border shrink-0 ${
                  allDone
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : 'bg-blue-100 text-mo-blue border-blue-300'
                }`}>
                  {allDone ? '★ Teljesítve' : `Következő lépés: ${recommended.chapterTag}`}
                </span>
                <span className="font-extrabold text-slate-900 truncate">
                  {allDone ? 'Minden fejezet kész — irány az új rekord!' : recommended.title}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                {recommended.storyLine}
              </p>
              <div className="text-[10.5px] font-bold text-emerald-800 inline-flex items-center gap-1">
                <i className="fa-solid fa-gift text-emerald-600 text-[10px] shrink-0"></i>
                <span className="leading-tight">{recommended.bonusShort}</span>
              </div>
            </div>

            <button
              type="button"
              data-story-launch-recommended="true"
              onClick={() => onLaunchMode?.(recommended.mode)}
              className="h-9 px-4 rounded-[2px] bg-mo-blue hover:bg-mo-blue-dark text-white font-extrabold text-xs inline-flex items-center justify-center gap-1.5 shrink-0 whitespace-nowrap shadow-sm transition-colors"
            >
              <span>{allDone ? 'Szabadjáték' : `Következő: ${recommended.shortTitle}`} →</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  // MODAL LAYOUT (KAÜ Módválasztó ablakban)
  return (
    <div data-story-career-track="modal" className="space-y-3">
      {/* Felső Karrierút állapotsáv + Szabad mód kapcsoló */}
      <div className="bg-white border border-slate-300 border-l-4 border-l-mo-blue rounded-[2px] p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <i className="fa-solid fa-route text-mo-blue shrink-0"></i>
            <span className="text-xs font-extrabold text-slate-900 uppercase tracking-wide">
              A Sorszámtól a Főigazgatóig
            </span>
            <span className="text-[10px] font-mono font-extrabold bg-blue-50 text-mo-blue border border-mo-blue/30 px-1.5 py-0.5 rounded-[2px] shrink-0">
              {doneCount}/6
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {onOpenIntro && (
              <button
                type="button"
                data-story-open-intro="true"
                onClick={() => onOpenIntro('opening')}
                className="h-7 px-2.5 rounded-[2px] bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-[10.5px] font-bold inline-flex items-center gap-1 whitespace-nowrap"
              >
                <i className="fa-solid fa-film text-mo-blue text-[10px]"></i>
                <span>Intró videó</span>
              </button>
            )}
            <button
              type="button"
              data-story-freeplay-toggle="true"
              aria-pressed={freePlayMode}
              onClick={onToggleFreePlay}
              className={`h-7 px-2.5 rounded-[2px] border text-[10.5px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                freePlayMode
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-700'
                  : 'bg-amber-50 hover:bg-amber-100 text-amber-950 border-amber-300'
              }`}
            >
              <i className={`fa-solid ${freePlayMode ? 'fa-check-square' : 'fa-lock-open'} text-[10px]`}></i>
              <span>{freePlayMode ? 'Sztori átugorva — minden szabad' : 'Minden mód szabadon / Sztori átugrása'}</span>
            </button>
          </div>
        </div>

        {/* Kompakt 6 szegmensű előrehaladás csík */}
        <div className="grid grid-cols-6 gap-1">
          {STORY_CHAPTERS.map((ch) => {
            const done = doneSet.has(ch.id);
            const isNext = !allDone && recommended.id === ch.id;
            return (
              <div
                key={ch.id}
                title={`${ch.chapterTag}: ${ch.title}`}
                className={`h-2 rounded-[1px] ${
                  done ? 'bg-emerald-500' : isNext && !freePlayMode ? 'bg-mo-blue' : 'bg-slate-200'
                }`}
              ></div>
            );
          })}
        </div>
        <p className="text-[11px] text-slate-600 leading-snug">
          {freePlayMode
            ? 'Szabad mód aktív: bármelyik játékmódot közvetlenül elindíthatod, de a teljesített fejezetek bónuszai így is érvényben maradnak.'
            : 'Ajánlott útvonal: haladj sorban extra kezdőbónuszokért — de bármelyik kártyára kattintva azonnal kipróbálhatod az adott módot.'}
        </p>
      </div>

      {/* A 6 fejezet kártyái sorrendben */}
      <div className="space-y-2">
        {STORY_CHAPTERS.map((ch) => {
          const done = doneSet.has(ch.id);
          const isNext = !allDone && recommended.id === ch.id;
          const style = ACCENT_STYLES[ch.accent] || ACCENT_STYLES.blue;
          const isFutureRecommended = !done && !isNext && !freePlayMode;

          return (
            <button
              key={ch.id}
              type="button"
              data-mode-card={ch.mode}
              data-story-chapter-card={ch.id}
              onClick={() => onLaunchMode?.(ch.mode)}
              className={`w-full rounded-[3px] p-3 sm:p-3.5 text-left transition-colors flex items-start gap-2.5 sm:gap-3 border ${
                done
                  ? 'bg-emerald-50/40 hover:bg-emerald-50 border-emerald-400 shadow-sm'
                  : isNext && !freePlayMode
                  ? `border-2 ${style.activeBorder} hover:bg-white shadow-md`
                  : isFutureRecommended
                  ? 'bg-slate-50/80 hover:bg-white border-slate-300 opacity-90 hover:opacity-100'
                  : `bg-white hover:bg-slate-50 border-slate-300 hover:border-mo-blue shadow-sm`
              }`}
            >
              <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-[3px] border flex items-center justify-center shrink-0 text-sm sm:text-lg mt-0.5 ${
                done ? 'bg-emerald-100 text-emerald-700 border-emerald-300' : style.iconBg
              }`}>
                <i className={`fa-solid ${done ? 'fa-circle-check' : ch.icon}`}></i>
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                    <span className={`text-[9.5px] font-mono font-extrabold uppercase px-1.5 py-0.5 rounded-[2px] border shrink-0 ${
                      done
                        ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                        : isNext && !freePlayMode
                        ? 'bg-mo-blue text-white border-mo-blue-dark'
                        : 'bg-slate-100 text-slate-600 border-slate-300'
                    }`}>
                      {ch.chapterTag}
                    </span>
                    <span className={`font-extrabold text-[13px] sm:text-sm ${done ? 'text-emerald-950' : 'text-slate-900'}`}>
                      {ch.title}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1 shrink-0">
                    {ch.mode === 'challenge' && (
                      <span className="text-[10px] font-mono font-extrabold px-1.5 py-0.5 rounded-[2px] border border-amber-400 bg-white text-amber-900">
                        {completedChallengesCount}/4
                      </span>
                    )}
                    {ch.mode === 'normal' && careerAutosave && (
                      <span className="text-[9.5px] font-mono font-extrabold px-1.5 py-0.5 rounded-[2px] border border-emerald-300 bg-emerald-50 text-emerald-800">
                        {careerAutosave.simState?.day || 1}. nap mentve
                      </span>
                    )}
                    {done ? (
                      <span className="text-[9.5px] font-extrabold uppercase bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded-full">
                        ✓ Teljesítve
                      </span>
                    ) : isNext && !freePlayMode ? (
                      <span className="text-[9.5px] font-extrabold uppercase bg-mo-blue text-white px-2 py-0.5 rounded-full">
                        ★ Következő lépés
                      </span>
                    ) : isFutureRecommended ? (
                      <span className="text-[9.5px] font-bold text-slate-500 bg-white border border-slate-300 px-2 py-0.5 rounded-full">
                        Kattintva indítható
                      </span>
                    ) : (
                      <span className="text-[9.5px] font-bold text-slate-600 bg-slate-100 border border-slate-300 px-2 py-0.5 rounded-full">
                        {ch.badgeLabel}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-[11px] sm:text-[11.5px] font-semibold text-slate-700 leading-snug italic">
                  „{ch.storyLine}”
                </p>

                <p className="text-[10.5px] sm:text-[11px] text-slate-500 leading-snug">
                  {ch.modeDesc}
                </p>

                <div className={`text-[10.5px] font-bold inline-flex items-center gap-1 pt-0.5 ${
                  done ? 'text-emerald-800' : 'text-mo-blue-dark'
                }`}>
                  <i className={`fa-solid ${done ? 'fa-circle-check text-emerald-600' : 'fa-gift text-amber-600'} text-[10px] shrink-0`}></i>
                  <span className="leading-tight">
                    {done ? `Aktív bónusz: ${ch.bonusShort}` : `Jutalom: ${ch.bonusShort}`}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
});
