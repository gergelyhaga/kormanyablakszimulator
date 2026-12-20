import { useEffect, useState } from 'react';
import { AchievementsModal } from '../components/AchievementsModal';
import { AltCoatOfArmsIcon } from '../components/BrandIcons';
import { CitizenPassportModal } from '../components/CitizenPassportModal';
import { ClerkDocumentDesk } from '../components/ClerkDocumentDesk';
import { ClerkWorkstationScreen } from '../components/ClerkWorkstationScreen';
import { DeskCard } from '../components/DeskCard';
import { ManagerDiplomaModal } from '../components/ManagerDiplomaModal';
import { PmLiveBroadcastWidget, PmLiveMobileBottomSlot, PmLiveMobilePopover } from '../components/PmLiveBroadcastWidget';
import { PmLiveInterruptionModal } from '../components/PmLiveInterruptionModal';
import { PrivacyCookieModal } from '../components/PrivacyCookieModal';
import { RatingTerminalModal } from '../components/RatingTerminalModal';
import { ShareStoryModal } from '../components/ShareStoryModal';
import { TicketKioskModal } from '../components/TicketKioskModal';
import { OktatasiTutorialPanel, TutorialBriefingModal } from '../components/TutorialPanel';
import { TvDisplayPanel } from '../components/TvDisplayPanel';
import { CATEGORIES } from '../data/categories';
import { evaluateChallengeProgress, getChallengeById } from '../data/challenges';
import { CITIZEN_CASE_CHAINS, TOTAL_CITIZEN_STAMPS } from '../data/citizenMode';
import { CLERK_REF_DATE_LABEL } from '../data/clerkMode';
import { ACHIEVEMENTS, COSTS, MAX_DESKS, WAITING_ROOM_UPGRADES } from '../data/gameplay';
import { ICON_GUIDE_ITEMS, PORTAL_NEWS } from '../data/portal';
import { TUTORIAL_STEPS } from '../data/tutorial';
import { formatElapsedTime, formatTime, getTimeOfDayTrafficProfile } from '../engine/simulation';

