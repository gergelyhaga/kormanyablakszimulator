import { useCallback, useEffect, useState } from 'react';
import { AltCoatOfArmsIcon } from '../components/BrandIcons';
import { ClerkDocumentDesk } from '../components/ClerkDocumentDesk';
import { ClerkWorkstationScreen } from '../components/ClerkWorkstationScreen';
import { DeskCard } from '../components/DeskCard';
import { InteractiveKeyboardGuide } from '../components/InteractiveKeyboardGuide';
import { ManagerDiplomaModal } from '../components/ManagerDiplomaModal';
import { PmLiveBroadcastWidget, PmLiveMobileBottomSlot, PmLiveMobilePopover } from '../components/PmLiveBroadcastWidget';
import { PmLiveInterruptionModal } from '../components/PmLiveInterruptionModal';
import { PrivacyCookieModal } from '../components/PrivacyCookieModal';
import { RatingTerminalModal } from '../components/RatingTerminalModal';
import { ShareStoryModal } from '../components/ShareStoryModal';
import { StoryChapterBanner } from '../components/StoryChapterBanner';
import { TicketKioskModal } from '../components/TicketKioskModal';
import { OktatasiTutorialPanel, TutorialBriefingModal } from '../components/TutorialPanel';
import { TvDisplayPanel } from '../components/TvDisplayPanel';
import { CATEGORIES } from '../data/categories';
import { getWeekdayInfo } from '../data/careerDepth';
import { evaluateChallengeProgress, getChallengeById } from '../data/challenges';
import { CITIZEN_CASE_CHAINS } from '../data/citizenMode';
import { CLERK_REF_DATE_LABEL } from '../data/clerkMode';
import { COSTS, MAX_DESKS, WAITING_ROOM_UPGRADES } from '../data/gameplay';
import { ICON_GUIDE_ITEMS, PORTAL_NEWS } from '../data/portal';
import { TUTORIAL_STEPS } from '../data/tutorial';
import { formatElapsedTime, formatTime, getTimeOfDayTrafficProfile } from '../engine/simulation';

