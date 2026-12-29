import { useState } from 'react';
import { ManagerDiplomaModal } from '../components/ManagerDiplomaModal';
import { PrivacyCookieModal } from '../components/PrivacyCookieModal';
import {
  CHAPTER_3_STORY_ACTS,
  computeStoryBonuses,
  evaluateChapter3StoryProgress,
  getChapterLockReason,
  getRecommendedChapter,
  getStoryRankInfo,
  isStoryChapterUnlocked,
  STORY_CHAPTERS
} from '../data/storyCampaign';

const ACCENT_STYLES = {
  sky: {
    activeCard: 'border-sky-600 bg-sky-50/40',
    iconBg: 'bg-sky-100 text-sky-700 border-sky-300'
  },
  emerald: {
    activeCard: 'border-emerald-600 bg-emerald-50/40',
    iconBg: 'bg-emerald-100 text-emerald-700 border-emerald-300'
  },
  indigo: {
    activeCard: 'border-indigo-600 bg-indigo-50/40',
    iconBg: 'bg-indigo-100 text-indigo-700 border-indigo-300'
  },
  blue: {
    activeCard: 'border-mo-blue bg-blue-50/40',
    iconBg: 'bg-blue-100 text-mo-blue border-blue-300'
  }
};

export default function StoryHubView({
  acknowledgePrivacyCb,
  careerAutosave,
  changeDiplomaHolderNameCb,
  closeDiplomaModalCb,
  closePrivacyModalCb,
  diplomaModalOpen,
  downloadDiplomaPdfCb,
  downloadDiplomaPngCb,
  managerDiploma,
  onExitToMenu,
  onLaunchChapter,
  onOpenStoryIntro,
  onResetStoryProgress,
  onResumeStoryCareer,
  onViewTransition,
  openAchievementsFromDiplomaCb,
  privacyModalOpen,
  renderCareerFinaleModal,
  renderEnglishEasterEggModal,
  renderHiddenFileInput,
  renderLeftIconStrip,
  renderMobileMenuButton,
  renderMobileMenuModal,
  renderNewsArticleModal,
  renderSystemAlertModal,
  renderSzechenyiBadge,
  storyProgress,
  unlockedAchievements = []
}) {
  const [confirmReset, setConfirmReset] = useState(false);

  const completedIds = Array.isArray(storyProgress?.completedChapters)
    ? storyProgress.completedChapters
    : [];
  const doneSet = new Set(completedIds);
  const doneCount = STORY_CHAPTERS.filter((c) => doneSet.has(c.id)).length;
  const allDone = doneCount >= STORY_CHAPTERS.length;
  const currentChapter = getRecommendedChapter(completedIds);
  const rankInfo = getStoryRankInfo(completedIds);
  const storyBonuses = computeStoryBonuses(completedIds);
  const unlockedBonusCount = Object.values(storyBonuses.activeLabelsByMode).reduce(
    (sum, arr) => sum + arr.length,
    0
  );
  const showWelcomeIntroStrip = doneCount === 0;
  const hasStoryCareerAutosave = Boolean(careerAutosave?.isStorySession && careerAutosave?.simState);
  const ch3SaveProg = hasStoryCareerAutosave
    ? evaluateChapter3StoryProgress(careerAutosave.simState)
    : null;

  return (
    <div
      data-story-hub="true"
      className="min-h-screen flex flex-col md:flex-row bg-mo-bg text-slate-800"
    >
      {renderHiddenFileInput()}
      {renderLeftIconStrip()}

      <div className="flex-1 overflow-y-auto overflow-x-hidden p-2.5 sm:p-4 md:p-6 pb-36 md:pb-28">
        <div className="max-w-4xl mx-auto space-y-3.5 sm:space-y-4 animate-fade-in">
          {/* Felső hivatalos fejléckártya */}
          <div className="bg-white border border-slate-300 border-t-4 border-t-mo-blue rounded-[2px] shadow-sm p-3.5 sm:p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider bg-mo-blue text-white px-2 py-0.5 rounded-[2px]">
                    Történet mód
                  </span>
                  <span
                    data-story-hub-count="true"
                    className="text-[10px] font-mono font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded-[2px]"
                  >
                    {doneCount}/{STORY_CHAPTERS.length} fejezet teljesítve
                  </span>
                  <span className="text-[10px] font-extrabold bg-amber-50 text-amber-950 border border-amber-300 px-2 py-0.5 rounded-[2px]">
                    Rang: {rankInfo.title}
                  </span>
                </div>
                <h1 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
                  A Sorszámtól a Főigazgatóig
                </h1>
                <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                  Négy fejezet a váróteremtől az Országos Mintahivatalig — bármelyik Kormányablakot szabadon választhatod, minden fejezet kötelező animált átvezetővel és bónuszokkal épül egymásra.
                </p>
              </div>

              <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  data-story-open-intro="true"
                  onClick={() => onOpenStoryIntro?.('opening')}
                  className="h-9 px-2.5 sm:px-3 rounded-[2px] bg-slate-100 hover:bg-blue-50 border border-slate-300 text-slate-800 hover:text-mo-blue font-bold text-[11px] sm:text-xs inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <i className="fa-solid fa-film text-mo-blue text-[11px]"></i>
                  <span>Bevezető kisfilm</span>
                </button>
                <button
                  type="button"
                  onClick={onExitToMenu}
                  className="h-9 px-2.5 sm:px-3 rounded-[2px] bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold text-[11px] sm:text-xs inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <i className="fa-solid fa-arrow-left text-[11px]"></i>
                  <span className="hidden sm:inline">Vissza a portálra</span>
                  <span className="sm:hidden">Portál</span>
                </button>
                {renderMobileMenuButton()}
              </div>
            </div>

            {/* 4 szegmensű előrehaladás sáv */}
            <div className="space-y-1.5 pt-1">
              <div className="grid grid-cols-4 gap-1.5">
                {STORY_CHAPTERS.map((ch) => {
                  const done = doneSet.has(ch.id);
                  const unlocked = isStoryChapterUnlocked(ch.id, completedIds);
                  const isCurrent = !allDone && currentChapter.id === ch.id;
                  return (
                    <div
                      key={ch.id}
                      title={`${ch.chapterTag}: ${ch.title}`}
                      className={`h-2 rounded-[1px] ${
                        done
                          ? 'bg-emerald-500'
                          : isCurrent
                          ? 'bg-mo-blue'
                          : unlocked
                          ? 'bg-blue-300'
                          : 'bg-slate-200'
                      }`}
                    ></div>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-semibold text-slate-500">
                <span>
                  {allDone
                    ? '★ Gratulálunk! Elérted az Országos Mintahivatalt — mind a 4 fejezet kész!'
                    : `Következő cél: ${currentChapter.chapterTag} — ${currentChapter.title}`}
                </span>
                <span>Szabad hivatalválasztás • szigorú fejezetsorrend</span>
              </div>
            </div>
          </div>

          {/* Új történet indító kártya */}
          {showWelcomeIntroStrip && (
            <div
              data-story-welcome-intro="true"
              className="bg-slate-900 text-white border border-slate-700 border-l-4 border-l-amber-400 rounded-[2px] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
            >
              <div className="space-y-1 min-w-0">
                <div className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-amber-300">
                  Új karrier kezdete • Bevezető jelenet + Prológus
                </div>
                <div className="text-sm font-extrabold leading-snug">
                  Kezdd el az utadat a várótermi széktől az Országos Mintahivatalig!
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Indításkor automatikusan lejátszódik a bevezető kisfilm (bármikor átugorható vagy hangosítva nézhető), majd rögtön a Prológusba lépsz.
                </p>
              </div>
              <div className="flex items-stretch sm:items-center shrink-0">
                <button
                  type="button"
                  data-story-start-campaign="true"
                  onClick={() => onLaunchChapter?.('prologue')}
                  className="h-10 px-5 rounded-[2px] bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs inline-flex items-center justify-center gap-1.5 whitespace-nowrap shadow-sm"
                >
                  <i className="fa-solid fa-play text-[10px]"></i>
                  <span>Történet indítása →</span>
                </button>
              </div>
            </div>
          )}

          {/* A 4 fejezet szigorúan szekvenciális aktalistája */}
          <div className="space-y-2.5 sm:space-y-3">
            {STORY_CHAPTERS.map((ch) => {
              const done = doneSet.has(ch.id);
              const unlocked = isStoryChapterUnlocked(ch.id, completedIds);
              const isCurrent = !allDone && !done && unlocked && currentChapter.id === ch.id;
              const lockReason = !unlocked ? getChapterLockReason(ch.id, completedIds) : '';
              const style = ACCENT_STYLES[ch.accent] || ACCENT_STYLES.blue;

              return (
                <article
                  key={ch.id}
                  data-story-hub-chapter={ch.id}
                  data-story-chapter-state={done ? 'completed' : unlocked ? 'active' : 'locked'}
                  className={`rounded-[2px] border p-3.5 sm:p-4 transition-colors ${
                    done
                      ? 'bg-white border-emerald-400 border-l-4 border-l-emerald-600 shadow-sm'
                      : isCurrent
                      ? `bg-white border-2 ${style.activeCard} shadow-md`
                      : unlocked
                      ? 'bg-white border-slate-300 shadow-sm'
                      : 'bg-slate-100/85 border-slate-300 opacity-80'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                    {/* Ikon */}
                    <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-[2px] border flex items-center justify-center shrink-0 text-base sm:text-lg ${
                      done
                        ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
                        : unlocked
                        ? style.iconBg
                        : 'bg-slate-200 text-slate-500 border-slate-300'
                    }`}>
                      <i className={`fa-solid ${done ? 'fa-circle-check' : unlocked ? ch.icon : 'fa-lock'}`}></i>
                    </div>

                    {/* Tartalom */}
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          <span className={`text-[10px] font-mono font-extrabold uppercase px-1.5 py-0.5 rounded-[2px] border shrink-0 ${
                            done
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                              : isCurrent
                              ? 'bg-mo-blue text-white border-mo-blue-dark'
                              : 'bg-slate-200 text-slate-700 border-slate-300'
                          }`}>
                            {ch.chapterTag}
                          </span>
                          <h2 className={`text-sm sm:text-base font-extrabold leading-snug ${
                            unlocked ? 'text-slate-900' : 'text-slate-600'
                          }`}>
                            {ch.title}
                          </h2>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          {done ? (
                            <span className="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded-full">
                              ✓ Teljesítve
                            </span>
                          ) : isCurrent ? (
                            <span className="text-[10px] font-extrabold uppercase bg-mo-blue text-white px-2 py-0.5 rounded-full">
                              ★ Aktuális fejezet
                            </span>
                          ) : !unlocked ? (
                            <span className="text-[10px] font-extrabold uppercase bg-slate-200 text-slate-700 border border-slate-400 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                              <i className="fa-solid fa-lock text-[9px]"></i>
                              <span>Zárolva</span>
                            </span>
                          ) : null}
                        </div>
                      </div>

                      <p className={`text-xs leading-relaxed italic ${unlocked ? 'text-slate-700' : 'text-slate-500'}`}>
                        „{ch.storyLine}”
                      </p>

                      {ch.id === 'chapter_3' && (
                        <div
                          data-story-hub-ch3-acts="true"
                          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-0.5"
                        >
                          {CHAPTER_3_STORY_ACTS.map((act) => {
                            const actDone = done || Boolean(ch3SaveProg?.doneMap?.[act.id]);
                            const actActive = !done && Boolean(ch3SaveProg?.currentAct?.id === act.id);
                            return (
                              <div
                                key={act.id}
                                className={`rounded-[2px] border px-2 py-1.5 text-[10.5px] leading-tight ${
                                  actDone
                                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                    : actActive
                                    ? 'bg-blue-50 border-mo-blue/60 text-mo-blue-dark'
                                    : 'bg-slate-50 border-slate-200 text-slate-600'
                                }`}
                                title={act.goalSummary}
                              >
                                <div className="font-mono font-extrabold text-[9.5px] flex items-center justify-between gap-1">
                                  <span>{act.tag}</span>
                                  {actDone && <i className="fa-solid fa-check text-emerald-600 text-[9px]"></i>}
                                </div>
                                <div className="font-bold truncate mt-0.5">{act.shortLabel}</div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {unlocked ? (
                        <div className="bg-slate-50 border border-slate-200 rounded-[2px] px-2.5 py-1.5 text-[11px] text-slate-700 flex items-start gap-2">
                          <i className="fa-solid fa-bullseye text-mo-blue mt-0.5 shrink-0 text-[10px]"></i>
                          <span>
                            <strong>Cél:</strong> {ch.goalLine}
                          </span>
                        </div>
                      ) : (
                        <div className="bg-slate-200/70 border border-slate-300 rounded-[2px] px-2.5 py-1.5 text-[11px] text-slate-700 flex items-start gap-2">
                          <i className="fa-solid fa-lock text-slate-500 mt-0.5 shrink-0 text-[10px]"></i>
                          <span className="font-semibold">{lockReason}</span>
                        </div>
                      )}

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-0.5">
                        <div className={`text-[11px] font-bold inline-flex items-center gap-1.5 ${
                          done ? 'text-emerald-800' : unlocked ? 'text-mo-blue-dark' : 'text-slate-500'
                        }`}>
                          <i className={`fa-solid ${done ? 'fa-circle-check text-emerald-600' : 'fa-gift text-amber-600'} text-[10px] shrink-0`}></i>
                          <span>
                            {done ? `Aktív bónusz: ${ch.bonusShort}` : `Jutalom: ${ch.bonusShort}`}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {done ? (
                            <>
                              {onViewTransition && (
                                <button
                                  type="button"
                                  data-story-view-transition={ch.id}
                                  onClick={() => onViewTransition(ch.id)}
                                  className="h-9 px-3 rounded-[2px] bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
                                >
                                  <i className="fa-solid fa-film text-mo-blue text-[11px]"></i>
                                  <span>Átvezető jelenet</span>
                                </button>
                              )}
                              <button
                                type="button"
                                data-story-launch-chapter={ch.id}
                                onClick={() => onLaunchChapter?.(ch.id)}
                                className="h-9 px-3.5 rounded-[2px] bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
                              >
                                <i className="fa-solid fa-rotate-right text-[10px]"></i>
                                <span>Újrajátszás</span>
                              </button>
                            </>
                          ) : unlocked ? (
                            <>
                              {ch.id === 'chapter_3' && hasStoryCareerAutosave && onResumeStoryCareer && (
                                <button
                                  type="button"
                                  data-story-resume-career="true"
                                  onClick={onResumeStoryCareer}
                                  className="h-9 px-3.5 rounded-[2px] bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs inline-flex items-center gap-1.5 whitespace-nowrap shadow-sm"
                                >
                                  <i className="fa-solid fa-play text-[10px]"></i>
                                  <span>Folytatás ({careerAutosave.simState?.day || 1}. nap)</span>
                                </button>
                              )}
                              <button
                                type="button"
                                data-story-launch-chapter={ch.id}
                                onClick={() => onLaunchChapter?.(ch.id)}
                                className="h-9 px-4 rounded-[2px] bg-mo-blue hover:bg-mo-blue-dark text-white font-extrabold text-xs inline-flex items-center justify-center gap-1.5 whitespace-nowrap shadow-sm transition-colors"
                              >
                                <span>{ch.id === 'chapter_3' ? '3. fejezet indítása →' : `${ch.chapterTag} indítása →`}</span>
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              disabled
                              data-story-locked-chapter={ch.id}
                              aria-disabled="true"
                              className="h-9 px-3.5 rounded-[2px] bg-slate-200 border border-slate-300 text-slate-500 font-bold text-xs inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-not-allowed"
                            >
                              <i className="fa-solid fa-lock text-[10px]"></i>
                              <span>Zárolva</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Alsó összegző + diszkrét újrakezdés */}
          <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
            <div className="text-slate-700">
              <strong className="text-slate-900">Feloldott sztori-bónuszok:</strong>{' '}
              <span className="font-mono font-bold text-emerald-800">{unlockedBonusCount} db aktív</span>
              <span className="text-slate-500"> • A Küldetések és a Szabadjáték önálló módokként bármikor elérhetők a főmenüből.</span>
            </div>

            {onResetStoryProgress && (
              !confirmReset ? (
                <button
                  type="button"
                  data-story-hub-reset="true"
                  onClick={() => setConfirmReset(true)}
                  className="text-[11px] font-bold text-slate-500 hover:text-red-700 underline shrink-0 self-start sm:self-center"
                >
                  Történet mód újrakezdése
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-1.5 bg-red-50 border border-red-300 rounded-[2px] px-2.5 py-1.5 text-[11px] shrink-0">
                  <span className="font-bold text-red-900">Biztosan nullázod (0/4)?</span>
                  <button
                    type="button"
                    data-story-hub-reset-confirm="true"
                    onClick={() => {
                      onResetStoryProgress();
                      setConfirmReset(false);
                    }}
                    className="px-2 py-0.5 rounded-[2px] bg-red-700 hover:bg-red-800 text-white font-bold"
                  >
                    Igen
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2 py-0.5 rounded-[2px] bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold"
                  >
                    Mégse
                  </button>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      <div className="hidden md:block">{renderSzechenyiBadge()}</div>
      {renderSystemAlertModal()}
      {renderNewsArticleModal()}
      {renderMobileMenuModal()}
      <ManagerDiplomaModal
        isOpen={diplomaModalOpen}
        diploma={managerDiploma}
        onClose={closeDiplomaModalCb}
        onChangeHolderName={changeDiplomaHolderNameCb}
        onDownloadPng={downloadDiplomaPngCb}
        onDownloadPdf={downloadDiplomaPdfCb}
        onOpenAchievements={openAchievementsFromDiplomaCb}
        canStartCareer={false}
      />
      {renderCareerFinaleModal()}
      <PrivacyCookieModal
        isOpen={privacyModalOpen}
        onClose={closePrivacyModalCb}
        privacyReadUnlocked={unlockedAchievements.includes('privacy_reader')}
        onMarkRead={acknowledgePrivacyCb}
      />
      {renderEnglishEasterEggModal()}
    </div>
  );
}