export default function PlayingView({
  a11yMode,
  achievementsModalOpen,
  acknowledgePrivacyCb,
  activeBooking,
  activeCitizenChain,
  activeTab,
  addNotificationCb,
  audioEnabled,
  buyAutoCoffeeMachine,
  buyNewDesk,
  buyWaitingRoomUpgrade,
  changeDiplomaHolderNameCb,
  changePassportHolderNameCb,
  citizenPassport,
  citizenWaitEvent,
  clerkActionLock,
  closeAchievementsModalCb,
  closeDiplomaModalCb,
  closeKioskModalCb,
  closePassportModalCb,
  closePrivacyModalCb,
  closeRatingTerminalCb,
  closeStoryCardModalCb,
  closeTutorialBriefingCb,
  confirmExitToMenu,
  confirmExitToMenuCb,
  continueChainCb,
  customerActiveDesksCount,
  dailyEventBannerDismissed,
  diplomaModalOpen,
  dismissInterruptionCb,
  downloadDiplomaPdfCb,
  downloadDiplomaPngCb,
  downloadStoryPngCb,
  drawTicketCb,
  englishModalOpen,
  exitModalOpen,
  fireClerkCb,
  fireGuard,
  gameMenuOpen,
  gameMode,
  getTotalRepairAllCost,
  handleCancelTicket,
  handleClerkAction,
  handleClerkCallNext,
  handleClerkDrinkCoffee,
  handleClerkFinishShiftEarly,
  handleCoffeeBoost,
  handleExportPassportJsonCb,
  handleManualServerReboot,
  handleOpenGameMenu,
  handleResolveCitizenEvent,
  handleSandboxWaveSelect,
  handleSaveGameToFile,
  handleSetSpeed,
  hireClerkCb,
  hireGuard,
  hireSubstituteCb,
  inGameGuideOpen,
  initAudio,
  kioskInitialView,
  managerDiploma,
  mobileControlsOpen,
  myActiveTicket,
  notifications,
  openAchievementsFromDiplomaCb,
  openCareerDiplomaFromAchievementsCb,
  openCitizenStoryCardCb,
  openDiplomaFromAchievementsCb,
  openDiplomaModal,
  openKiosk,
  openLanguageEasterEggCb,
  openNextTicketFromRatingCb,
  openPassportFromRatingCb,
  openTutorialBriefingCb,
  onContinuePmLivePrompt,
  onPmLiveBack,
  onPmLiveRetry,
  onSelectPmLiveOption,
  passportModalOpen,
  playUiClickSoundCb,
  pmLiveGameOver,
  pmLivePrompt,
  privacyModalOpen,
  ratingTerminalData,
  redeemEAppointmentCb,
  renderCareerFinaleModal,
  renderEnglishEasterEggModal,
  renderHiddenFileInput,
  renderLeftIconStrip,
  renderNewsArticleModal,
  renderPassportFileInput,
  renderSystemAlertModal,
  renderSzechenyiBadge,
  repairAllDesks,
  repairDeskCb,
  resolveMissingDocCb,
  sandboxSpawnMultiplier,
  sandboxWaveOverride,
  setA11yMode,
  setAchievementsModalOpen,
  setActiveTab,
  setAudioEnabled,
  setDailyEventBannerDismissed,
  setExitModalOpen,
  setGameMenuOpen,
  setInGameGuideOpen,
  setMobileControlsOpen,
  setMyActiveTicket,
  setPassportModalOpen,
  setPrivacyModalOpen,
  setSandboxSpawnMultiplier,
  setSelectedNewsArticle,
  setSfxEnabled,
  setSpeed,
  setSystemAlert,
  setSzechenyiDismissed,
  setTutorialCollapsed,
  setupConfig,
  sfxEnabled,
  toggleSfxEnabled,
  simState,
  speed,
  startChainCb,
  storyCardModalData,
  submitOfficeRatingCb,
  switchMobileTicketTabCb,
  systemAlert,
  szechenyiDismissed,
  ticketModalOpen,
  toggleA11yModeCb,
  trainClerkSpecialCb,
  triggerFileLoadDialog,
  triggerPassportImportCb,
  triggerSandboxBurst,
  triggerSandboxSpecial,
  tutorialBriefingOpen,
  tutorialCollapsed,
  tutorialStep,
  unlockAllWaitingRoomSandbox,
  unlockedAchievements,
}) {
  const [mobileToastDismissedId, setMobileToastDismissedId] = useState(null);
  const [mobileChallengeGoalOpen, setMobileChallengeGoalOpen] = useState(false);
  const [mobileLiveOpen, setMobileLiveOpen] = useState(false);
  const latestNoticeId = notifications[0]?.id || null;
  const latestNoticeType = notifications[0]?.type || 'info';

  useEffect(() => {
    if (pmLivePrompt || pmLiveGameOver || gameMode !== 'challenge' || simState.challengeId !== 'tv_marathon') {
      setMobileLiveOpen(false);
    }
  }, [pmLivePrompt, pmLiveGameOver, gameMode, simState.challengeId]);

  useEffect(() => {
    if (!latestNoticeId) return;
    setMobileToastDismissedId(null);
    const delay = latestNoticeType === 'error' ? 5500 : 4500;
    const timer = setTimeout(() => setMobileToastDismissedId(latestNoticeId), delay);
    return () => clearTimeout(timer);
  }, [latestNoticeId, latestNoticeType]);

  const isTutorialPlaying = gameMode === 'tutorial';
  const tutSpotMenu = isTutorialPlaying && tutorialStep === 0;
  const tutSpotPause = isTutorialPlaying && tutorialStep === 1;
  const tutSpotPlay = isTutorialPlaying && tutorialStep === 2;
  const tutSpotCoffee = isTutorialPlaying && tutorialStep === 3;
  const tutSpotFast = isTutorialPlaying && (tutorialStep === 5 || tutorialStep === 12 || ((tutorialStep === 6 || tutorialStep === 13) && speed !== 60));
  const tutSpotServer = isTutorialPlaying && tutorialStep === 11 && simState.serverStatus !== 'online';

  return (
    <div className="min-h-[100dvh] h-[100dvh] bg-mo-bg flex overflow-hidden">
      {renderHiddenFileInput()}
      {renderLeftIconStrip()}

      {/* KILÉPÉS MEGERŐSÍTŐ MODAL */}
      {exitModalOpen && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-4 z-50">
          <div className="modal-panel bg-white border-2 border-slate-600 border-t-4 border-t-mo-red rounded-sm w-full max-w-md overflow-hidden">
            <div className="p-4 bg-red-50 border-b border-red-200 flex items-center gap-2 text-red-700 font-extrabold text-sm">
              <i className="fa-solid fa-triangle-exclamation"></i>
              <span>Eljárás megszakítása</span>
            </div>
            <div className="p-5 text-xs text-slate-700 space-y-2 leading-relaxed">
              <p>Biztosan ki kíván lépni a főmenübe? A nem mentett napi haladás elvész.</p>
            </div>
            <div className="p-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2 text-xs">
              <button onClick={() => setExitModalOpen(false)} className="bg-slate-200 hover:bg-slate-300 px-3 py-1.5 rounded-sm font-bold">Maradok</button>
              <button onClick={confirmExitToMenu} className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-sm font-bold">Kilépés</button>
            </div>
          </div>
        </div>
      )}

      {/* KORMÁNYABLAK ÜGYFÉLIRÁNYÍTÓ SORSZÁMKIADÓ KIOSZK GÉP */}
      <TicketKioskModal
        isOpen={ticketModalOpen}
        initialView={kioskInitialView}
        blockedByOverlay={!!systemAlert || englishModalOpen}
        officeName={setupConfig.selectedOffice?.name || 'Kormányablak Ügyfélszolgálat'}
        timeLabel={ticketModalOpen ? formatTime(simState.time) : ''}
        queueLength={simState.queue.length}
        estWaitMin={ticketModalOpen ? Math.max(2, Math.round(((simState.queue.length + 1) * 3.5) / customerActiveDesksCount)) : 2}
        gameMode={gameMode}
        a11yMode={a11yMode}
        activeBooking={activeBooking}
        activeCitizenChain={activeCitizenChain}
        hasActiveUnfinishedTicket={!!(myActiveTicket && myActiveTicket.status !== 'finished')}
        citizenStamps={citizenPassport.stamps}
        onClose={closeKioskModalCb}
        onToggleA11y={toggleA11yModeCb}
        onNotify={addNotificationCb}
        onLanguageEasterEgg={openLanguageEasterEggCb}
        onDrawTicket={drawTicketCb}
        onStartChain={startChainCb}
        onContinueChain={continueChainCb}
        onRedeemEAppointment={redeemEAppointmentCb}
        onSwitchMobileTicketTab={switchMobileTicketTabCb}
      />



      {/* HIVATALI MENÜ MODAL */}
      {gameMenuOpen && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 bg-[#121411]/80 flex items-center justify-center p-2.5 sm:p-4 z-50">
          <div className="modal-panel paper-sheet rounded-[3px] w-full max-w-md max-h-[90dvh] flex flex-col overflow-hidden">
            <div className="p-3.5 sm:p-4 bg-[#1e221d] text-[#faf6ec] border-b-2 border-mo-red flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2.5">
                <i className="fa-solid fa-bars text-[#f5c84c]"></i>
                <h3 className="gov-serif text-sm font-extrabold uppercase tracking-wide">
                  {inGameGuideOpen ? 'Ikon- és Jelmagyarázat' : 'Hivatali Menü és Beállítások'}
                </h3>
              </div>
              <button onClick={() => { setGameMenuOpen(false); setInGameGuideOpen(false); }} className="w-7 h-7 rounded-[2px] border border-[#5c5546] hover:bg-[#2f342d] flex items-center justify-center text-[#faf6ec]">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            {inGameGuideOpen ? (
              <div className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-mo-bg scrollbar-thin">
                <button
                  onClick={() => setInGameGuideOpen(false)}
                  className="text-xs font-bold text-mo-blue hover:underline flex items-center gap-1 mb-1"
                >
                  <i className="fa-solid fa-arrow-left"></i> Vissza a menübe
                </button>
                {ICON_GUIDE_ITEMS.map((g, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-sm p-2.5 flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-sm bg-slate-50 border border-slate-300 flex items-center justify-center shrink-0">
                      <i className={`fa-solid ${g.icon} ${g.color} text-sm`}></i>
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-slate-800">{g.title}</div>
                      <p className="text-[11px] text-slate-600 leading-snug">{g.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 space-y-3 bg-mo-bg overflow-y-auto">
                <div className="bg-white border border-slate-200 rounded-sm p-3 space-y-2">
                  <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Megjelenítés és Hang</div>
                  <button
                    onClick={() => { setAudioEnabled(!audioEnabled); initAudio(); }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-sm border border-slate-200 hover:bg-slate-50 text-xs font-bold"
                  >
                    <span className="flex items-center gap-2">
                      <i className={`fa-solid ${audioEnabled ? 'fa-music text-mo-green' : 'fa-volume-xmark text-slate-500'}`}></i>
                      Háttérzene
                    </span>
                    <span className={`px-2 py-0.5 rounded-sm text-[10px] ${audioEnabled ? 'bg-mo-green-bg text-mo-green-dark a11y-invert' : 'bg-slate-200 text-slate-600'}`}>
                      {audioEnabled ? 'BE' : 'KI'}
                    </span>
                  </button>

                  <button
                    onClick={toggleSfxEnabled}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-sm border border-slate-200 hover:bg-slate-50 text-xs font-bold"
                  >
                    <span className="flex items-center gap-2">
                      <i className={`fa-solid ${sfxEnabled ? 'fa-volume-high text-mo-blue' : 'fa-volume-xmark text-slate-500'}`}></i>
                      Hangeffektek (ding-dong, pecsét)
                    </span>
                    <span className={`px-2 py-0.5 rounded-sm text-[10px] ${sfxEnabled ? 'bg-blue-50 text-mo-blue a11y-invert' : 'bg-slate-200 text-slate-600'}`}>
                      {sfxEnabled ? 'BE' : 'KI'}
                    </span>
                  </button>

                  <button
                    onClick={() => setA11yMode(prev => !prev)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-sm border border-slate-200 hover:bg-slate-50 text-xs font-bold"
                  >
                    <span className="flex items-center gap-2">
                      <i className="fa-solid fa-wheelchair text-mo-blue"></i>
                      Akadálymentesített (nagy kontrasztú) nézet
                    </span>
                    <span className={`px-2 py-0.5 rounded-sm text-[10px] ${a11yMode ? 'bg-yellow-400 text-black font-extrabold a11y-invert' : 'bg-slate-200 text-slate-600'}`}>
                      {a11yMode ? 'AKTÍV' : 'KI'}
                    </span>
                  </button>

                  <button
                    onClick={() => setSzechenyiDismissed(prev => !prev)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-sm border border-slate-200 hover:bg-slate-50 text-xs font-bold"
                  >
                    <span className="flex items-center gap-2">
                      <i className="fa-solid fa-award text-blue-200"></i>
                      Széchenyi 3000 sarokív
                    </span>
                    <span className="px-2 py-0.5 rounded-sm text-[10px] bg-slate-200 text-slate-700">
                      {szechenyiDismissed ? 'Rejtett' : 'Látható'}
                    </span>
                  </button>
                </div>

                {gameMode !== 'customer' && gameMode !== 'clerk' && (
                  <div className="bg-white border border-slate-200 rounded-sm p-3 space-y-2">
                    <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Adatkezelés</div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => { handleSaveGameToFile(); setGameMenuOpen(false); }}
                        className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold text-xs py-2 px-3 rounded-sm flex items-center justify-center gap-1.5"
                      >
                        <i className="fa-solid fa-floppy-disk"></i> Mentés (.json)
                      </button>
                      <button
                        onClick={() => { triggerFileLoadDialog(); setGameMenuOpen(false); }}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-bold text-xs py-2 px-3 rounded-sm flex items-center justify-center gap-1.5"
                      >
                        <i className="fa-solid fa-folder-open"></i> Betöltés
                      </button>
                    </div>
                  </div>
                )}

                <div className="bg-white border border-slate-200 rounded-sm p-3 space-y-2">
                  <button
                    onClick={() => { setGameMenuOpen(false); setAchievementsModalOpen(true); }}
                    className="w-full bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-bold text-xs py-2 px-3 rounded-sm flex items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-2">
                      <i className="fa-solid fa-trophy text-amber-600"></i> Hivatali Kitüntetések
                    </span>
                    <span className="font-mono text-[11px] bg-amber-200/70 text-amber-950 px-2 py-0.5 rounded-sm font-extrabold">
                      {unlockedAchievements.length}/{ACHIEVEMENTS.length}
                    </span>
                  </button>
                  <button
                    onClick={() => { setGameMenuOpen(false); setPassportModalOpen(true); }}
                    className="w-full bg-red-50 hover:bg-red-100 text-red-900 border border-red-300 font-bold text-xs py-2 px-3 rounded-sm flex items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-2">
                      <i className="fa-solid fa-passport text-red-700"></i> Állampolgári Útlevél
                    </span>
                    <span className="font-mono text-[11px] bg-red-200/70 text-red-950 px-2 py-0.5 rounded-sm font-extrabold">
                      {Object.keys(citizenPassport.stamps || {}).length}/{TOTAL_CITIZEN_STAMPS}
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      const codexItem = PORTAL_NEWS.find(a => a.title && a.title.startsWith('Teljes Hivatalvezetői Kódex')) || PORTAL_NEWS[1];
                      setGameMenuOpen(false);
                      setSelectedNewsArticle(codexItem);
                    }}
                    className="w-full bg-blue-50 hover:bg-blue-100 text-mo-blue border border-blue-200 font-bold text-xs py-2 px-3 rounded-sm flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-book-atlas"></i> Teljes Hivatalvezetői Kódex (12 fejezet)
                  </button>
                  <button
                    onClick={() => {
                      const hasEarnedDiploma = unlockedAchievements.includes('tutorial_graduate') || Boolean(managerDiploma);
                      setGameMenuOpen(false);
                      if (hasEarnedDiploma) {
                        openDiplomaModal();
                      } else {
                        setSystemAlert({
                          title: 'Hivatalvezetői Oklevél',
                          message: 'A névre szóló, PNG/PDF-ben letölthető Hivatalvezetői Oklevél az Oktatási Központ Betanulás (Tutorial) módjának teljesítése után válik elérhetővé.',
                          type: 'info'
                        });
                      }
                    }}
                    className="w-full bg-mo-green-bg hover:bg-mo-green-bg text-mo-green-dark border border-mo-green-border font-bold text-xs py-2 px-3 rounded-sm flex items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-2">
                      <i className="fa-solid fa-scroll text-mo-green"></i> Hivatalvezetői Oklevél
                    </span>
                    {(unlockedAchievements.includes('tutorial_graduate') || Boolean(managerDiploma)) && (
                      <span className="font-mono text-[10px] bg-[#dceade] text-mo-green-dark px-1.5 py-0.5 rounded-sm font-extrabold">PNG/PDF</span>
                    )}
                  </button>
                  <button
                    onClick={() => setInGameGuideOpen(true)}
                    className="w-full bg-blue-50 hover:bg-blue-100 text-mo-blue border border-blue-200 font-bold text-xs py-2 px-3 rounded-sm flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-icons"></i> Ikon- és Jelmagyarázat Megnyitása
                  </button>
                  <button
                    onClick={() => { setGameMenuOpen(false); setPrivacyModalOpen(true); }}
                    className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold text-xs py-2 px-3 rounded-sm flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-shield-halved text-mo-blue"></i> Cookie- és adatkezelési tájékoztató
                  </button>
                  <button
                    onClick={() => { setGameMenuOpen(false); setExitModalOpen(true); }}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-2 px-3 rounded-sm flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-right-from-bracket"></i> Kilépés a főmenübe
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FŐ OLDALI TARTALOM KERET */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* FELSŐ PORTÁL FEJLÉC */}
        <header className="bg-paper border-t-[3px] border-t-[#1e221d] border-b-2 border-ink px-2.5 md:px-5 py-1.5 md:py-2 flex flex-col md:flex-row md:flex-wrap justify-between md:items-center gap-1.5 md:gap-2 shrink-0 z-20">

          {/* 1. SOR: Hivatal neve + Mobil Óra/Menü */}
          <div className="flex items-center justify-between gap-2 w-full md:w-auto">
            <div className="flex items-center gap-2 min-w-0 pr-1 md:pr-2 md:border-r border-mo-border">
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-[2px] bg-[#fffdf8] border-[1.5px] border-ink flex items-center justify-center shrink-0">
                <AltCoatOfArmsIcon className="w-3.5 h-6 md:w-4 md:h-7 inline-block shrink-0" />
              </div>
              <div className="min-w-0">
                <div className="gov-serif text-[11px] md:text-xs font-extrabold text-ink uppercase tracking-wide leading-tight truncate">
                  {setupConfig.selectedOffice?.name || 'Kormányablak'}
                </div>
                <div className="text-[9px] font-mono text-[#6d624d] font-bold truncate hidden sm:block">
                  {setupConfig.selectedOffice?.address || 'Kormányablak Szimulátor'}
                </div>
              </div>
            </div>

            <div className="flex md:hidden items-center gap-1.5 shrink-0">
              <span
                className={`px-1.5 py-0.5 rounded-[2px] font-mono font-extrabold text-[11px] flex items-center gap-1 select-none border border-ink ${
                  simState.time >= setupConfig.closeHour * 3600
                    ? 'bg-mo-red text-[#faf6ec] animate-pulse'
                    : 'bg-[#1e221d] text-[#f5c84c]'
                }`}
                title={`Hivatali óra: Nyitvatartás ${setupConfig.openHour}:00–${setupConfig.closeHour}:00`}
              >
                <i className="fa-regular fa-clock text-[10px]"></i>
                <span>{formatTime(simState.time)}</span>
              </span>
              <button
                onClick={handleOpenGameMenu}
                className={`tactile-btn px-2.5 py-1 bg-[#1e221d] hover:bg-mo-red-dark text-[#faf6ec] rounded-[2px] border border-ink text-[11px] font-mono font-extrabold flex items-center gap-1 a11y-invert ${tutSpotMenu ? 'tutorial-spotlight' : ''}`}
                title="Hivatali Menü: Beállítások, Mentés, Súgó és Kilépés"
              >
                <i className="fa-solid fa-bars text-[#f5c84c]"></i>
                <span>Menü</span>
              </button>
            </div>
          </div>

          {/* 2. SOR MOBILON: CSAK VALÓDI, EGYÉRTELMŰ AKCIÓGOMBOK */}
          <div className="flex md:hidden items-center justify-between gap-1.5 w-full pt-1 border-t border-slate-100">
            {gameMode === 'clerk' ? (
              <>
                <div className="flex bg-slate-200/80 rounded-sm border border-slate-300 p-0.5 gap-0.5 shrink-0">
                  <button onClick={() => handleSetSpeed(0)} className={`px-2 py-1 rounded-sm text-xs font-bold ${speed === 0 ? 'bg-red-600 text-white a11y-invert' : 'bg-white text-slate-700 '}`} title="Szünet (⏸)"><i className="fa-solid fa-pause"></i></button>
                  <button onClick={() => handleSetSpeed(1)} className={`px-1.5 py-1 rounded-sm text-[11px] font-extrabold inline-flex items-center gap-0.5 ${speed === 1 ? 'bg-mo-blue text-white a11y-invert' : 'bg-white text-slate-700 '}`} title="Lassított (30×)"><i className="fa-solid fa-play text-[9px]"></i><span>30×</span></button>
                  <button onClick={() => handleSetSpeed(2)} className={`px-1.5 py-1 rounded-sm text-[11px] font-extrabold inline-flex items-center gap-0.5 ${speed === 2 ? 'bg-mo-blue text-white border border-mo-blue-dark a11y-invert' : 'bg-white text-slate-700 '}`} title="Hivatali tempó (60×)"><i className="fa-solid fa-forward-fast text-[9px]"></i><span>60×</span></button>
                </div>
                <div className="flex items-center gap-1.5 min-w-0 overflow-x-auto no-scrollbar">
                  <span className="text-[11px] font-semibold text-slate-700 whitespace-nowrap select-none">
                    <strong className="text-mo-blue font-mono">{simState.clerkStats?.served || 0}</strong> ügy
                  </span>
                  <span className={`text-[11px] font-mono font-bold whitespace-nowrap select-none ${(simState.clerkStats?.energy || 0) < 30 ? 'text-red-600' : 'text-mo-blue'}`} title="Ügyintézői energia: Pultom nézetben termoszkávéval tölthető">
                    {Math.round(simState.clerkStats?.energy || 0)}%⚡
                  </span>
                </div>
                <button
                  onClick={handleClerkFinishShiftEarly}
                  className="px-2.5 py-1 rounded-sm text-[11px] font-extrabold border border-mo-green bg-mo-green hover:bg-mo-green-dark text-white flex items-center gap-1 whitespace-nowrap shrink-0 a11y-invert"
                  title="Műszak zárása: Műszak azonnali lezárása és értékelés megtekintése"
                >
                  <i className="fa-solid fa-flag-checkered"></i>
                  <span>Zárás</span>
                </button>
              </>
            ) : gameMode === 'customer' ? (
              <>
                <div className="flex bg-slate-200/80 rounded-sm border border-slate-300 p-0.5 gap-0.5 shrink-0">
                  <button onClick={() => handleSetSpeed(0)} className={`px-2 py-1 rounded-sm text-xs font-bold ${speed === 0 ? 'bg-red-600 text-white a11y-invert' : 'bg-white text-slate-700 '}`} title="Szünet (⏸)"><i className="fa-solid fa-pause"></i></button>
                  <button onClick={() => handleSetSpeed(15)} className={`px-1.5 py-1 rounded-sm text-[11px] font-extrabold inline-flex items-center gap-0.5 ${speed === 15 ? 'bg-mo-blue text-white a11y-invert' : 'bg-white text-slate-700 '}`} title="Lassított (15×)"><i className="fa-solid fa-play text-[9px]"></i><span>15×</span></button>
                  <button onClick={() => handleSetSpeed(60)} className={`px-1.5 py-1 rounded-sm text-[11px] font-extrabold inline-flex items-center gap-0.5 ${speed === 60 ? 'bg-mo-blue text-white border border-mo-blue-dark a11y-invert' : 'bg-white text-slate-700 '}`} title="Hivatali fő tempó (60×)"><i className="fa-solid fa-forward-fast text-[9px]"></i><span>60×</span></button>
                </div>
                <div className="flex items-center gap-1.5 min-w-0 overflow-x-auto no-scrollbar">
                  <span className="text-[11px] font-bold text-slate-700 whitespace-nowrap select-none" title="Ezen Kormányablak aktuális állampolgári hírneve">
                    <i className="fa-solid fa-star text-amber-500 mr-0.5"></i>{simState.reputation}%
                  </span>
                  {activeBooking && !activeBooking.redeemed && (
                    <button
                      onClick={() => openKiosk('eAppointment')}
                      className="bg-amber-100 hover:bg-amber-200 text-amber-950 border-2 border-amber-500 px-2 py-0.5 rounded-sm text-[10px] font-extrabold whitespace-nowrap flex items-center gap-1"
                      title="Kattintson az E-Időpont kioszkos aktiválásához!"
                    >
                      <i className="fa-solid fa-key text-amber-700"></i>
                      <span className="font-mono">{activeBooking.pin}</span>
                    </button>
                  )}
                  <button
                    onClick={() => setPassportModalOpen(true)}
                    className="bg-white hover:bg-red-50 text-red-900 border-2 border-red-400 px-2 py-0.5 rounded-sm text-[10px] font-extrabold whitespace-nowrap flex items-center gap-1"
                    title="Állampolgári Útlevél és gyűjtött pecsétek"
                  >
                    <i className="fa-solid fa-passport text-red-700"></i>
                    <span>Útlevél ({Object.keys(citizenPassport.stamps || {}).length}/{TOTAL_CITIZEN_STAMPS})</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex bg-slate-200/80 rounded-sm border border-slate-300 p-0.5 gap-0.5 shrink-0">
                  <button onClick={() => handleSetSpeed(0)} className={`px-2 py-1 rounded-sm text-xs font-bold inline-flex items-center gap-1 ${speed === 0 ? 'bg-red-600 text-white a11y-invert' : 'bg-white text-slate-700 '} ${tutSpotPause ? 'tutorial-spotlight' : ''}`} title="Szünet (⏸)">
                    <i className="fa-solid fa-pause"></i>
                    {tutSpotPause && <span className="text-[10px] font-extrabold">Szünet</span>}
                  </button>
                  <button onClick={() => handleSetSpeed(15)} className={`px-2 py-1 rounded-sm text-[11px] font-extrabold inline-flex items-center gap-0.5 ${speed === 15 ? 'bg-mo-blue text-white a11y-invert' : 'bg-white text-slate-700 '} ${tutSpotPlay ? 'tutorial-spotlight' : ''}`} title="Lassított / Taktikai tempó (15×)">
                    <i className="fa-solid fa-play text-[9px]"></i>
                    <span>15×</span>
                  </button>
                  <button
                    onClick={() => handleSetSpeed(60)}
                    className={`px-2 py-1 rounded-sm text-[11px] font-extrabold inline-flex items-center gap-0.5 ${speed === 60 ? 'bg-mo-blue text-white border border-mo-blue-dark a11y-invert' : 'bg-white text-slate-700 '} ${tutSpotFast ? 'tutorial-spotlight' : ''}`}
                    title="Hivatali fő tempó (60×)"
                  >
                    <i className="fa-solid fa-forward-fast text-[9px]"></i>
                    <span>60×</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5 min-w-0">
                  {simState.serverStatus !== 'online' && (
                    <button
                      onClick={handleManualServerReboot}
                      title="SZERVER HIBA: Kattintson a KEK KH központi rendszer azonnali újraindításához!"
                      className={`bg-red-600 text-white border-2 border-red-800 rounded-sm px-2.5 py-1 text-[11px] font-extrabold animate-pulse flex items-center gap-1 whitespace-nowrap a11y-invert ${tutSpotServer ? 'tutorial-spotlight' : ''}`}
                    >
                      <i className="fa-solid fa-server"></i>
                      <span>Szerver hiba!</span>
                    </button>
                  )}

                  {simState.coffeeBoostLeft > 0 ? (
                    <span
                      title={`${simState.autoCoffeeUnlocked ? 'Hivatali Gyakornok kávé' : 'Hivatali kávészünet'}: +40% sebesség aktív még ${Math.ceil(simState.coffeeBoostLeft / 60)} percig!`}
                      className="bg-amber-100 text-amber-900 border border-amber-400 rounded-sm px-2 py-1 text-[11px] font-bold flex items-center gap-1 whitespace-nowrap select-none"
                    >
                      <i className="fa-solid fa-mug-hot text-amber-700"></i>
                      <span>+40% • {Math.ceil(simState.coffeeBoostLeft / 60)}p</span>
                    </span>
                  ) : (
                    <button
                      onClick={handleCoffeeBoost}
                      title={simState.autoCoffeeUnlocked
                        ? `Hivatali Gyakornok aktív: roham esetén magától, kézi indítással ${COSTS.INTERN_COFFEE_BREW.toLocaleString()} Ft-ért főz kávét (+40% sebesség 30 percre).`
                        : `Hivatali presszókávé (${COSTS.COFFEE_BREW.toLocaleString()} Ft): 30 percre +40% sebesség minden munkaállomáson.`}
                      className={`bg-amber-600 hover:bg-amber-700 text-white border border-amber-800 rounded-sm px-2 sm:px-2.5 py-1 text-[11px] font-extrabold flex items-center gap-1 whitespace-nowrap active:translate-y-[1px] a11y-invert ${tutSpotCoffee ? 'tutorial-spotlight' : ''}`}
                    >
                      <i className="fa-solid fa-mug-hot text-amber-200"></i>
                      <span>
                        {simState.autoCoffeeUnlocked ? (
                          simState.serverStatus !== 'online' ? 'Gyakornok' : 'Gyakornok (4.5e)'
                        ) : (
                          simState.serverStatus !== 'online' ? (
                            <>
                              <span className="sm:hidden">Kávé</span>
                              <span className="hidden sm:inline">Kávé (12e Ft)</span>
                            </>
                          ) : 'Kávé (12e Ft)'
                        )}
                      </span>
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          {/* KÖZÉPSŐ ÉS JOBB BLOKK ASZTALIN (md+ változatlan elrendezés) */}
          <div className="hidden md:flex flex-wrap items-center justify-start gap-2 w-auto">
            {gameMode === 'clerk' ? (
              <div className="flex flex-wrap items-center gap-1.5 min-w-0 shrink">
                <div className="bg-blue-50 text-mo-blue-dark text-[11px] px-2 py-1 rounded-sm border border-blue-300 font-extrabold whitespace-nowrap">
                  <i className="fa-solid fa-stamp mr-1"></i>ÜGYINTÉZŐI SZOLGÁLAT
                </div>
                <div className="bg-slate-100 px-2 py-1 rounded-sm text-[11px] border border-slate-300 font-semibold whitespace-nowrap">
                  Ügyek: <strong className="text-mo-blue font-mono">{simState.clerkStats?.served || 0}</strong>{' '}
                  (<span className="text-mo-green font-bold">{simState.clerkStats?.perfect || 0} ✓</span>)
                </div>
                <div className="bg-slate-100 px-2 py-1 rounded-sm text-[11px] border border-slate-300 font-semibold whitespace-nowrap">
                  Jutalék: <strong className="text-mo-green font-mono">+{(simState.clerkStats?.commission || 0).toLocaleString()} Ft</strong>
                </div>
                <div className="bg-slate-100 px-2 py-1 rounded-sm text-[11px] border border-slate-300 font-semibold whitespace-nowrap">
                  Energia: <strong className={`font-mono ${(simState.clerkStats?.energy || 0) < 30 ? 'text-red-600' : 'text-mo-blue'}`}>{Math.round(simState.clerkStats?.energy || 0)}%</strong>
                </div>
              </div>
            ) : gameMode !== 'customer' ? (
              <div className="flex flex-wrap items-center gap-1.5 min-w-0 shrink">
                <div className="bg-slate-100 px-2.5 py-1 rounded-sm text-xs border border-slate-300 font-semibold whitespace-nowrap">
                  <span className="font-extrabold text-mo-blue">{simState.day}.</span> nap
                </div>

                <div className={`px-2.5 py-1 rounded-sm text-xs border flex items-center justify-end gap-1 whitespace-nowrap min-w-[88px] ${
                  gameMode !== 'sandbox' && (simState.money < 0 || (simState.insolvencyDays || 0) > 0)
                    ? 'bg-red-50 border-red-400 text-red-700'
                    : 'bg-slate-100 border-slate-300'
                }`}>
                  <i className={`fa-solid fa-coins ${gameMode !== 'sandbox' && (simState.money < 0 || (simState.insolvencyDays || 0) > 0) ? 'text-red-600' : 'text-amber-500'}`}></i>
                  <span className={`font-mono font-bold tabular-nums ${gameMode !== 'sandbox' && simState.money < 0 ? 'text-red-700' : 'text-slate-800'}`}>
                    {gameMode === 'sandbox' ? '∞ Ft' : `${simState.money.toLocaleString()} Ft`}
                  </span>
                </div>

                {(gameMode === 'normal' || gameMode === 'challenge') && (simState.insolvencyDays || 0) > 0 && (
                  <div
                    className={`px-2.5 py-1 rounded-sm text-[11px] font-extrabold border flex items-center gap-1 whitespace-nowrap ${
                      simState.insolvencyDays >= 2
                        ? 'bg-red-600 text-white border-red-800 animate-pulse a11y-invert'
                        : 'bg-amber-100 text-amber-900 border-amber-400'
                    }`}
                    title={simState.insolvencyDays >= 2
                      ? 'UTOLSÓ KINCSTÁRI HALADÉK! Ha a mai bérkifizetés után is mínuszban marad a hivatal, végleg csődbe megy!'
                      : 'Államkincstári túlköltekezési figyelmeztetés aktív (1/2 haladék). A nap végéig hozza nullára vagy pozitívba a mérleget!'}
                  >
                    <i className="fa-solid fa-triangle-exclamation"></i>
                    <span>{simState.insolvencyDays >= 2 ? 'CSŐDVESZÉLY!' : `HIÁNY ${simState.insolvencyDays}/2`}</span>
                  </div>
                )}

                <div className="bg-slate-100 px-2.5 py-1 rounded-sm text-xs border border-slate-300 flex items-center justify-center gap-1 whitespace-nowrap min-w-[52px]" title="Hivatali Elégedettségi Index (85% felett +15% jutalék)">
                  <i className={`fa-solid fa-face-smile ${simState.reputation >= 75 ? 'text-mo-green' : simState.reputation >= 45 ? 'text-amber-500' : 'text-red-600'}`}></i>
                  <span className="font-bold tabular-nums">{simState.reputation}%</span>
                </div>

                <div
                  className={`px-2.5 py-1 rounded-sm text-[11px] font-bold border flex items-center gap-1 whitespace-nowrap xl:min-w-[195px] ${simState.currentWave.badge}`}
                  title={`${simState.currentWave.name}${(gameMode === 'normal' || gameMode === 'sandbox') ? ` • Napszak: ${getTimeOfDayTrafficProfile(simState.time, setupConfig.openHour, setupConfig.closeHour).label}` : ''}`}
                >
                  <i className={`fa-solid ${simState.currentWave.icon}`}></i>
                  <span className="hidden xl:inline truncate">{simState.currentWave.name}</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5 min-w-0 shrink">
                <div className="bg-blue-50 text-mo-blue-dark text-[11px] px-2 py-1 rounded-sm border border-blue-300 font-extrabold whitespace-nowrap">
                  <i className="fa-solid fa-user-check mr-1"></i>ÁLLAMPOLGÁRI VIZIT
                </div>
                <div
                  className={`px-2 py-1 rounded-sm text-[11px] font-bold border flex items-center gap-1 whitespace-nowrap ${
                    simState.reputation >= 75
                      ? 'bg-mo-green-bg text-mo-green-dark border-mo-green-border'
                      : simState.reputation >= 45
                      ? 'bg-amber-50 text-amber-900 border-amber-300'
                      : 'bg-red-50 text-red-800 border-red-300'
                  }`}
                  title="Ezen Kormányablak aktuális állampolgári hírneve"
                >
                  <i className="fa-solid fa-star"></i>
                  <span>Hírnév: <strong className="font-mono">{simState.reputation}%</strong></span>
                </div>
                {activeBooking && !activeBooking.redeemed && (
                  <button
                    onClick={() => openKiosk('eAppointment')}
                    className="bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-400 px-2 py-1 rounded-sm text-[11px] font-extrabold whitespace-nowrap flex items-center gap-1"
                    title="Kattintson az E-Időpont kioszkos aktiválásához!"
                  >
                    <i className="fa-solid fa-key text-amber-700"></i>
                    <span>E-Időpont: <span className="font-mono">{activeBooking.pin}</span> ({activeBooking.slotLabel})</span>
                  </button>
                )}
                <button
                  onClick={() => setPassportModalOpen(true)}
                  className="bg-red-50 hover:bg-red-100 text-red-900 border border-red-300 px-2 py-1 rounded-sm text-[11px] font-extrabold whitespace-nowrap flex items-center gap-1"
                  title="Állampolgári Útlevél és gyűjtött pecsétek"
                >
                  <i className="fa-solid fa-passport text-red-700"></i>
                  <span>Útlevél:</span>
                  <strong className="font-mono">{Object.keys(citizenPassport.stamps || {}).length}/{TOTAL_CITIZEN_STAMPS}</strong>
                </button>
              </div>
            )}

            <div className="flex items-center gap-2 shrink-0 ml-auto">
              {gameMode === 'clerk' && (
                <button
                  onClick={handleClerkFinishShiftEarly}
                  className="px-2.5 py-1 rounded-sm text-[11px] font-bold border bg-mo-green hover:bg-mo-green-dark text-white border-mo-green flex items-center gap-1 whitespace-nowrap"
                  title="Műszak azonnali lezárása és értékelés megtekintése"
                >
                  <i className="fa-solid fa-flag-checkered"></i>
                  <span>Műszak zárása</span>
                </button>
              )}

              {gameMode !== 'customer' && gameMode !== 'clerk' && (
                <>
                  <button
                    onClick={handleManualServerReboot}
                    title={simState.serverStatus === 'online' ? 'Központi Elektronikus Rendszer: ONLINE' : 'Kattintson a szerver azonnali újraindításához!'}
                    className={`px-2.5 py-1 rounded-sm text-[11px] font-bold border flex items-center gap-1  whitespace-nowrap ${
                      simState.serverStatus === 'online'
                        ? 'bg-mo-green-bg text-mo-green-dark border-mo-green-border cursor-default'
                        : 'bg-red-600 text-white border-red-800 animate-pulse cursor-pointer  a11y-invert'
                    } ${tutSpotServer ? 'tutorial-spotlight' : ''}`}
                  >
                    <i className="fa-solid fa-server"></i>
                    <span className="hidden lg:inline">
                      {simState.serverStatus === 'online' ? 'KEK KH: Online' : 'SZERVER HIBA!'}
                    </span>
                    {simState.serverStatus !== 'online' && <span className="lg:hidden text-[10px]">HIBA!</span>}
                  </button>

                  <button
                    onClick={handleCoffeeBoost}
                    disabled={simState.coffeeBoostLeft > 0}
                    title={simState.autoCoffeeUnlocked
                      ? `Hivatali Gyakornok aktív: roham esetén magától, kézi indítással ${COSTS.INTERN_COFFEE_BREW.toLocaleString()} Ft-ért főz kávét (+40% sebesség 30 percre).`
                      : `Hivatali presszókávé (${COSTS.COFFEE_BREW.toLocaleString()} Ft) - 30 percre +40% sebesség`}
                    className={`px-2.5 py-1 rounded-sm text-[11px] font-bold border flex items-center gap-1  whitespace-nowrap ${
                      simState.coffeeBoostLeft > 0
                        ? 'bg-amber-100 text-amber-900 border-amber-400'
                        : 'bg-white hover:bg-amber-50 text-slate-700 border-slate-300'
                    } ${tutSpotCoffee ? 'tutorial-spotlight' : ''}`}
                  >
                    <i className="fa-solid fa-mug-hot text-amber-700"></i>
                    <span className="hidden lg:inline">
                      {simState.coffeeBoostLeft > 0
                        ? `${simState.autoCoffeeUnlocked ? 'Gyakornok' : 'Kávé'} (+40%): ${Math.ceil(simState.coffeeBoostLeft / 60)}p`
                        : (simState.autoCoffeeUnlocked ? 'Gyakornok (4.5e Ft)' : 'Kávé (12e Ft)')}
                    </span>
                    {simState.coffeeBoostLeft > 0 && <span className="lg:hidden text-[10px]">{Math.ceil(simState.coffeeBoostLeft / 60)}p</span>}
                  </button>
                </>
              )}

              <div className={`px-2.5 py-1 rounded-[2px] font-mono font-bold text-sm md:text-base border-[1.5px] border-ink ${
                simState.time >= setupConfig.closeHour * 3600
                  ? 'bg-mo-red text-[#faf6ec] animate-pulse'
                  : 'bg-[#1e221d] text-[#f5c84c]'
              }`}>
                {formatTime(simState.time)}
              </div>

              {gameMode === 'clerk' ? (
                <div className="flex bg-paper-manila rounded-[2px] border border-ink p-0.5 gap-0.5">
                  <button onClick={() => handleSetSpeed(0)} className={`px-2 py-1 rounded-[2px] text-xs ${speed === 0 ? 'bg-mo-red text-[#faf6ec] a11y-invert' : 'text-ink hover:bg-paper-warm'}`} title="Szünet (⏸) [Billentyű: 1]">
                    <i className="fa-solid fa-pause"></i>
                  </button>
                  <button onClick={() => handleSetSpeed(1)} className={`px-2 py-1 rounded-[2px] text-xs font-mono font-extrabold inline-flex items-center gap-1 ${speed === 1 ? 'bg-[#1e221d] text-[#f5c84c] a11y-invert' : 'text-ink hover:bg-paper-warm'}`} title="Lassított műszak (30×) [Billentyű: 2]">
                    <i className="fa-solid fa-play text-[10px]"></i>
                    <span>30×</span>
                  </button>
                  <button onClick={() => handleSetSpeed(2)} className={`px-2 py-1 rounded-[2px] text-xs font-mono font-extrabold inline-flex items-center gap-1 ${speed === 2 ? 'bg-[#1e221d] text-[#f5c84c] a11y-invert' : 'text-ink hover:bg-paper-warm'}`} title="Hivatali műszaktempó (60×) [Billentyű: 3]">
                    <i className="fa-solid fa-forward-fast text-[10px]"></i>
                    <span>60×</span>
                  </button>
                </div>
              ) : (
                <div className="flex bg-paper-manila rounded-[2px] border border-ink p-0.5 gap-0.5">
                  <button onClick={() => handleSetSpeed(0)} className={`px-2 py-1 rounded-[2px] text-xs inline-flex items-center ${speed === 0 ? 'bg-mo-red text-[#faf6ec] a11y-invert' : 'text-ink hover:bg-paper-warm'} ${tutSpotPause ? 'tutorial-spotlight' : ''}`} title="Szünet (⏸) [Billentyű: 1]">
                    <i className="fa-solid fa-pause"></i>
                    {tutSpotPause && <span className="ml-1 font-extrabold">Szünet</span>}
                  </button>
                  <button onClick={() => handleSetSpeed(15)} className={`px-2 py-1 rounded-[2px] text-xs font-mono font-extrabold inline-flex items-center gap-1 ${speed === 15 ? 'bg-[#1e221d] text-[#f5c84c] a11y-invert' : 'text-ink hover:bg-paper-warm'} ${tutSpotPlay ? 'tutorial-spotlight' : ''}`} title="Lassított / Taktikai tempó (15×) [Billentyű: 2]">
                    <i className="fa-solid fa-play text-[10px]"></i>
                    <span>15×</span>
                  </button>
                  <button
                    onClick={() => handleSetSpeed(60)}
                    className={`px-2 py-1 rounded-[2px] text-xs font-mono font-extrabold inline-flex items-center gap-1 ${speed === 60 ? 'bg-[#1e221d] text-[#f5c84c] a11y-invert' : 'text-ink hover:bg-paper-warm'} ${tutSpotFast ? 'tutorial-spotlight' : ''}`}
                    title="Hivatali fő tempó (60× — erre hangolva) [Billentyű: 3]"
                  >
                    <i className="fa-solid fa-forward-fast text-[10px]"></i>
                    <span>60×</span>
                  </button>
                </div>
              )}

              <button
                onClick={handleOpenGameMenu}
                className={`tactile-btn flex items-center gap-1.5 px-2.5 py-1 bg-[#1e221d] hover:bg-mo-red-dark text-[#faf6ec] rounded-[2px] border border-ink text-xs font-mono font-bold ${tutSpotMenu ? 'tutorial-spotlight' : ''}`}
                title="Hivatali Menü (Beállítások, Mentés, Súgó, Kilépés) [Billentyű: Esc]"
              >
                <i className="fa-solid fa-bars text-[#f5c84c]"></i>
                <span>Menü</span>
              </button>
            </div>
          </div>
        </header>

        {/* SÖTÉT ÁLLAPOTSOR: MOBILON LÉNYEGES MŰSZERFAL, ASZTALIN RÉSZLETES STATISZTIKA */}
        {gameMode !== 'customer' && gameMode !== 'clerk' && (
          <>
            {/* MOBIL LÉNYEGES MŰSZERFAL (Nap + Tőke + Elégedettség + Várótermi terhelés szöveggel) */}
            <div className="flex flex-col md:hidden bg-[#252a23] text-[#f3ebd8] border-b-2 border-ink px-3 py-1.5 text-[11px] shrink-0 select-none space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono font-extrabold whitespace-nowrap text-[#f5c84c]"
                  title="Aktuális munkanap sorszáma: A részletes napi záróstatisztikák a munkanap végén jelennek meg."
                >
                  {simState.day}. nap
                </span>

                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`font-mono font-extrabold tabular-nums flex items-center gap-1 whitespace-nowrap ${
                      gameMode !== 'sandbox' && (simState.money < 0 || (simState.insolvencyDays || 0) > 0)
                        ? 'text-red-300'
                        : 'text-[#faf6ec]'
                    }`}
                    title="Hivatali Tőkeállomány: Ebből fizeti a napi munkabéreket, az új ablakokat, javításokat és kávét."
                  >
                    <i className={`fa-solid fa-coins ${gameMode !== 'sandbox' && (simState.money < 0 || (simState.insolvencyDays || 0) > 0) ? 'text-red-300' : 'text-[#f5c84c]'}`}></i>
                    <span>{gameMode === 'sandbox' ? '∞ Ft' : `${simState.money.toLocaleString()} Ft`}</span>
                  </span>
                  {(gameMode === 'normal' || gameMode === 'challenge') && (simState.insolvencyDays || 0) > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-[2px] text-[9px] font-mono font-black border whitespace-nowrap ${
                        simState.insolvencyDays >= 2
                          ? 'bg-mo-red text-white border-red-200 animate-pulse a11y-invert'
                          : 'bg-[#f5c84c] text-ink border-[#a87928]'
                      }`}
                      title={simState.insolvencyDays >= 2
                        ? 'KRITIKUS CSŐDVESZÉLY: Ha a mai bérkifizetés után is mínuszban marad a hivatal, végleg csődbe megy!'
                        : 'Kincstári Hiány Figyelmeztetés: 1/2 haladék aktív, a nap végéig hozza pozitívba a mérleget!'}
                    >
                      {simState.insolvencyDays >= 2 ? 'CSŐDVESZÉLY!' : `HIÁNY ${simState.insolvencyDays}/2`}
                    </span>
                  )}
                </div>

                <span
                  className="font-mono font-extrabold tabular-nums flex items-center gap-1 whitespace-nowrap"
                  title="Hivatali Elégedettségi Index: 85% felett +15% állami jutalék jár minden lezárt ügyirat után!"
                >
                  <i className={`fa-solid fa-face-smile ${simState.reputation >= 75 ? 'text-[#89d49d]' : simState.reputation >= 45 ? 'text-[#f5c84c]' : 'text-red-300'}`}></i>
                  <span>{simState.reputation}%</span>
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#f3ebd8]/15 text-[10px]">
                <span
                  className={`flex items-center gap-1 min-w-0 truncate ${
                    simState.currentWave.key === 'BUS_ARRIVED'
                      ? 'text-red-300 font-extrabold'
                      : simState.currentWave.key === 'RUSH'
                      ? 'text-[#f5c84c] font-extrabold'
                      : 'text-[#d8cfb9] font-bold'
                  }`}
                  title={`${simState.currentWave.name}${(gameMode === 'normal' || gameMode === 'sandbox') ? ` • Napszak: ${getTimeOfDayTrafficProfile(simState.time, setupConfig.openHour, setupConfig.closeHour).label}` : ''}`}
                >
                  <i className={`fa-solid ${simState.currentWave.icon} shrink-0`}></i>
                  <span className="truncate">{simState.currentWave.shortName || simState.currentWave.name}</span>
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`whitespace-nowrap ${simState.queue.length >= 10 ? 'text-[#f5c84c] font-extrabold' : 'text-[#d8cfb9] font-bold'}`}
                    title={`Várótermi terhelés: Jelenleg ${simState.queue.length} fő várakozik a behívásra.`}
                  >
                    Váró: <strong className="font-mono text-[#faf6ec]">{simState.queue.length} fő</strong>
                  </span>
                  {simState.serverStatus === 'online' ? (
                    <span
                      className="text-[#89d49d] font-mono font-bold whitespace-nowrap flex items-center gap-1"
                      title="KEK KH Központi Szerver: Online és stabilan működik"
                    >
                      <span className="text-[8px]">●</span>KEK KH
                    </span>
                  ) : (
                    <span
                      className="text-red-300 font-mono font-extrabold whitespace-nowrap animate-pulse flex items-center gap-1"
                      title="KEK KH Szerverhiba: Használja a fenti piros Szerver hiba gombot!"
                    >
                      <span className="text-[8px]">●</span>HIBA
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* ASZTALI RÉSZLETES INFORMÁCIÓS SÁV */}
            <div className="hidden md:flex bg-[#252a23] text-[#f3ebd8] border-b-2 border-ink px-4 py-1 text-[11px] font-mono items-center justify-between gap-3 shrink-0 overflow-x-auto no-scrollbar whitespace-nowrap">
              <div className="flex items-center gap-4">
                <span><i className="fa-solid fa-folder-open text-[#f5c84c] mr-1"></i> Lezárt: <strong className="text-[#faf6ec]">{simState.stats.dailyServed}</strong></span>
                {(gameMode === 'normal' || gameMode === 'sandbox') && (
                  <span>
                    <i className="fa-solid fa-clock text-[#f5c84c] mr-1"></i>
                    <strong className="text-[#faf6ec]">{getTimeOfDayTrafficProfile(simState.time, setupConfig.openHour, setupConfig.closeHour).shortLabel}</strong>
                  </span>
                )}
                <span><i className="fa-solid fa-calendar-check text-[#c9bca2] mr-1"></i> E-Időpont: <strong className="text-[#faf6ec]">{simState.stats.dailyAppointments}</strong></span>
                <span><i className="fa-solid fa-person-walking-arrow-right text-[#f5c84c] mr-1"></i> Távozott: <strong className="text-[#faf6ec]">{simState.stats.dailyWalkouts}</strong></span>
                <span><i className="fa-solid fa-folder-plus text-[#c9bca2] mr-1"></i> Ügykörök: <strong className="text-[#faf6ec]">{(simState.unlockedCategories || [1]).length}/{CATEGORIES.length}</strong></span>
                <span><i className="fa-solid fa-shield-halved text-[#89d49d] mr-1"></i> Őr: <strong className="text-[#faf6ec]">{simState.guards}</strong> | IT: <strong className="text-[#faf6ec]">{simState.itAdmins}</strong></span>
              </div>
              <div className="font-mono text-[#c9bca2]">
                Nyitvatartás: <strong className="text-[#faf6ec] mr-3">{setupConfig.openHour}:00–{setupConfig.closeHour}:00</strong>
                Napi bevétel: <strong className="text-[#89d49d]">{gameMode === 'sandbox' ? '∞' : `+${simState.stats.dailyIncome.toLocaleString()} Ft`}</strong>
              </div>
            </div>
          </>
        )}

        {/* KÜLDETÉSEK CÉLKITŰZÉS SÁV */}
        {gameMode === 'challenge' && (() => {
          const sc = getChallengeById(simState.challengeId);
          const progress = evaluateChallengeProgress(sc, simState);
          return (
            <div
              data-challenge-hud="true"
              className="gov-notice border-x-0 border-t-0 px-3 md:px-4 py-1.5 flex flex-col md:flex-row md:flex-wrap md:items-center justify-between gap-1.5 md:gap-2 text-[10px] md:text-[11px] shrink-0"
              title={sc.goalSummary}
            >
              <div className="flex items-center justify-between md:justify-start gap-2 min-w-0 w-full md:w-auto">
                <span className="font-bold text-[#3b2800] uppercase flex items-center gap-1.5 min-w-0 truncate">
                  <i className={`fa-solid ${sc.icon} text-mo-amber shrink-0`}></i>
                  <span className="truncate">Küldetés: {sc.title} ({simState.day}/{sc.targetDays}. nap)</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileChallengeGoalOpen((prev) => !prev)}
                  className="md:hidden shrink-0 text-[10px] font-bold text-[#3b2800] bg-white hover:bg-mo-amber-bg border border-mo-amber-border px-2 py-0.5 rounded-[2px] flex items-center gap-1"
                >
                  <span>{mobileChallengeGoalOpen ? 'Elrejt' : 'Célok'}</span>
                  <i className={`fa-solid ${mobileChallengeGoalOpen ? 'fa-chevron-up' : 'fa-chevron-down'} text-[9px]`}></i>
                </button>
                <span className="hidden lg:inline text-[#4d3500] font-medium truncate">
                  — {sc.goalSummary}
                </span>
              </div>
              {mobileChallengeGoalOpen && (
                <div className="md:hidden text-[10px] text-[#3b2800] font-medium leading-snug bg-white/80 border border-mo-amber-border rounded-[2px] px-2 py-1">
                  {sc.goalSummary}
                </div>
              )}
              <div className="flex flex-nowrap overflow-x-auto no-scrollbar md:flex-wrap items-center gap-1.5 w-full md:w-auto shrink-0 pb-0.5 md:pb-0">
                {progress.criteria.map((c) => (
                  <span
                    key={c.id}
                    className={`shrink-0 px-2 py-0.5 rounded-[2px] border font-bold whitespace-nowrap ${
                      c.failed
                        ? 'bg-mo-red-bg text-mo-red-dark border-mo-red-border'
                        : c.done
                        ? 'bg-mo-green-bg text-mo-green-dark border-mo-green-border'
                        : 'bg-white text-[#3b2800] border-mo-amber-border'
                    }`}
                  >
                    {c.shortLabel || c.label.split(' ')[0]}: {c.status}
                  </span>
                ))}
              </div>
            </div>
          );
        })()}

        {gameMode === 'challenge' && simState.challengeId === 'tv_marathon' && simState.pmLive && (
          <PmLiveBroadcastWidget pmLive={simState.pmLive} />
        )}

        {/* BETEGSZABADSÁG RIASZTÓSÁV */}
        {gameMode !== 'customer' && gameMode !== 'clerk' && (() => {
          const sickDesks = simState.desks.filter(d => d.clerk?.sickToday && !d.clerk.substituteActive);
          if (sickDesks.length === 0) return null;
          const namesText = sickDesks.map(d => `${d.clerk.name} (${d.id}. ablak)`).join(', ');
          return (
            <div
              data-sick-leave-banner="true"
              className="px-3 md:px-4 py-1.5 bg-mo-red-bg border-b border-mo-red-border text-mo-red-dark flex items-center justify-between gap-2 text-[10px] md:text-[11px] shrink-0"
            >
              <div className="flex items-center gap-2 min-w-0">
                <i className="fa-solid fa-bed-pulse text-mo-red shrink-0"></i>
                <span className="min-w-0 leading-snug">
                  <strong>Betegszabadság:</strong> {namesText} ma hiányzik
                  <span className="hidden md:inline"> — hívható beugró ({COSTS.SUBSTITUTE_CLERK_DAILY.toLocaleString()} Ft) közvetlenül az érintett ablak kártyáján!</span>
                </span>
              </div>
              <button
                type="button"
                data-jump-sick-leave="true"
                onClick={() => {
                  setActiveTab('desks');
                  setTimeout(() => {
                    document.querySelector('[data-hire-substitute]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }, 80);
                }}
                className="md:hidden shrink-0 bg-mo-red hover:bg-mo-red-dark text-white text-[10px] font-extrabold px-2.5 py-1 rounded-sm flex items-center gap-1"
              >
                <span>Ugrás</span>
                <i className="fa-solid fa-arrow-right text-[9px]"></i>
              </button>
            </div>
          );
        })()}

        {/* NAPI VÁRATLAN ESEMÉNY SÁV */}
        {(gameMode === 'normal' || gameMode === 'challenge') && simState.dailyEvent && !dailyEventBannerDismissed && (
          <div className={`px-3 md:px-4 py-1.5 border-b flex items-center justify-between gap-2 text-[10px] md:text-[11px] shrink-0 ${simState.dailyEvent.badge}`}>
            <div className="flex items-start md:items-center gap-2 min-w-0">
              <i className={`fa-solid ${simState.dailyEvent.icon} text-xs shrink-0 mt-0.5 md:mt-0`}></i>
              <div className="min-w-0 leading-snug flex flex-wrap items-center gap-1.5 line-clamp-2 md:line-clamp-none">
                {simState.dailyEvent.id === 'LOCAL_TV_CREW' && (
                  <span className="bg-red-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-sm uppercase tracking-wider inline-flex items-center gap-1 shrink-0">
                    <i className="fa-solid fa-video text-[8px]"></i> ÉLŐ • HELYI TV
                  </span>
                )}
                <span>
                  <strong className="uppercase mr-1.5">Váratlan esemény — {simState.dailyEvent.title}:</strong>
                  <span>{simState.dailyEvent.desc}</span>
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDailyEventBannerDismissed(true)}
              className="w-7 h-7 md:w-auto md:h-auto flex items-center justify-center bg-black/10 hover:bg-black/20 rounded-sm md:px-1.5 md:py-0.5 text-xs font-bold shrink-0"
              title="Váratlan esemény elrejtése"
            >
              ✕
            </button>
          </div>
        )}

        {/* OKTATÁSI KÖZPONT — INTERAKTÍV TUTORIAL VEZETŐ PANEL */}
        {gameMode === 'tutorial' && TUTORIAL_STEPS[tutorialStep] && (
          <OktatasiTutorialPanel
            step={TUTORIAL_STEPS[tutorialStep]}
            day={simState.day}
            speed={speed}
            serverOffline={simState.serverStatus !== 'online'}
            collapsed={tutorialCollapsed}
            onToggleCollapse={() => setTutorialCollapsed(prev => !prev)}
            onOpenGuide={() => { setInGameGuideOpen(true); setGameMenuOpen(true); }}
            onOpenBriefing={openTutorialBriefingCb}
            mobileNeedsDesksTab={tutorialStep === 4 && activeTab !== 'desks'}
            onJumpToDesksTab={() => {
              setActiveTab('desks');
              setTimeout(() => {
                const el = document.querySelector('.tutorial-missing-doc-box');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }, 60);
            }}
          />
        )}

        {/* FŐ MUNKATERÜLET */}
        <main className="flex-1 min-w-0 flex flex-col md:flex-row p-2 md:p-4 overflow-hidden gap-3 md:gap-4 pb-16 md:pb-4">

          {/* BAL OLDAL: KÖZPONTI ÜGYFÉLHÍVÓ KIJELZŐ (TV) */}
          <TvDisplayPanel desks={simState.desks} queue={simState.queue} activeTab={activeTab} />

          {/* KÖZÉPSŐ PANEL: KORMÁNYABLAK MUNKAÁLLOMÁSOK */}
          <section data-desks-section="true" className={`flex-1 min-w-0 flex-col gap-2.5 md:gap-3 overflow-y-auto overflow-x-hidden pr-0.5 md:pr-1 scrollbar-thin ${activeTab === 'desks' ? 'flex' : 'hidden md:flex'}`}>
            {(() => {
              const hasDeskTools = gameMode === 'sandbox' || !!simState.autoCoffeeUnlocked;
              return (
                <div className="flex flex-col md:flex-row md:flex-wrap justify-between md:items-center gap-2 bg-paper p-2 md:p-3 rounded-[2px] border-[1.5px] border-ink shadow-[2px_2px_0_rgba(30,27,22,0.14)] shrink-0 min-w-0">
                  <div className="flex items-center justify-between gap-2 w-full md:w-auto min-w-0">
                    <div className="min-w-0 flex-1">
                      <h2 className="gov-serif text-xs md:text-sm font-extrabold text-ink uppercase truncate">
                        {gameMode === 'customer'
                          ? 'Ügyfélszolgálati Ablakok'
                          : gameMode === 'clerk'
                          ? 'Ügyintézői Szolgálat (1. Ablak + Kollégák)'
                          : `Munkaállomások (${simState.desks.length}/${MAX_DESKS})`}
                      </h2>
                      <p className="text-[11px] text-slate-500 hidden sm:block">
                        {setupConfig.selectedOffice?.name} — {setupConfig.selectedOffice?.address}
                      </p>
                      {(simState.waitingRoomUpgrades || []).length > 0 && (
                        <div className="flex flex-nowrap max-w-full overflow-x-auto no-scrollbar md:flex-wrap items-center gap-1 mt-1 pb-0.5 md:pb-0">
                          {(simState.waitingRoomUpgrades || []).map((upgId) => {
                            const upg = WAITING_ROOM_UPGRADES.find(u => u.id === upgId);
                            if (!upg) return null;
                            return (
                              <span
                                key={upg.id}
                                className="shrink-0 text-[9.5px] font-bold bg-mo-green-bg text-mo-green-dark border border-mo-green-border px-1.5 py-0.5 rounded-sm inline-flex items-center gap-1"
                                title={upg.desc}
                              >
                                <i className={`fa-solid ${upg.icon} text-mo-green`}></i>
                                <span className="md:hidden">{upg.shortLabel || upg.name}</span>
                                <span className="hidden md:inline">{upg.name}</span>
                              </span>
                            );
                          })}
                          {(simState.stats?.dailySelfServed || 0) > 0 && (
                            <span className="shrink-0 text-[9.5px] font-bold bg-blue-50 text-mo-blue-dark border border-blue-300 px-1.5 py-0.5 rounded-sm">
                              Önkiszolgáló: {simState.stats.dailySelfServed} db
                            </span>
                          )}
                          {(simState.stats?.dailyInfoDeskSaved || 0) > 0 && (
                            <span className="shrink-0 text-[9.5px] font-bold bg-mo-green-bg text-mo-green-dark border border-mo-green-border px-1.5 py-0.5 rounded-sm">
                              Infópult szűrés: {simState.stats.dailyInfoDeskSaved} db
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {gameMode !== 'customer' && gameMode !== 'clerk' && hasDeskTools && (
                      <button
                        onClick={() => setMobileControlsOpen(prev => !prev)}
                        className={`md:hidden shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm text-[11px] font-extrabold border-2   ${
                          mobileControlsOpen
                            ? 'bg-mo-blue text-white border-mo-blue-dark a11y-invert'
                            : 'bg-white text-mo-blue border-mo-blue/50 hover:bg-blue-50'
                        }`}
                      >
                        <i className={`fa-solid ${gameMode === 'sandbox' ? 'fa-sliders' : 'fa-screwdriver-wrench'}`}></i>
                        <span>{gameMode === 'sandbox' ? 'Sandbox vezérlők' : 'Eszközök'}</span>
                        <i className={`fa-solid ${mobileControlsOpen ? 'fa-chevron-up' : 'fa-chevron-down'} text-[9px]`}></i>
                      </button>
                    )}
                  </div>

                  {gameMode !== 'customer' && gameMode !== 'clerk' && hasDeskTools && (
                    <div className={`${mobileControlsOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-slate-200 w-full md:w-auto`}>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {gameMode === 'sandbox' && simState.desks.length > 5 && (() => {
                          const repairAllCost = getTotalRepairAllCost();
                          return (
                            <button
                              onClick={repairAllDesks}
                              disabled={repairAllCost === 0}
                              className="flex-1 md:flex-none bg-amber-500 hover:bg-amber-600 disabled:bg-slate-200 disabled:text-slate-400 text-white text-[11px] md:text-xs font-bold py-1.5 px-2.5 md:px-3 rounded-sm flex items-center justify-center gap-1.5"
                            >
                              <i className="fa-solid fa-screwdriver-wrench"></i>
                              <span>
                                {repairAllCost > 0
                                  ? `Összes javítása (${repairAllCost.toLocaleString()} Ft)`
                                  : 'Minden ablak 100%'}
                              </span>
                            </button>
                          );
                        })()}

                        {gameMode === 'sandbox' && !simState.autoCoffeeUnlocked ? (
                          <button
                            onClick={buyAutoCoffeeMachine}
                            title={`Várható eredmény: +15–25% teljesítmény; rohamkor önműködően főz kávét ${COSTS.INTERN_COFFEE_BREW.toLocaleString()} Ft-ért.`}
                            className="flex-1 md:flex-none bg-amber-700 hover:bg-amber-800 disabled:bg-slate-200 disabled:text-slate-400 text-white text-[11px] md:text-xs font-bold py-1.5 px-2.5 md:px-3 rounded-sm flex items-center justify-center gap-1.5"
                          >
                            <i className="fa-solid fa-user-graduate"></i>
                            <span>Hivatali Gyakornok ({COSTS.AUTO_COFFEE_UPGRADE.toLocaleString()} Ft)</span>
                          </button>
                        ) : simState.autoCoffeeUnlocked ? (
                          <span className="bg-amber-50 border border-amber-300 text-amber-900 text-[11px] font-bold px-2.5 py-1 rounded-sm flex items-center gap-1">
                            <i className="fa-solid fa-user-graduate text-amber-700"></i> Hivatali Gyakornok Aktív
                          </span>
                        ) : null}
                      </div>

                      {gameMode === 'sandbox' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-wrap items-center gap-2">
                          <div className="flex items-center justify-between gap-1.5 bg-amber-50 border border-amber-300 rounded-sm px-2 py-1 text-xs">
                            <span className="font-bold text-amber-900 text-[10px] uppercase shrink-0">
                              <i className="fa-solid fa-users-gear text-amber-700 mr-1"></i>Hullám:
                            </span>
                            <select
                              value={sandboxWaveOverride}
                              onChange={(e) => handleSandboxWaveSelect(e.target.value)}
                              className="flex-1 md:flex-none bg-white border border-amber-300 rounded-sm px-1.5 py-0.5 text-[11px] font-bold text-slate-800 outline-none min-w-0"
                            >
                              <option value="AUTO">Automatikus (Random)</option>
                              <option value="LULL">Ebédidő (0.2x)</option>
                              <option value="CALM">Csendes (0.45x)</option>
                              <option value="STEADY">Átlagos (1.0x)</option>
                              <option value="RUSH">Torlódás! (1.85x)</option>
                              <option value="BUS_ARRIVED">Távolsági busz! (2.25x)</option>
                            </select>
                          </div>

                          <div className="flex items-center justify-between gap-1.5 bg-amber-50 border border-amber-300 rounded-sm px-2 py-1 text-xs">
                            <span className="font-bold text-amber-900 text-[10px] uppercase shrink-0">Mennyiség:</span>
                            <select
                              value={sandboxSpawnMultiplier}
                              onChange={(e) => setSandboxSpawnMultiplier(parseFloat(e.target.value))}
                              className="flex-1 md:flex-none bg-white border border-amber-300 rounded-sm px-1.5 py-0.5 text-[11px] font-bold text-slate-800 outline-none min-w-0"
                            >
                              <option value={0}>0x (Leállítva)</option>
                              <option value={0.5}>0.5x (Gyér)</option>
                              <option value={1.0}>1x (Normál)</option>
                              <option value={2.0}>2x (Sűrű)</option>
                              <option value={4.0}>4x (Roham)</option>
                            </select>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 sm:col-span-2 md:col-span-1">
                            <button
                              onClick={() => triggerSandboxBurst(5)}
                              className="flex-1 md:flex-none bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-extrabold px-2.5 py-1.5 rounded-sm whitespace-nowrap"
                            >
                              +5 Ügyfél
                            </button>
                            <button
                              onClick={triggerSandboxSpecial}
                              className="flex-1 md:flex-none bg-mo-navy hover:bg-slate-900 text-white text-[11px] font-extrabold px-2.5 py-1.5 rounded-sm whitespace-nowrap"
                              title="Ritka különleges hatósági ügyfél (K-9xx) beküldése teszteléshez"
                            >
                              +1 Különleges
                            </button>
                            <button onClick={buyNewDesk} disabled={simState.desks.length >= MAX_DESKS} className="flex-1 md:flex-none bg-mo-blue hover:bg-mo-blue-dark text-white text-[11px] font-bold py-1.5 px-2.5 rounded-sm disabled:opacity-40 whitespace-nowrap">
                              + Új Ablak
                            </button>
                            <button
                              type="button"
                              onClick={unlockAllWaitingRoomSandbox}
                              disabled={(simState.waitingRoomUpgrades || []).length >= WAITING_ROOM_UPGRADES.length}
                              className="flex-1 md:flex-none bg-mo-green-dark hover:bg-mo-green-dark disabled:bg-slate-200 disabled:text-slate-400 text-white text-[11px] font-bold py-1.5 px-2.5 rounded-sm whitespace-nowrap"
                            >
                              + Összes várótermi
                            </button>
                            <div className="flex items-center gap-1 bg-slate-100 rounded-sm border border-slate-300 px-2 py-1 text-xs font-bold shrink-0">
                              <i className="fa-solid fa-shield-halved text-mo-blue"></i>
                              <span>{simState.guards}</span>
                              <button onClick={hireGuard} className="text-mo-green px-1.5">+</button>
                              <button onClick={fireGuard} className="text-red-700 px-1.5">-</button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })()}

            {gameMode === 'clerk' && (() => {
              const playerDesk = simState.desks.find(d => d.isPlayerDesk) || simState.desks[0];
              const activeCust = playerDesk?.activeCustomer;
              const pTask = activeCust?.clerkTask;
              const cStats = simState.clerkStats || { served: 0, perfect: 0, mistakes: 0, commission: 0, streak: 0, energy: 100 };
              const nextWaiting = simState.queue[0];
              const isClerkPaused = speed === 0;
              const isEnergyDepleted = (cStats.energy || 0) <= 0;
              const isFatigued = (cStats.energy || 0) > 0 && (cStats.energy || 0) < 20;
              const clerkActionsBlocked = isClerkPaused || isEnergyDepleted || clerkActionLock;

              return (
                <div className="bg-white border-2 border-mo-blue border-t-4 rounded-sm p-3.5 md:p-4 space-y-3 shrink-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="bg-mo-blue text-white w-7 h-7 rounded-sm font-mono font-extrabold text-xs flex items-center justify-center shrink-0">01</span>
                      <div className="min-w-0">
                        <div className="text-xs md:text-sm font-extrabold text-mo-blue uppercase tracking-wide flex flex-wrap items-center gap-1.5">
                          <span>Ügyintézői Pult — ÖN</span>
                          {cStats.streak >= 2 && (
                            <span className="text-[10px] bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded-sm font-extrabold">
                              <i className="fa-solid fa-fire text-amber-600 mr-1"></i>{cStats.streak} hibátlan
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-500 font-semibold">
                          08:00–12:00 Ügyfélfogadó szolgálat • Jutalék: <strong className="text-mo-green">+{cStats.commission.toLocaleString()} Ft</strong>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="bg-slate-100 border border-slate-300 rounded-sm px-2 py-1 text-[10px] font-bold flex items-center gap-1.5">
                        <span className="text-slate-600">Energia:</span>
                        <div className="w-16 h-2 bg-slate-200 rounded-none overflow-hidden a11y-progress-track">
                          <div
                            className={`w-full h-full origin-left a11y-progress-fill ${cStats.energy < 20 ? 'bg-red-500' : cStats.energy < 60 ? 'bg-amber-500' : 'bg-mo-green'}`}
                            style={{ transform: `scaleX(${Math.max(0, Math.min(1, cStats.energy / 100))})` }}
                          ></div>
                         </div>
                         <span className={`font-mono ${cStats.energy < 20 ? 'text-red-600' : 'text-slate-800'}`}>{Math.round(cStats.energy)}%</span>
                      </div>
                      <button
                        onClick={handleClerkDrinkCoffee}
                        disabled={cStats.energy >= 95 || isClerkPaused}
                        className="bg-amber-700 hover:bg-amber-800 disabled:bg-slate-200 disabled:text-slate-400 text-white text-[11px] font-bold px-2.5 py-1 rounded-sm flex items-center gap-1"
                        title="Ingyenes szolgálati termoszkávé (+50% energia, +5 perc szünet)"
                      >
                        <i className="fa-solid fa-mug-hot"></i>
                        <span>Kávé (+50%)</span>
                      </button>
                    </div>
                  </div>

                  {activeCust && pTask && (pTask.step === 'docCheck' || pTask.step === 'stamp') && (
                    <ClerkDocumentDesk task={pTask} refDateLabel={CLERK_REF_DATE_LABEL} />
                  )}

                  <ClerkWorkstationScreen
                    simState={simState}
                    activeCust={activeCust}
                    pTask={pTask}
                    cStats={cStats}
                    nextWaiting={nextWaiting}
                    isClerkPaused={isClerkPaused}
                    isEnergyDepleted={isEnergyDepleted}
                    isFatigued={isFatigued}
                    clerkActionsBlocked={clerkActionsBlocked}
                    clerkActionLock={clerkActionLock}
                    refDateLabel={CLERK_REF_DATE_LABEL}
                    onCallNext={handleClerkCallNext}
                    onClerkAction={handleClerkAction}
                    onDrinkCoffee={handleClerkDrinkCoffee}
                    onResumeSpeed={() => setSpeed(1)}
                    onUiClickSound={playUiClickSoundCb}
                  />
                </div>
              );
            })()}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 md:gap-3 pb-36 md:pb-6">
              {simState.desks.map(desk => {
                if (gameMode === 'clerk' && desk.isPlayerDesk) return null;
                const isOvertimeNow = simState.time >= setupConfig.closeHour * 3600;
                const isClerkOnShift = !!desk.clerk &&
                  (simState.time >= desk.clerk.shiftStart * 3600) &&
                  ((simState.time < desk.clerk.shiftEnd * 3600) ||
                  (isOvertimeNow && desk.clerk.shiftEnd === setupConfig.closeHour));
                return (
                  <DeskCard
                    key={desk.id}
                    desk={desk}
                    isClerkOnShift={isClerkOnShift}
                    isOvertimeNow={isOvertimeNow}
                    gameMode={gameMode}
                    unlockedSpecialDevs={simState.unlockedSpecialDevs}
                    onResolveMissingDoc={resolveMissingDocCb}
                    onHireClerk={hireClerkCb}
                    onFireClerk={fireClerkCb}
                    onHireSubstitute={hireSubstituteCb}
                    onDismissInterruption={dismissInterruptionCb}
                    canAffordSubstitute={gameMode === 'sandbox' || simState.money >= COSTS.SUBSTITUTE_CLERK_DAILY}
                    onRepairDesk={repairDeskCb}
                    onTrainClerkSpecial={trainClerkSpecialCb}
                    highlightMissingDoc={gameMode === 'tutorial' && tutorialStep === 4}
                    progressTransitionMs={speed === 0 ? 0 : (gameMode === 'clerk' ? 950 : 333)}
                    assistReward={simState.dailyEvent?.id === 'PAPER_SHORTAGE' ? 2500 : 1500}
                  />
                );
              })}
            </div>
          </section>

          {/* JOBB PANEL: SAJÁT ÁLLAMPOLGÁRI SORSZÁM ÉS ÜGYINTÉZÉSI LÁNC */}
          {(myActiveTicket || activeCitizenChain) && (
            <section className={`w-full md:w-1/3 lg:w-1/4 shrink-0 flex-col ${activeTab === 'ticket' ? 'flex h-full' : 'hidden md:flex'}`}>
              <div className="bg-white border-2 border-slate-600 border-t-4 border-t-mo-blue border border-slate-300 rounded-sm p-3 sm:p-4 pb-28 md:pb-4 flex flex-col justify-between h-full overflow-y-auto scrollbar-thin">
                <div className="space-y-3">
                  <div className="border-b border-slate-200 pb-2 flex items-center justify-between">
                    <h3 className="text-xs font-extrabold text-mo-blue uppercase flex items-center gap-1.5">
                      <i className="fa-solid fa-receipt"></i> Állampolgári Sorszám
                    </h3>
                    {myActiveTicket?.status === 'finished' && !activeCitizenChain && (
                      <button onClick={() => setMyActiveTicket(null)} className="text-[10px] text-slate-500 hover:text-slate-800 font-bold">
                        Bezárás ✕
                      </button>
                    )}
                  </div>

                  {activeCitizenChain && (() => {
                    const chain = CITIZEN_CASE_CHAINS.find(c => c.id === activeCitizenChain.chainId);
                    if (!chain) return null;
                    const stepIdx = activeCitizenChain.stepIndex || 0;
                    const currentStep = chain.steps[stepIdx];
                    const waitingForNextDraw = !myActiveTicket || myActiveTicket.status === 'finished';
                    return (
                      <div className="bg-blue-50 border border-blue-300 rounded-sm p-2.5 space-y-2 text-left">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-extrabold text-mo-blue-dark uppercase tracking-wide flex items-center gap-1">
                            <i className="fa-solid fa-diagram-project"></i> Ügyintézési Lánc
                          </span>
                          <span className="text-[10px] font-mono font-bold bg-blue-100 text-mo-blue-dark px-1.5 py-0.5 rounded-sm">
                            {stepIdx + 1} / {chain.steps.length}
                          </span>
                        </div>
                        <div className="text-[11px] font-extrabold text-slate-800 leading-tight">{chain.title}</div>
                        <div className="flex items-center gap-1 pt-0.5">
                          {chain.steps.map((st, idx) => {
                            const done = idx < stepIdx || (idx === stepIdx && myActiveTicket?.status === 'finished');
                            const current = idx === stepIdx && myActiveTicket && myActiveTicket.status !== 'finished';
                            return (
                              <div
                                key={idx}
                                className={`flex-1 h-2 rounded-none ${
                                  done ? 'bg-mo-green' : current ? 'bg-mo-blue' : (idx === stepIdx && waitingForNextDraw) ? 'bg-amber-500' : 'bg-slate-300'
                                }`}
                                title={st.stepTitle}
                              />
                            );
                          })}
                        </div>
                        {waitingForNextDraw && currentStep && (
                          <div className="space-y-2 pt-1">
                            {activeCitizenChain.lastHandover && (
                              <div className="text-[10px] bg-white border border-blue-300 rounded-sm p-2 text-slate-700 italic leading-snug">
                                „{activeCitizenChain.lastHandover}”
                              </div>
                            )}
                            <div className="text-[10px] font-bold text-mo-blue-dark">
                              Következő állomás: <span className="underline">{currentStep.stepTitle}</span>
                            </div>
                            <button
                              onClick={() => openKiosk('home')}
                              className="w-full bg-mo-blue-dark hover:bg-mo-blue-dark text-white font-extrabold py-2 px-3 rounded-sm text-[11px] flex items-center justify-center gap-1.5"
                            >
                              <i className="fa-solid fa-ticket"></i> Vissza a Kioszkhoz (Következő sorszám →)
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {gameMode === 'customer' && citizenWaitEvent && myActiveTicket?.status === 'waiting' && (
                    <div className="bg-amber-50 border-2 border-amber-400 rounded-sm p-3 text-left space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                          <i className={`fa-solid ${citizenWaitEvent.icon || 'fa-bolt'} text-amber-700`}></i>
                          <span>Várótermi Esemény</span>
                        </span>
                        <span className="text-[9px] font-bold bg-amber-200 text-amber-950 px-1.5 py-0.5 rounded-sm uppercase">Döntés</span>
                      </div>
                      <div className="text-xs font-extrabold text-slate-900">{citizenWaitEvent.title}</div>
                      <p className="text-[11px] text-slate-700 leading-snug">{citizenWaitEvent.prompt}</p>
                      <div className="space-y-1.5 pt-0.5">
                        {citizenWaitEvent.choices.map((ch, cIdx) => (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => handleResolveCitizenEvent(ch.id)}
                            className={`w-full text-left px-2.5 py-1.5 rounded-sm border text-[11px] font-bold  ${
                              cIdx === 0
                                ? 'bg-mo-blue hover:bg-mo-blue-dark text-white border-mo-blue-dark a11y-invert'
                                : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
                            }`}
                          >
                            <div>{ch.label}</div>
                            {ch.sublabel && (
                              <div className={`text-[10px] font-normal mt-0.5 ${cIdx === 0 ? 'text-blue-100' : 'text-slate-500'}`}>
                                {ch.sublabel}
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {myActiveTicket?.status === 'waiting' && (() => {
                    const queuePos = simState.queue.findIndex(c => c.id === myActiveTicket.customerId);
                    const liveWaitSec = Math.max(0, simState.time - (myActiveTicket.joinedTime || simState.time));
                    return (
                      <div className="bg-slate-50 border border-slate-200 rounded-sm p-4 text-center space-y-2.5">
                        {myActiveTicket.hasAppointment && (
                          <div className="inline-flex items-center gap-1 bg-blue-50 text-mo-blue border border-mo-blue px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase">
                            <i className="fa-solid fa-calendar-check"></i> E-Időpont • Elsőbbségi
                          </div>
                        )}
                        <div className="text-[10px] uppercase font-bold text-slate-500">Az Ön sorszáma:</div>
                        <div className={`text-4xl font-mono font-black tracking-widest ${myActiveTicket.hasAppointment ? 'text-mo-blue' : 'text-mo-blue'}`}>
                          {myActiveTicket.ticket}
                        </div>
                        <div className="bg-blue-100 text-mo-blue text-[11px] px-3 py-1 rounded-sm font-bold inline-block">
                          Várakozás behívásra...
                        </div>
                        <div className="text-left text-xs space-y-1 pt-2 border-t border-slate-200">
                          <div className="flex justify-between gap-2"><span className="text-slate-500">Ügytípus:</span><span className="font-bold text-right truncate">{myActiveTicket.caseName}</span></div>
                          <div className="flex justify-between gap-2"><span className="text-slate-500">Ügykör:</span><span className="font-bold text-right">{myActiveTicket.categoryName}</span></div>
                          <div className="flex justify-between gap-2"><span className="text-slate-500">Sorban Ön előtt:</span><span className="font-mono font-bold text-slate-800">{queuePos >= 0 ? `${queuePos} fő` : 'Hamarosan'}</span></div>
                          <div className="flex justify-between gap-2"><span className="text-slate-500">Várakozási idő:</span><span className="font-mono font-bold text-mo-blue">{formatElapsedTime(liveWaitSec)}</span></div>
                        </div>
                        <button onClick={handleCancelTicket} className="w-full bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 font-bold py-1.5 rounded-sm text-xs">
                          Sorszám eldobása és távozás
                        </button>
                      </div>
                    );
                  })()}

                  {myActiveTicket?.status === 'called' && (
                    <div className="bg-mo-green-bg border-2 border-mo-green rounded-sm p-4 text-center space-y-2.5">
                      <span className="text-[10px] uppercase font-extrabold text-mo-green-dark">Most hívják!</span>
                      <div className="text-5xl font-mono font-black text-mo-green">
                        {myActiveTicket.ticket}
                      </div>
                      <div className="bg-mo-green text-white text-xs px-3 py-1.5 rounded-sm font-extrabold uppercase">
                        Fáradjon a(z) {myActiveTicket.calledAtDesk}. sz. ablakhoz!
                      </div>
                      {myActiveTicket.servedByClerk && (
                        <div className="text-[11px] font-bold text-mo-green-dark">
                          <i className="fa-solid fa-user-tie mr-1"></i> Ügyintéző: {myActiveTicket.servedByClerk}
                        </div>
                      )}
                    </div>
                  )}

                  {myActiveTicket?.status === 'finished' && !activeCitizenChain && (
                    <div className="bg-blue-50 border-2 border-mo-blue rounded-sm p-4 text-center space-y-2.5">
                      <div className="w-11 h-11 bg-mo-blue text-white rounded-full flex items-center justify-center mx-auto">
                        <i className="fa-solid fa-check text-xl"></i>
                      </div>
                      <div className="text-xs font-extrabold uppercase text-mo-blue">Ügyintézés Sikeresen Lezárva!</div>
                      <div className="text-3xl font-mono font-black text-slate-800">{myActiveTicket.ticket}</div>
                      <div className="space-y-1.5 pt-1">
                        <button onClick={() => openKiosk('home')} className="w-full bg-mo-blue hover:bg-mo-blue-dark text-white font-bold py-2 rounded-sm text-xs">
                          Új sorszám húzása (Kioszk)
                        </button>
                        {gameMode === 'customer' && (
                          <button onClick={() => setPassportModalOpen(true)} className="w-full bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 font-bold py-1.5 rounded-sm text-xs flex items-center justify-center gap-1.5">
                            <i className="fa-solid fa-passport text-red-700"></i> Állampolgári Útlevél
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="text-[10px] text-slate-400 text-center pt-2 border-t border-slate-100 mt-3">
                  Központi Ügyfélirányító Rendszer • Kormányablak Szimulátor
                </div>
              </div>
            </section>
          )}
        </main>

        {/* MOBIL ÉLŐ ÉRTESÍTÉS (TOAST) */}
        {notifications[0] && mobileToastDismissedId !== notifications[0].id && !mobileLiveOpen && (
          <div className="md:hidden fixed bottom-[calc(3.4rem+env(safe-area-inset-bottom))] left-2.5 right-2.5 z-[45] pointer-events-none flex justify-center">
            <div
              role="status"
              aria-live="polite"
              onClick={() => setMobileToastDismissedId(notifications[0].id)}
              className={`pointer-events-auto w-full max-w-md bg-white border border-slate-300 border-l-4 rounded-sm  px-3 py-2 flex items-center gap-2.5  cursor-pointer ${
                notifications[0].type === 'error'
                  ? 'border-l-red-600'
                  : notifications[0].type === 'success'
                    ? 'border-l-mo-green'
                    : 'border-l-mo-blue'
              }`}
            >
              <i
                className={`fa-solid text-sm shrink-0 ${
                  notifications[0].type === 'error'
                    ? 'fa-triangle-exclamation text-red-600'
                    : notifications[0].type === 'success'
                      ? 'fa-circle-check text-mo-green'
                      : 'fa-circle-info text-mo-blue'
                }`}
              ></i>
              <div className="min-w-0 flex-1 text-[11px] leading-snug text-slate-800 line-clamp-2">
                <strong className="font-mono text-[10px] text-slate-400 mr-1.5">[{notifications[0].time}]</strong>
                <span className="font-semibold">{notifications[0].msg}</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileToastDismissedId(notifications[0].id);
                }}
                aria-label="Értesítés bezárása"
                className="w-6 h-6 rounded-sm border border-mo-border hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center shrink-0"
              >
                <i className="fa-solid fa-xmark text-xs"></i>
              </button>
            </div>
          </div>
        )}

        {gameMode === 'challenge' && simState.challengeId === 'tv_marathon' && simState.pmLive && (
          <PmLiveMobilePopover
            pmLive={simState.pmLive}
            isOpen={mobileLiveOpen}
            onClose={() => setMobileLiveOpen(false)}
          />
        )}

        {/* MOBIL ALSÓ NAVIGÁCIÓS SÁV */}
        {(() => {
          const hasUrgentDeskAlert = gameMode !== 'customer' && gameMode !== 'clerk' && simState.desks.some(d =>
            (d.clerk?.sickToday && !d.clerk?.substituteActive) || !!d.interruption || !!d.activeCustomer?.docPending
          );
          return (
            <div className="md:hidden fixed bottom-0 left-0 right-0 min-h-[3.25rem] pb-[env(safe-area-inset-bottom)] bg-paper border-t-2 border-ink flex z-40">
              <button onClick={() => setActiveTab('display')} className={`flex-1 min-w-0 flex items-center justify-center gap-1 px-1.5 py-2 text-[11px] sm:text-xs font-mono font-bold ${activeTab === 'display' ? 'text-ink border-t-2 border-mo-red bg-paper-warm a11y-invert' : 'text-[#6d624d]'}`}>
                <i className="fa-solid fa-tv shrink-0"></i>
                <span className="truncate">Kijelző ({simState.queue.length})</span>
              </button>
              {(gameMode === 'customer' || gameMode === 'sandbox') && (!myActiveTicket || myActiveTicket.status === 'finished') && (
                <button onClick={() => openKiosk('home')} className={`text-[#faf6ec] px-2.5 sm:px-3 py-2 text-[11px] sm:text-xs font-mono font-extrabold flex items-center gap-1 shrink-0 ${activeCitizenChain ? 'bg-[#1e221d] ring-2 ring-[#f5c84c]' : 'bg-mo-red hover:bg-mo-red-dark'}`}>
                  <i className="fa-solid fa-ticket"></i>
                  <span>{activeCitizenChain ? 'Köv. lépés' : '+ Kioszk'}</span>
                </button>
              )}
              <button
                onClick={() => setActiveTab('desks')}
                className={`relative flex-1 min-w-0 flex items-center justify-center gap-1 px-1.5 py-2 text-[11px] sm:text-xs font-mono font-bold ${
                  activeTab === 'desks'
                    ? 'text-ink border-t-2 border-mo-red bg-paper-warm a11y-invert'
                    : (gameMode === 'tutorial' && tutorialStep === 4 ? 'tutorial-spotlight bg-mo-amber-bg text-[#3b2800]' : 'text-[#6d624d]')
                }`}
              >
                <i className={`fa-solid ${gameMode === 'clerk' ? 'fa-stamp' : 'fa-desktop'} shrink-0`}></i>
                <span className="truncate">{gameMode === 'clerk' ? 'Pultom' : 'Ablakok'}</span>
                {gameMode === 'tutorial' && tutorialStep === 4 && activeTab !== 'desks' ? (
                  <span className="w-4 h-4 rounded-full bg-mo-amber text-white text-[10px] font-black flex items-center justify-center animate-pulse shrink-0">!</span>
                ) : activeTab !== 'desks' && hasUrgentDeskAlert ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-mo-red border border-paper animate-pulse shrink-0" aria-label="Figyelmet igénylő ablak"></span>
                ) : null}
              </button>
              {(myActiveTicket || activeCitizenChain) && (
                <button onClick={() => setActiveTab('ticket')} className={`relative flex-1 min-w-0 flex items-center justify-center gap-1 px-1.5 py-2 text-[11px] sm:text-xs font-mono font-bold ${activeTab === 'ticket' ? 'text-mo-green-dark border-t-2 border-mo-green bg-mo-green-bg a11y-invert' : 'text-mo-green'}`}>
                  <i className="fa-solid fa-receipt shrink-0"></i>
                  <span className="truncate">{myActiveTicket?.ticket || 'Lánc'}</span>
                  {gameMode === 'customer' && citizenWaitEvent && (
                    <span className="w-2 h-2 rounded-full bg-mo-amber animate-pulse shrink-0"></span>
                  )}
                </button>
              )}
              {gameMode === 'challenge' && simState.challengeId === 'tv_marathon' && simState.pmLive && (
                <PmLiveMobileBottomSlot
                  pmLive={simState.pmLive}
                  isOpen={mobileLiveOpen}
                  onToggle={() => setMobileLiveOpen((prev) => !prev)}
                />
              )}
            </div>
          );
        })()}

        {/* ASZTALI ALSÓ ÁLLAPOTSOR */}
        <footer className="hidden md:flex bg-paper border-t-2 border-ink px-5 py-2 justify-between items-center text-xs shrink-0 z-20 gap-4">
          <div className="text-[#453d30] flex items-center gap-2 min-w-0 text-left truncate">
            <span className={`w-2 h-2 rounded-full shrink-0 ${notifications[0]?.type === 'error' ? 'bg-mo-red' : notifications[0]?.type === 'success' ? 'bg-mo-green' : 'bg-mo-blue'}`}></span>
            <span className="truncate">
              {notifications[0] ? (
                <>
                  <strong className="font-mono mr-1.5 text-ink">[{notifications[0].time}]</strong>
                  {notifications[0].msg}
                </>
              ) : (
                <>
                  <strong className="gov-serif text-ink">Hivatali tipp:</strong> A 85% feletti elégedettségi mutató +15% állami jutalékot biztosít minden lezárt ügyirat után.
                </>
              )}
            </span>
          </div>
          {(gameMode === 'customer' || gameMode === 'sandbox') && (
            <div className="flex items-center gap-2 mr-48 shrink-0">
              {gameMode === 'customer' && (
                <button
                  onClick={() => setPassportModalOpen(true)}
                  className="tactile-btn bg-mo-amber-bg hover:bg-[#ecd7a8] text-ink border-[1.5px] border-ink font-mono font-bold py-1.5 px-3 rounded-[2px] flex items-center gap-1.5 text-xs"
                >
                  <i className="fa-solid fa-passport text-mo-red"></i>
                  <span>Útlevél ({Object.keys(citizenPassport.stamps || {}).length}/{TOTAL_CITIZEN_STAMPS})</span>
                </button>
              )}
              <button
                onClick={() => openKiosk('home')}
                disabled={myActiveTicket && myActiveTicket.status !== 'finished'}
                className={`tactile-btn ${activeCitizenChain && (!myActiveTicket || myActiveTicket.status === 'finished') ? 'bg-[#1e221d] ring-2 ring-[#f5c84c]' : 'bg-mo-red hover:bg-mo-red-dark'} disabled:bg-paper-manila disabled:text-[#8c7f68] text-[#faf6ec] border-[1.5px] border-ink font-mono font-bold py-1.5 px-4 rounded-[2px] flex items-center gap-1.5 text-xs`}
              >
                <i className="fa-solid fa-ticket"></i>
                <span>{activeCitizenChain && (!myActiveTicket || myActiveTicket.status === 'finished') ? 'Kioszk (Következő lépés)' : 'Sorszámhúzás (Kioszk)'}</span>
              </button>
            </div>
          )}
        </footer>
      </div>

      {renderPassportFileInput()}
      {renderSzechenyiBadge()}
      {renderSystemAlertModal()}
      {renderNewsArticleModal()}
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
        canStartCareer={false}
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
      <RatingTerminalModal
        data={ratingTerminalData}
        reputation={simState.reputation}
        officeClosed={simState.time >= setupConfig.closeHour * 3600}
        onClose={closeRatingTerminalCb}
        onSubmitRating={submitOfficeRatingCb}
        onOpenPassport={openPassportFromRatingCb}
        onNextTicket={openNextTicketFromRatingCb}
        onExitToMenu={confirmExitToMenuCb}
        onOpenStoryCard={openCitizenStoryCardCb}
      />
      <ShareStoryModal
        data={storyCardModalData}
        onClose={closeStoryCardModalCb}
        onDownloadPng={downloadStoryPngCb}
        onNotify={addNotificationCb}
      />
      <TutorialBriefingModal
        isOpen={gameMode === 'tutorial' && tutorialBriefingOpen}
        step={TUTORIAL_STEPS[tutorialStep]}
        day={simState.day}
        onClose={closeTutorialBriefingCb}
      />
      <PmLiveInterruptionModal
        promptData={pmLivePrompt}
        pmLive={simState.pmLive}
        gameOverData={pmLiveGameOver}
        onSelectOption={onSelectPmLiveOption}
        onContinueAfterReply={onContinuePmLivePrompt}
        onRetryChallenge={onPmLiveRetry}
        onBackToChallenges={onPmLiveBack}
      />
      {renderEnglishEasterEggModal()}
    </div>
  );
}