export default function PlayingView({
  a11yMode,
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
  citizenPassport,
  citizenWaitEvent,
  clerkActionLock,
  closeDiplomaModalCb,
  closeKioskModalCb,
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
  openCitizenStoryCardCb,
  openDiplomaModal,
  openKiosk,
  openLanguageEasterEggCb,
  openNextTicketFromRatingCb,
  openOfficeProfile,
  openPassportFromRatingCb,
  openTutorialBriefingCb,
  onContinuePmLivePrompt,
  onPmLiveBack,
  onPmLiveRetry,
  onSelectPmLiveOption,
  onStartCareerFromCitizen,
  onStartClerkFromCitizen,
  playUiClickSoundCb,
  pmLiveGameOver,
  pmLivePrompt,
  showPrologueJobOffer = false,
  onOpenPrologueTransition,
  storySessionActive = false,
  activeStoryChapter = null,
  completedStoryChapters = [],
  homeOfficeName = '',
  onReturnToStoryHub,
  privacyModalOpen,
  ratingTerminalData,
  redeemEAppointmentCb,
  renderCareerFinaleModal,
  renderEnglishEasterEggModal,
  renderHiddenFileInput,
  renderLeftIconStrip,
  renderNewsArticleModal,
  renderSystemAlertModal,
  renderSzechenyiBadge,
  repairAllDesks,
  repairDeskCb,
  resolveMissingDocCb,
  sandboxSpawnMultiplier,
  sandboxWaveOverride,
  setA11yMode,
  setActiveTab,
  setAudioEnabled,
  setDailyEventBannerDismissed,
  setExitModalOpen,
  setGameMenuOpen,
  setInGameGuideOpen,
  setMobileControlsOpen,
  setMyActiveTicket,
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
  triggerSandboxBurst,
  triggerSandboxSpecial,
  tutorialBriefingOpen,
  tutorialCollapsed,
  tutorialStep,
  unlockAllWaitingRoomSandbox,
  unlockedAchievements,
  deskFeedbackMap = {},
  musicVolume = 65,
  sfxVolume = 80,
  onChangeMusicVolume,
  onChangeSfxVolume,
  loadingSecretUnlocked = false,
  loadingScreensDisabled = false,
  onToggleLoadingScreensDisabled,
}) {
  const [mobileToastDismissedId, setMobileToastDismissedId] = useState(null);
  const [mobileChallengeGoalOpen, setMobileChallengeGoalOpen] = useState(false);
  const [mobileLiveOpen, setMobileLiveOpen] = useState(false);
  const [tvCollapsed, setTvCollapsed] = useState(false);
  const [eventDetailOpen, setEventDetailOpen] = useState(false);
  const [bonusTaskDetailOpen, setBonusTaskDetailOpen] = useState(false);
  const [inGameAudioOpen, setInGameAudioOpen] = useState(false);
  const [showShortcutHints, setShowShortcutHints] = useState(() => {
    try { return localStorage.getItem('ka_szim_shortcut_hints_v1') === '1'; } catch { return false; }
  });
  const toggleTvCollapsedCb = useCallback(() => setTvCollapsed(prev => !prev), []);

  useEffect(() => {
    const syncHints = () => {
      try { setShowShortcutHints(localStorage.getItem('ka_szim_shortcut_hints_v1') === '1'); } catch {}
    };
    window.addEventListener('kormanyablak-shortcuts-toggle', syncHints);
    return () => window.removeEventListener('kormanyablak-shortcuts-toggle', syncHints);
  }, []);

  const toggleShortcutHints = useCallback(() => {
    setShowShortcutHints(prev => {
      const next = !prev;
      try { localStorage.setItem('ka_szim_shortcut_hints_v1', next ? '1' : '0'); } catch {}
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('show-desktop-shortcuts', next);
      }
      window.dispatchEvent(new Event('kormanyablak-shortcuts-toggle'));
      return next;
    });
  }, []);
  const latestNoticeId = notifications[0]?.id || null;
  const latestNoticeType = notifications[0]?.type || 'info';

  useEffect(() => {
    if (!gameMenuOpen) setInGameAudioOpen(false);
  }, [gameMenuOpen]);

  useEffect(() => {
    setEventDetailOpen(false);
  }, [simState.day, simState.dailyEvent?.id]);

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
  const currentTutId = isTutorialPlaying ? TUTORIAL_STEPS[tutorialStep]?.id : null;
  const tutSpotMenu = currentTutId === 'open_menu';
  const tutSpotPause = currentTutId === 'pause_sim';
  const tutSpotPlay = currentTutId === 'resume_sim';
  const tutSpotCoffee = currentTutId === 'coffee_boost';
  const tutSpotMissingDoc = currentTutId === 'missing_doc';
  const tutSpotInterruption = currentTutId === 'just_asking';
  const tutSpotFast = isTutorialPlaying && (currentTutId === 'fast_forward_day1' || currentTutId === 'fast_forward_day2' || ((currentTutId === 'day1_wrapping_up' || currentTutId === 'day2_wrapping_up') && speed !== 60));
  const tutSpotServer = currentTutId === 'server_outage' && simState.serverStatus !== 'online';

  return (
    <div className="min-h-[100dvh] h-[100dvh] bg-mo-bg flex overflow-hidden">
      {renderHiddenFileInput()}
      {renderLeftIconStrip()}

      {/* KILÉPÉS MEGERŐSÍTŐ MODAL */}
      {exitModalOpen && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="modal-panel bg-white border-t-4 border-red-600 rounded w-full max-w-md overflow-hidden shadow-2xl">
            <div className="p-4 bg-red-50 border-b border-red-200 flex items-center gap-2 text-red-700 font-extrabold text-sm">
              <i className="fa-solid fa-triangle-exclamation"></i>
              <span>Eljárás megszakítása</span>
            </div>
            <div className="p-5 text-xs text-slate-700 space-y-2 leading-relaxed">
              <p>Biztosan ki kíván lépni a főmenübe? A nem mentett napi haladás elvész.</p>
            </div>
            <div className="p-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2 text-xs">
              <button onClick={() => setExitModalOpen(false)} className="bg-slate-200 hover:bg-slate-300 px-3 py-1.5 rounded font-bold">Maradok</button>
              <button onClick={confirmExitToMenu} className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded font-bold">Kilépés</button>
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
      {gameMenuOpen && (() => {
        const isTutorialMenuClosePrompt = gameMode === 'tutorial' && TUTORIAL_STEPS[tutorialStep]?.id === 'pause_sim';
        return (
        <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-2.5 sm:p-4 z-50">
          <div className={`modal-panel bg-white border-2 border-slate-500 border-t-4 border-t-mo-blue rounded-[2px] w-full ${inGameGuideOpen ? 'max-w-2xl' : 'max-w-md'} max-h-[90dvh] flex flex-col overflow-hidden`}>
            <div className="px-4 py-3 bg-mo-blue text-white border-b border-mo-blue-dark flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2.5">
                <i className="fa-solid fa-bars text-blue-200"></i>
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wide">
                  {inGameGuideOpen ? 'Ikon- és Jelmagyarázat' : 'Hivatali Menü és Beállítások'}
                </h3>
              </div>
              <button
                onClick={() => { setGameMenuOpen(false); setInGameGuideOpen(false); }}
                aria-label="Hivatali Menü bezárása"
                className={`w-7 h-7 rounded-[2px] border flex items-center justify-center text-white ${
                  isTutorialMenuClosePrompt
                    ? 'bg-emerald-600 border-white tutorial-spotlight'
                    : 'border-white/30 hover:bg-mo-blue-dark'
                }`}
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            {isTutorialMenuClosePrompt && (
              <div
                data-tutorial-menu-banner="true"
                className="px-3.5 py-2 bg-[#edf5f0] border-b border-[#00995d] text-[#006d42] text-[11px] font-extrabold flex items-center gap-2 shrink-0 leading-snug"
              >
                <i className="fa-solid fa-circle-check text-[#00995d] shrink-0"></i>
                <span>Kész! Ha körülnézett a menüben, zárja be a fenti „✕” gombbal, az alsó gombbal vagy az Esc billentyűvel a folytatáshoz!</span>
              </div>
            )}

            {inGameGuideOpen ? (
              <div className="flex-1 overflow-y-auto p-3.5 space-y-2 bg-[#eef1f5] scrollbar-thin">
                <button
                  onClick={() => setInGameGuideOpen(false)}
                  className="text-xs font-bold text-mo-blue hover:underline flex items-center gap-1 mb-1"
                >
                  <i className="fa-solid fa-arrow-left"></i> Vissza a menübe
                </button>
                <InteractiveKeyboardGuide defaultMode={gameMode} compact={true} />
                {ICON_GUIDE_ITEMS.map((g, idx) => (
                  <div
                    key={idx}
                    className={`bg-white border border-slate-300 rounded-[2px] p-2.5 items-start gap-2.5 ${
                      g.title?.includes('Billentyűparancs') ? 'hidden md:flex' : 'flex'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-[2px] bg-[#f4f6f8] border border-slate-300 flex items-center justify-center shrink-0">
                      <i className={`fa-solid ${g.icon} ${g.color} text-sm`}></i>
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-800">{g.title}</div>
                      <p className="text-[11px] text-slate-600 leading-snug">{g.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3.5 space-y-2.5 bg-[#eef1f5] overflow-y-auto">
                <div className="bg-white border border-slate-300 rounded-[2px] p-2.5 space-y-1.5">
                  <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider border-b border-slate-200 pb-1">
                    Megjelenítés és Hang
                  </div>
                  <button
                    type="button"
                    data-ingame-audio-toggle="true"
                    aria-expanded={inGameAudioOpen}
                    onClick={() => setInGameAudioOpen(prev => !prev)}
                    className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <i className={`fa-solid ${(!audioEnabled && !sfxEnabled) ? 'fa-volume-xmark text-slate-500' : 'fa-volume-high text-mo-blue'} w-4 text-center shrink-0`}></i>
                      <span className="truncate">Hangbeállítások</span>
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      <span className={`px-1.5 py-0.5 rounded-[2px] font-mono text-[9.5px] font-bold border whitespace-nowrap ${
                        (!audioEnabled && !sfxEnabled)
                          ? 'bg-slate-100 text-slate-600 border-slate-300'
                          : 'bg-sky-50 text-mo-blue-dark border-sky-300'
                      }`}>
                        {(!audioEnabled && !sfxEnabled)
                          ? 'Némítva'
                          : `Zene ${audioEnabled ? `${musicVolume}%` : 'KI'} • SFX ${sfxEnabled ? `${sfxVolume}%` : 'KI'}`}
                      </span>
                      <i className={`fa-solid ${inGameAudioOpen ? 'fa-chevron-up' : 'fa-chevron-down'} text-[10px] text-slate-500`}></i>
                    </span>
                  </button>
                  {inGameAudioOpen && (
                    <div
                      data-ingame-audio-panel="true"
                      className="bg-slate-50 border border-slate-200 rounded-[2px] p-2 space-y-2"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                            <i className={`fa-solid ${audioEnabled ? 'fa-music text-emerald-700' : 'fa-volume-xmark text-slate-500'} w-3.5 text-center`}></i>
                            <span>Háttérzene</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => { setAudioEnabled(!audioEnabled); initAudio(); }}
                            className={`px-2 py-0.5 rounded-[2px] font-mono text-[10px] font-bold border ${audioEnabled ? 'bg-emerald-700 text-white border-emerald-800 a11y-invert' : 'bg-white text-slate-600 border-slate-300'}`}
                          >
                            {audioEnabled ? 'BE' : 'KI'}
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="range"
                            min="0"
                            max="100"
                            step="1"
                            data-music-volume-slider="ingame"
                            value={musicVolume}
                            onChange={(e) => onChangeMusicVolume?.(e.target.value)}
                            className="flex-1 accent-mo-blue cursor-pointer"
                          />
                          <span className="font-mono text-[10px] font-bold text-slate-700 w-8 text-right">{musicVolume}%</span>
                        </div>
                      </div>

                      <div className="space-y-1 border-t border-slate-200 pt-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                            <i className={`fa-solid ${sfxEnabled ? 'fa-volume-high text-mo-blue' : 'fa-volume-xmark text-slate-500'} w-3.5 text-center`}></i>
                            <span>Hangeffektek</span>
                          </span>
                          <button
                            type="button"
                            onClick={toggleSfxEnabled}
                            className={`px-2 py-0.5 rounded-[2px] font-mono text-[10px] font-bold border ${sfxEnabled ? 'bg-mo-blue text-white border-mo-blue-dark a11y-invert' : 'bg-white text-slate-600 border-slate-300'}`}
                          >
                            {sfxEnabled ? 'BE' : 'KI'}
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="range"
                            min="0"
                            max="100"
                            step="1"
                            data-sfx-volume-slider="ingame"
                            value={sfxVolume}
                            onChange={(e) => onChangeSfxVolume?.(e.target.value)}
                            className="flex-1 accent-mo-blue cursor-pointer"
                          />
                          <span className="font-mono text-[10px] font-bold text-slate-700 w-8 text-right">{sfxVolume}%</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => setA11yMode(prev => !prev)}
                    className="w-full flex items-center justify-between px-2.5 py-2 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800"
                  >
                    <span className="flex items-center gap-2">
                      <i className="fa-solid fa-wheelchair text-mo-blue w-4 text-center"></i>
                      <span>Akadálymentesített (nagy kontrasztú) nézet</span>
                    </span>
                    <span className={`px-1.5 py-0.5 rounded-[2px] font-mono text-[10px] font-bold border ${a11yMode ? 'bg-yellow-400 text-black border-yellow-600 a11y-invert' : 'bg-slate-100 text-slate-600 border-slate-300'}`}>
                      {a11yMode ? 'AKTÍV' : 'KI'}
                    </span>
                  </button>

                  <button
                    type="button"
                    data-toggle-shortcut-hints="menu"
                    onClick={toggleShortcutHints}
                    className="hidden md:flex w-full items-center justify-between px-2.5 py-2 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800"
                  >
                    <span className="flex items-center gap-2">
                      <i className="fa-solid fa-keyboard text-mo-blue w-4 text-center"></i>
                      <span>Billentyűparancsok a felületen</span>
                    </span>
                    <span className={`px-1.5 py-0.5 rounded-[2px] font-mono text-[10px] font-bold border ${showShortcutHints ? 'bg-emerald-700 text-white border-emerald-800 a11y-invert' : 'bg-slate-100 text-slate-600 border-slate-300'}`}>
                      {showShortcutHints ? 'AKTÍV' : 'KI'}
                    </span>
                  </button>

                  <button
                    onClick={() => setSzechenyiDismissed(prev => !prev)}
                    className="w-full flex items-center justify-between px-2.5 py-2 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800"
                  >
                    <span className="flex items-center gap-2">
                      <i className="fa-solid fa-award text-mo-blue w-4 text-center"></i>
                      <span>Széchenyi 3000 sarokív</span>
                    </span>
                    <span className="px-1.5 py-0.5 rounded-[2px] font-mono text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-300">
                      {szechenyiDismissed ? 'Rejtett' : 'Látható'}
                    </span>
                  </button>

                  {loadingSecretUnlocked && (
                    <button
                      type="button"
                      data-toggle-loading-screens="ingame"
                      onClick={() => onToggleLoadingScreensDisabled?.()}
                      className="w-full flex items-center justify-between px-2.5 py-2 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800"
                    >
                      <span className="flex items-center gap-2">
                        <i className="fa-solid fa-image text-mo-blue w-4 text-center"></i>
                        <span>Humoros betöltőképernyők</span>
                      </span>
                      <span className={`px-1.5 py-0.5 rounded-[2px] font-mono text-[10px] font-bold border ${loadingScreensDisabled ? 'bg-slate-100 text-slate-600 border-slate-300' : 'bg-emerald-700 text-white border-emerald-800 a11y-invert'}`}>
                        {loadingScreensDisabled ? 'KI' : 'BE'}
                      </span>
                    </button>
                  )}
                </div>

                {gameMode !== 'customer' && gameMode !== 'clerk' && (
                  <div className="bg-white border border-slate-300 rounded-[2px] p-2.5 space-y-1.5">
                    <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider border-b border-slate-200 pb-1">
                      Adatkezelés
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => { handleSaveGameToFile(); setGameMenuOpen(false); }}
                        className="bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-bold text-xs py-2 px-3 rounded-[2px] flex items-center justify-center gap-1.5"
                      >
                        <i className="fa-solid fa-floppy-disk"></i> Mentés (.json)
                      </button>
                      <button
                        onClick={() => { triggerFileLoadDialog(); setGameMenuOpen(false); }}
                        className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs py-2 px-3 rounded-[2px] flex items-center justify-center gap-1.5"
                      >
                        <i className="fa-solid fa-folder-open text-mo-blue"></i> Betöltés
                      </button>
                    </div>
                  </div>
                )}

                <div className="bg-white border border-slate-300 rounded-[2px] p-2.5 space-y-1.5">
                  <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider border-b border-slate-200 pb-1">
                    Hivatali Irattár és Kilépés
                  </div>
                  {openOfficeProfile && (
                    <button
                      type="button"
                      onClick={() => { setGameMenuOpen(false); openOfficeProfile('overview'); }}
                      className="w-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs py-2 px-2.5 rounded-[2px] flex items-center justify-between gap-2"
                    >
                      <span className="flex items-center gap-2">
                        <i className="fa-solid fa-landmark text-slate-600 w-4 text-center"></i>
                        <span>Díszterem</span>
                      </span>
                      <i className="fa-solid fa-chevron-right text-[10px] text-slate-400"></i>
                    </button>
                  )}
                  <button
                    onClick={() => {
                      const codexItem = PORTAL_NEWS.find(a => a.title && a.title.startsWith('Teljes Hivatalvezetői Kódex')) || PORTAL_NEWS[1];
                      setGameMenuOpen(false);
                      setSelectedNewsArticle(codexItem);
                    }}
                    className="w-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs py-2 px-2.5 rounded-[2px] flex items-center gap-2"
                  >
                    <i className="fa-solid fa-book-atlas text-mo-blue w-4 text-center"></i>
                    <span>Teljes Hivatalvezetői Kódex (12 fejezet)</span>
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
                    className="w-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs py-2 px-2.5 rounded-[2px] flex items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-2">
                      <i className="fa-solid fa-scroll text-emerald-700 w-4 text-center"></i>
                      <span>Hivatalvezetői Oklevél</span>
                    </span>
                    {(unlockedAchievements.includes('tutorial_graduate') || Boolean(managerDiploma)) && (
                      <span className="font-mono text-[10px] bg-emerald-700 text-white border border-emerald-800 px-1.5 py-0.5 rounded-[2px] font-bold">PNG/PDF</span>
                    )}
                  </button>
                  <button
                    onClick={() => setInGameGuideOpen(true)}
                    className="w-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs py-2 px-2.5 rounded-[2px] flex items-center gap-2"
                  >
                    <i className="fa-solid fa-icons text-mo-blue w-4 text-center"></i>
                    <span>Ikon- és Jelmagyarázat Megnyitása</span>
                  </button>
                  <button
                    onClick={() => { setGameMenuOpen(false); setPrivacyModalOpen(true); }}
                    className="w-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs py-2 px-2.5 rounded-[2px] flex items-center gap-2"
                  >
                    <i className="fa-solid fa-shield-halved text-mo-blue w-4 text-center"></i>
                    <span>Cookie- és adatkezelési tájékoztató</span>
                  </button>
                  {storySessionActive && onReturnToStoryHub && (
                    <button
                      type="button"
                      data-menu-return-story-hub="true"
                      onClick={() => { setGameMenuOpen(false); onReturnToStoryHub(); }}
                      className="w-full bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-bold text-xs py-2 px-3 rounded-[2px] flex items-center justify-center gap-2"
                    >
                      <i className="fa-solid fa-route"></i>
                      <span>Vissza a Történet módba</span>
                    </button>
                  )}
                  <button
                    onClick={() => { setGameMenuOpen(false); setExitModalOpen(true); }}
                    className="w-full bg-red-700 hover:bg-red-800 text-white border border-red-900 font-bold text-xs py-2 px-3 rounded-[2px] flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-right-from-bracket"></i>
                    <span>{storySessionActive ? 'Kilépés a főportálra' : 'Kilépés a főmenübe'}</span>
                  </button>
                </div>
              </div>
            )}
            {isTutorialMenuClosePrompt && (
              <div className="px-3.5 py-2.5 bg-white border-t border-slate-300 shrink-0">
                <button
                  type="button"
                  data-tutorial-menu-close="true"
                  onClick={() => { setGameMenuOpen(false); setInGameGuideOpen(false); }}
                  className="w-full bg-[#00995d] hover:bg-[#007c4b] text-white border border-[#00643d] font-extrabold text-xs py-2 px-4 rounded-[2px] tutorial-spotlight a11y-invert"
                >
                  Menü bezárása és tovább a következő leckére →
                </button>
              </div>
            )}
          </div>
        </div>
        );
      })()}

      {/* FŐ OLDALI TARTALOM KERET */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* FELSŐ PORTÁL FEJLÉC */}
        <header data-playing-top-bar="primary" className="bg-white border-b-2 border-mo-blue px-2.5 md:px-5 py-1.5 md:py-2 flex flex-col md:flex-row md:flex-wrap justify-between md:items-center gap-1.5 md:gap-2 shrink-0 shadow-sm z-20">

          {/* 1. SOR: Hivatal neve + Mobil Óra/Menü */}
          <div className="flex items-center justify-between gap-2 w-full md:w-auto">
            <div className="flex items-center gap-2 min-w-0 pr-1 md:pr-2 md:border-r border-slate-200">
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-red-50 border border-red-200 flex items-center justify-center shrink-0">
                <AltCoatOfArmsIcon className="w-3.5 h-6 md:w-4 md:h-7 inline-block shrink-0" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] md:text-xs font-extrabold text-mo-blue uppercase tracking-wide leading-tight truncate">
                  {setupConfig.selectedOffice?.name || 'Kormányablak'}
                </div>
                <div className="text-[9px] text-slate-400 font-bold truncate hidden sm:block">
                  {setupConfig.selectedOffice?.address || 'Kormányablak Szimulátor'}
                </div>
              </div>
            </div>

            <div className="flex md:hidden items-center gap-1.5 shrink-0">
              <span
                className={`px-1.5 py-0.5 rounded font-mono font-extrabold text-[11px] flex items-center gap-1 select-none ${
                  simState.time >= setupConfig.closeHour * 3600
                    ? 'bg-red-100 text-red-700 animate-pulse'
                    : 'text-slate-700 bg-slate-100/80'
                }`}
                title={`Hivatali óra: Nyitvatartás ${setupConfig.openHour}:00–${setupConfig.closeHour}:00`}
              >
                <i className="fa-regular fa-clock text-[10px]"></i>
                <span>{formatTime(simState.time)}</span>
              </span>
              <button
                onClick={handleOpenGameMenu}
                className={`px-2.5 py-1 bg-mo-blue hover:bg-mo-blue-dark text-white rounded border border-mo-blue-dark shadow-sm text-[11px] font-extrabold flex items-center gap-1 active:translate-y-[1px] a11y-invert ${tutSpotMenu ? 'tutorial-spotlight' : ''}`}
                title="Hivatali Menü: Beállítások, Mentés, Súgó és Kilépés"
              >
                <i className="fa-solid fa-bars"></i>
                <span>Menü</span>
              </button>
            </div>
          </div>

          {/* 2. SOR MOBILON: CSAK VALÓDI, EGYÉRTELMŰ AKCIÓGOMBOK */}
          <div className="flex md:hidden items-center justify-between gap-1.5 w-full pt-1 border-t border-slate-100">
            {gameMode === 'clerk' ? (
              <>
                <div className="flex bg-slate-200/80 rounded border border-slate-300 p-0.5 gap-0.5 shrink-0">
                  <button onClick={() => handleSetSpeed(0)} className={`px-2 py-1 rounded-md text-xs font-bold ${speed === 0 ? 'bg-red-600 text-white shadow-sm a11y-invert' : 'bg-white text-slate-700 shadow-sm'}`} title="Szünet (⏸)"><i className="fa-solid fa-pause"></i></button>
                  <button onClick={() => handleSetSpeed(1)} className={`px-1.5 py-1 rounded-md text-[11px] font-extrabold inline-flex items-center gap-0.5 ${speed === 1 ? 'bg-mo-blue text-white shadow-sm a11y-invert' : 'bg-white text-slate-700 shadow-sm'}`} title="Lassított (30×)"><i className="fa-solid fa-play text-[9px]"></i><span>30×</span></button>
                  <button onClick={() => handleSetSpeed(2)} className={`px-1.5 py-1 rounded-md text-[11px] font-extrabold inline-flex items-center gap-0.5 ${speed === 2 ? 'bg-mo-cyan text-white shadow-sm a11y-invert' : 'bg-white text-slate-700 shadow-sm'}`} title="Hivatali tempó (60×)"><i className="fa-solid fa-forward-fast text-[9px]"></i><span>60×</span></button>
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
                  className="px-2.5 py-1 rounded text-[11px] font-extrabold border border-emerald-800 bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1 whitespace-nowrap shadow-sm shrink-0 a11y-invert"
                  title="Műszak zárása: Műszak azonnali lezárása és értékelés megtekintése"
                >
                  <i className="fa-solid fa-flag-checkered"></i>
                  <span>Zárás</span>
                </button>
              </>
            ) : gameMode === 'customer' ? (
              <>
                <div className="flex bg-slate-200/80 rounded border border-slate-300 p-0.5 gap-0.5 shrink-0">
                  <button onClick={() => handleSetSpeed(0)} className={`px-2 py-1 rounded-md text-xs font-bold ${speed === 0 ? 'bg-red-600 text-white shadow-sm a11y-invert' : 'bg-white text-slate-700 shadow-sm'}`} title="Szünet (⏸)"><i className="fa-solid fa-pause"></i></button>
                  <button onClick={() => handleSetSpeed(15)} className={`px-1.5 py-1 rounded-md text-[11px] font-extrabold inline-flex items-center gap-0.5 ${speed === 15 ? 'bg-mo-blue text-white shadow-sm a11y-invert' : 'bg-white text-slate-700 shadow-sm'}`} title="Lassított (15×)"><i className="fa-solid fa-play text-[9px]"></i><span>15×</span></button>
                  <button onClick={() => handleSetSpeed(60)} className={`px-1.5 py-1 rounded-md text-[11px] font-extrabold inline-flex items-center gap-0.5 ${speed === 60 ? 'bg-mo-cyan text-white shadow-sm a11y-invert' : 'bg-white text-slate-700 shadow-sm'}`} title="Hivatali fő tempó (60×)"><i className="fa-solid fa-forward-fast text-[9px]"></i><span>60×</span></button>
                </div>
                <div className="flex items-center gap-1.5 min-w-0 overflow-x-auto no-scrollbar">
                  <span className="text-[11px] font-bold text-slate-700 whitespace-nowrap select-none" title="Ezen Kormányablak aktuális állampolgári hírneve">
                    <i className="fa-solid fa-star text-amber-500 mr-0.5"></i>{simState.reputation}%
                  </span>
                  {activeBooking && !activeBooking.redeemed && (
                    <button
                      onClick={() => openKiosk('eAppointment')}
                      className="bg-amber-100 hover:bg-amber-200 text-amber-950 border-2 border-amber-500 px-2 py-0.5 rounded text-[10px] font-extrabold whitespace-nowrap flex items-center gap-1 shadow-sm"
                      title="Kattintson az E-Időpont kioszkos aktiválásához!"
                    >
                      <i className="fa-solid fa-key text-amber-700"></i>
                      <span className="font-mono">{activeBooking.pin}</span>
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="flex bg-slate-200/80 rounded border border-slate-300 p-0.5 gap-0.5 shrink-0">
                  <button onClick={() => handleSetSpeed(0)} className={`px-2 py-1 rounded-md text-xs font-bold inline-flex items-center gap-1 ${speed === 0 ? 'bg-red-600 text-white shadow-sm a11y-invert' : 'bg-white text-slate-700 shadow-sm'} ${tutSpotPause ? 'tutorial-spotlight' : ''}`} title="Szünet (⏸)">
                    <i className="fa-solid fa-pause"></i>
                    {tutSpotPause && <span className="text-[10px] font-extrabold">Szünet</span>}
                  </button>
                  <button onClick={() => handleSetSpeed(15)} className={`px-2 py-1 rounded-md text-[11px] font-extrabold inline-flex items-center gap-0.5 ${speed === 15 ? 'bg-mo-blue text-white shadow-sm a11y-invert' : 'bg-white text-slate-700 shadow-sm'} ${tutSpotPlay ? 'tutorial-spotlight' : ''}`} title="Lassított / Taktikai tempó (15×)">
                    <i className="fa-solid fa-play text-[9px]"></i>
                    <span>15×</span>
                  </button>
                  <button
                    onClick={() => handleSetSpeed(60)}
                    className={`px-2 py-1 rounded-md text-[11px] font-extrabold inline-flex items-center gap-0.5 ${speed === 60 ? 'bg-mo-cyan text-white shadow-sm a11y-invert' : 'bg-white text-slate-700 shadow-sm'} ${tutSpotFast ? 'tutorial-spotlight' : ''}`}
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
                      className={`bg-red-600 text-white border-2 border-red-800 rounded px-2.5 py-1 text-[11px] font-extrabold shadow-sm animate-pulse flex items-center gap-1 whitespace-nowrap a11y-invert ${tutSpotServer ? 'tutorial-spotlight' : ''}`}
                    >
                      <i className="fa-solid fa-server"></i>
                      <span>Szerver hiba!</span>
                    </button>
                  )}

                  {simState.coffeeBoostLeft > 0 ? (
                    <span
                      title={`${simState.autoCoffeeUnlocked ? 'Gyakornoki kávészerviz' : 'Friss kávé az asztaloknál'}: +40% sebesség aktív még ${Math.ceil(simState.coffeeBoostLeft / 60)} percig!`}
                      className="bg-amber-100 text-amber-900 border border-amber-400 rounded px-2 py-1 text-[11px] font-bold flex items-center gap-1 whitespace-nowrap select-none"
                    >
                      <i className="fa-solid fa-mug-hot text-amber-700"></i>
                      <span>+40% • {Math.ceil(simState.coffeeBoostLeft / 60)}p</span>
                    </span>
                  ) : (
                    <button
                      onClick={handleCoffeeBoost}
                      title={simState.autoCoffeeUnlocked
                        ? `Hivatali Gyakornok aktív: roham esetén magától, kézi indítással ${COSTS.INTERN_COFFEE_BREW.toLocaleString()} Ft-ért visz kávét az asztalokhoz (+40% sebesség 30 percre).`
                        : `Friss presszókávé az asztalokhoz (${COSTS.COFFEE_BREW.toLocaleString()} Ft): 30 percre +40% sebesség minden munkaállomáson.`}
                      className={`bg-amber-600 hover:bg-amber-700 text-white border border-amber-800 rounded px-2 sm:px-2.5 py-1 text-[11px] font-extrabold shadow-sm flex items-center gap-1 whitespace-nowrap active:translate-y-[1px] a11y-invert ${tutSpotCoffee ? 'tutorial-spotlight' : ''}`}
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
                <div className="bg-sky-100 text-sky-900 text-[11px] px-2 py-1 rounded border border-sky-300 font-extrabold whitespace-nowrap">
                  <i className="fa-solid fa-stamp mr-1"></i>ÜGYINTÉZŐI SZOLGÁLAT
                </div>
                <div className="bg-slate-100 px-2 py-1 rounded text-[11px] border border-slate-300 font-semibold whitespace-nowrap">
                  Ügyek: <strong className="text-mo-blue font-mono">{simState.clerkStats?.served || 0}</strong>{' '}
                  (<span className="text-emerald-700 font-bold">{simState.clerkStats?.perfect || 0} ✓</span>)
                </div>
                <div className="bg-slate-100 px-2 py-1 rounded text-[11px] border border-slate-300 font-semibold whitespace-nowrap">
                  Jutalék: <strong className="text-emerald-700 font-mono">+{(simState.clerkStats?.commission || 0).toLocaleString()} Ft</strong>
                </div>
                <div className="bg-slate-100 px-2 py-1 rounded text-[11px] border border-slate-300 font-semibold whitespace-nowrap">
                  Energia: <strong className={`font-mono ${(simState.clerkStats?.energy || 0) < 30 ? 'text-red-600' : 'text-mo-blue'}`}>{Math.round(simState.clerkStats?.energy || 0)}%</strong>
                </div>
              </div>
            ) : gameMode !== 'customer' ? (
              <div className="flex flex-wrap items-center gap-1.5 min-w-0 shrink">
                <div
                  className="bg-slate-100 px-2.5 py-1 rounded text-xs border border-slate-300 font-semibold whitespace-nowrap"
                  title={gameMode === 'normal' ? (() => { const wk = getWeekdayInfo(simState.day); return `${wk.name} (${wk.weekNumber}. hét) — ${wk.quirkTitle}: ${wk.quirkDesc}`; })() : undefined}
                >
                  {gameMode === 'normal' ? (() => {
                    const wk = getWeekdayInfo(simState.day);
                    return (
                      <>
                        <span className="font-extrabold text-mo-blue">{wk.weekNumber}. hét</span> • {wk.name}
                      </>
                    );
                  })() : (
                    <>
                      <span className="font-extrabold text-mo-blue">{simState.day}.</span> nap
                    </>
                  )}
                </div>

                <div className={`px-2.5 py-1 rounded text-xs border flex items-center justify-end gap-1 whitespace-nowrap min-w-[88px] ${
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
                    className={`px-2.5 py-1 rounded text-[11px] font-extrabold border flex items-center gap-1 whitespace-nowrap ${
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

                <div className="bg-slate-100 px-2.5 py-1 rounded text-xs border border-slate-300 flex items-center justify-center gap-1 whitespace-nowrap min-w-[52px]" title="Hivatali Elégedettségi Index (85% felett +15% jutalék)">
                  <i className={`fa-solid fa-face-smile ${simState.reputation >= 75 ? 'text-emerald-600' : simState.reputation >= 45 ? 'text-amber-500' : 'text-red-600'}`}></i>
                  <span className="font-bold tabular-nums">{simState.reputation}%</span>
                </div>

                <div
                  className={`px-2.5 py-1 rounded text-[11px] font-bold border flex items-center gap-1 whitespace-nowrap xl:min-w-[195px] ${simState.currentWave.badge}`}
                  title={`${simState.currentWave.name}${(gameMode === 'normal' || gameMode === 'sandbox') ? ` • Napszak: ${getTimeOfDayTrafficProfile(simState.time, setupConfig.openHour, setupConfig.closeHour).label}` : ''}`}
                >
                  <i className={`fa-solid ${simState.currentWave.icon}`}></i>
                  <span className="hidden xl:inline truncate">{simState.currentWave.name}</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5 min-w-0 shrink">
                <div className="bg-sky-100 text-sky-900 text-[11px] px-2 py-1 rounded border border-sky-300 font-extrabold whitespace-nowrap">
                  <i className="fa-solid fa-user-check mr-1"></i>ÁLLAMPOLGÁRI VIZIT
                </div>
                <div
                  className={`px-2 py-1 rounded text-[11px] font-bold border flex items-center gap-1 whitespace-nowrap ${
                    simState.reputation >= 75
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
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
                    className="bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-400 px-2 py-1 rounded text-[11px] font-extrabold whitespace-nowrap flex items-center gap-1 shadow-sm"
                    title="Kattintson az E-Időpont kioszkos aktiválásához!"
                  >
                    <i className="fa-solid fa-key text-amber-700"></i>
                    <span>E-Időpont: <span className="font-mono">{activeBooking.pin}</span> ({activeBooking.slotLabel})</span>
                  </button>
                )}
              </div>
            )}

            <div className="flex items-center gap-2 shrink-0 ml-auto">
              {gameMode === 'clerk' && (
                <button
                  onClick={handleClerkFinishShiftEarly}
                  className="px-2.5 py-1 rounded text-[11px] font-bold border bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-700 flex items-center gap-1 whitespace-nowrap shadow-sm"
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
                    className={`px-2.5 py-1 rounded text-[11px] font-bold border flex items-center gap-1 transition-colors whitespace-nowrap ${
                      simState.serverStatus === 'online'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300 cursor-default'
                        : 'bg-red-600 text-white border-red-800 animate-pulse cursor-pointer shadow-md a11y-invert'
                    } ${tutSpotServer ? 'tutorial-spotlight' : ''}`}
                  >
                    <i className="fa-solid fa-server"></i>
                    <span className="hidden lg:inline">
                      {simState.serverStatus === 'online' ? 'KEK KH: Online' : 'SZERVER HIBA!'}
                    </span>
                    {simState.serverStatus !== 'online' && (
                      <>
                        <span className="lg:hidden text-[10px]">HIBA!</span>
                        <kbd className="desktop-shortcut-hint hidden lg:inline px-1 py-0.5 text-[9px] font-mono bg-black/25 rounded">R</kbd>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleCoffeeBoost}
                    disabled={simState.coffeeBoostLeft > 0}
                    title={simState.autoCoffeeUnlocked
                      ? `Hivatali Gyakornok aktív: roham esetén magától, kézi indítással ${COSTS.INTERN_COFFEE_BREW.toLocaleString()} Ft-ért visz kávét az asztalokhoz (+40% sebesség 30 percre). [Billentyű: K]`
                      : `Friss presszókávé az asztalokhoz (${COSTS.COFFEE_BREW.toLocaleString()} Ft) — 30 percre +40% sebesség [Billentyű: K]`}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold border flex items-center gap-1 transition-colors whitespace-nowrap ${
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
                    {simState.coffeeBoostLeft <= 0 && (
                      <kbd className="desktop-shortcut-hint hidden lg:inline px-1 py-0.5 text-[9px] font-mono bg-slate-100 border border-slate-300 text-slate-600 rounded">K</kbd>
                    )}
                    {simState.coffeeBoostLeft > 0 && <span className="lg:hidden text-[10px]">{Math.ceil(simState.coffeeBoostLeft / 60)}p</span>}
                  </button>
                </>
              )}

              <div className={`px-2.5 py-1 rounded font-mono font-bold text-sm md:text-base border ${
                simState.time >= setupConfig.closeHour * 3600
                  ? 'bg-red-100 text-red-700 border-red-400 animate-pulse'
                  : 'bg-mo-blue text-white border-mo-blue-dark'
              }`}>
                {formatTime(simState.time)}
              </div>

              {gameMode === 'clerk' ? (
                <div className="flex bg-slate-100 rounded border border-slate-300 p-0.5 gap-0.5">
                  <button onClick={() => handleSetSpeed(0)} className={`px-2 py-1 rounded text-xs inline-flex items-center gap-1 ${speed === 0 ? 'bg-red-600 text-white a11y-invert' : 'text-slate-600 hover:bg-slate-200'}`} title="Szünet (⏸) [Billentyű: 1]">
                    <i className="fa-solid fa-pause"></i>
                    <kbd className="desktop-shortcut-hint hidden lg:inline px-1 py-0 text-[8.5px] font-mono bg-black/15 rounded">1</kbd>
                  </button>
                  <button onClick={() => handleSetSpeed(1)} className={`px-2 py-1 rounded text-xs font-extrabold inline-flex items-center gap-1 ${speed === 1 ? 'bg-mo-blue text-white a11y-invert' : 'text-slate-600 hover:bg-slate-200'}`} title="Lassított műszak (30×) [Billentyű: 2]">
                    <i className="fa-solid fa-play text-[10px]"></i>
                    <span>30×</span>
                    <kbd className="desktop-shortcut-hint hidden lg:inline px-1 py-0 text-[8.5px] font-mono bg-black/15 rounded">2</kbd>
                  </button>
                  <button onClick={() => handleSetSpeed(2)} className={`px-2 py-1 rounded text-xs font-extrabold inline-flex items-center gap-1 ${speed === 2 ? 'bg-mo-cyan text-white a11y-invert' : 'text-slate-600 hover:bg-slate-200'}`} title="Hivatali műszaktempó (60×) [Billentyű: 3]">
                    <i className="fa-solid fa-forward-fast text-[10px]"></i>
                    <span>60×</span>
                    <kbd className="desktop-shortcut-hint hidden lg:inline px-1 py-0 text-[8.5px] font-mono bg-black/15 rounded">3</kbd>
                  </button>
                </div>
              ) : (
                <div className="flex bg-slate-100 rounded border border-slate-300 p-0.5 gap-0.5">
                  <button onClick={() => handleSetSpeed(0)} className={`px-2 py-1 rounded text-xs inline-flex items-center gap-1 ${speed === 0 ? 'bg-red-600 text-white a11y-invert' : 'text-slate-600 hover:bg-slate-200'} ${tutSpotPause ? 'tutorial-spotlight' : ''}`} title="Szünet (⏸) [Billentyű: 1 vagy Szóköz]">
                    <i className="fa-solid fa-pause"></i>
                    {tutSpotPause && <span className="ml-1 font-extrabold">Szünet</span>}
                    <kbd className="desktop-shortcut-hint hidden lg:inline px-1 py-0 text-[8.5px] font-mono bg-black/15 rounded">1</kbd>
                  </button>
                  <button onClick={() => handleSetSpeed(15)} className={`px-2 py-1 rounded text-xs font-extrabold inline-flex items-center gap-1 ${speed === 15 ? 'bg-mo-blue text-white a11y-invert' : 'text-slate-600 hover:bg-slate-200'} ${tutSpotPlay ? 'tutorial-spotlight' : ''}`} title="Lassított / Taktikai tempó (15×) [Billentyű: 2]">
                    <i className="fa-solid fa-play text-[10px]"></i>
                    <span>15×</span>
                    <kbd className="desktop-shortcut-hint hidden lg:inline px-1 py-0 text-[8.5px] font-mono bg-black/15 rounded">2</kbd>
                  </button>
                  <button
                    onClick={() => handleSetSpeed(60)}
                    className={`px-2 py-1 rounded text-xs font-extrabold inline-flex items-center gap-1 ${speed === 60 ? 'bg-mo-cyan text-white a11y-invert' : 'text-slate-600 hover:bg-slate-200'} ${tutSpotFast ? 'tutorial-spotlight' : ''}`}
                    title="Hivatali fő tempó (60× — erre hangolva) [Billentyű: 3]"
                  >
                    <i className="fa-solid fa-forward-fast text-[10px]"></i>
                    <span>60×</span>
                    <kbd className="desktop-shortcut-hint hidden lg:inline px-1 py-0 text-[8.5px] font-mono bg-black/15 rounded">3</kbd>
                  </button>
                </div>
              )}

              <button
                onClick={handleOpenGameMenu}
                className={`flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 hover:bg-mo-blue text-slate-700 hover:text-white rounded border border-slate-300 text-xs font-bold transition-colors ${tutSpotMenu ? 'tutorial-spotlight' : ''}`}
                title="Hivatali Menü (Beállítások, Mentés, Súgó, Kilépés) [Billentyű: Esc]"
              >
                <i className="fa-solid fa-bars"></i>
                <span>Menü</span>
                <kbd className="desktop-shortcut-hint hidden lg:inline px-1 py-0.5 text-[9px] font-mono bg-slate-200 text-slate-600 rounded">Esc</kbd>
              </button>
            </div>
          </div>
        </header>

        {storySessionActive && activeStoryChapter && (() => {
          const servedClerk = simState.clerkStats?.served || 0;
          const chal = gameMode === 'challenge' ? getChallengeById(simState.challengeId) : null;
          let liveGoal = activeStoryChapter.goalLine;
          let goalDone = false;
          if (gameMode === 'customer') {
            const donePrologue = completedStoryChapters.includes('prologue');
            liveGoal = donePrologue
              ? 'Prológus kész — nézd meg az állásajánlatot!'
              : 'Húzz sorszámot, intézz 1 ügyet és értékelj!';
            goalDone = donePrologue;
          } else if (gameMode === 'clerk') {
            liveGoal = servedClerk >= 3
              ? `1. fejezet kész (${servedClerk} ügy)! Zárhatod a műszakot.`
              : `1-es ablak cél: ${servedClerk}/3 ügyfél (vagy 12:00)`;
            goalDone = servedClerk >= 3;
          } else if (gameMode === 'tutorial') {
            liveGoal = `Vezetőképzés • ${simState.day}/2. nap`;
            goalDone = simState.day >= 2;
          } else if (gameMode === 'normal') {
            liveGoal = simState.careerFinaleCompleted
              ? 'Főigazgatói Finálé teljesítve!'
              : `Főigazgatói Finálé • ${simState.day}/12. nap`;
            goalDone = Boolean(simState.careerFinaleCompleted);
          } else if (gameMode === 'challenge') {
            liveGoal = `Válságküldetés • ${simState.day}/${chal?.targetDays || 1}. nap`;
          } else if (gameMode === 'sandbox') {
            liveGoal = 'Országos Legenda • Szabad mandátum';
            goalDone = true;
          }
          return (
            <StoryChapterBanner
              compact={true}
              activeChapter={activeStoryChapter}
              completedChapterIds={completedStoryChapters}
              homeOfficeName={homeOfficeName || setupConfig.selectedOffice?.name || ''}
              liveGoalText={liveGoal}
              goalDone={goalDone}
            />
          );
        })()}

        {/* EGYESÍTETT 2. ÁLLAPOT- ÉS ESEMÉNYSÁV (max. 2 sáv összesen a képernyő tetején) */}
        {gameMode !== 'customer' && gameMode !== 'clerk' && (() => {
          const challengeSc = gameMode === 'challenge' ? getChallengeById(simState.challengeId) : null;
          const challengeProg = challengeSc ? evaluateChallengeProgress(challengeSc, simState) : null;
          const sickDesks = simState.desks.filter(d => d.clerk?.sickToday && !d.clerk.substituteActive);
          const hasDailyEvent = (gameMode === 'normal' || gameMode === 'challenge') && simState.dailyEvent && !dailyEventBannerDismissed;
          const hasMobileInsolvency = (gameMode === 'normal' || gameMode === 'challenge') && (simState.insolvencyDays || 0) > 0;
          const activeBonusTask = gameMode === 'normal' ? simState.activeBonusTask : null;
          const weekdayTag = gameMode === 'normal' ? getWeekdayInfo(simState.day) : null;
          const hasAnyChip = Boolean(challengeSc || sickDesks.length > 0 || hasDailyEvent || hasMobileInsolvency || activeBonusTask);
          return (
            <div
              data-playing-top-bar="secondary"
              className="relative bg-mo-blue text-white border-b border-mo-blue-dark px-2.5 md:px-4 py-1 shrink-0 select-none z-10"
            >
              {/* MOBIL ÉS ASZTALI EGYESÍTETT 2. SÁV (kontextuális chipek pontosan EGYSZER a DOM-ban) */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 md:gap-2 min-w-0">
                {/* MOBIL KPI SOR */}
                <div className="flex md:hidden items-center justify-between gap-2 text-[10.5px]">
                  <span className="font-extrabold whitespace-nowrap">
                    {weekdayTag ? `${weekdayTag.weekNumber}. hét • ${weekdayTag.shortName}` : `${simState.day}. nap`}
                  </span>
                  <span
                    className={`font-mono font-extrabold tabular-nums flex items-center gap-1 whitespace-nowrap ${
                      gameMode !== 'sandbox' && (simState.money < 0 || (simState.insolvencyDays || 0) > 0)
                        ? 'text-red-200'
                        : 'text-white'
                    }`}
                  >
                    <i className={`fa-solid fa-coins ${gameMode !== 'sandbox' && (simState.money < 0 || (simState.insolvencyDays || 0) > 0) ? 'text-red-300' : 'text-amber-300'}`}></i>
                    <span>{gameMode === 'sandbox' ? '∞ Ft' : `${simState.money.toLocaleString()} Ft`}</span>
                  </span>
                  <span className="font-extrabold tabular-nums flex items-center gap-1 whitespace-nowrap">
                    <i className={`fa-solid fa-face-smile ${simState.reputation >= 75 ? 'text-emerald-300' : simState.reputation >= 45 ? 'text-amber-300' : 'text-red-300'}`}></i>
                    <span>{simState.reputation}%</span>
                  </span>
                  <span className={`whitespace-nowrap ${simState.queue.length >= 10 ? 'text-amber-200 font-extrabold' : 'text-blue-100 font-bold'}`}>
                    Váró: <strong className="font-mono text-white">{simState.queue.length}</strong>
                  </span>
                </div>

                {/* ASZTALI KPI SOR */}
                <div className="hidden md:flex items-center gap-3 overflow-x-auto no-scrollbar whitespace-nowrap min-w-0 text-[11px]">
                  <span><i className="fa-solid fa-folder-open text-mo-cyan mr-1"></i>Lezárt: <strong>{simState.stats.dailyServed}</strong></span>
                  {(gameMode === 'normal' || gameMode === 'sandbox') && (
                    <span className="hidden lg:inline">
                      <i className="fa-solid fa-clock text-amber-300 mr-1"></i>
                      <strong>{getTimeOfDayTrafficProfile(simState.time, setupConfig.openHour, setupConfig.closeHour).shortLabel}</strong>
                    </span>
                  )}
                  <span className="hidden xl:inline"><i className="fa-solid fa-calendar-check text-mo-cyan mr-1"></i>E-Időpont: <strong>{simState.stats.dailyAppointments}</strong></span>
                  <span><i className="fa-solid fa-person-walking-arrow-right text-amber-300 mr-1"></i>Távozott: <strong>{simState.stats.dailyWalkouts}</strong></span>
                  <span><i className="fa-solid fa-shield-halved text-emerald-300 mr-1"></i>Őr: <strong>{simState.guards}</strong> | IT: <strong>{simState.itAdmins}</strong></span>
                  <span className="text-blue-100 hidden lg:inline-flex items-center gap-1.5">
                    <span><i className="fa-solid fa-door-open text-mo-cyan mr-1"></i>Nyitvatartás: <strong className="font-mono text-white">{String(setupConfig.openHour).padStart(2, '0')}:00–{String(setupConfig.closeHour).padStart(2, '0')}:00</strong></span>
                    <span className="text-white/40">•</span>
                    <span><i className="fa-solid fa-sack-dollar text-emerald-300 mr-1"></i>Napi bevétel: <strong className="font-mono text-white">{gameMode === 'sandbox' ? '∞' : `+${simState.stats.dailyIncome.toLocaleString()} Ft`}</strong></span>
                  </span>
                </div>

                {/* KONTEXTUÁLIS CHIPEK (Küldetés, Betegszabadság, Váratlan esemény, mobil csődjelző) — egyetlen DOM példány */}
                {hasAnyChip && (
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar md:overflow-visible md:flex-wrap md:justify-end pt-1 border-t border-white/15 pb-0.5 md:pt-0 md:border-t-0 md:pb-0 shrink-0">
                    {challengeSc && (
                      <div
                        data-challenge-hud="true"
                        className="shrink-0 inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-100 md:bg-amber-50 text-amber-950 border border-amber-300 text-[10px] font-bold whitespace-nowrap"
                        title={challengeSc.goalSummary}
                      >
                        <i className={`fa-solid ${challengeSc.icon} text-amber-700`}></i>
                        <button
                          type="button"
                          onClick={() => setMobileChallengeGoalOpen(prev => !prev)}
                          className="font-extrabold md:uppercase hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                        >
                          <span>{challengeSc.title} ({simState.day}/{challengeSc.targetDays}. nap)</span>
                          <span className="md:hidden text-[9px] bg-amber-200 text-amber-950 px-1 rounded font-bold">
                            Célok {mobileChallengeGoalOpen ? '▲' : '▼'}
                          </span>
                        </button>
                        {challengeProg && challengeProg.criteria.map(c => (
                          <span
                            key={c.id}
                            className={`hidden md:inline-flex px-1 py-0 rounded border font-mono text-[9.5px] whitespace-nowrap ${
                              c.failed
                                ? 'bg-red-100 text-red-900 border-red-300'
                                : c.done
                                ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                                : 'bg-white text-amber-950 border-amber-300'
                            }`}
                          >
                            {c.shortLabel || c.label.split(' ')[0]}: {c.status}
                          </span>
                        ))}
                      </div>
                    )}

                    {sickDesks.length > 0 && (
                      <button
                        type="button"
                        data-sick-leave-banner="true"
                        data-jump-sick-leave="true"
                        onClick={() => {
                          setActiveTab('desks');
                          setTimeout(() => {
                            document.querySelector('[data-hire-substitute]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          }, 80);
                        }}
                        title={`Betegszabadság: ${sickDesks.map(d => `${d.clerk.name} (${d.id}. ablak)`).join(', ')} — kattintson beugró hívásához!`}
                        className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-600 hover:bg-rose-700 text-white border border-rose-300 font-extrabold text-[10px] whitespace-nowrap"
                      >
                        <i className="fa-solid fa-bed-pulse"></i>
                        <span className="md:hidden">Beteg ({sickDesks.length}) → Beugró</span>
                        <span className="hidden md:inline">Betegszabadság ({sickDesks.length}) → Beugró</span>
                      </button>
                    )}

                    {hasDailyEvent && (
                      <div className="shrink-0 inline-flex items-stretch rounded-[2px] border border-white/25 bg-white/10 overflow-hidden">
                        <button
                          type="button"
                          data-daily-event-btn="true"
                          onClick={() => setEventDetailOpen(prev => !prev)}
                          title={simState.dailyEvent.desc}
                          aria-expanded={eventDetailOpen}
                          className={`px-2 py-0.5 text-[10.5px] font-bold text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                            eventDetailOpen ? 'bg-white/25' : 'hover:bg-white/20 active:bg-white/25'
                          }`}
                        >
                          {simState.dailyEvent.id === 'LOCAL_TV_CREW' && (
                            <span
                              className="w-2 h-2 rounded-full bg-red-400 animate-pulse shrink-0"
                              title="Élő TV-közvetítés"
                            ></span>
                          )}
                          <i className={`fa-solid ${simState.dailyEvent.icon} text-sky-200 shrink-0 text-[10px]`}></i>
                          <span className="whitespace-nowrap">{simState.dailyEvent.title}</span>
                          <i className={`fa-solid ${eventDetailOpen ? 'fa-chevron-up' : 'fa-chevron-down'} text-[9px] text-sky-200 ml-0.5 shrink-0`}></i>
                        </button>
                        <button
                          type="button"
                          onClick={() => { setDailyEventBannerDismissed(true); setEventDetailOpen(false); }}
                          className="border-l border-white/20 px-1.5 hover:bg-red-600/80 text-white/75 hover:text-white inline-flex items-center justify-center shrink-0 transition-colors"
                          aria-label="Váratlan esemény elrejtése"
                          title="Váratlan esemény elrejtése"
                        >
                          <i className="fa-solid fa-xmark text-[10px]"></i>
                        </button>
                      </div>
                    )}

                    {activeBonusTask && (
                      <button
                        type="button"
                        data-bonus-task-chip="true"
                        onClick={() => setBonusTaskDetailOpen(prev => !prev)}
                        title={activeBonusTask.desc}
                        className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-500/90 hover:bg-indigo-600 text-white border border-indigo-200 font-extrabold text-[10px] whitespace-nowrap cursor-pointer"
                      >
                        <i className="fa-solid fa-star text-amber-300 text-[9px]"></i>
                        <span className="truncate max-w-[120px] sm:max-w-[180px]">{activeBonusTask.title}</span>
                      </button>
                    )}

                    {(gameMode === 'normal' || gameMode === 'challenge') && (simState.insolvencyDays || 0) > 0 && (
                      <span className={`md:hidden shrink-0 px-1.5 py-0.5 rounded text-[9.5px] font-black border whitespace-nowrap ${
                        simState.insolvencyDays >= 2 ? 'bg-red-600 text-white border-red-200 animate-pulse' : 'bg-amber-400 text-slate-950 border-amber-200'
                      }`}>
                        {simState.insolvencyDays >= 2 ? 'CSŐDVESZÉLY!' : `HIÁNY ${simState.insolvencyDays}/2`}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* LENYITHATÓ KÜLÖNFELADAT RÉSZLETEK */}
              {activeBonusTask && bonusTaskDetailOpen && (
                <div className="mt-1.5 bg-indigo-50 text-indigo-950 border border-indigo-300 rounded px-2.5 py-2 text-[11px] leading-snug flex items-start justify-between gap-2 shadow-md">
                  <span>
                    <strong className="text-indigo-800 uppercase mr-1">Napi különfeladat ({activeBonusTask.title}):</strong>
                    {activeBonusTask.desc} <strong className="text-emerald-800 ml-1">(Jutalom: +{activeBonusTask.rewardMoney.toLocaleString('hu-HU')} Ft{activeBonusTask.rewardRep > 0 ? `, +${activeBonusTask.rewardRep}%` : ''})</strong>
                  </span>
                  <button type="button" onClick={() => setBonusTaskDetailOpen(false)} className="text-indigo-700 hover:text-indigo-950 font-bold shrink-0">✕</button>
                </div>
              )}

              {/* LENYITHATÓ KÜLDETÉS RÉSZLETEK */}
              {challengeSc && mobileChallengeGoalOpen && (
                <div className="mt-1.5 bg-amber-50 text-amber-950 border border-amber-300 rounded px-2.5 py-2 text-[11px] leading-snug space-y-1.5 shadow-md">
                  <div className="flex items-start justify-between gap-2">
                    <span><strong>Küldetés célja:</strong> {challengeSc.goalSummary}</span>
                    <button type="button" onClick={() => setMobileChallengeGoalOpen(false)} className="text-amber-800 font-bold shrink-0">✕</button>
                  </div>
                  {challengeProg && (
                    <div className="flex flex-wrap gap-1">
                      {challengeProg.criteria.map(c => (
                        <span key={c.id} className={`px-2 py-0.5 rounded border text-[10px] font-bold ${
                          c.failed ? 'bg-red-100 text-red-900 border-red-300' : c.done ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-white text-amber-950 border-amber-300'
                        }`}>
                          {c.label}: {c.status}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* LENYITHATÓ VÁRATLAN ESEMÉNY LEÍRÁS */}
              {hasDailyEvent && eventDetailOpen && (
                <div className="mt-1.5 bg-white text-slate-800 border border-slate-300 rounded px-2.5 py-2 text-[11px] leading-snug flex items-start justify-between gap-2 shadow-md">
                  <span>
                    <strong className="text-mo-blue uppercase mr-1">{simState.dailyEvent.title}:</strong>
                    {simState.dailyEvent.desc}
                  </span>
                  <button type="button" onClick={() => setEventDetailOpen(false)} className="text-slate-500 hover:text-slate-900 font-bold shrink-0">✕</button>
                </div>
              )}
            </div>
          );
        })()}

        {gameMode === 'challenge' && simState.challengeId === 'tv_marathon' && simState.pmLive && (
          <PmLiveBroadcastWidget pmLive={simState.pmLive} />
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
            mobileNeedsDesksTab={(tutSpotMissingDoc || tutSpotInterruption) && activeTab !== 'desks'}
            onJumpToDesksTab={() => {
              setActiveTab('desks');
              const selector = tutSpotInterruption ? '.tutorial-interruption-box' : '.tutorial-missing-doc-box';
              setTimeout(() => {
                const el = document.querySelector(selector);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }, 60);
            }}
          />
        )}

        {/* FŐ MUNKATERÜLET */}
        <main className="flex-1 min-w-0 flex flex-col md:flex-row p-2 md:p-4 overflow-hidden gap-3 md:gap-4 pb-16 md:pb-4">

          {/* BAL OLDAL: KÖZPONTI ÜGYFÉLHÍVÓ KIJELZŐ (TV) */}
          <TvDisplayPanel
            desks={simState.desks}
            queue={simState.queue}
            activeTab={activeTab}
            collapsed={tvCollapsed}
            onToggleCollapse={toggleTvCollapsedCb}
            waitingRoomUpgrades={simState.waitingRoomUpgrades || []}
            dailySelfServed={simState.stats?.dailySelfServed || 0}
            dailyInfoDeskSaved={simState.stats?.dailyInfoDeskSaved || 0}
            showWaitingRoomBar={gameMode !== 'customer' && gameMode !== 'clerk'}
          />

          {/* KÖZÉPSŐ PANEL: KORMÁNYABLAK MUNKAÁLLOMÁSOK */}
          <section data-desks-section="true" className={`flex-1 min-w-0 flex-col gap-2.5 md:gap-3 overflow-y-auto overflow-x-hidden pr-0.5 md:pr-1 scrollbar-thin ${activeTab === 'desks' ? 'flex' : 'hidden md:flex'}`}>
            {(() => {
              const hasDeskTools = gameMode === 'sandbox';
              return (
                <div className="flex flex-col md:flex-row md:flex-wrap justify-between md:items-center gap-2 bg-white p-2 md:p-3 rounded border border-slate-300 shadow-sm shrink-0 min-w-0">
                  <div className="flex items-center justify-between gap-2 w-full md:w-auto min-w-0">
                    <div className="min-w-0 flex-1">
                      <h2
                        className="text-xs md:text-sm font-extrabold text-mo-blue uppercase truncate flex items-center gap-1.5"
                        title="Az aktív ablakok automatikusan hívják a várakozókat; a sárga hiánypótlásra, narancs félbeszakításra és piros betegszabadságra kattintással tud beavatkozni."
                      >
                        <span className="truncate">
                          {gameMode === 'customer'
                            ? 'Ügyfélszolgálati Ablakok'
                            : gameMode === 'clerk'
                            ? 'Ügyintézői Szolgálat (1. Ablak + Kollégák)'
                            : `Munkaállomások (${simState.desks.length}/${MAX_DESKS})`}
                        </span>
                      </h2>
                      <p className="text-[11px] text-slate-500 hidden sm:block">
                        {setupConfig.selectedOffice?.name} — {setupConfig.selectedOffice?.address}
                      </p>
                    </div>

                    {gameMode !== 'customer' && gameMode !== 'clerk' && hasDeskTools && (
                      <button
                        onClick={() => setMobileControlsOpen(prev => !prev)}
                        className={`md:hidden shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[11px] font-extrabold border-2 shadow-sm transition-colors ${
                          mobileControlsOpen
                            ? 'bg-mo-blue text-white border-mo-blue-dark a11y-invert'
                            : 'bg-white text-mo-blue border-mo-blue/50 hover:bg-blue-50'
                        }`}
                      >
                        <i className="fa-solid fa-sliders"></i>
                        <span>Sandbox vezérlők</span>
                        <i className={`fa-solid ${mobileControlsOpen ? 'fa-chevron-up' : 'fa-chevron-down'} text-[9px]`}></i>
                      </button>
                    )}
                  </div>

                  {gameMode !== 'customer' && gameMode !== 'clerk' && hasDeskTools && (
                    <div className={`${mobileControlsOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-slate-200 w-full md:w-auto animate-fade-in`}>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {gameMode === 'sandbox' && simState.desks.length > 5 && (() => {
                          const repairAllCost = getTotalRepairAllCost();
                          return (
                            <button
                              onClick={repairAllDesks}
                              disabled={repairAllCost === 0}
                              className="flex-1 md:flex-none bg-amber-500 hover:bg-amber-600 disabled:bg-slate-200 disabled:text-slate-400 text-white text-[11px] md:text-xs font-bold py-1.5 px-2.5 md:px-3 rounded shadow-sm flex items-center justify-center gap-1.5 transition-colors"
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

                        {gameMode === 'sandbox' && !simState.autoCoffeeUnlocked && (
                          <button
                            onClick={buyAutoCoffeeMachine}
                            title={`Várható eredmény: +15–25% teljesítmény; rohamkor önműködően visz kávét az asztalokhoz ${COSTS.INTERN_COFFEE_BREW.toLocaleString()} Ft-ért.`}
                            className="flex-1 md:flex-none bg-amber-700 hover:bg-amber-800 disabled:bg-slate-200 disabled:text-slate-400 text-white text-[11px] md:text-xs font-bold py-1.5 px-2.5 md:px-3 rounded shadow-sm flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <i className="fa-solid fa-user-graduate"></i>
                            <span>Hivatali Gyakornok ({COSTS.AUTO_COFFEE_UPGRADE.toLocaleString()} Ft)</span>
                          </button>
                        )}
                      </div>

                      {gameMode === 'sandbox' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-wrap items-center gap-2">
                          <div className="flex items-center justify-between gap-1.5 bg-amber-50 border border-amber-300 rounded px-2 py-1 text-xs">
                            <span className="font-bold text-amber-900 text-[10px] uppercase shrink-0">
                              <i className="fa-solid fa-users-gear text-amber-700 mr-1"></i>Hullám:
                            </span>
                            <select
                              value={sandboxWaveOverride}
                              onChange={(e) => handleSandboxWaveSelect(e.target.value)}
                              className="flex-1 md:flex-none bg-white border border-amber-300 rounded px-1.5 py-0.5 text-[11px] font-bold text-slate-800 outline-none min-w-0"
                            >
                              <option value="AUTO">Automatikus (Random)</option>
                              <option value="LULL">Ebédidő (0.2x)</option>
                              <option value="CALM">Csendes (0.45x)</option>
                              <option value="STEADY">Átlagos (1.0x)</option>
                              <option value="RUSH">Torlódás! (1.85x)</option>
                              <option value="BUS_ARRIVED">Távolsági busz! (2.25x)</option>
                            </select>
                          </div>

                          <div className="flex items-center justify-between gap-1.5 bg-amber-50 border border-amber-300 rounded px-2 py-1 text-xs">
                            <span className="font-bold text-amber-900 text-[10px] uppercase shrink-0">Mennyiség:</span>
                            <select
                              value={sandboxSpawnMultiplier}
                              onChange={(e) => setSandboxSpawnMultiplier(parseFloat(e.target.value))}
                              className="flex-1 md:flex-none bg-white border border-amber-300 rounded px-1.5 py-0.5 text-[11px] font-bold text-slate-800 outline-none min-w-0"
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
                              className="flex-1 md:flex-none bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-extrabold px-2.5 py-1.5 rounded shadow-sm transition-colors whitespace-nowrap"
                            >
                              +5 Ügyfél
                            </button>
                            <button
                              onClick={triggerSandboxSpecial}
                              className="flex-1 md:flex-none bg-purple-700 hover:bg-purple-800 text-white text-[11px] font-extrabold px-2.5 py-1.5 rounded shadow-sm transition-colors whitespace-nowrap"
                              title="Ritka különleges hatósági ügyfél (K-9xx) beküldése teszteléshez"
                            >
                              +1 Különleges
                            </button>
                            <button onClick={buyNewDesk} disabled={simState.desks.length >= MAX_DESKS} className="flex-1 md:flex-none bg-mo-blue hover:bg-mo-blue-dark text-white text-[11px] font-bold py-1.5 px-2.5 rounded shadow-sm disabled:opacity-40 whitespace-nowrap">
                              + Új Ablak
                            </button>
                            <button
                              type="button"
                              onClick={unlockAllWaitingRoomSandbox}
                              disabled={(simState.waitingRoomUpgrades || []).length >= WAITING_ROOM_UPGRADES.length}
                              className="flex-1 md:flex-none bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-200 disabled:text-slate-400 text-white text-[11px] font-bold py-1.5 px-2.5 rounded shadow-sm whitespace-nowrap"
                            >
                              + Összes várótermi
                            </button>
                            <div className="flex items-center gap-1 bg-slate-100 rounded border border-slate-300 px-2 py-1 text-xs font-bold shrink-0">
                              <i className="fa-solid fa-shield-halved text-mo-blue"></i>
                              <span>{simState.guards}</span>
                              <button onClick={hireGuard} className="text-emerald-700 px-1.5">+</button>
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
                <div className="bg-white border-2 border-mo-blue border-t-4 rounded shadow-md p-3.5 md:p-4 space-y-3 shrink-0 animate-fade-in">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="bg-mo-blue text-white w-7 h-7 rounded font-mono font-extrabold text-xs flex items-center justify-center shrink-0">01</span>
                      <div className="min-w-0">
                        <div
                          className="text-xs md:text-sm font-extrabold text-mo-blue uppercase tracking-wide flex flex-wrap items-center gap-1.5"
                          title="Hívja be a következő sorszámot, ellenőrizze az okmányokat a képernyőn, és igya meg a kávét, ha fogy az energiája."
                        >
                          <span>Ügyintézői Pult — ÖN</span>
                          {cStats.streak >= 2 && (
                            <span className="text-[10px] bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded font-extrabold">
                              <i className="fa-solid fa-fire text-amber-600 mr-1"></i>{cStats.streak} hibátlan
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-500 font-semibold">
                          08:00–12:00 Ügyfélfogadó szolgálat • Jutalék: <strong className="text-emerald-700">+{cStats.commission.toLocaleString()} Ft</strong>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="bg-slate-100 border border-slate-300 rounded px-2 py-1 text-[10px] font-bold flex items-center gap-1.5">
                        <span className="text-slate-600">Energia:</span>
                        <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden a11y-progress-track">
                          <div
                            className={`w-full h-full origin-left transition-transform duration-200 a11y-progress-fill ${cStats.energy < 20 ? 'bg-red-500' : cStats.energy < 60 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                            style={{ transform: `scaleX(${Math.max(0, Math.min(1, cStats.energy / 100))})` }}
                          ></div>
                         </div>
                         <span className={`font-mono ${cStats.energy < 20 ? 'text-red-600' : 'text-slate-800'}`}>{Math.round(cStats.energy)}%</span>
                      </div>
                      <button
                        onClick={handleClerkDrinkCoffee}
                        disabled={cStats.energy >= 95 || isClerkPaused}
                        className="bg-amber-700 hover:bg-amber-800 disabled:bg-slate-200 disabled:text-slate-400 text-white text-[11px] font-bold px-2.5 py-1 rounded flex items-center gap-1 shadow-sm"
                        title="Ingyenes szolgálati termoszkávé (+50% energia, +5 perc szünet) [Billentyű: K]"
                      >
                        <i className="fa-solid fa-mug-hot"></i>
                        <span>Kávé (+50%)</span>
                        <kbd className="desktop-shortcut-hint hidden md:inline px-1 py-0.5 text-[9px] font-mono bg-black/25 rounded">K</kbd>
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

            <div className={`grid pb-36 md:pb-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${tvCollapsed ? 'xl:grid-cols-5' : 'xl:grid-cols-4'} gap-2.5 md:gap-3`}>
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
                    highlightMissingDoc={tutSpotMissingDoc}
                    highlightInterruption={tutSpotInterruption}
                    progressTransitionMs={speed === 0 ? 0 : (gameMode === 'clerk' ? 950 : 333)}
                    assistReward={simState.dailyEvent?.id === 'PAPER_SHORTAGE' ? 2500 : 1500}
                    feedback={deskFeedbackMap?.[desk.id] || null}
                  />
                );
              })}
            </div>
          </section>

          {/* JOBB PANEL: SAJÁT ÁLLAMPOLGÁRI SORSZÁM ÉS ÜGYINTÉZÉSI LÁNC */}
          {(myActiveTicket || activeCitizenChain) && (
            <section className={`w-full md:w-1/3 lg:w-1/4 shrink-0 flex-col animate-fade-in ${activeTab === 'ticket' ? 'flex h-full' : 'hidden md:flex'}`}>
              <div className="bg-white border-t-4 border-mo-blue border border-slate-300 rounded shadow-lg p-3 sm:p-4 pb-28 md:pb-4 flex flex-col justify-between h-full overflow-y-auto scrollbar-thin">
                <div className="space-y-3">
                  <div className="border-b border-slate-200 pb-2 flex items-center justify-between">
                    <h3
                      className="text-xs font-extrabold text-mo-blue uppercase flex items-center gap-1.5"
                      title="Kövesse nyomon sorszámát; ha zöldre vált és cseng, fáradjon a kijelzett ablakhoz!"
                    >
                      <i className="fa-solid fa-receipt"></i>
                      <span>Állampolgári Sorszám</span>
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
                      <div className="bg-indigo-50 border border-indigo-300 rounded p-2.5 space-y-2 text-left">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-extrabold text-indigo-900 uppercase tracking-wide flex items-center gap-1">
                            <i className="fa-solid fa-diagram-project"></i> Ügyintézési Lánc
                          </span>
                          <span className="text-[10px] font-mono font-bold bg-indigo-200 text-indigo-950 px-1.5 py-0.5 rounded">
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
                                className={`flex-1 h-2 rounded-full ${
                                  done ? 'bg-emerald-500' : current ? 'bg-mo-blue' : (idx === stepIdx && waitingForNextDraw) ? 'bg-amber-500' : 'bg-slate-300'
                                }`}
                                title={st.stepTitle}
                              />
                            );
                          })}
                        </div>
                        {waitingForNextDraw && currentStep && (
                          <div className="space-y-2 pt-1">
                            {activeCitizenChain.lastHandover && (
                              <div className="text-[10px] bg-white border border-indigo-200 rounded p-2 text-slate-700 italic leading-snug">
                                „{activeCitizenChain.lastHandover}”
                              </div>
                            )}
                            <div className="text-[10px] font-bold text-indigo-950">
                              Következő állomás: <span className="underline">{currentStep.stepTitle}</span>
                            </div>
                            <button
                              onClick={() => openKiosk('home')}
                              className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-extrabold py-2 px-3 rounded text-[11px] shadow flex items-center justify-center gap-1.5"
                            >
                              <i className="fa-solid fa-ticket"></i> Vissza a Kioszkhoz (Következő sorszám →)
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {gameMode === 'customer' && citizenWaitEvent && myActiveTicket?.status === 'waiting' && (
                    <div className="bg-amber-50 border-2 border-amber-400 rounded p-3 text-left space-y-2 animate-fade-in">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                          <i className={`fa-solid ${citizenWaitEvent.icon || 'fa-bolt'} text-amber-700`}></i>
                          <span>Várótermi Esemény</span>
                        </span>
                        <span className="text-[9px] font-bold bg-amber-200 text-amber-950 px-1.5 py-0.5 rounded uppercase">Döntés</span>
                      </div>
                      <div className="text-xs font-extrabold text-slate-900">{citizenWaitEvent.title}</div>
                      <p className="text-[11px] text-slate-700 leading-snug">{citizenWaitEvent.prompt}</p>
                      <div className="space-y-1.5 pt-0.5">
                        {citizenWaitEvent.choices.map((ch, cIdx) => (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => handleResolveCitizenEvent(ch.id)}
                            className={`w-full text-left px-2.5 py-1.5 rounded border text-[11px] font-bold transition-colors ${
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
                      <div className="bg-slate-50 border border-slate-200 rounded p-4 text-center space-y-2.5">
                        {myActiveTicket.hasAppointment && (
                          <div className="inline-flex items-center gap-1 bg-sky-100 text-mo-blue border border-mo-cyan px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase">
                            <i className="fa-solid fa-calendar-check"></i> E-Időpont • Elsőbbségi
                          </div>
                        )}
                        <div className="text-[10px] uppercase font-bold text-slate-500">Az Ön sorszáma:</div>
                        <div className={`text-4xl font-mono font-black tracking-widest ${myActiveTicket.hasAppointment ? 'text-sky-700' : 'text-mo-blue'}`}>
                          {myActiveTicket.ticket}
                        </div>
                        <div className="bg-blue-100 text-mo-blue text-[11px] px-3 py-1 rounded font-bold inline-block">
                          Várakozás behívásra...
                        </div>
                        <div className="text-left text-xs space-y-1 pt-2 border-t border-slate-200">
                          <div className="flex justify-between gap-2"><span className="text-slate-500">Ügytípus:</span><span className="font-bold text-right truncate">{myActiveTicket.caseName}</span></div>
                          <div className="flex justify-between gap-2"><span className="text-slate-500">Ügykör:</span><span className="font-bold text-right">{myActiveTicket.categoryName}</span></div>
                          <div className="flex justify-between gap-2"><span className="text-slate-500">Sorban Ön előtt:</span><span className="font-mono font-bold text-slate-800">{queuePos >= 0 ? `${queuePos} fő` : 'Hamarosan'}</span></div>
                          <div className="flex justify-between gap-2"><span className="text-slate-500">Várakozási idő:</span><span className="font-mono font-bold text-mo-blue">{formatElapsedTime(liveWaitSec)}</span></div>
                        </div>
                        <button onClick={handleCancelTicket} className="w-full bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 font-bold py-1.5 rounded text-xs transition-colors">
                          Sorszám eldobása és távozás
                        </button>
                      </div>
                    );
                  })()}

                  {myActiveTicket?.status === 'called' && (
                    <div className="bg-emerald-50 border-2 border-emerald-500 rounded p-4 text-center space-y-2.5 animate-bounce-gentle">
                      <span className="text-[10px] uppercase font-extrabold text-emerald-800">Most hívják!</span>
                      <div className="text-5xl font-mono font-black text-emerald-700">
                        {myActiveTicket.ticket}
                      </div>
                      <div className="bg-emerald-600 text-white text-xs px-3 py-1.5 rounded font-extrabold uppercase">
                        Fáradjon a(z) {myActiveTicket.calledAtDesk}. sz. ablakhoz!
                      </div>
                      {myActiveTicket.servedByClerk && (
                        <div className="text-[11px] font-bold text-emerald-900">
                          <i className="fa-solid fa-user-tie mr-1"></i> Ügyintéző: {myActiveTicket.servedByClerk}
                        </div>
                      )}
                    </div>
                  )}

                  {myActiveTicket?.status === 'finished' && !activeCitizenChain && (
                    <div className="bg-blue-50 border-2 border-mo-blue rounded p-4 text-center space-y-2.5">
                      <div className="w-11 h-11 bg-mo-blue text-white rounded-full flex items-center justify-center mx-auto">
                        <i className="fa-solid fa-check text-xl"></i>
                      </div>
                      <div className="text-xs font-extrabold uppercase text-mo-blue">Ügyintézés Sikeresen Lezárva!</div>
                      <div className="text-3xl font-mono font-black text-slate-800">{myActiveTicket.ticket}</div>
                      <div className="space-y-1.5 pt-1">
                        <button onClick={() => openKiosk('home')} className="w-full bg-mo-blue hover:bg-mo-blue-dark text-white font-bold py-2 rounded text-xs">
                          Új sorszám húzása (Kioszk)
                        </button>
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
              className={`pointer-events-auto w-full max-w-md bg-white border border-slate-300 border-l-4 rounded shadow-lg px-3 py-2 flex items-center gap-2.5 animate-fade-in cursor-pointer ${
                notifications[0].type === 'error'
                  ? 'border-l-red-600'
                  : notifications[0].type === 'success'
                    ? 'border-l-emerald-600'
                    : 'border-l-mo-blue'
              }`}
            >
              <i
                className={`fa-solid text-sm shrink-0 ${
                  notifications[0].type === 'error'
                    ? 'fa-triangle-exclamation text-red-600'
                    : notifications[0].type === 'success'
                      ? 'fa-circle-check text-emerald-600'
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
                className="w-6 h-6 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center shrink-0"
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
            <div className="md:hidden fixed bottom-0 left-0 right-0 min-h-[3.25rem] pb-[env(safe-area-inset-bottom)] bg-white border-t border-slate-300 shadow-[0_-2px_10px_rgba(0,0,0,0.08)] flex z-40">
              <button onClick={() => setActiveTab('display')} className={`flex-1 min-w-0 flex items-center justify-center gap-1 px-1.5 py-2 text-[11px] sm:text-xs font-bold ${activeTab === 'display' ? 'text-mo-blue border-t-2 border-mo-blue bg-blue-50/70 a11y-invert' : 'text-slate-500'}`}>
                <i className="fa-solid fa-tv shrink-0"></i>
                <span className="truncate">Kijelző ({simState.queue.length})</span>
              </button>
              {(gameMode === 'customer' || gameMode === 'sandbox') && (!myActiveTicket || myActiveTicket.status === 'finished') && (
                <button onClick={() => openKiosk('home')} className={`text-white px-2.5 sm:px-3 py-2 text-[11px] sm:text-xs font-extrabold flex items-center gap-1 shrink-0 ${activeCitizenChain ? 'bg-indigo-700 hover:bg-indigo-800 ring-2 ring-indigo-300' : 'bg-mo-blue hover:bg-mo-blue-dark'}`}>
                  <i className="fa-solid fa-ticket"></i>
                  <span>{activeCitizenChain ? 'Köv. lépés' : '+ Kioszk'}</span>
                </button>
              )}
              <button
                onClick={() => setActiveTab('desks')}
                className={`relative flex-1 min-w-0 flex items-center justify-center gap-1 px-1.5 py-2 text-[11px] sm:text-xs font-bold ${
                  activeTab === 'desks'
                    ? 'text-mo-blue border-t-2 border-mo-blue bg-blue-50/70 a11y-invert'
                    : ((tutSpotMissingDoc || tutSpotInterruption) ? 'tutorial-spotlight bg-amber-50 text-amber-900' : 'text-slate-500')
                }`}
              >
                <i className={`fa-solid ${gameMode === 'clerk' ? 'fa-stamp' : 'fa-desktop'} shrink-0`}></i>
                <span className="truncate">{gameMode === 'clerk' ? 'Pultom' : 'Ablakok'}</span>
                {(tutSpotMissingDoc || tutSpotInterruption) && activeTab !== 'desks' ? (
                  <span className="w-4 h-4 rounded-full bg-amber-500 text-white text-[10px] font-black flex items-center justify-center animate-pulse shrink-0">!</span>
                ) : activeTab !== 'desks' && hasUrgentDeskAlert ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 border border-white animate-pulse shrink-0" aria-label="Figyelmet igénylő ablak"></span>
                ) : null}
              </button>
              {(myActiveTicket || activeCitizenChain) && (
                <button onClick={() => setActiveTab('ticket')} className={`relative flex-1 min-w-0 flex items-center justify-center gap-1 px-1.5 py-2 text-[11px] sm:text-xs font-bold ${activeTab === 'ticket' ? 'text-emerald-700 border-t-2 border-emerald-600 bg-emerald-50/70 a11y-invert' : 'text-emerald-600'}`}>
                  <i className="fa-solid fa-receipt shrink-0"></i>
                  <span className="truncate">{myActiveTicket?.ticket || 'Lánc'}</span>
                  {gameMode === 'customer' && citizenWaitEvent && (
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0"></span>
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
        <footer className="hidden md:flex bg-white border-t border-slate-300 px-5 py-2 justify-between items-center text-xs shrink-0 z-20 gap-3">
          <div className="text-slate-600 flex items-center gap-2 min-w-0 flex-1 text-left truncate">
            <span className={`w-2 h-2 rounded-full shrink-0 ${notifications[0]?.type === 'error' ? 'bg-red-600' : notifications[0]?.type === 'success' ? 'bg-emerald-600' : 'bg-mo-blue'}`}></span>
            <span className="truncate">
              {notifications[0] ? (
                <>
                  <strong className="font-mono mr-1.5">[{notifications[0].time}]</strong>
                  {notifications[0].msg}
                </>
              ) : (
                <>
                  <strong>Hivatali tipp:</strong> A 85% feletti elégedettségi mutató +15% állami jutalékot biztosít minden lezárt ügyirat után.
                </>
              )}
            </span>
          </div>
          <div className={`flex items-center gap-2 shrink-0 ${(gameMode === 'customer' || gameMode === 'sandbox') ? '' : 'mr-48'}`}>
            <div
              data-desktop-shortcut-bar="true"
              className="desktop-shortcut-hint hidden lg:flex items-center gap-1.5 text-[10px] text-slate-600 bg-slate-50 border border-slate-200 rounded px-2 py-1"
            >
              {gameMode === 'clerk' ? (
                <>
                  <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">Szóköz</kbd> Behív</span>
                  <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">I</kbd> Iratok</span>
                  <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">A/S/D</kbd> Döntés</span>
                  <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">Q/W/E</kbd> Pecsét</span>
                  <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">K</kbd> Kávé</span>
                </>
              ) : gameMode === 'customer' ? (
                <>
                  <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">Enter/Szóköz</kbd> Kioszk</span>
                  <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">1–5</kbd> Értékelés</span>
                  <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">M</kbd> Némít</span>
                </>
              ) : (
                <>
                  <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">Szóköz</kbd> Szünet</span>
                  <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">1/2/3</kbd> Tempó</span>
                  <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">K</kbd> Kávé</span>
                  <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">R</kbd> Szerver</span>
                  {gameMode !== 'normal' && (
                    <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">J</kbd> Javít</span>
                  )}
                  <span><kbd className="px-1 py-0.5 bg-white border border-slate-300 rounded font-mono font-bold text-slate-800">M</kbd> Némít</span>
                </>
              )}
              <button
                type="button"
                onClick={() => { handleOpenGameMenu(); setInGameGuideOpen(true); }}
                className="ml-1 pl-1.5 border-l border-slate-300 text-mo-blue hover:underline font-bold inline-flex items-center gap-1"
                title="Interaktív billentyűzet-útmutató megnyitása"
              >
                <i className="fa-solid fa-keyboard"></i>
                <span className="hidden xl:inline">Útmutató</span>
              </button>
            </div>
            {(gameMode === 'customer' || gameMode === 'sandbox') && (
              <div className="flex items-center gap-2 mr-48 shrink-0">
                <button
                  onClick={() => openKiosk('home')}
                  disabled={myActiveTicket && myActiveTicket.status !== 'finished'}
                  className={`${activeCitizenChain && (!myActiveTicket || myActiveTicket.status === 'finished') ? 'bg-indigo-700 hover:bg-indigo-800 ring-2 ring-indigo-300' : 'bg-mo-blue hover:bg-mo-blue-dark'} disabled:bg-slate-300 disabled:text-slate-500 text-white font-bold py-1.5 px-4 rounded flex items-center gap-1.5 shadow-sm text-xs`}
                >
                  <i className="fa-solid fa-ticket"></i>
                  <span>{activeCitizenChain && (!myActiveTicket || myActiveTicket.status === 'finished') ? 'Kioszk (Következő lépés)' : 'Sorszámhúzás (Kioszk)'}</span>
                  <kbd className="desktop-shortcut-hint hidden lg:inline px-1 py-0.5 text-[9px] font-mono bg-black/20 rounded">Enter</kbd>
                </button>
              </div>
            )}
          </div>
        </footer>
      </div>

      {renderSzechenyiBadge()}
      {renderSystemAlertModal()}
      {renderNewsArticleModal()}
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
        onStartClerk={onStartClerkFromCitizen}
        onStartCareer={onStartCareerFromCitizen}
        showPrologueJobOffer={showPrologueJobOffer}
        onOpenPrologueTransition={onOpenPrologueTransition}
        storySessionActive={storySessionActive}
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
