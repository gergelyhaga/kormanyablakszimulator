import { useEffect, useState } from 'react';
import { AchievementsModal } from '../components/AchievementsModal';
import { CitizenPassportModal } from '../components/CitizenPassportModal';
import { HelpTooltipButton } from '../components/HelpTooltipButton';
import { ManagerDiplomaModal } from '../components/ManagerDiplomaModal';
import { PrivacyCookieModal } from '../components/PrivacyCookieModal';
import { ShareStoryModal } from '../components/ShareStoryModal';
import { OktatasiTutorialPanel, TutorialBriefingModal } from '../components/TutorialPanel';
import { CATEGORIES, SPECIAL_CASES } from '../data/categories';
import { evaluateChallengeProgress, getChallengeById } from '../data/challenges';
import { CLERK_TRAITS, COSTS, MAX_DESKS, WAITING_ROOM_UPGRADES } from '../data/gameplay';
import { CAREER_FINALE_CONFIG } from '../data/offices';
import { TUTORIAL_STEPS } from '../data/tutorial';
import { getOfficeCareerProfile, getUncoveredOfficeIntervals } from '../engine/simulation';
import { isStoryMilestoneDay } from '../engine/storyCard';

export default function EndOfDayView({
  achievementsModalOpen,
  acknowledgePrivacyCb,
  addNotificationCb,
  buyAutoCoffeeMachine,
  buyNewDesk,
  buyWaitingRoomUpgrade,
  changeDiplomaHolderNameCb,
  changePassportHolderNameCb,
  citizenPassport,
  closeAchievementsModalCb,
  closeDiplomaModalCb,
  closePassportModalCb,
  closePrivacyModalCb,
  closeStoryCardModalCb,
  closeTutorialBriefingCb,
  completedChallenges = [],
  confirmExitToMenu,
  developSpecialModule,
  diplomaModalOpen,
  downloadDiplomaPdfCb,
  downloadDiplomaPngCb,
  downloadStoryPngCb,
  eodDesksCollapseTipDismissed,
  eodDesksCollapsed,
  eodNoticesCollapsed,
  exitModalOpen,
  fireClerk,
  fireGuard,
  fireItAdmin,
  gameMode,
  getDeskRepairCost,
  getPendingEndOfDayCosts,
  getTotalRepairAllCost,
  handleCloseHourChange,
  handleExportPassportJsonCb,
  handleNextDay,
  handleOpenHourChange,
  handleSaveGameToFile,
  handleStartCareerFromTutorial,
  handleStartChallengesFromMode,
  hireClerk,
  hireGuard,
  hireItAdmin,
  managerDiploma,
  openAchievementsFromDiplomaCb,
  openCareerDiplomaFromAchievementsCb,
  openCareerFinaleModal,
  openDiplomaFromAchievementsCb,
  openDiplomaModal,
  openOfficeProfile,
  openOfficeStoryCard,
  openTutorialBriefingCb,
  passportModalOpen,
  privacyModalOpen,
  renderCareerFinaleModal,
  renderEnglishEasterEggModal,
  renderHiddenFileInput,
  renderLeftIconStrip,
  renderMobileMenuButton,
  renderMobileMenuModal,
  renderNewsArticleModal,
  renderPassportFileInput,
  renderSystemAlertModal,
  renderSzechenyiBadge,
  repairAllDesks,
  repairDesk,
  restartChallengeCb,
  scrollToTutorialAnchor,
  setAchievementsModalOpen,
  setEodDesksCollapseTipDismissed,
  setEodDesksCollapsed,
  setEodNoticesCollapsed,
  setExitModalOpen,
  setGameMenuOpen,
  setInGameGuideOpen,
  setTutorialCollapsed,
  setupConfig,
  simState,
  speed,
  storyCardModalData,
  trainClerkSpecial,
  triggerFileLoadDialog,
  triggerPassportImportCb,
  tutorialBriefingOpen,
  tutorialCollapsed,
  tutorialStep,
  unlockCategory,
  unlockedAchievements,
  updateShift,
  upgradeDeskLevel,
}) {
  const [waitingRoomCollapsed, setWaitingRoomCollapsed] = useState(false);
  const [eodActiveTab, setEodActiveTab] = useState('summary');

  const summary = simState.endOfDaySummary;
  const { salaries: projectedSalaries, guardCosts, itCosts, overtimePay, overheadCost, totalCosts: totalDailyCosts } = getPendingEndOfDayCosts(simState, setupConfig);
  const projectedAfterWages = simState.money - totalDailyCosts;
  const repairAllCost = getTotalRepairAllCost();
  const hiredClerksCount = simState.desks.filter(d => !!d.clerk).length;
  const officeProfile = getOfficeCareerProfile(setupConfig.selectedOffice);
  const unlockedCatCount = (simState.unlockedCategories || [1]).length;
  const unlockedSpecCount = (simState.unlockedSpecialDevs || []).length;
  const finaleCriteria = [
    {
      id: 'jurisdiction',
      label: 'Teljes hatáskör (7 ügykör + 3 K-9xx)',
      done: unlockedCatCount >= CATEGORIES.length && unlockedSpecCount >= SPECIAL_CASES.length,
      status: `${unlockedCatCount}/${CATEGORIES.length} • ${unlockedSpecCount}/${SPECIAL_CASES.length}`
    },
    {
      id: 'desks',
      label: `Min. ${CAREER_FINALE_CONFIG.minDesks} aktív ablak személyzettel`,
      done: simState.desks.length >= CAREER_FINALE_CONFIG.minDesks && hiredClerksCount >= CAREER_FINALE_CONFIG.minDesks,
      status: `${Math.min(simState.desks.length, hiredClerksCount)}/${CAREER_FINALE_CONFIG.minDesks}`
    },
    {
      id: 'reputation',
      label: `${CAREER_FINALE_CONFIG.minReputation}%+ Elégedettségi Index`,
      done: simState.reputation >= CAREER_FINALE_CONFIG.minReputation,
      status: `${simState.reputation}%`
    },
    {
      id: 'finance',
      label: `Min. ${CAREER_FINALE_CONFIG.minDay}. nap & stabil tartalék`,
      done: simState.day >= CAREER_FINALE_CONFIG.minDay && projectedAfterWages >= 0 && (simState.insolvencyDays || 0) === 0,
      status: `${simState.day}/${CAREER_FINALE_CONFIG.minDay} nap`
    }
  ];
  const allFinaleCriteriaMet = gameMode === 'normal' && finaleCriteria.every(c => c.done);
  const currentChallengeScenario = gameMode === 'challenge' ? getChallengeById(simState.challengeId) : null;
  const challengeProgress = currentChallengeScenario
    ? evaluateChallengeProgress(currentChallengeScenario, simState, projectedAfterWages)
    : null;
  const currentTutId = (gameMode === 'tutorial' && simState.day === 1) ? TUTORIAL_STEPS[tutorialStep]?.id : null;

  useEffect(() => {
    if (currentTutId === 'eod_waiting_room') {
      setWaitingRoomCollapsed(false);
    }
    if (currentTutId === 'eod_unlock_cat' || currentTutId === 'eod_waiting_room' || currentTutId === 'eod_hire_support') {
      setEodActiveTab('upgrades');
    } else if (currentTutId === 'eod_upgrade_desk') {
      setEodActiveTab('desks');
    } else if (currentTutId === 'eod_start_day2') {
      setEodActiveTab('summary');
    }
  }, [currentTutId]);

  const handleTabbedScrollToTarget = (elementId) => {
    if (elementId === 'tutorial-eod-desks') {
      setEodActiveTab('desks');
    } else if (
      elementId === 'tutorial-eod-categories' ||
      elementId === 'tutorial-eod-waiting-room' ||
      elementId === 'tutorial-eod-support'
    ) {
      setEodActiveTab('upgrades');
      if (elementId === 'tutorial-eod-waiting-room') setWaitingRoomCollapsed(false);
    } else if (elementId === 'tutorial-eod-nextday') {
      setEodActiveTab('summary');
    }
    setTimeout(() => scrollToTutorialAnchor?.(elementId), 70);
  };

  const coverageCheck = gameMode !== 'tutorial'
    ? getUncoveredOfficeIntervals(simState.desks, setupConfig.openHour, setupConfig.closeHour)
    : { uncoveredHours: [], intervals: [], formatted: '' };
  const showCoverageGapHint = coverageCheck.intervals.length > 0 && !(gameMode === 'challenge' && currentChallengeScenario && simState.day >= currentChallengeScenario.targetDays);
  const eodTutorialChecklist = gameMode === 'tutorial' && simState.day === 1 ? [
    { id: 'cat', label: 'Ügykör-engedély (TULAJDON, LAKCÍM)', done: (simState.unlockedCategories || [1]).length >= 2, active: currentTutId === 'eod_unlock_cat', scrollTarget: 'tutorial-eod-categories' },
    { id: 'waitingRoom', label: 'Várótermi fejlesztés (komfort)', done: (simState.waitingRoomUpgrades || []).length >= 1, active: currentTutId === 'eod_waiting_room', scrollTarget: 'tutorial-eod-waiting-room' },
    { id: 'desk', label: 'Ablak Szakvizsga (+20% sebesség)', done: simState.desks.some(d => (d.level || 1) >= 2), active: currentTutId === 'eod_upgrade_desk', scrollTarget: 'tutorial-eod-desks' },
    { id: 'support', label: 'Háttérszolgálat (Őrség vagy IT +)', done: (simState.guards || 0) + (simState.itAdmins || 0) >= 1, active: currentTutId === 'eod_hire_support', scrollTarget: 'tutorial-eod-support' }
  ] : null;
  const eodPendingCount = eodTutorialChecklist ? eodTutorialChecklist.filter(c => !c.done).length : 0;
  const tutEodDone = eodPendingCount === 0;

  const isUpgradeTutActive = currentTutId === 'eod_unlock_cat' || currentTutId === 'eod_waiting_room' || currentTutId === 'eod_hire_support';
  const isDeskTutActive = currentTutId === 'eod_upgrade_desk';

  const nextDayLabel = gameMode === 'tutorial' && simState.day >= 2
    ? 'Betanulás Befejezése ✓'
    : gameMode === 'tutorial' && simState.day === 1 && !tutEodDone
    ? `Következő nap (${eodPendingCount} feladat)`
    : gameMode === 'challenge' && currentChallengeScenario && simState.day >= currentChallengeScenario.targetDays
    ? 'Küldetés Kiértékelése ✓'
    : 'Következő Munkanap →';

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-mo-bg text-slate-800">
      {renderHiddenFileInput()}
      {renderLeftIconStrip()}
      <div className="flex-1 p-2.5 sm:p-4 md:p-5 overflow-y-auto overflow-x-hidden pb-36 lg:pb-12">
        {gameMode === 'tutorial' && simState.day === 1 && TUTORIAL_STEPS[tutorialStep] && (
          <div className="max-w-6xl mx-auto mb-3 rounded overflow-hidden shadow-md border border-[#b5cbbd] animate-fade-in">
            <OktatasiTutorialPanel
              step={TUTORIAL_STEPS[tutorialStep]}
              day={simState.day}
              speed={speed}
              serverOffline={false}
              collapsed={tutorialCollapsed}
              onToggleCollapse={() => setTutorialCollapsed(prev => !prev)}
              onOpenGuide={() => { setInGameGuideOpen(true); setGameMenuOpen(true); }}
              eodChecklist={eodTutorialChecklist}
              onScrollToTarget={handleTabbedScrollToTarget}
              onOpenBriefing={openTutorialBriefingCb}
            />
          </div>
        )}
        {gameMode === 'tutorial' && simState.day >= 2 && (
          <div className="max-w-6xl mx-auto mb-3 rounded overflow-hidden shadow-md border border-[#b5cbbd] animate-fade-in">
            <OktatasiTutorialPanel
              day={simState.day}
              isGraduation={true}
              collapsed={false}
              onStartCareer={handleStartCareerFromTutorial}
              onStartChallenges={handleStartChallengesFromMode}
              onOpenProfile={() => openOfficeProfile?.('documents')}
              onFinishTutorial={handleNextDay}
              onOpenDiploma={openDiplomaModal}
              onOpenAchievements={() => setAchievementsModalOpen(true)}
            />
          </div>
        )}

        <div className="max-w-6xl mx-auto space-y-3 animate-fade-in">
          {/* KÖZÖS FEJLÉC ÉS 3 FÜL */}
          <div className="bg-white border border-slate-300 border-t-4 border-t-mo-blue rounded shadow overflow-hidden">
            <div className="p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm sm:text-base font-extrabold text-mo-blue uppercase truncate">
                      {simState.day}. Munkanap Zárása
                    </h2>
                    <HelpTooltipButton
                      text="A nap végi záráson 3 fülön tekintheti át a napi mérleget, a beosztásokat és a hivatali fejlesztéseket."
                      label="Nap végi zárás súgó"
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 truncate">
                    {setupConfig.selectedOffice?.name || 'Kormányablak'} • Nyitvatartás: <span className="font-mono font-bold text-slate-700">{setupConfig.openHour}:00–{setupConfig.closeHour}:00</span>
                  </p>
                </div>
                <div className="shrink-0 lg:hidden">{renderMobileMenuButton()}</div>
              </div>

              <div className="hidden lg:flex items-center gap-2 shrink-0">
                <div className={`px-2.5 py-1 rounded border text-xs flex items-center gap-1.5 ${
                  (gameMode === 'normal' || gameMode === 'challenge') && projectedAfterWages < 0
                    ? 'bg-red-50 border-red-300 text-red-700'
                    : 'bg-slate-50 border-slate-300 text-slate-700'
                }`}>
                  <span className="text-[10px] font-bold uppercase text-slate-500">Várható:</span>
                  <strong className="font-mono">
                    {gameMode === 'sandbox' ? '∞ Ft' : `${projectedAfterWages.toLocaleString()} Ft`}
                  </strong>
                </div>
                <div className="px-2.5 py-1 rounded border border-slate-300 bg-slate-50 text-xs flex items-center gap-1">
                  <i className={`fa-solid fa-face-smile ${simState.reputation >= 75 ? 'text-emerald-600' : simState.reputation >= 45 ? 'text-amber-500' : 'text-red-600'}`}></i>
                  <strong className="font-mono">{simState.reputation}%</strong>
                </div>
                <button
                  type="button"
                  onClick={handleSaveGameToFile}
                  title="Mentés fájlba (.json)"
                  className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold text-xs px-2.5 py-1.5 rounded inline-flex items-center gap-1"
                >
                  <i className="fa-solid fa-floppy-disk text-mo-blue"></i>
                  <span className="hidden xl:inline">Mentés</span>
                </button>
                <button
                  type="button"
                  onClick={triggerFileLoadDialog}
                  title="Mentés betöltése (.json)"
                  className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold text-xs px-2.5 py-1.5 rounded inline-flex items-center gap-1"
                >
                  <i className="fa-solid fa-folder-open text-mo-blue"></i>
                  <span className="hidden xl:inline">Betöltés</span>
                </button>
                <button
                  type="button"
                  onClick={() => setExitModalOpen(true)}
                  title="Visszalépés a Főmenübe"
                  className="bg-white hover:bg-red-50 border border-slate-300 hover:border-red-300 text-slate-700 hover:text-red-700 font-bold text-xs px-2.5 py-1.5 rounded inline-flex items-center gap-1"
                >
                  <i className="fa-solid fa-house"></i>
                  <span className="hidden xl:inline">Főmenü</span>
                </button>
                <button
                  id="tutorial-eod-nextday"
                  type="button"
                  onClick={handleNextDay}
                  className={`font-extrabold py-1.5 px-4 rounded shadow-sm text-xs whitespace-nowrap transition-colors ${
                    gameMode === 'tutorial' && simState.day === 1 && !tutEodDone
                      ? 'bg-slate-300 hover:bg-slate-400 text-slate-700'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white a11y-invert'
                  } ${gameMode === 'tutorial' && ((simState.day === 1 && currentTutId === 'eod_start_day2') || simState.day >= 2) ? 'tutorial-spotlight' : ''}`}
                >
                  {nextDayLabel}
                </button>
              </div>
            </div>

            {showCoverageGapHint && (
              <div
                data-coverage-inline-warning="true"
                className="mx-3 sm:mx-4 mb-2.5 bg-amber-50 border border-amber-400 border-l-4 border-l-amber-600 text-amber-950 text-[11px] font-bold px-3 py-1.5 rounded-[2px] flex flex-wrap items-center justify-between gap-2"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <i className="fa-solid fa-triangle-exclamation text-amber-700 shrink-0"></i>
                  <span className="leading-snug">Figyelem: {coverageCheck.formatted} között nincs nyitott ablak!</span>
                </div>
                <button
                  type="button"
                  onClick={() => setEodActiveTab('desks')}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-[10px] px-2.5 py-1 rounded shrink-0"
                >
                  Ablakok fül →
                </button>
              </div>
            )}

            {/* 3 TISZTA FÜL */}
            <div
              data-eod-tabs="true"
              className="bg-slate-100 border-t border-slate-200 px-1.5 sm:px-4 pt-2 flex items-end gap-1 overflow-x-auto no-scrollbar"
            >
              <button
                type="button"
                data-eod-tab="summary"
                onClick={() => setEodActiveTab('summary')}
                className={`shrink-0 px-2.5 sm:px-4 py-2 text-[11px] sm:text-xs font-extrabold rounded-t-[3px] border border-b-0 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  eodActiveTab === 'summary'
                    ? 'bg-white text-mo-blue border-slate-300 border-t-2 border-t-mo-blue -mb-px pb-[9px]'
                    : 'bg-slate-200/70 hover:bg-white/80 text-slate-600 border-transparent'
                }`}
              >
                <i className="fa-solid fa-scale-balanced text-[11px]"></i>
                <span className="sm:hidden">Mérleg</span>
                <span className="hidden sm:inline">Napi mérleg és értékelés</span>
                {gameMode === 'tutorial' && currentTutId === 'eod_start_day2' && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                )}
              </button>

              <button
                type="button"
                data-eod-tab="desks"
                onClick={() => setEodActiveTab('desks')}
                className={`shrink-0 px-2.5 sm:px-4 py-2 text-[11px] sm:text-xs font-extrabold rounded-t-[3px] border border-b-0 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  eodActiveTab === 'desks'
                    ? 'bg-white text-mo-blue border-slate-300 border-t-2 border-t-mo-blue -mb-px pb-[9px]'
                    : 'bg-slate-200/70 hover:bg-white/80 text-slate-600 border-transparent'
                }`}
              >
                <i className="fa-solid fa-desktop text-[11px]"></i>
                <span className="sm:hidden">Ablakok</span>
                <span className="hidden sm:inline">Ablakok és személyzet</span>
                <span className="font-mono text-[10px] bg-slate-100 text-slate-700 border border-slate-300 px-1 rounded">
                  {hiredClerksCount}/{simState.desks.length}
                </span>
                {showCoverageGapHint && (
                  <span className="w-4 h-4 rounded-full bg-amber-500 text-white text-[10px] font-black inline-flex items-center justify-center">!</span>
                )}
                {!showCoverageGapHint && repairAllCost > 0 && (
                  <i className="fa-solid fa-screwdriver-wrench text-amber-600 text-[10px]" title="Javítás szükséges"></i>
                )}
                {isDeskTutActive && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                )}
              </button>

              <button
                type="button"
                data-eod-tab="upgrades"
                onClick={() => setEodActiveTab('upgrades')}
                className={`shrink-0 px-2.5 sm:px-4 py-2 text-[11px] sm:text-xs font-extrabold rounded-t-[3px] border border-b-0 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  eodActiveTab === 'upgrades'
                    ? 'bg-white text-mo-blue border-slate-300 border-t-2 border-t-mo-blue -mb-px pb-[9px]'
                    : 'bg-slate-200/70 hover:bg-white/80 text-slate-600 border-transparent'
                }`}
              >
                <i className="fa-solid fa-building-circle-arrow-right text-[11px]"></i>
                <span className="sm:hidden">Fejlesztés</span>
                <span className="hidden sm:inline">Hivatal fejlesztése</span>
                <span className="hidden md:inline text-[10px] font-bold text-slate-500">(hatáskörök, váróterem, őr/IT)</span>
                {isUpgradeTutActive && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                )}
              </button>
            </div>
          </div>

          {/* 1. FÜL: NAPI MÉRLEG ÉS ÉRTÉKELÉS */}
          {eodActiveTab === 'summary' && (
            <div className="space-y-3 animate-fade-in">
              {gameMode !== 'tutorial' && (() => {
                const hasDecree = (summary?.newDecreeItems?.length || 0) > 0;
                const hasAudit = Boolean(summary?.auditMessage);
                const hasEventOutcome = Boolean(summary?.eventOutcome?.message);
                const hasEmp = Boolean(summary?.employeeOfTheDay);
                const hasMilestone = (gameMode === 'normal' || gameMode === 'sandbox') && isStoryMilestoneDay(simState.day);
                const eodNoticeCount = (hasDecree ? 1 : 0) + (hasAudit ? 1 : 0) + (hasEventOutcome ? 1 : 0) + (hasEmp ? 1 : 0) + (hasMilestone ? 1 : 0);
                if (eodNoticeCount === 0) return null;
                const emp = summary?.employeeOfTheDay;
                const empTrait = emp?.traitId ? CLERK_TRAITS[emp.traitId] : null;
                const gridColsClass = eodNoticeCount === 1
                  ? 'grid-cols-1'
                  : eodNoticeCount === 3
                  ? 'grid-cols-1 md:grid-cols-3'
                  : 'grid-cols-1 md:grid-cols-2';
                return (
                  <div className="bg-white border border-slate-300 rounded shadow-sm overflow-hidden">
                    <div className={`px-3 py-1.5 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-[11px] ${eodNoticesCollapsed ? '' : 'border-b border-slate-200'}`}>
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <i className="fa-solid fa-bell text-mo-blue shrink-0"></i>
                        <span className="font-extrabold text-slate-800 uppercase tracking-wide">
                          Napi összefoglaló értesítések ({eodNoticeCount})
                        </span>
                        {eodNoticesCollapsed && (
                          <div className="flex flex-wrap items-center gap-1 text-[10px]">
                            {hasDecree && <span className="bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded font-bold">Új rendelet</span>}
                            {hasAudit && <span className="bg-purple-100 text-purple-900 border border-purple-300 px-1.5 py-0.5 rounded font-bold">Ellenőrzés</span>}
                            {hasEventOutcome && <span className="bg-sky-100 text-sky-900 border border-sky-300 px-1.5 py-0.5 rounded font-bold">Napi esemény</span>}
                            {hasEmp && <span className="bg-yellow-100 text-amber-950 border border-amber-300 px-1.5 py-0.5 rounded font-bold">{emp.name}</span>}
                            {hasMilestone && <span className="bg-mo-blue text-white px-1.5 py-0.5 rounded font-bold">{simState.day}. nap • 9:16 PNG</span>}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {hasMilestone && eodNoticesCollapsed && (
                          <button
                            type="button"
                            onClick={openOfficeStoryCard}
                            className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-[10px] px-2.5 py-0.5 rounded flex items-center gap-1 a11y-invert"
                          >
                            <i className="fa-solid fa-share-nodes"></i>
                            <span>Megosztás</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setEodNoticesCollapsed(prev => !prev)}
                          className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold text-[10px] px-2.5 py-0.5 rounded shrink-0"
                        >
                          {eodNoticesCollapsed ? 'Mutat ▼' : 'Elrejt ▲'}
                        </button>
                      </div>
                    </div>

                    {!eodNoticesCollapsed && (
                      <div className={`grid ${gridColsClass} gap-2 p-2.5`}>
                        {hasDecree && (
                          <div className="rounded border border-amber-300 border-l-4 border-l-mo-blue bg-amber-50/70 p-2.5 flex items-center gap-2.5 text-xs min-w-0">
                            <div className="w-7 h-7 rounded bg-mo-blue text-white flex items-center justify-center font-extrabold shrink-0 text-[11px]">
                              <i className="fa-solid fa-scroll"></i>
                            </div>
                            <div className="min-w-0 leading-snug">
                              <span className="font-extrabold text-mo-blue uppercase text-[10px] tracking-wide mr-1.5">Új miniszteri rendelet:</span>
                              <strong className="text-slate-900">{summary.newDecreeItems.join(' • ')}</strong>
                            </div>
                          </div>
                        )}
                        {hasAudit && (
                          <div className={`rounded border p-2.5 flex items-center gap-2.5 text-xs min-w-0 ${
                            (summary.auditDelta || 0) > 0
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                              : (summary.auditDelta || 0) < 0
                              ? 'bg-red-50 border-red-400 text-red-950'
                              : 'bg-purple-50 border-purple-300 text-purple-950'
                          }`}>
                            <div className={`w-7 h-7 rounded flex items-center justify-center font-extrabold shrink-0 text-[11px] ${
                              (summary.auditDelta || 0) > 0 ? 'bg-emerald-600 text-white' : (summary.auditDelta || 0) < 0 ? 'bg-red-600 text-white' : 'bg-purple-700 text-white'
                            }`}>
                              <i className="fa-solid fa-magnifying-glass-chart"></i>
                            </div>
                            <div className="min-w-0 leading-snug">
                              <span className="font-extrabold uppercase text-[10px] tracking-wide mr-1.5">Központi Ellenőrzés:</span>
                              <span>{summary.auditMessage}</span>
                            </div>
                          </div>
                        )}
                        {hasEventOutcome && (() => {
                          const outType = summary.eventOutcome.type;
                          const boxCls = outType === 'success'
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                            : outType === 'error'
                            ? 'bg-red-50 border-red-400 text-red-950'
                            : 'bg-amber-50 border-amber-300 text-amber-950';
                          const iconCls = outType === 'success'
                            ? 'bg-emerald-600 text-white'
                            : outType === 'error'
                            ? 'bg-red-600 text-white'
                            : 'bg-amber-500 text-slate-950';
                          return (
                            <div className={`rounded border p-2.5 flex items-center gap-2.5 text-xs min-w-0 ${boxCls}`}>
                              <div className={`w-7 h-7 rounded flex items-center justify-center font-extrabold shrink-0 text-[11px] ${iconCls}`}>
                                <i className="fa-solid fa-tv"></i>
                              </div>
                              <div className="min-w-0 leading-snug">
                                <span className="font-extrabold uppercase text-[10px] tracking-wide mr-1.5">
                                  {summary.eventOutcome.title || 'Napi Esemény'}:
                                </span>
                                <span>{summary.eventOutcome.message}</span>
                              </div>
                            </div>
                          );
                        })()}
                        {hasEmp && (
                          <div className="rounded border border-amber-300 bg-gradient-to-r from-amber-50 to-yellow-50 p-2.5 flex items-center gap-2.5 text-xs min-w-0">
                            <div className="w-7 h-7 rounded bg-amber-400 text-slate-900 flex items-center justify-center font-extrabold shrink-0 text-[11px]">
                              <i className="fa-solid fa-medal"></i>
                            </div>
                            <div className="min-w-0 flex-1 leading-snug">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-extrabold text-amber-900 uppercase text-[10px] tracking-wide">Nap Dolgozója:</span>
                                <strong className="text-slate-900">{emp.name}</strong>
                                <span className="text-[11px] text-slate-600 font-semibold">({emp.deskId}. ablak • {emp.served} ügy)</span>
                                {empTrait && (
                                  <span
                                    className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded border select-none ${empTrait.badge}`}
                                    title={`${empTrait.name}: ${empTrait.shortDesc}`}
                                  >
                                    {empTrait.name}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                        {hasMilestone && (
                          <div className="rounded border border-amber-400 bg-gradient-to-r from-slate-900 to-mo-blue-dark text-white p-2.5 flex items-center justify-between gap-2.5 text-xs min-w-0">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-7 h-7 rounded bg-amber-400 text-slate-950 flex items-center justify-center font-extrabold shrink-0 text-[11px]">
                                <i className="fa-solid fa-camera-retro"></i>
                              </div>
                              <div className="min-w-0 flex flex-wrap items-center gap-1.5 leading-snug">
                                <strong className="text-amber-300 uppercase text-[11px]">{simState.day}. nap mérföldkő</strong>
                                <span className="text-[10px] font-mono bg-white/15 text-sky-200 border border-white/20 px-1.5 py-0.5 rounded">9:16 PNG</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={openOfficeStoryCard}
                              className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-[11px] py-1.5 px-3 rounded shadow shrink-0 flex items-center gap-1.5 a11y-invert"
                            >
                              <i className="fa-solid fa-share-nodes"></i>
                              <span>Megosztás</span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })()}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                {/* BAL: NAPI MÉRLEG */}
                <div className="bg-white border border-slate-300 rounded shadow p-3.5 sm:p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
                    <h3 className="text-sm font-extrabold text-mo-blue uppercase flex items-center gap-1.5">
                      <i className="fa-solid fa-file-invoice-dollar text-mo-cyan"></i>
                      <span>Napi mérleg és statisztika</span>
                    </h3>
                    <HelpTooltipButton
                      text="Itt látja a mai lezárt ügyeket, bevételeket, valamint a bérek és rezsi levonása után maradó egyenleget."
                      label="Napi mérleg súgó"
                    />
                  </div>
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between gap-2"><span>Lezárt ügyiratok (összesen):</span><strong className="shrink-0">{simState.stats.dailyServed} db ({simState.stats.totalServed} db)</strong></div>
                    <div className="flex justify-between gap-2"><span>E-Időpontos ügyfelek:</span><strong className="shrink-0">{simState.stats.dailyAppointments} fő</strong></div>
                    {(simState.stats.dailySpecialCompleted || 0) > 0 && (
                      <div className="flex justify-between gap-2"><span>Különleges eljárások:</span><strong className="text-purple-700 shrink-0">{simState.stats.dailySpecialCompleted} db</strong></div>
                    )}
                    {(simState.stats.dailySelfServed || 0) > 0 && (
                      <div className="flex justify-between gap-2"><span>Önkiszolgáló terminálon:</span><strong className="text-sky-700 shrink-0">{simState.stats.dailySelfServed} db</strong></div>
                    )}
                    {(simState.stats.dailyInfoDeskSaved || 0) > 0 && (
                      <div className="flex justify-between gap-2"><span>Infópult előszűrés:</span><strong className="text-teal-700 shrink-0">{simState.stats.dailyInfoDeskSaved} db</strong></div>
                    )}
                    {(simState.stats.dailySeniorPraises || 0) > 0 && (
                      <div className="flex justify-between gap-2"><span>Idős ügyfél dicséret:</span><strong className="text-emerald-700 shrink-0">{simState.stats.dailySeniorPraises} db</strong></div>
                    )}
                    <div className="flex justify-between gap-2"><span>Távozott ügyfelek:</span><strong className="text-amber-700 shrink-0">{simState.stats.dailyWalkouts} fő</strong></div>
                    {simState.stats.dailyProblems > 0 && (
                      <div className="flex justify-between gap-2"><span>Randalírozó ügyfelek:</span><strong className="text-red-700 shrink-0">{simState.stats.dailyProblems} fő</strong></div>
                    )}
                    <div className="flex justify-between gap-2"><span>Elégedettségi Index:</span><strong className="text-emerald-700 shrink-0">{simState.reputation}%</strong></div>
                    {simState.pmLive && (
                      <>
                        <div className="flex justify-between gap-2">
                          <span>Live elégedettség (Élő közvetítés):</span>
                          <strong className={`shrink-0 ${Math.round(simState.pmLive.satisfaction) >= 50 ? 'text-emerald-700' : 'text-rose-700'}`}>
                            {Math.round(simState.pmLive.satisfaction)}%
                          </strong>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span>Élő adás csúcs nézőszám:</span>
                          <strong className="text-rose-700 shrink-0">
                            {Math.round(simState.pmLive.peakViewers || simState.pmLive.viewers || 0).toLocaleString()} fő
                          </strong>
                        </div>
                      </>
                    )}
                    <div className="flex justify-between gap-2 border-t border-slate-200 pt-2">
                      <span>Napi bevétel:</span>
                      <strong className="text-emerald-700 shrink-0">{gameMode === 'sandbox' ? '∞' : `+${simState.stats.dailyIncome.toLocaleString()} Ft`}</strong>
                    </div>
                    <div className="flex justify-between gap-2 pb-1.5 border-b border-slate-200">
                      <span className="font-semibold text-slate-700">Jelenlegi tőkeállomány (levonások előtt):</span>
                      <strong className={`font-mono shrink-0 ${gameMode !== 'sandbox' && simState.money < 0 ? 'text-red-700' : 'text-mo-blue'}`}>
                        {gameMode === 'sandbox' ? '∞ Ft' : `${simState.money.toLocaleString()} Ft`}
                      </strong>
                    </div>
                    <div className="flex justify-between gap-2"><span>Tisztviselői alapbér:</span><strong className="text-red-600 shrink-0">-{projectedSalaries.toLocaleString()} Ft</strong></div>
                    {overtimePay > 0 && <div className="flex justify-between gap-2"><span>Rendkívüli túlóra:</span><strong className="text-red-600 shrink-0">-{overtimePay.toLocaleString()} Ft</strong></div>}
                    <div className="flex justify-between gap-2"><span>Őrség és IT díj:</span><strong className="text-red-600 shrink-0">-{(guardCosts + itCosts).toLocaleString()} Ft</strong></div>
                    {overheadCost > 0 && (
                      <div className="flex justify-between gap-2">
                        <span>Hivatali rezsi és KEK KH-licenc:</span>
                        <strong className="text-red-600 shrink-0">-{overheadCost.toLocaleString()} Ft</strong>
                      </div>
                    )}
                  </div>

                  <div className={`mt-3 border rounded p-3 text-center ${(gameMode === 'normal' || gameMode === 'challenge') && projectedAfterWages < 0 ? 'bg-red-50 border-red-300' : 'bg-slate-100 border-slate-300'}`}>
                    <div className="text-[10px] uppercase font-bold text-slate-500">
                      {gameMode !== 'sandbox' && gameMode !== 'customer'
                        ? 'Levonások utáni várható egyenleg'
                        : 'Jelenlegi tőkeállomány'}
                    </div>
                    <div className={`text-2xl font-mono font-extrabold mt-0.5 ${
                      gameMode === 'sandbox'
                        ? 'text-mo-blue'
                        : projectedAfterWages < 0
                        ? 'text-red-700'
                        : 'text-emerald-700'
                    }`}>
                      {gameMode === 'sandbox'
                        ? '∞ Ft'
                        : `${(gameMode !== 'customer' ? projectedAfterWages : simState.money).toLocaleString()} Ft`}
                    </div>
                    {gameMode !== 'sandbox' && gameMode !== 'customer' && (
                      <div className="text-[11px] mt-1.5 pt-1.5 border-t border-slate-300/70 flex justify-between items-center gap-2 text-left">
                        <span className="text-slate-600 font-semibold">Összes napi levonás:</span>
                        <strong className="font-mono shrink-0 text-red-600">
                          -{totalDailyCosts.toLocaleString()} Ft
                        </strong>
                      </div>
                    )}
                    {gameMode === 'normal' && (simState.insolvencyDays || 0) > 0 && (
                      <div className="mt-2 inline-block bg-amber-100 text-amber-900 border border-amber-400 text-[10px] font-extrabold px-2 py-0.5 rounded">
                        Kincstári felügyelet aktív: {simState.insolvencyDays}/2 haladék felhasználva
                      </div>
                    )}
                  </div>

                  {gameMode === 'normal' && projectedAfterWages < 0 && (
                    <div className={`p-2.5 rounded border text-[11px] leading-snug ${
                      (simState.insolvencyDays || 0) >= 2
                        ? 'bg-red-100 border-red-400 text-red-900'
                        : 'bg-amber-50 border-amber-400 text-amber-950'
                    }`}>
                      <div className="font-extrabold flex items-center gap-1.5 mb-0.5">
                        <i className="fa-solid fa-triangle-exclamation text-red-600"></i>
                        <span>
                          {(simState.insolvencyDays || 0) >= 2
                            ? 'KRITIKUS CSŐDVESZÉLY!'
                            : (simState.insolvencyDays || 0) === 1
                            ? '2. (UTOLSÓ) FIGYELMEZTETÉS VÁRHATÓ!'
                            : 'Túlköltekezés a fejlesztésekkel!'}
                        </span>
                      </div>
                      <p>
                        {(simState.insolvencyDays || 0) >= 2
                          ? `Már mindkét kincstári haladékát felhasználta! Ha ${projectedAfterWages.toLocaleString()} Ft hiánnyal zárja le a napot, a hivatal végleg csődbe megy!`
                          : (simState.insolvencyDays || 0) === 1
                          ? `A bérek és rezsi levonása után tartós marad a hiány (${projectedAfterWages.toLocaleString()} Ft) — ez már az utolsó figyelmeztetés lesz csődbiztos kirendelésével!`
                          : `Nem maradt elég fedezet a mai bér- és rezsiköltségre (${projectedAfterWages.toLocaleString()} Ft). Az Államkincstár első körben figyelmeztetést ad, de tartós hiány esetén csődbe jut a hivatal!`}
                      </p>
                    </div>
                  )}
                </div>

                {/* JOBB: CÉLOK + GYORS LÉPÉSEK */}
                <div className="space-y-3.5 min-w-0">
                  {gameMode === 'normal' && (
                    <div className={`rounded shadow p-3.5 border text-xs space-y-2 ${
                      simState.careerFinaleCompleted
                        ? 'bg-amber-50 border-amber-400'
                        : 'bg-white border-mo-blue/40'
                    }`}>
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-extrabold text-mo-blue uppercase flex items-center gap-1.5">
                          <i className="fa-solid fa-crown text-amber-500"></i>
                          <span>
                            {simState.careerFinaleCompleted ? 'Országos Mintahivatal • Végtelen mód' : 'Karrier Cél — Mintahivatal'}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-300 px-1.5 py-0.5 rounded">
                          {officeProfile.shortLabel}
                        </span>
                      </div>
                      {!simState.careerFinaleCompleted ? (
                        <div className="space-y-1 text-[11px]">
                          {finaleCriteria.map(crit => (
                            <div key={crit.id} className="flex items-center justify-between gap-2">
                              <span className={`flex items-center gap-1.5 ${crit.done ? 'text-emerald-800 font-bold' : 'text-slate-700'}`}>
                                <i className={`fa-solid ${crit.done ? 'fa-circle-check text-emerald-600' : 'fa-circle text-slate-300 text-[9px]'}`}></i>
                                <span>{crit.label}</span>
                              </span>
                              <span className="font-mono text-[10px] text-slate-500 shrink-0">{crit.status}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[11px] text-amber-950 leading-snug">
                          Gratulálunk! Teljesítette mind a 4 miniszteri kritériumot — a hivatalt korlátlan ideig vezetheti tovább rekordokra vagy 20 ablakig!
                        </p>
                      )}
                      {(allFinaleCriteriaMet || simState.careerFinaleCompleted) && (
                        <button
                          type="button"
                          onClick={() => openCareerFinaleModal(simState.careerFinaleCompleted ? 'diploma' : 'ceremony')}
                          className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-[11px] py-1.5 px-3 rounded shadow-sm flex items-center justify-center gap-1.5 transition-colors a11y-invert"
                        >
                          <i className="fa-solid fa-award"></i>
                          <span>{simState.careerFinaleCompleted ? 'Kormányablak Oklevél és Díjátadó' : 'Ünnepélyes Díjátadó Ceremónia!'}</span>
                        </button>
                      )}
                    </div>
                  )}

                  {gameMode === 'challenge' && currentChallengeScenario && (() => {
                    const allDone = !!(challengeProgress && challengeProgress.allMet && simState.day >= currentChallengeScenario.targetDays);
                    const anyFailed = !!(challengeProgress && (challengeProgress.hardFailed || (simState.day >= currentChallengeScenario.targetDays && !challengeProgress.allMet)));
                    return (
                      <div
                        data-eod-challenge-card="true"
                        className={`rounded shadow p-3.5 border text-xs space-y-2 ${
                          anyFailed
                            ? 'bg-red-50 border-red-400'
                            : allDone
                            ? 'bg-emerald-50 border-emerald-400'
                            : 'bg-amber-50/70 border-amber-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="font-extrabold text-amber-950 uppercase flex items-center gap-1.5">
                            <i className={`fa-solid ${currentChallengeScenario.icon} text-amber-600`}></i>
                            <span>Küldetés Állapota</span>
                          </div>
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${currentChallengeScenario.badgeClass}`}>
                            {currentChallengeScenario.difficulty}
                          </span>
                        </div>
                        <div className="font-bold text-slate-900">{currentChallengeScenario.title}</div>
                        <p className="text-[11px] text-slate-700 leading-snug">{currentChallengeScenario.goalSummary}</p>
                        {challengeProgress && (
                          <div className="space-y-1 text-[11px] pt-1 border-t border-amber-200/80">
                            {challengeProgress.criteria.map(crit => (
                              <div key={crit.id} className="flex items-center justify-between gap-2">
                                <span className={`flex items-center gap-1.5 ${
                                  crit.failed
                                    ? 'text-red-800 font-bold'
                                    : crit.done
                                    ? 'text-emerald-800 font-bold'
                                    : 'text-slate-700'
                                }`}>
                                  <i className={`fa-solid ${
                                    crit.failed
                                      ? 'fa-circle-xmark text-red-600'
                                      : crit.done
                                      ? 'fa-circle-check text-emerald-600'
                                      : 'fa-circle text-slate-300 text-[9px]'
                                  }`}></i>
                                  <span>{crit.label}</span>
                                </span>
                                <span className="font-mono text-[10px] text-slate-600 shrink-0">{crit.status}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={restartChallengeCb}
                          className="w-full bg-white hover:bg-amber-100 text-amber-950 border border-amber-300 font-bold text-[11px] py-1.5 px-3 rounded shadow-2xs flex items-center justify-center gap-1.5"
                        >
                          <i className="fa-solid fa-rotate-right"></i>
                          <span>Küldetés újraindítása</span>
                        </button>
                      </div>
                    );
                  })()}

                  {/* Gyors ugrás a másik 2 fülre */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setEodActiveTab('desks')}
                      className="bg-white hover:bg-blue-50 border border-slate-300 hover:border-mo-blue rounded shadow-xs p-3 text-left transition-colors"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-xs font-extrabold text-mo-blue flex items-center gap-1.5">
                          <i className="fa-solid fa-desktop"></i> Ablakok és személyzet
                        </span>
                        <i className="fa-solid fa-chevron-right text-[10px] text-slate-400"></i>
                      </div>
                      <p className="text-[10.5px] text-slate-600 mt-1">
                        {hiredClerksCount}/{simState.desks.length} aktív ablak{repairAllCost > 0 ? ` • Javítás: ${repairAllCost.toLocaleString()} Ft` : ' • Minden rendben'}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEodActiveTab('upgrades')}
                      className="bg-white hover:bg-blue-50 border border-slate-300 hover:border-mo-blue rounded shadow-xs p-3 text-left transition-colors"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-xs font-extrabold text-mo-blue flex items-center gap-1.5">
                          <i className="fa-solid fa-building-circle-arrow-right"></i> Hivatal fejlesztése
                        </span>
                        <i className="fa-solid fa-chevron-right text-[10px] text-slate-400"></i>
                      </div>
                      <p className="text-[10.5px] text-slate-600 mt-1">
                        Ügykör: {unlockedCatCount}/{CATEGORIES.length} • Váróterem: {(simState.waitingRoomUpgrades || []).length}/{WAITING_ROOM_UPGRADES.length} • Őr/IT: {simState.guards}/{simState.itAdmins}
                      </p>
                    </button>
                  </div>

                  {/* Mentés / Betöltés / Főmenü kártya (mobilon is kényelmes) */}
                  <div className="bg-white border border-slate-300 rounded shadow p-3 space-y-2 lg:hidden">
                    <div className="grid grid-cols-2 gap-2">
                      <button onClick={handleSaveGameToFile} className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold py-2 rounded text-xs">
                        <i className="fa-solid fa-floppy-disk mr-1"></i> Mentés fájlba
                      </button>
                      <button onClick={triggerFileLoadDialog} className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold py-2 rounded text-xs">
                        <i className="fa-solid fa-folder-open mr-1"></i> Betöltés
                      </button>
                    </div>
                    <button onClick={() => setExitModalOpen(true)} className="w-full bg-slate-200 hover:bg-red-100 text-slate-700 hover:text-red-700 font-bold py-2 rounded text-xs">
                      Visszalépés a Főmenübe
                    </button>
                  </div>

                  {/* Asztali nagy indítógomb az 1. fülön */}
                  <div className="hidden lg:block">
                    <button
                      type="button"
                      onClick={handleNextDay}
                      className={`w-full font-extrabold py-3 rounded shadow text-sm transition-colors ${
                        gameMode === 'tutorial' && simState.day === 1 && !tutEodDone
                          ? 'bg-slate-300 hover:bg-slate-400 text-slate-700'
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      }`}
                    >
                      {gameMode === 'tutorial' && simState.day >= 2
                        ? 'Betanulás Befejezése ✓'
                        : gameMode === 'tutorial' && simState.day === 1 && !tutEodDone
                        ? `Következő Munkanap Indítása (Még ${eodPendingCount} fejlesztés hátravan)`
                        : gameMode === 'challenge' && currentChallengeScenario && simState.day >= currentChallengeScenario.targetDays
                        ? 'Küldetés Kiértékelése ✓'
                        : 'Következő Munkanap Indítása →'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. FÜL: ABLAKOK ÉS SZEMÉLYZET */}
          {eodActiveTab === 'desks' && (
            <div className="space-y-3 animate-fade-in">
              {gameMode !== 'tutorial' && (
                <div className="bg-white border border-slate-300 rounded shadow p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-800 uppercase flex items-center gap-1.5">
                      <i className="fa-regular fa-clock text-mo-blue"></i>
                      <span>Hivatali Nyitvatartás</span>
                    </span>
                    <HelpTooltipButton
                      text="A nyitvatartás állításával szabályozhatja a napi műszak hosszát — minden órára érdemes legalább egy működő ablakot beosztani."
                      label="Nyitvatartás módosítása súgó"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-600 font-semibold">Nyitás:</span>
                      <button onClick={() => handleOpenHourChange(Math.max(6, setupConfig.openHour - 1))} className="w-7 h-7 bg-slate-200 hover:bg-slate-300 rounded font-bold">-</button>
                      <span className="font-mono font-extrabold text-mo-blue min-w-[42px] text-center">{setupConfig.openHour.toString().padStart(2, '0')}:00</span>
                      <button onClick={() => handleOpenHourChange(Math.min(12, setupConfig.openHour + 1))} className="w-7 h-7 bg-slate-200 hover:bg-slate-300 rounded font-bold">+</button>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-600 font-semibold">Zárás:</span>
                      <button onClick={() => handleCloseHourChange(Math.max(setupConfig.openHour + 2, setupConfig.closeHour - 1))} className="w-7 h-7 bg-slate-200 hover:bg-slate-300 rounded font-bold">-</button>
                      <span className="font-mono font-extrabold text-mo-blue min-w-[42px] text-center">{setupConfig.closeHour.toString().padStart(2, '0')}:00</span>
                      <button onClick={() => handleCloseHourChange(Math.min(22, setupConfig.closeHour + 1))} className="w-7 h-7 bg-slate-200 hover:bg-slate-300 rounded font-bold">+</button>
                    </div>
                  </div>
                </div>
              )}

              <div id="tutorial-eod-desks" className={`bg-white border rounded shadow p-3 sm:p-4 flex flex-col ${currentTutId === 'eod_upgrade_desk' ? 'ring-2 ring-[#00995d] border-[#00995d]' : 'border-slate-300'}`}>
                {currentTutId === 'eod_upgrade_desk' && (
                  <div className="mb-2.5 bg-[#edf5f0] border border-[#00995d] text-[#006d42] rounded-[2px] px-2.5 py-1.5 text-[11px] font-extrabold flex items-center gap-1.5">
                    <i className="fa-solid fa-hand-point-down text-[#00995d]"></i>
                    <span>AKTUÁLIS FELADAT (11/13): Kattints bármelyik ablak alján a kék „Szakvizsga” gombra!</span>
                  </div>
                )}
                <div className={`flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 ${simState.desks.length > 5 && eodDesksCollapsed ? 'pb-2.5 mb-2.5' : 'pb-3 mb-3'}`}>
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-mo-blue uppercase flex items-center gap-1.5">
                      <span>Munkaállomások és Beosztások ({simState.desks.length}/{MAX_DESKS})</span>
                      <HelpTooltipButton
                        text="Itt nyithat új ablakokat, nevezhet ki ügyintézőket, állíthatja a műszakokat, javíthat és fejleszthet szakvizsgával."
                        label="Munkaállomások súgó"
                      />
                    </h3>
                    <p className="text-[10.5px] text-slate-500 mt-0.5">
                      Új ablak várható hatása: +1 párhuzamos ügyfélfogadó kapacitás (~+35–50% napi áteresztőképesség).
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {simState.desks.length > 5 && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setEodDesksCollapsed(prev => !prev);
                            setEodDesksCollapseTipDismissed(true);
                          }}
                          className={`font-bold text-xs px-3 py-1.5 rounded border flex items-center gap-1.5 ${
                            eodDesksCollapsed
                              ? 'bg-mo-blue text-white border-mo-blue-dark hover:bg-mo-blue-dark'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                          }`}
                        >
                          <i className={`fa-solid ${eodDesksCollapsed ? 'fa-chevron-down' : 'fa-chevron-up'}`}></i>
                          <span>{eodDesksCollapsed ? `Ablakok kinyitása (${simState.desks.length})` : 'Ablakok becsukása'}</span>
                        </button>
                        <button
                          onClick={repairAllDesks}
                          disabled={repairAllCost === 0 || (gameMode !== 'sandbox' && simState.money < repairAllCost)}
                          className="bg-amber-500 hover:bg-amber-600 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-xs px-3 py-1.5 rounded"
                        >
                          <i className="fa-solid fa-screwdriver-wrench mr-1"></i>
                          {repairAllCost > 0 ? `Összes javítása (${repairAllCost.toLocaleString()} Ft)` : 'Minden ablak 100%'}
                        </button>
                      </>
                    )}
                    <button
                      onClick={buyNewDesk}
                      disabled={(gameMode !== 'sandbox' && simState.money < COSTS.NEW_DESK) || simState.desks.length >= MAX_DESKS}
                      className="bg-mo-blue hover:bg-mo-blue-dark disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-xs px-3 py-1.5 rounded"
                    >
                      + Új ablak ({COSTS.NEW_DESK.toLocaleString()} Ft)
                    </button>
                  </div>
                </div>

                {simState.desks.length > 5 && !eodDesksCollapsed && !eodDesksCollapseTipDismissed && (
                  <div className="mb-3 bg-sky-50 border border-sky-300 rounded px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-sky-950">
                    <div className="flex items-center gap-2 min-w-0">
                      <i className="fa-solid fa-lightbulb text-amber-500 shrink-0"></i>
                      <span>
                        <strong>Tipp ({simState.desks.length} ablak):</strong> 5 ablak felett a könnyebb áttekintéshez az <strong>„Ablakok becsukása”</strong> gombbal elrejtheted ezt a listát!
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => { setEodDesksCollapsed(true); setEodDesksCollapseTipDismissed(true); }}
                        className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold text-[10px] px-2.5 py-1 rounded"
                      >
                        Becsukás most
                      </button>
                      <button
                        type="button"
                        onClick={() => setEodDesksCollapseTipDismissed(true)}
                        aria-label="Tipp elrejtése"
                        className="text-sky-700 hover:text-sky-950 font-bold px-1.5 py-0.5 text-xs"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                )}

                {simState.desks.length > 5 && eodDesksCollapsed ? (
                  <div className="bg-slate-50 border border-slate-200 rounded px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="bg-blue-100 text-mo-blue border border-blue-200 font-extrabold px-2 py-0.5 rounded text-[11px]">
                        {hiredClerksCount}/{simState.desks.length} betöltött ablak
                      </span>
                      {(simState.desks.length - hiredClerksCount) > 0 && (
                        <span className="bg-amber-100 text-amber-900 border border-amber-300 font-bold px-2 py-0.5 rounded text-[11px]">
                          {simState.desks.length - hiredClerksCount} betöltetlen ablak
                        </span>
                      )}
                      {repairAllCost > 0 && (
                        <span className="bg-red-100 text-red-800 border border-red-300 font-bold px-2 py-0.5 rounded text-[11px]">
                          Javítás szükséges ({repairAllCost.toLocaleString()} Ft)
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setEodDesksCollapsed(false)}
                      className="bg-white hover:bg-slate-100 text-mo-blue border border-mo-blue/40 font-extrabold text-[11px] px-3 py-1 rounded shrink-0"
                    >
                      Kinyitás ↓
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 pr-0.5">
                    {simState.desks.map(desk => {
                      const isHired = !!desk.clerk;
                      const repairCost = getDeskRepairCost(desk);
                      const upgradeCost = COSTS.DESK_UPGRADE * (desk.level || 1);
                      const deskTrainings = desk.specialTrainings || [];
                      return (
                        <div key={desk.id} className={`p-3 rounded border ${isHired ? 'bg-blue-50/40 border-mo-blue/40' : 'bg-slate-50 border-slate-200'}`}>
                          <div className="flex flex-wrap justify-between items-center gap-1.5 mb-2">
                            <span className="font-extrabold text-xs text-slate-800">
                              {desk.id}. sz. Ablak <span className="text-mo-blue ml-1">(Szint {desk.level || 1})</span>
                            </span>
                            <div className="flex items-center gap-1.5">
                              {desk.condition < 100 && (
                                <button
                                  onClick={() => repairDesk(desk.id)}
                                  disabled={gameMode !== 'sandbox' && simState.money < repairCost}
                                  className="text-[10px] bg-amber-500 hover:bg-amber-600 text-white px-2 py-0.5 rounded font-bold"
                                >
                                  Javítás ({repairCost.toLocaleString()} Ft)
                                </button>
                              )}
                              <span className={`text-[11px] font-bold ${desk.condition < 50 ? 'text-red-600' : 'text-emerald-700'}`}>
                                {Math.round(desk.condition)}%
                              </span>
                            </div>
                          </div>

                          {isHired ? (
                            <div className="space-y-2 text-xs">
                              {desk.clerk.name && (() => {
                                const trait = desk.clerk.traitId ? CLERK_TRAITS[desk.clerk.traitId] : null;
                                return (
                                  <div className="bg-white/90 border border-slate-200 rounded px-2 py-1.5 flex flex-wrap items-center justify-between gap-1.5">
                                    <div className="min-w-0">
                                      <div className="text-[11px] font-extrabold text-slate-800 truncate">{desk.clerk.name}</div>
                                      {trait && (
                                        <div className="text-[9px] text-slate-500 leading-tight">{trait.shortDesc}</div>
                                      )}
                                    </div>
                                    <div className="flex items-center gap-1 shrink-0">
                                      {trait && (
                                        <span
                                          className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded border select-none ${trait.badge}`}
                                          title={`${trait.name}: ${trait.shortDesc}`}
                                        >
                                          <i className={`fa-solid ${trait.icon} mr-0.5`}></i>{trait.name}
                                        </span>
                                      )}
                                      {(desk.clerk.dailyServed || 0) > 0 && (
                                        <span className="text-[9px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-300 px-1.5 py-0.5 rounded">
                                          {desk.clerk.dailyServed} ügy
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                );
                              })()}
                              <div className="flex justify-between text-[11px]">
                                <span className="font-bold text-mo-blue">Műszak: {desk.clerk.shiftStart}:00–{desk.clerk.shiftEnd}:00</span>
                                <span className="text-slate-500">{desk.clerk.shiftEnd - desk.clerk.shiftStart} óra</span>
                              </div>
                              {setupConfig.closeHour - setupConfig.openHour > 1 && (
                                <>
                                  <div className="flex items-center gap-2 text-[10px]">
                                    <span className="w-12">Kezdés:</span>
                                    <input type="range" min={setupConfig.openHour} max={setupConfig.closeHour - 1} value={desk.clerk.shiftStart} onChange={(e) => updateShift(desk.id, 'start', parseInt(e.target.value, 10))} className="flex-1 accent-mo-blue" />
                                  </div>
                                  <div className="flex items-center gap-2 text-[10px]">
                                    <span className="w-12">Vége:</span>
                                    <input type="range" min={setupConfig.openHour + 1} max={setupConfig.closeHour} value={desk.clerk.shiftEnd} onChange={(e) => updateShift(desk.id, 'end', parseInt(e.target.value, 10))} className="flex-1 accent-mo-blue" />
                                  </div>
                                </>
                              )}
                              <div className="flex flex-wrap justify-between items-center gap-1 pt-2 border-t border-slate-200">
                                {(desk.level || 1) < 3 ? (
                                  <button
                                    onClick={() => upgradeDeskLevel(desk.id)}
                                    disabled={gameMode !== 'sandbox' && simState.money < upgradeCost}
                                    title="Várható eredmény: +20% ügyintézési sebesség ezen az ablakon."
                                    className={`bg-sky-600 hover:bg-sky-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-[10px] font-bold px-2 py-1 rounded ${currentTutId === 'eod_upgrade_desk' ? 'tutorial-spotlight' : ''}`}
                                  >
                                    Szakvizsga ({upgradeCost.toLocaleString()} Ft)
                                  </button>
                                ) : (
                                  <span className="text-[10px] font-bold text-emerald-700">Max Szakvizsga ✓</span>
                                )}
                                {gameMode !== 'tutorial' && (
                                  <button
                                    onClick={() => fireClerk(desk.id)}
                                    disabled={gameMode !== 'sandbox' && hiredClerksCount <= 1}
                                    title={gameMode !== 'sandbox' && hiredClerksCount <= 1 ? 'Legalább 1 aktív tisztviselőnek szolgálatban kell maradnia!' : 'Tisztviselő felmentése'}
                                    className="text-[10px] bg-red-100 hover:bg-red-600 disabled:bg-slate-200 disabled:text-slate-400 text-red-700 hover:text-white font-bold px-2 py-1 rounded transition-colors"
                                  >
                                    Felmentés
                                  </button>
                                )}
                              </div>
                              {(() => {
                                const visibleSpecs = SPECIAL_CASES.filter(spec =>
                                  gameMode === 'sandbox' || (simState.revealedSpecials || []).includes(spec.id) || (simState.unlockedSpecialDevs || []).includes(spec.id) || deskTrainings.includes(spec.id)
                                );
                                if (visibleSpecs.length === 0) return null;
                                return (
                                  <div className="pt-2 border-t border-slate-200">
                                    <div className="text-[10px] font-extrabold text-purple-800 uppercase mb-1 flex items-center gap-1">
                                      <i className="fa-solid fa-star text-[9px]"></i> Különleges szakképesítések
                                    </div>
                                    <div className="flex flex-wrap gap-1">
                                      {visibleSpecs.map(spec => {
                                        const trained = deskTrainings.includes(spec.id);
                                        const devReady = (simState.unlockedSpecialDevs || []).includes(spec.id);
                                        return trained ? (
                                          <span key={spec.id} className="text-[9px] bg-purple-100 text-purple-900 border border-purple-300 px-1.5 py-0.5 rounded font-bold" title={spec.trainingName}>
                                            ✓ {spec.shortName}
                                          </span>
                                        ) : (
                                          <button
                                            key={spec.id}
                                            onClick={() => trainClerkSpecial(desk.id, spec.id)}
                                            disabled={gameMode !== 'sandbox' && simState.money < spec.trainingCost}
                                            title={`${spec.trainingName} (${spec.trainingCost.toLocaleString()} Ft)${!devReady ? ' — Megjegyzés: a hivatali szakrendszer-fejlesztés még nincs akkreditálva!' : ''}`}
                                            className="text-[9px] bg-white hover:bg-purple-50 disabled:bg-slate-100 disabled:text-slate-400 text-purple-800 border border-purple-300 px-1.5 py-0.5 rounded font-bold"
                                          >
                                            + {spec.shortName} ({(spec.trainingCost / 1000).toFixed(0)}e Ft)
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              })()}
                            </div>
                          ) : (
                            <div className="py-5 text-center border border-dashed border-slate-300 rounded bg-white">
                              <div className="text-[11px] text-slate-500 mb-2">Betöltetlen munkaállomás</div>
                              <button onClick={() => hireClerk(desk.id)} className="bg-mo-blue hover:bg-mo-blue-dark text-white text-xs font-bold px-4 py-1.5 rounded">
                                Tisztviselő kinevezése
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 3. FÜL: HIVATAL FEJLESZTÉSE (HATÁSKÖRÖK, VÁRÓTEREM, ŐR/IT) */}
          {eodActiveTab === 'upgrades' && (
            <div className="space-y-3.5 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
                {/* HÁTTÉRSZOLGÁLAT (ŐR, IT, GYAKORNOK) */}
                <div id="tutorial-eod-support" className={`bg-white border rounded shadow p-3.5 sm:p-4 space-y-3 text-xs ${currentTutId === 'eod_hire_support' ? 'ring-2 ring-[#00995d] border-[#00995d]' : 'border-slate-300'}`}>
                  {currentTutId === 'eod_hire_support' && (
                    <div className="bg-[#edf5f0] border border-[#00995d] text-[#006d42] rounded-[2px] px-2.5 py-1.5 text-[11px] font-extrabold flex items-center gap-1.5">
                      <i className="fa-solid fa-hand-point-down text-[#00995d]"></i>
                      <span>AKTUÁLIS FELADAT (12/13): Kattints az egyik zöld „+ Felvesz” gombra!</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
                    <h3 className="font-extrabold text-slate-800 uppercase flex items-center gap-1.5">
                      <i className="fa-solid fa-shield-halved text-mo-blue"></i>
                      <span>Háttérszolgálat</span>
                    </h3>
                    <HelpTooltipButton
                      text="Az őr kivezeti a randalírozókat, az IT automatikusan újraindítja a szervert, a gyakornok pedig olcsóbban főzi a kávét."
                      label="Háttérszolgálat súgó"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="font-bold"><i className="fa-solid fa-shield-halved text-mo-blue mr-1"></i> Hivatali Őrség</div>
                        <div className="text-[10px] text-slate-500">{COSTS.GUARD_HIRE.toLocaleString()} Ft / nap / fő</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button onClick={fireGuard} className="w-7 h-7 rounded bg-red-100 text-red-700 font-bold">-</button>
                        <span className="font-mono font-bold w-6 text-center">{simState.guards}</span>
                        <button
                          onClick={hireGuard}
                          className={currentTutId === 'eod_hire_support'
                            ? 'px-2.5 h-8 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[11px] whitespace-nowrap tutorial-spotlight'
                            : 'w-7 h-7 rounded bg-emerald-100 text-emerald-700 font-bold'}
                        >
                          {currentTutId === 'eod_hire_support' ? '+ Felvesz' : '+'}
                        </button>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-600 bg-slate-50 border border-slate-200 rounded px-2 py-1 leading-snug">
                      Automatikus kivezetés randalírozáskor és „csak kérdezni jöttem” félbeszakításkor.
                    </div>
                  </div>
                  <div className="space-y-1 border-t border-slate-200 pt-2">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="font-bold"><i className="fa-solid fa-server text-mo-cyan mr-1"></i> IT Rendszergazda</div>
                        <div className="text-[10px] text-slate-500">{COSTS.IT_ADMIN_HIRE.toLocaleString()} Ft / nap / fő</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button onClick={fireItAdmin} className="w-7 h-7 rounded bg-red-100 text-red-700 font-bold">-</button>
                        <span className="font-mono font-bold w-6 text-center">{simState.itAdmins}</span>
                        <button
                          onClick={hireItAdmin}
                          className={currentTutId === 'eod_hire_support'
                            ? 'px-2.5 h-8 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[11px] whitespace-nowrap tutorial-spotlight'
                            : 'w-7 h-7 rounded bg-emerald-100 text-emerald-700 font-bold'}
                        >
                          {currentTutId === 'eod_hire_support' ? '+ Felvesz' : '+'}
                        </button>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-600 bg-slate-50 border border-slate-200 rounded px-2 py-1 leading-snug">
                      Központi szerverleálláskor automatikusan újraindítja a KEK KH rendszert.
                    </div>
                  </div>
                  {(gameMode === 'sandbox' || simState.autoCoffeeRevealed || simState.autoCoffeeUnlocked) && (
                    <div className="border-t border-slate-200 pt-2 space-y-1">
                      {!simState.autoCoffeeUnlocked ? (
                        <button
                          onClick={buyAutoCoffeeMachine}
                          disabled={gameMode !== 'sandbox' && simState.money < COSTS.AUTO_COFFEE_UPGRADE}
                          className="w-full bg-amber-700 hover:bg-amber-800 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-2 px-3 rounded flex items-center justify-center gap-1.5"
                        >
                          <i className="fa-solid fa-user-graduate"></i> Hivatali Gyakornok ({COSTS.AUTO_COFFEE_UPGRADE.toLocaleString()} Ft)
                        </button>
                      ) : (
                        <div className="bg-amber-50 border border-amber-300 text-amber-900 font-bold py-1.5 px-2 rounded text-center">
                          <i className="fa-solid fa-check mr-1"></i> Hivatali Gyakornok Szolgálatban
                        </div>
                      )}
                      <div className="text-[10px] text-slate-600 bg-amber-50/50 border border-amber-200 rounded px-2 py-1 leading-snug">
                        Rohamkor automatikusan lefőzi a kávét (+40% tempó) csak <strong>{COSTS.INTERN_COFFEE_BREW.toLocaleString()} Ft</strong>-ért.
                      </div>
                    </div>
                  )}
                </div>

                {/* VÁRÓTERMI FEJLESZTÉSEK */}
                <div
                  id="tutorial-eod-waiting-room"
                  className={`lg:col-span-2 bg-white border rounded shadow p-3.5 sm:p-4 space-y-2.5 ${currentTutId === 'eod_waiting_room' ? 'ring-2 ring-[#00995d] border-[#00995d]' : 'border-slate-300'}`}
                >
                  {currentTutId === 'eod_waiting_room' && (
                    <div className="bg-[#edf5f0] border border-[#00995d] text-[#006d42] rounded-[2px] px-2.5 py-1.5 text-[11px] font-extrabold flex items-center gap-1.5">
                      <i className="fa-solid fa-hand-point-down text-[#00995d]"></i>
                      <span>AKTUÁLIS FELADAT (10/13): Vásárolj meg egy elérhető várótermi fejlesztést!</span>
                    </div>
                  )}
                  <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 pb-2">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-extrabold text-mo-blue uppercase flex items-center gap-1.5">
                        <i className="fa-solid fa-couch text-mo-cyan shrink-0"></i>
                        <span>Várótermi Fejlesztések ({(simState.waitingRoomUpgrades || []).length}/{WAITING_ROOM_UPGRADES.length})</span>
                        <HelpTooltipButton
                          text="A várótermi bővítések növelik az ügyfelek türelmét, vagy önkiszolgálóval és infópulttal tehermentesítik az ablakokat."
                          label="Várótermi fejlesztések súgó"
                        />
                      </h3>
                    </div>
                    <button
                      type="button"
                      data-toggle-waiting-room="true"
                      onClick={() => setWaitingRoomCollapsed((prev) => !prev)}
                      className="shrink-0 text-[11px] font-bold text-mo-blue bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1 rounded flex items-center gap-1"
                    >
                      <span>{waitingRoomCollapsed ? 'Mutat' : 'Elrejt'}</span>
                      <i className={`fa-solid ${waitingRoomCollapsed ? 'fa-chevron-down' : 'fa-chevron-up'} text-[10px]`}></i>
                    </button>
                  </div>
                  {!waitingRoomCollapsed && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {WAITING_ROOM_UPGRADES.map((upg) => {
                        const owned = (simState.waitingRoomUpgrades || []).includes(upg.id);
                        const dayLocked = (gameMode === 'normal' || gameMode === 'tutorial') && simState.day < (upg.unlockDay || 1);
                        const canAfford = gameMode === 'sandbox' || simState.money >= upg.cost;
                        const highlightBuy = currentTutId === 'eod_waiting_room' && !owned && !dayLocked && canAfford;
                        return (
                          <div
                            key={upg.id}
                            className={`p-2.5 rounded border flex flex-col justify-between gap-2 ${
                              owned ? 'bg-emerald-50/50 border-emerald-300' : 'bg-slate-50 border-slate-200'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-1.5">
                                <span className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5 min-w-0">
                                  <i className={`fa-solid ${upg.icon} ${owned ? 'text-emerald-600' : 'text-mo-blue'} shrink-0`}></i>
                                  <span className="truncate">{upg.name}</span>
                                </span>
                                {owned ? (
                                  <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded shrink-0">
                                    ✓ Aktív
                                  </span>
                                ) : dayLocked ? (
                                  <span className="text-[10px] font-bold bg-slate-200 text-slate-600 px-2 py-0.5 rounded shrink-0">
                                    {upg.unlockDay}. naptól
                                  </span>
                                ) : (
                                  <span className="text-[10px] font-bold text-slate-500 shrink-0">Elérhető</span>
                                )}
                              </div>
                              <div className="text-[10.5px] text-slate-600 mt-1 leading-snug">{upg.desc}</div>
                            </div>
                            {!owned && (
                              <button
                                type="button"
                                data-buy-waiting-room={upg.id}
                                onClick={() => buyWaitingRoomUpgrade?.(upg.id)}
                                disabled={!canAfford || dayLocked}
                                className={`w-full bg-mo-blue hover:bg-mo-blue-dark disabled:bg-slate-200 disabled:text-slate-400 text-white text-[11px] font-bold py-2 md:py-1.5 px-3 rounded transition-colors ${highlightBuy ? 'tutorial-spotlight' : ''}`}
                              >
                                {dayLocked
                                  ? `Elérhető a ${upg.unlockDay}. nap végétől`
                                  : `Beszerzés (${gameMode === 'sandbox' ? '0' : upg.cost.toLocaleString()} Ft)`}
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* ÁLLAMI ÜGYKÖR-ENGEDÉLYEK */}
              {(() => {
                const visibleCats = CATEGORIES.filter(cat =>
                  gameMode === 'sandbox' || (simState.revealedCategories || [1]).includes(cat.id) || (simState.unlockedCategories || [1]).includes(cat.id)
                );
                const hiddenCatCount = CATEGORIES.length - visibleCats.length;
                const unpurchasedVisibleCats = visibleCats.filter(cat => !(simState.unlockedCategories || [1]).includes(cat.id)).length;
                const unpurchasedCoffee = (simState.autoCoffeeRevealed && !simState.autoCoffeeUnlocked) ? 1 : 0;
                const totalUnpurchasedVisible = unpurchasedVisibleCats + unpurchasedCoffee;
                return (
                  <div id="tutorial-eod-categories" className={`bg-white border rounded shadow p-3.5 sm:p-4 ${currentTutId === 'eod_unlock_cat' ? 'ring-2 ring-[#00995d] border-[#00995d]' : 'border-slate-300'}`}>
                    {currentTutId === 'eod_unlock_cat' && (
                      <div className="mb-2.5 bg-[#edf5f0] border border-[#00995d] text-[#006d42] rounded-[2px] px-2.5 py-1.5 text-[11px] font-extrabold flex items-center gap-1.5">
                        <i className="fa-solid fa-hand-point-down text-[#00995d]"></i>
                        <span>AKTUÁLIS FELADAT (9/13): Kattints lent a kék „Engedély kiváltása” gombra!</span>
                      </div>
                    )}
                    <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 pb-2.5 mb-3">
                      <div className="min-w-0">
                        <h3 className="text-sm font-extrabold text-mo-blue uppercase flex items-center gap-1.5">
                          <i className="fa-solid fa-folder-plus text-mo-cyan"></i>
                          <span>Állami Ügykör-engedélyek ({unlockedCatCount}/{CATEGORIES.length})</span>
                          <HelpTooltipButton
                            text="Új állami ügykörök kiváltásával magasabb illetékű ügyiratok érkeznek a hivatalba."
                            label="Ügykör-engedélyek súgó"
                          />
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          {gameMode !== 'sandbox' && gameMode !== 'tutorial' && hiddenCatCount > 0 ? (
                            totalUnpurchasedVisible >= 2
                              ? `Jelenleg ${totalUnpurchasedVisible} megvásárolatlan fejlesztés várakozik — újabb rendelet akkor érkezik, ha 2-nél kevesebb marad!`
                              : `További ${hiddenCatCount} ügykör válik fokozatosan elérhetővé a következő napok végén.`
                          ) : 'Kormányhivatali hatáskör-átruházási okiratok magasabb illetékű ügyiratokhoz.'}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {visibleCats.map(cat => {
                        const unlocked = (simState.unlockedCategories || [1]).includes(cat.id);
                        return (
                          <div key={cat.id} className={`p-3 rounded border flex flex-col justify-between gap-2 ${unlocked ? 'bg-emerald-50/50 border-emerald-300' : 'bg-slate-50 border-slate-200'}`}>
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <span className="text-xs font-extrabold text-slate-800 min-w-0">{cat.name}</span>
                                {unlocked ? (
                                  <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded shrink-0">
                                    ✓ Aktív
                                  </span>
                                ) : (
                                  <span className="text-[10px] font-bold text-slate-500 shrink-0">Zárolt</span>
                                )}
                              </div>
                              <div className="text-[10px] font-bold text-mo-blue mt-0.5">{cat.authorityName}</div>
                              <div className="text-[10px] text-slate-600 mt-0.5">{cat.feeNote}</div>
                              {cat.roiNote && (
                                <div className="text-[10px] text-emerald-900 bg-emerald-50/70 border border-emerald-200/80 rounded px-2 py-1 mt-1.5 leading-snug">
                                  {cat.roiNote}
                                </div>
                              )}
                            </div>
                            {!unlocked && (
                              <button
                                onClick={() => unlockCategory(cat.id)}
                                disabled={gameMode !== 'sandbox' && simState.money < cat.unlockCost}
                                className={`w-full bg-mo-blue hover:bg-mo-blue-dark disabled:bg-slate-200 disabled:text-slate-400 text-white text-[11px] font-bold py-1.5 px-3 rounded transition-colors ${currentTutId === 'eod_unlock_cat' ? 'tutorial-spotlight' : ''}`}
                              >
                                Engedély kiváltása ({cat.unlockCost.toLocaleString()} Ft)
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* KÜLÖNLEGES SZAKRENDSZEREK (K-9xx) */}
              {gameMode !== 'tutorial' && (() => {
                const visibleSpecs = SPECIAL_CASES.filter(spec =>
                  gameMode === 'sandbox' || (simState.revealedSpecials || []).includes(spec.id) || (simState.unlockedSpecialDevs || []).includes(spec.id)
                );
                const purchasedCount = simState.purchasedDevelopmentsCount || 0;
                const nextSpecIdx = SPECIAL_CASES.findIndex(spec => !(simState.revealedSpecials || []).includes(spec.id) && !(simState.unlockedSpecialDevs || []).includes(spec.id));
                const nextSpecObj = nextSpecIdx >= 0 ? SPECIAL_CASES[nextSpecIdx] : null;
                const nextThreshold = nextSpecIdx >= 0 ? (nextSpecIdx + 1) * 3 : 0;
                const remainingForNextSpecial = Math.max(0, nextThreshold - purchasedCount);
                const allSpecialsRevealed = visibleSpecs.length >= SPECIAL_CASES.length;
                return (
                  <div className="bg-white border border-purple-300 rounded shadow p-3.5 sm:p-4">
                    <div className="border-b border-slate-200 pb-2.5 mb-3 flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-sm font-extrabold text-purple-900 uppercase flex items-center gap-1.5">
                          <i className="fa-solid fa-star text-purple-600"></i>
                          <span>Különleges Szakrendszerek (K-9xx)</span>
                          <HelpTooltipButton
                            text="A K-9xx rendszerek kiemelt díjazású ügyeket hoznak, amelyekhez az ablak ügyintézőjének külön képzése is szükséges."
                            label="K-9xx szakrendszerek súgó"
                          />
                        </h3>
                      </div>
                      {gameMode !== 'sandbox' && !allSpecialsRevealed && nextSpecObj && (
                        <span className="text-[10px] font-extrabold bg-purple-100 text-purple-900 border border-purple-300 px-2.5 py-1 rounded max-w-full whitespace-normal leading-snug">
                          Következő ({nextSpecObj.shortName}): {remainingForNextSpecial > 0 ? `${remainingForNextSpecial} fejlesztés hátra` : 'fejlesztés ✓'} • min. {nextSpecObj.unlockDay}. nap ({purchasedCount} db)
                        </span>
                      )}
                    </div>
                    {visibleSpecs.length === 0 ? (
                      <div className="bg-purple-50/50 border border-dashed border-purple-300 rounded p-4 text-center text-xs text-purple-900 font-semibold">
                        Minden <strong>3. megvásárolt fejlesztés</strong> és az előírt munkanap ({SPECIAL_CASES[0].unlockDay}. naptól) után nyílik meg egy új különleges K-9xx szakrendszer! (Jelenleg: {purchasedCount}/3)
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                        {visibleSpecs.map(spec => {
                          const developed = (simState.unlockedSpecialDevs || []).includes(spec.id);
                          const trainedCount = simState.desks.filter(d => d.clerk && (d.specialTrainings || []).includes(spec.id)).length;
                          return (
                            <div key={spec.id} className={`p-3 rounded border flex flex-col justify-between gap-2 ${developed ? 'bg-purple-50/60 border-purple-300' : 'bg-slate-50 border-slate-200'}`}>
                              <div>
                                <div className="flex items-center justify-between gap-1.5">
                                  <span className="text-xs font-extrabold text-purple-950 flex items-center gap-1">
                                    <i className={`fa-solid ${spec.icon} text-purple-700`}></i> {spec.shortName}
                                  </span>
                                  <span className="text-[9px] font-mono font-bold bg-purple-100 text-purple-800 px-1.5 py-0.5 rounded">
                                    +{(spec.specialBonus / 1000).toFixed(1)}e Ft
                                  </span>
                                </div>
                                <div className="text-[10px] font-bold text-slate-700 mt-1 leading-snug">{spec.devName}</div>
                                <div className="text-[10px] text-slate-500 mt-0.5 leading-snug">Ügyirat: {spec.caseName}</div>
                                {spec.roiNote && (
                                  <div className="text-[10px] text-purple-900 bg-purple-50 border border-purple-200 rounded px-2 py-1 mt-1.5 leading-snug">
                                    {spec.roiNote}
                                  </div>
                                )}
                                <div className="text-[10px] font-bold mt-1.5 text-slate-600">
                                  Képzett ügyintézők: <span className={trainedCount > 0 ? 'text-emerald-700' : 'text-amber-700'}>{trainedCount} fő</span>
                                </div>
                              </div>
                              {developed ? (
                                <div className="bg-purple-100 border border-purple-300 text-purple-900 text-[10px] font-extrabold py-1.5 px-2 rounded text-center">
                                  ✓ Akkreditálva
                                </div>
                              ) : (
                                <button
                                  onClick={() => developSpecialModule(spec.id)}
                                  disabled={gameMode !== 'sandbox' && simState.money < spec.devCost}
                                  className="w-full bg-purple-700 hover:bg-purple-800 disabled:bg-slate-200 disabled:text-slate-400 text-white text-[11px] font-bold py-1.5 px-2 rounded transition-colors"
                                >
                                  Kifejlesztés ({spec.devCost.toLocaleString()} Ft)
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>

      {/* KILÉPÉS MEGERŐSÍTŐ MODAL */}
      {exitModalOpen && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-4 z-50">
          <div className="modal-panel bg-white border-t-4 border-red-600 rounded w-full max-w-md p-5 shadow-2xl space-y-4">
            <h3 className="text-base font-extrabold text-red-600">Kilépés a főmenübe</h3>
            <p className="text-xs text-slate-600">Biztosan vissza kíván lépni a főmenübe? Ha szeretné folytatni később, előbb mentse le a játékállást (.json)!</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setExitModalOpen(false)} className="bg-slate-200 px-3 py-1.5 rounded text-xs font-bold">Mégse</button>
              <button onClick={confirmExitToMenu} className="bg-red-600 text-white px-4 py-1.5 rounded text-xs font-bold">Kilépés</button>
            </div>
          </div>
        </div>
      )}

      {renderPassportFileInput()}
      {renderSzechenyiBadge()}
      {renderSystemAlertModal()}
      {renderNewsArticleModal()}
      {renderMobileMenuModal()}
      <AchievementsModal
        isOpen={achievementsModalOpen}
        unlockedAchievements={unlockedAchievements}
        onClose={closeAchievementsModalCb}
        onOpenDiploma={openDiplomaFromAchievementsCb}
        onOpenCareerDiploma={openCareerDiplomaFromAchievementsCb}
      />
      <ManagerDiplomaModal
        isOpen={diplomaModalOpen}
        diploma={managerDiploma}
        onClose={closeDiplomaModalCb}
        onChangeHolderName={changeDiplomaHolderNameCb}
        onDownloadPng={downloadDiplomaPngCb}
        onDownloadPdf={downloadDiplomaPdfCb}
        onOpenAchievements={openAchievementsFromDiplomaCb}
        canStartCareer={gameMode === 'tutorial' && simState.day >= 2}
        onStartCareer={handleStartCareerFromTutorial}
      />
      {renderCareerFinaleModal()}
      <PrivacyCookieModal
        isOpen={privacyModalOpen}
        onClose={closePrivacyModalCb}
        privacyReadUnlocked={unlockedAchievements.includes('privacy_reader')}
        onMarkRead={acknowledgePrivacyCb}
      />
      <CitizenPassportModal
        isOpen={passportModalOpen}
        passport={citizenPassport}
        onClose={closePassportModalCb}
        onChangeHolderName={changePassportHolderNameCb}
        onExportJson={handleExportPassportJsonCb}
        onTriggerImport={triggerPassportImportCb}
      />
      <ShareStoryModal
        data={storyCardModalData}
        onClose={closeStoryCardModalCb}
        onDownloadPng={downloadStoryPngCb}
        onNotify={addNotificationCb}
      />
      <TutorialBriefingModal
        isOpen={gameMode === 'tutorial' && simState.day === 1 && tutorialBriefingOpen}
        step={TUTORIAL_STEPS[tutorialStep]}
        day={simState.day}
        onClose={closeTutorialBriefingCb}
      />
      {renderEnglishEasterEggModal()}

      {/* MOBIL ALSÓ LEBEGŐ NAPINDÍTÓ ÉS EGYENLEG SÁV */}
      <div
        data-eod-mobile-bar="true"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t-2 border-mo-blue px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_14px_rgba(0,0,0,0.12)] flex items-center justify-between gap-2.5"
      >
        <div className="min-w-0">
          <div className="text-[9.5px] uppercase font-bold text-slate-500 leading-tight truncate">
            {gameMode === 'sandbox' ? 'Tőke (Sandbox)' : 'Várható egyenleg'}
          </div>
          <div className={`font-mono font-extrabold text-sm tabular-nums truncate ${
            (gameMode === 'normal' || gameMode === 'challenge') && projectedAfterWages < 0
              ? 'text-red-700'
              : 'text-mo-blue'
          }`}>
            {gameMode === 'sandbox' ? '∞ Ft' : `${projectedAfterWages.toLocaleString()} Ft`}
          </div>
        </div>
        <button
          type="button"
          onClick={handleNextDay}
          className={`shrink-0 font-extrabold text-xs py-2.5 px-4 rounded shadow-sm transition-colors ${
            gameMode === 'tutorial' && simState.day === 1 && !tutEodDone
              ? 'bg-slate-300 hover:bg-slate-400 text-slate-700'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white a11y-invert'
          }`}
        >
          {gameMode === 'tutorial' && simState.day >= 2
            ? 'Betanulás vége ✓'
            : gameMode === 'tutorial' && simState.day === 1 && !tutEodDone
            ? `Még ${eodPendingCount} feladat`
            : gameMode === 'challenge' && currentChallengeScenario && simState.day >= currentChallengeScenario.targetDays
            ? 'Küldetés kiértékelése ✓'
            : 'Következő nap →'}
        </button>
      </div>
    </div>
  );
}
