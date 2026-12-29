import { ManagerDiplomaModal } from '../components/ManagerDiplomaModal';
import { PrivacyCookieModal } from '../components/PrivacyCookieModal';
import { StoryChapterBanner } from '../components/StoryChapterBanner';

export default function ClerkEndView({
  acknowledgePrivacyCb,
  activeStoryChapter = null,
  changeDiplomaHolderNameCb,
  closeDiplomaModalCb,
  closePrivacyModalCb,
  completedStoryChapters = [],
  confirmExitToMenu,
  diplomaModalOpen,
  downloadDiplomaPdfCb,
  downloadDiplomaPngCb,
  homeOfficeName = '',
  managerDiploma,
  onOpenOfficeMenu,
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
  setupConfig,
  simState,
  startGame,
  onStartCareer,
  onStartChallenges,
  onOpenProfile,
  onOpenStoryTransition,
  storySessionActive = false,
  storyClerkChapterCompleted = false,
  unlockedAchievements,
}) {
  const ev = simState.clerkEvaluation || {
    served: simState.clerkStats?.served || 0,
    perfect: simState.clerkStats?.perfect || 0,
    mistakes: simState.clerkStats?.mistakes || 0,
    commission: simState.clerkStats?.commission || 0,
    bestStreak: simState.clerkStats?.bestStreak || 0,
    accuracy: 100,
    rankTitle: 'Hivatali Bélyegzőmester',
    verdict: 'A Járási Hivatalvezető elismerő kézfogással és egy meleg kávéval nyugtázta a szolgálatát.'
  };
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-mo-bg text-slate-800">
      {renderHiddenFileInput()}
      {renderLeftIconStrip()}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto overflow-x-hidden pb-44 md:pb-40">
        {storySessionActive && activeStoryChapter && (
          <StoryChapterBanner
            activeChapter={activeStoryChapter}
            completedChapterIds={completedStoryChapters}
            homeOfficeName={homeOfficeName || setupConfig.selectedOffice?.name || ''}
            liveGoalText={
              storyClerkChapterCompleted
                ? '1. fejezet teljesítve — Dr. Pecséthy Béla behívója vár!'
                : `Kiszolgált ügyfelek: ${ev.served}/3 (vagy 12:00-s műszak)`
            }
            goalDone={storyClerkChapterCompleted}
          />
        )}
        <div className="p-3 sm:p-4 md:p-8 flex-1">
          <div className="max-w-2xl mx-auto bg-white border-t-4 border-sky-600 rounded shadow-xl p-4 sm:p-5 md:p-7 space-y-5 animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider bg-sky-100 text-sky-900 border border-sky-300 px-2 py-0.5 rounded">
                  {storySessionActive ? 'Történet mód • 1. fejezet lezárva' : 'Ügyintézői Szolgálat • Műszak Lezárva'}
                </span>
                <h2 className="text-xl font-extrabold text-mo-blue mt-1.5">
                  Járási Hivatalvezetői Értékelőlap
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {setupConfig.selectedOffice?.name || 'Kormányablak'} • 1. sz. Ügyfélszolgálati Ablak
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {onOpenOfficeMenu && (
                  <button
                    type="button"
                    data-clerk-office-menu="true"
                    onClick={onOpenOfficeMenu}
                    className="hidden md:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-[2px] border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs"
                    title="Hivatali Menü megnyitása (Esc)"
                  >
                    <i className="fa-solid fa-bars text-[11px]"></i>
                    <span>Hivatali Menü</span>
                  </button>
                )}
                {renderMobileMenuButton()}
                <div className="w-12 h-12 rounded-full bg-amber-100 border-2 border-amber-400 flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-award text-amber-600 text-2xl"></i>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-mo-blue to-sky-700 text-white rounded p-4 shadow-sm">
              <div className="text-[10px] uppercase font-bold text-blue-100">Hivatalos Minősítés</div>
              <div className="text-lg sm:text-xl font-extrabold mt-0.5">{ev.rankTitle}</div>
              <p className="text-xs text-blue-100 mt-1 leading-relaxed">{ev.verdict}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
              <div className="bg-slate-50 border border-slate-200 rounded p-3">
                <div className="text-[10px] font-bold uppercase text-slate-500">Elintézett ügy</div>
                <div className="text-2xl font-mono font-black text-mo-blue mt-0.5">{ev.served} db</div>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded p-3">
                <div className="text-[10px] font-bold uppercase text-emerald-700">Hibátlan ügy</div>
                <div className="text-2xl font-mono font-black text-emerald-700 mt-0.5">{ev.perfect} db</div>
              </div>
              <div className="bg-red-50 border border-red-200 rounded p-3">
                <div className="text-[10px] font-bold uppercase text-red-700">Alaki hiba</div>
                <div className="text-2xl font-mono font-black text-red-700 mt-0.5">{ev.mistakes} db</div>
              </div>
              <div className="bg-sky-50 border border-sky-200 rounded p-3">
                <div className="text-[10px] font-bold uppercase text-sky-800">Pontosság</div>
                <div className="text-2xl font-mono font-black text-sky-800 mt-0.5">{ev.accuracy}%</div>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded p-3">
                <div className="text-[10px] font-bold uppercase text-amber-800">Hibátlan széria</div>
                <div className="text-2xl font-mono font-black text-amber-800 mt-0.5">{ev.bestStreak} db</div>
              </div>
              <div className="bg-emerald-50 border border-emerald-300 rounded p-3">
                <div className="text-[10px] font-bold uppercase text-emerald-800">Összes jutalék</div>
                <div className="text-xl font-mono font-black text-emerald-700 mt-1">+{ev.commission.toLocaleString()} Ft</div>
              </div>
            </div>

            {storySessionActive && !storyClerkChapterCompleted && (
              <div
                data-clerk-story-incomplete="true"
                className="bg-amber-50 border border-amber-400 border-l-4 border-l-amber-600 rounded-[2px] px-3.5 py-2.5 text-xs text-amber-950 flex items-start gap-2"
              >
                <i className="fa-solid fa-triangle-exclamation text-amber-600 mt-0.5 shrink-0"></i>
                <span>
                  <strong>Az 1. fejezet még nincs teljesítve:</strong> szolgálj ki legalább <strong>3 ügyfelet</strong> (vagy vidd végig a műszakot 12:00-ig legalább 1 üggyel) a 2. fejezet feloldásához!
                </span>
              </div>
            )}

            <div className="space-y-3 pt-2 border-t border-slate-200">
              {storySessionActive ? (
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={startGame}
                    className={`font-bold text-xs py-2 px-3.5 rounded ${
                      storyClerkChapterCompleted
                        ? 'bg-white hover:bg-slate-100 text-mo-blue border border-mo-blue/40'
                        : 'w-full sm:w-auto sm:ml-auto bg-mo-blue hover:bg-mo-blue-dark text-white font-extrabold shadow'
                    }`}
                  >
                    {storyClerkChapterCompleted ? 'Új Ügyintézői Műszak' : 'Műszak újrapróbálása →'}
                  </button>

                  {storyClerkChapterCompleted && onOpenStoryTransition && (
                    <button
                      type="button"
                      data-clerk-open-appointment="true"
                      onClick={onOpenStoryTransition}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs py-2.5 px-4 rounded shadow flex items-center justify-center gap-1.5"
                    >
                      <i className="fa-solid fa-film text-amber-300"></i>
                      <span>Dr. Pecséthy Béla behívója → 2. fejezet: Betanulás</span>
                    </button>
                  )}
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <div className="flex flex-wrap gap-2">
                      {onOpenProfile ? (
                        <button
                          type="button"
                          onClick={onOpenProfile}
                          className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs py-2 px-3 rounded flex items-center gap-1.5"
                        >
                          <i className="fa-solid fa-landmark text-slate-600"></i> Díszterem
                        </button>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={startGame}
                      className="bg-mo-blue hover:bg-mo-blue-dark text-white font-extrabold text-xs py-2.5 px-4 rounded shadow"
                    >
                      Új Ügyintézői Műszak →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {onStartCareer && (
                      <button
                        type="button"
                        onClick={onStartCareer}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2 px-3 rounded flex items-center justify-center gap-1.5"
                      >
                        <i className="fa-solid fa-briefcase"></i> Hivatalvezetői Karrier →
                      </button>
                    )}
                    {onStartChallenges && (
                      <button
                        type="button"
                        onClick={onStartChallenges}
                        className="bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 font-bold text-xs py-2 px-3 rounded flex items-center justify-center gap-1.5"
                      >
                        <i className="fa-solid fa-trophy text-amber-600"></i> Küldetések
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={confirmExitToMenu}
                      className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs py-2 px-3 rounded"
                    >
                      Vissza a főmenübe
                    </button>
                  </div>
                </>
              )}
            </div>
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
