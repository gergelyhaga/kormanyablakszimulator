import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AchievementUnlockToast } from './components/AchievementUnlockToast';
import { AltCoatOfArmsIcon } from './components/BrandIcons';
import { CareerFinaleModal } from './components/CareerFinaleModal';
import { DailyBonusTaskModal } from './components/DailyBonusTaskModal';
import { DilemmaModal } from './components/DilemmaModal';
import { InteractiveKeyboardGuide } from './components/InteractiveKeyboardGuide';
import { ModeLoadingScreen } from './components/ModeLoadingScreen';
import { MoraleEventModal } from './components/MoraleEventModal';
import { OfficeProfileModal } from './components/OfficeProfileModal';
import { PrivacyCookieModal } from './components/PrivacyCookieModal';
import { StaffEventModal } from './components/StaffEventModal';
import { StoryIntroModal } from './components/StoryIntroModal';
import { StoryTransitionModal } from './components/StoryTransitionModal';
import { TutorialInactivityOverlay } from './components/TutorialPanel';
import { WeeklyEvaluationModal } from './components/WeeklyEvaluationModal';
import { ALL_CATEGORY_IDS, CATEGORIES, SPECIAL_CASES } from './data/categories';
import {
  calculateCampaignScore,
  calculateWeeklyEvaluation,
  ensureCalendarForecast,
  evaluateDailyBonusTask,
  getCalendarDayEvent,
  getClerkRankInfo,
  getDeskMentorBonus,
  getEffectivePolicyModifiers,
  getWeekdayInfo,
  pickDailyBonusTask,
  pickNextDilemma,
  pickStaffEvent,
  resolveDilemmaOption
} from './data/careerDepth';
import { CHALLENGE_SCENARIOS, evaluateChallengeProgress, getChallengeById } from './data/challenges';
import { CITIZEN_CASE_CHAINS, CITIZEN_E_APPOINTMENT_SLOTS, CITIZEN_STAMP_META, CITIZEN_TROPHIES, CITIZEN_WAIT_EVENTS, CITIZEN_WALKIN_PRESETS, TOTAL_CITIZEN_STAMPS } from './data/citizenMode';
import { ACHIEVEMENTS, BGM_URL, COMPLAINT_QUOTES, COSTS, DAILY_EVENTS, IMPATIENT_QUOTES, JUST_ASKING_QUOTES, MAX_DESKS, PARTY_BGM_URL, TRAFFIC_WAVES, WAITING_ROOM_UPGRADES } from './data/gameplay';
import { createLoadingSessionConfig } from './data/loadingPosters';
import { CAREER_FINALE_CONFIG, REAL_OFFICES } from './data/offices';
import { isIndie2GoHost, PORTAL_BEGINNER_ARTICLE, PORTAL_CODEX_ARTICLE, PORTAL_ICON_GUIDE_ARTICLE, PORTAL_NEWS } from './data/portal';
import { createInitialPmLiveState, pickPmLiveScenario, PM_LIVE_REACTIONS } from './data/pmLive';
import { computeStoryBonuses, detectLegacyCompletedChapters, getRecommendedChapter, isStoryChapterUnlocked, STORY_CHAPTER_BY_ID, STORY_CHAPTER_BY_MODE, STORY_CHAPTER_ORDER } from './data/storyCampaign';
import { getTutorialStepIndex, TUTORIAL_STEPS } from './data/tutorial';
import { playAchievementFanfare, playClosingBell, playCoffeeSteam, playDingDong, playKeyClick, playPurchaseChime, playServerAlarm, playServerOk, playStampThud, playStoryIntroCue, playWalkoutSad, startCeremonyAnthem } from './engine/audio';
import { buildSinglePageJpegPdfBytes, renderCareerDiplomaToCanvas, renderDiplomaToCanvas } from './engine/diplomaExport';
import { adaptClerkShiftToHours, buildClerkEvaluation, buildClerkTask, enqueueCustomer, formatTime, generateBookingPin, generateClerkProfile, getDailyOverheadCost, getOfficeCareerProfile, getTimeOfDayTrafficProfile, getUncoveredOfficeIntervals, samplePoisson } from './engine/simulation';
import { clearCareerAutosave, clearKauSession, createDefaultCareerDiploma, createDefaultCitizenPassport, createDefaultManagerDiploma, getOfficeRatingsMap, getSavedOfficeReputation, isGenericPlayerName, loadAudioPrefs, loadCareerAutosave, loadCareerDiploma, loadCareerRecords, loadClerkRecord, loadCompletedChallenges, loadKauSession, loadLoadingPrefs, loadMoraleMinigameCount, loadPlayerName, loadStoryProgress, mergeCareerRecords, mergeClerkRecord, mergeCompletedChallenges, mergeOfficeRatings, mergeStoryProgress, resetStoryProgress, saveAudioPrefs, saveCampaignScoreRecord, saveCareerAutosave, saveCareerDiploma, saveClerkRecord, saveCompletedChallenge, saveKauSession, saveLoadingPrefs, saveMoraleMinigameCount, saveOfficeReputation, savePlayerName, saveStoryProgress, saveWeeklyScoreRecord } from './engine/storage';
import { buildStoryCardSvgString, isStoryMilestoneDay, renderStoryCardToCanvas } from './engine/storyCard';
import { KauDapLoginView } from './views/KauDapLoginView';
import MenuView from './views/MenuView';
import SetupView from './views/SetupView';
import EndOfDayView from './views/EndOfDayView';
import ClerkEndView from './views/ClerkEndView';
import PlayingView from './views/PlayingView';
import StoryHubView from './views/StoryHubView';

function App() {
  const [gameState, setGameState] = useState('menu'); 
  const [gameMode, setGameMode] = useState('normal'); 
  const [speed, setSpeed] = useState(0); 
  const [initialAudioPrefs] = useState(() => loadAudioPrefs());
  const [audioEnabled, setAudioEnabled] = useState(initialAudioPrefs.audioEnabled);
  const [sfxEnabled, setSfxEnabled] = useState(initialAudioPrefs.sfxEnabled);
  const [musicVolume, setMusicVolume] = useState(initialAudioPrefs.musicVolume);
  const [sfxVolume, setSfxVolume] = useState(initialAudioPrefs.sfxVolume);
  const [audioMixerOpen, setAudioMixerOpen] = useState(false);
  const [mobileMenuAudioOpen, setMobileMenuAudioOpen] = useState(false);
  const [initialLoadingPrefs] = useState(() => loadLoadingPrefs());
  const [loadingSecretUnlocked, setLoadingSecretUnlocked] = useState(initialLoadingPrefs.secretUnlocked);
  const [loadingScreensDisabled, setLoadingScreensDisabled] = useState(initialLoadingPrefs.disabled);
  const [playerName, setPlayerName] = useState(() => loadPlayerName());
  const [deskFeedbackMap, setDeskFeedbackMap] = useState({});
  const [dayTransition, setDayTransition] = useState(null);
  const [modeLoading, setModeLoading] = useState(null);
  const [selectedChallengeId, setSelectedChallengeId] = useState(CHALLENGE_SCENARIOS[0].id);
  const [completedChallenges, setCompletedChallenges] = useState(() => loadCompletedChallenges());
  const [a11yMode, setA11yMode] = useState(false);
  const [activeTab, setActiveTab] = useState('desks'); 

  // Főmenü állapotok
  const [selectedPortalCat, setSelectedPortalCat] = useState('ALL');
  const [portalSearch, setPortalSearch] = useState('');
  const [selectedNewsArticle, setSelectedNewsArticle] = useState(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [kauSession, setKauSession] = useState(() => loadKauSession());
  const isKauAuthenticated = Boolean(kauSession && kauSession.authenticated);
  const lastAuthMethod = kauSession?.method || 'dap';
  const [englishModalOpen, setEnglishModalOpen] = useState(false);
  const [easterEggLang, setEasterEggLang] = useState('EN');

  // Kormányablak választó szűrők
  const [officeRegionFilter, setOfficeRegionFilter] = useState('ALL');
  const [officeSearch, setOfficeSearch] = useState('');

  // Sandbox vezérlők
  const [sandboxWaveOverride, setSandboxWaveOverride] = useState('AUTO');
  const [sandboxSpawnMultiplier, setSandboxSpawnMultiplier] = useState(1.0);

  // UI ablakok és panelek
  const [tutorialStep, setTutorialStep] = useState(0);
  const [tutorialCollapsed, setTutorialCollapsed] = useState(false);
  const [tutorialBriefingOpen, setTutorialBriefingOpen] = useState(false);
  const [tutorialInactivityReminderOpen, setTutorialInactivityReminderOpen] = useState(false);
  const [tutorialReminderFocusNonce, setTutorialReminderFocusNonce] = useState(0);
  const [eodNoticesCollapsed, setEodNoticesCollapsed] = useState(false);
  const [szechenyiDismissed, setSzechenyiDismissed] = useState(false);
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);
  const [mobileGreyMenuOpen, setMobileGreyMenuOpen] = useState(false);
  const [gameMenuOpen, setGameMenuOpen] = useState(false);
  const [inGameGuideOpen, setInGameGuideOpen] = useState(false);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [officeProfileOpen, setOfficeProfileOpen] = useState(false);
  const [officeProfileTab, setOfficeProfileTab] = useState('overview');
  const [diplomaModalOpen, setDiplomaModalOpen] = useState(false);
  const [careerFinaleModalOpen, setCareerFinaleModalOpen] = useState(false);
  const [careerFinaleInitialAct, setCareerFinaleInitialAct] = useState('ceremony');
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [careerAutosave, setCareerAutosave] = useState(() => loadCareerAutosave());
  const [clerkRecord, setClerkRecord] = useState(() => loadClerkRecord());
  const [clerkActionLock, setClerkActionLock] = useState(false);
  const [citizenWaitEvent, setCitizenWaitEvent] = useState(null);
  const [ratingTerminalData, setRatingTerminalData] = useState(null);
  const [storyCardModalData, setStoryCardModalData] = useState(null);
  const [kioskInitialView, setKioskInitialView] = useState('home');
  const [dailyEventBannerDismissed, setDailyEventBannerDismissed] = useState(false);
  const [pmLivePrompt, setPmLivePrompt] = useState(null);
  const [pmLiveGameOver, setPmLiveGameOver] = useState(null);
  const [activeDilemmaModal, setActiveDilemmaModal] = useState(null);
  const [activeStaffEventModal, setActiveStaffEventModal] = useState(null);
  const [bonusTaskOfferModal, setBonusTaskOfferModal] = useState(null);
  const [weeklyEvalModal, setWeeklyEvalModal] = useState(null);
  const [careerRecords, setCareerRecords] = useState(() => loadCareerRecords());
  const pendingMorningOfferRef = useRef(null);
  const dilemmaPrevSpeedRef = useRef(60);
  const staffEventPrevSpeedRef = useRef(60);
  const [activeMoraleEvent, setActiveMoraleEvent] = useState(null);
  const [moraleMinigamesPlayed, setMoraleMinigamesPlayed] = useState(() => loadMoraleMinigameCount());
  const [achievementToastQueue, setAchievementToastQueue] = useState([]);
  const topAchievementToastKey = achievementToastQueue[0]?.key || null;
  useEffect(() => {
    if (!topAchievementToastKey) return;
    const timer = setTimeout(() => {
      setAchievementToastQueue(prev => prev.slice(1));
    }, 6500);
    return () => clearTimeout(timer);
  }, [topAchievementToastKey]);
  const [unlockedAchievements, setUnlockedAchievements] = useState(() => {
    try {
      const saved = localStorage.getItem('kormanyablak_achievements_v1');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  });
  const [managerDiploma, setManagerDiploma] = useState(() => {
    try {
      const saved = localStorage.getItem('kormanyablak_diploma_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (err) {}
    return null;
  });
  const [careerDiploma, setCareerDiploma] = useState(() => loadCareerDiploma());
  const [citizenPassport, setCitizenPassport] = useState(() => {
    try {
      const saved = localStorage.getItem('kormanyablak_citizen_passport_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return {
            ...createDefaultCitizenPassport(),
            ...parsed,
            stamps: parsed.stamps || {},
            trophies: Array.isArray(parsed.trophies) ? parsed.trophies : []
          };
        }
      }
    } catch (err) {}
    return createDefaultCitizenPassport();
  });
  const [storyProgress, setStoryProgress] = useState(() => loadStoryProgress());
  const storyProgressRef = useRef(storyProgress);
  storyProgressRef.current = storyProgress;
  const [storySessionActive, setStorySessionActive] = useState(false);
  const storySessionActiveRef = useRef(false);
  storySessionActiveRef.current = storySessionActive;
  const [activeStoryChapterId, setActiveStoryChapterId] = useState(null);
  const [storyIntroModal, setStoryIntroModal] = useState(null);
  const [storyTransitionChapterId, setStoryTransitionChapterId] = useState(null);
  const lastCompletedChallengeRef = useRef(null);

  const commitStoryProgress = useCallback((updater) => {
    const prev = storyProgressRef.current || loadStoryProgress();
    const nextRaw = typeof updater === 'function' ? updater(prev) : updater;
    const saved = saveStoryProgress(nextRaw);
    storyProgressRef.current = saved;
    setStoryProgress(saved);
    return saved;
  }, []);

  const openStoryChapterTransition = useCallback((chapterId) => {
    const ch = STORY_CHAPTER_BY_ID[chapterId];
    if (!ch) return;
    const prev = storyProgressRef.current || loadStoryProgress();
    const shownSet = new Set(prev.shownTransitions || []);
    if (!shownSet.has(chapterId)) {
      shownSet.add(chapterId);
      commitStoryProgress({
        ...prev,
        shownTransitions: [...shownSet]
      });
    }
    setStoryTransitionChapterId(null);
    setStoryIntroModal({
      variant: ch.cutsceneVariant || 'opening',
      nextTransitionChapterId: chapterId,
      autoAdvanceOnEnd: true
    });
  }, [commitStoryProgress]);

  const markStoryChapterCompleted = useCallback((chapterId, opts = {}) => {
    if (!chapterId || !STORY_CHAPTER_ORDER.includes(chapterId)) return;
    const { showTransition = true } = opts;
    const prev = storyProgressRef.current || loadStoryProgress();
    const completedSet = new Set(prev.completedChapters || []);
    const alreadyDone = completedSet.has(chapterId);
    completedSet.add(chapterId);
    const nextCompleted = STORY_CHAPTER_ORDER.filter((id) => completedSet.has(id));
    const shownSet = new Set(prev.shownTransitions || []);
    const shouldOpen = showTransition && !shownSet.has(chapterId);
    if (shouldOpen) shownSet.add(chapterId);

    if (!alreadyDone || shouldOpen) {
      commitStoryProgress({
        ...prev,
        completedChapters: nextCompleted,
        shownTransitions: [...shownSet]
      });
    }
    if (shouldOpen) {
      const ch = STORY_CHAPTER_BY_ID[chapterId];
      setStoryTransitionChapterId(null);
      setStoryIntroModal({
        variant: ch?.cutsceneVariant || 'opening',
        nextTransitionChapterId: chapterId,
        autoAdvanceOnEnd: true
      });
    }
  }, [commitStoryProgress]);

  const handleOpenStoryIntro = useCallback((variant = 'opening', opts = {}) => {
    commitStoryProgress((prev) => ({
      ...prev,
      introSeen: variant === 'opening' ? true : prev.introSeen,
      prologueIntroSeen: variant === 'transition_prologue' ? true : prev.prologueIntroSeen
    }));
    setStoryIntroModal({
      variant,
      nextTransitionChapterId: opts.nextTransitionChapterId || null,
      launchAfterChapterId: opts.launchAfterChapterId || null,
      autoAdvanceOnEnd: Boolean(opts.autoAdvanceOnEnd)
    });
  }, [commitStoryProgress]);

  const handleCloseStoryIntro = useCallback(() => {
    setStoryIntroModal(null);
  }, []);

  const handleResetStoryProgress = useCallback(() => {
    const fresh = resetStoryProgress();
    storyProgressRef.current = fresh;
    setStoryProgress(fresh);
    setStoryTransitionChapterId(null);
    setStoryIntroModal(null);
    setStorySessionActive(false);
    setActiveStoryChapterId(null);
    addNotification('A Történet mód előrehaladása nullázva (0/6 fejezet). Az önálló okleveleid és kitüntetéseid megmaradtak!', 'info');
  }, []);

  const [citizenSetupConfig, setCitizenSetupConfig] = useState(() => ({
    mode: 'walkin',
    walkinPreset: '08:05',
    slotIndex: 0,
    bookingKind: 'category',
    bookingCategoryId: 1,
    bookingChainId: 'car_import',
    pin: generateBookingPin()
  }));
  const [activeBooking, setActiveBooking] = useState(null);
  const [activeCitizenChain, setActiveCitizenChain] = useState(null);
  const [systemAlert, setSystemAlert] = useState(null);

  const [myActiveTicket, setMyActiveTicket] = useState(null);

  const [setupConfig, setSetupConfig] = useState({
    openHour: 10,
    closeHour: 14,
    selectedOffice: REAL_OFFICES[0]
  });

  const [simState, setSimState] = useState({
    time: 10 * 3600,
    day: 1,
    money: 0,
    reputation: 82,
    repProgressCounter: 0,
    lastDecreeDay: 0,
    careerFinaleCompleted: false,
    careerEndlessMode: false,
    desks: [],
    queue: [],
    guards: 0,
    itAdmins: 0,
    waitingRoomUpgrades: [],
    serverStatus: 'online',
    serverFixTimer: 0,
    coffeeBoostLeft: 0,
    autoCoffeeUnlocked: false,
    currentWave: TRAFFIC_WAVES.CALM,
    waveTimer: 900,
    endOfDaySummary: null,
    dailyEvent: null,
    clerkStats: null,
    clerkEvaluation: null,
    lastGrumbleNotifiedAt: 0,
    unlockedCategories: [1],
    revealedCategories: [1],
    autoCoffeeRevealed: false,
    unlockedSpecialDevs: [],
    revealedSpecials: [],
    purchasedDevelopmentsCount: 0,
    consecutiveAppointmentCalls: 0,
    insolvencyDays: 0,
    challengeId: null,
    challengeOutcome: null,
    hitZeroReputationToday: false,
    lastSickLeaveDay: 0,
    pmLive: null,
    calendarForecast: [],
    officePolicies: {},
    activeBonusTask: null,
    lastBonusTaskOutcome: null,
    resolvedDilemmaIds: [],
    lastDilemmaDay: 0,
    nextDilemmaDay: 0,
    dilemmaShownToday: false,
    pendingConsequences: [],
    triggeredConsequencesToday: [],
    pendingStaffEvent: null,
    moraleEventDoneToday: false,
    weeklyStats: { served: 0, left: 0, revenue: 0, netProfit: 0, bonusTasksDone: 0, dilemmasDone: 0, days: [] },
    weeklyHistory: [],
    lastWeeklyEval: null,
    hadBrokenDeskToday: false,
    stats: {
      dailyServed: 0,
      dailyIncome: 0,
      dailyProblems: 0,
      dailyWalkouts: 0,
      dailyAppointments: 0,
      dailySpecialCompleted: 0,
      dailyCoffeesBrewed: 0,
      dailySelfServed: 0,
      dailyInfoDeskSaved: 0,
      dailyJustAskingBlocked: 0,
      dailySeniorPraises: 0,
      dailyComplaintPenalties: 0,
      dailyServedBeforeNoon: 0,
      dailyDocAssists: 0,
      totalServed: 0,
      totalIncome: 0,
      totalWalkouts: 0,
      totalProblems: 0,
      totalAppointments: 0,
      totalSpecialCompleted: 0,
      totalCoffeesBrewed: 0,
      totalServerFixes: 0,
      totalSelfServed: 0,
      totalBonusTasksCompleted: 0,
      totalDilemmasResolved: 0,
      bestDayServed: 0,
      peakReputation: 0,
      reputationSum: 0,
      reputationDays: 0
    }
  });

  const [notifications, setNotifications] = useState([]);

  const simStateRef = useRef(simState);
  const myActiveTicketRef = useRef(myActiveTicket);
  const unlockedAchRef = useRef(unlockedAchievements);
  const managerDiplomaRef = useRef(managerDiploma);
  const careerDiplomaRef = useRef(careerDiploma);
  const citizenPassportRef = useRef(citizenPassport);
  const activeBookingRef = useRef(activeBooking);
  const activeCitizenChainRef = useRef(activeCitizenChain);
  const ratingTerminalDataRef = useRef(ratingTerminalData);
  const citizenVisitCanceledRef = useRef(false);
  const sandboxOverrideRef = useRef('AUTO');
  const sandboxMultRef = useRef(1.0);
  const tutorialStepRef = useRef(0);
  const tutorialBriefingShownKeyRef = useRef(null);
  const setupConfigRef = useRef(setupConfig);
  const customerSeqRef = useRef(1);
  const tickEventsRef = useRef([]);
  const audioCtxRef = useRef(null);
  const bgmBufferRef = useRef(null);
  const bgmLoadingRef = useRef(false);
  const bgmSourceRef = useRef(null);
  const bgmGainRef = useRef(null);
  const bgmOffsetRef = useRef(0);
  const bgmStartedAtRef = useRef(0);
  const bgmShouldPlayRef = useRef(false);
  const partyBgmBufferRef = useRef(null);
  const partyBgmLoadingRef = useRef(false);
  const partyBgmSourceRef = useRef(null);
  const partyBgmGainRef = useRef(null);
  const partyBgmShouldPlayRef = useRef(false);
  const ceremonyMusicStopRef = useRef(null);
  const fileInputRef = useRef(null);
  const actionsRef = useRef({});
  const escapeStateRef = useRef({});
  const speedRef = useRef(speed);
  const lastActiveSpeedRef = useRef(60);
  const lastChimeAtRef = useRef(0);
  const gameModeRef = useRef(gameMode);
  const gameStateRef = useRef(gameState);
  const audioEnabledRef = useRef(audioEnabled);
  const sfxEnabledRef = useRef(sfxEnabled);
  const musicVolumeRef = useRef(musicVolume);
  const sfxVolumeRef = useRef(sfxVolume);
  const playerNameRef = useRef(playerName);
  const deskFeedbackTimersRef = useRef({});
  const dayTransitionTimerRef = useRef(null);
  const pendingDayEndFnRef = useRef(null);
  const pendingModeStartRef = useRef(null);
  const recentLoadingPostersRef = useRef([]);
  const modeLoadingRef = useRef(modeLoading);
  const loadingScreensDisabledRef = useRef(loadingScreensDisabled);
  const sfxThrottleRef = useRef({});
  const a11yModeRef = useRef(a11yMode);
  const clerkActionLockRef = useRef(false);
  const clerkLockTimerRef = useRef(null);
  const citizenWaitEventRef = useRef(null);
  const usedCitizenWaitEventsRef = useRef([]);
  const citizenEventNextAtRef = useRef(0);
  const pmLivePromptRef = useRef(pmLivePrompt);
  const pmLiveGameOverRef = useRef(pmLiveGameOver);
  const pmLivePrevSpeedRef = useRef(60);

  simStateRef.current = simState;
  myActiveTicketRef.current = myActiveTicket;
  unlockedAchRef.current = unlockedAchievements;
  managerDiplomaRef.current = managerDiploma;
  careerDiplomaRef.current = careerDiploma;
  citizenPassportRef.current = citizenPassport;
  activeBookingRef.current = activeBooking;
  activeCitizenChainRef.current = activeCitizenChain;
  ratingTerminalDataRef.current = ratingTerminalData;
  sandboxOverrideRef.current = sandboxWaveOverride;
  sandboxMultRef.current = sandboxSpawnMultiplier;
  tutorialStepRef.current = tutorialStep;
  setupConfigRef.current = setupConfig;
  speedRef.current = speed;
  if (speed > 0) lastActiveSpeedRef.current = speed;
  gameModeRef.current = gameMode;
  gameStateRef.current = gameState;
  audioEnabledRef.current = audioEnabled;
  sfxEnabledRef.current = sfxEnabled;
  musicVolumeRef.current = musicVolume;
  sfxVolumeRef.current = sfxVolume;
  playerNameRef.current = playerName;
  a11yModeRef.current = a11yMode;
  pmLivePromptRef.current = pmLivePrompt;
  pmLiveGameOverRef.current = pmLiveGameOver;
  modeLoadingRef.current = modeLoading;
  loadingScreensDisabledRef.current = loadingScreensDisabled;
  const effectiveLoadingSecretUnlocked = loadingSecretUnlocked || unlockedAchievements.includes('loading_secret_finder');
  escapeStateRef.current = {
    gameState,
    gameMode,
    speed,
    myActiveTicket,
    systemAlert,
    storyCardModalData,
    tutorialBriefingOpen,
    tutorialInactivityReminderOpen,
    ratingTerminalData,
    careerFinaleModalOpen,
    diplomaModalOpen,
    officeProfileOpen,
    privacyModalOpen,
    selectedNewsArticle,
    loginModalOpen,
    englishModalOpen,
    exitModalOpen,
    ticketModalOpen,
    gameMenuOpen,
    mobileGreyMenuOpen,
    audioMixerOpen,
    dayTransition,
    modeLoading,
    pmLivePrompt,
    pmLiveGameOver,
    storyIntroModal,
    storyTransitionChapterId,
    activeDilemmaModal,
    activeStaffEventModal,
    activeMoraleEvent,
    bonusTaskOfferModal,
    weeklyEvalModal
  };

  useEffect(() => {
    saveAudioPrefs({ audioEnabled, sfxEnabled, musicVolume, sfxVolume });
  }, [audioEnabled, sfxEnabled, musicVolume, sfxVolume]);

  useEffect(() => {
    saveLoadingPrefs({ secretUnlocked: effectiveLoadingSecretUnlocked, disabled: loadingScreensDisabled });
  }, [effectiveLoadingSecretUnlocked, loadingScreensDisabled]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('indie2go-embed', isIndie2GoHost());
    try {
      const savedHints = localStorage.getItem('ka_szim_shortcut_hints_v1') === '1';
      document.documentElement.classList.toggle('show-desktop-shortcuts', savedHints);
    } catch {}
    return () => {
      document.documentElement.classList.remove('indie2go-embed');
    };
  }, []);

  useEffect(() => {
    if (!mobileGreyMenuOpen) setMobileMenuAudioOpen(false);
  }, [mobileGreyMenuOpen]);

  useEffect(() => {
    if (bgmGainRef.current && audioCtxRef.current) {
      const targetGain = (Math.max(0, Math.min(100, musicVolume)) / 100) * 0.12;
      try {
        bgmGainRef.current.gain.setValueAtTime(targetGain, audioCtxRef.current.currentTime || 0);
      } catch (err) {
        bgmGainRef.current.gain.value = targetGain;
      }
    }
    if (partyBgmGainRef.current && audioCtxRef.current) {
      const partyGain = (Math.max(0, Math.min(100, musicVolume)) / 100) * 0.16;
      try {
        partyBgmGainRef.current.gain.setValueAtTime(partyGain, audioCtxRef.current.currentTime || 0);
      } catch (err) {
        partyBgmGainRef.current.gain.value = partyGain;
      }
    }
  }, [musicVolume]);

  useEffect(() => () => {
    Object.values(deskFeedbackTimersRef.current || {}).forEach((t) => clearTimeout(t));
    deskFeedbackTimersRef.current = {};
    if (dayTransitionTimerRef.current) clearTimeout(dayTransitionTimerRef.current);
  }, []);

  const clearAllDeskFeedback = useCallback(() => {
    Object.values(deskFeedbackTimersRef.current || {}).forEach((t) => clearTimeout(t));
    deskFeedbackTimersRef.current = {};
    setDeskFeedbackMap({});
  }, []);

  const pushDeskFeedback = useCallback((deskId, payload) => {
    if (!deskId || !payload) return;
    if (deskFeedbackTimersRef.current[deskId]) {
      clearTimeout(deskFeedbackTimersRef.current[deskId]);
    }
    const entry = { id: `${deskId}-${Date.now()}-${Math.random()}`, ...payload };
    setDeskFeedbackMap((prev) => ({ ...prev, [deskId]: entry }));
    deskFeedbackTimersRef.current[deskId] = setTimeout(() => {
      delete deskFeedbackTimersRef.current[deskId];
      setDeskFeedbackMap((prev) => {
        if (!prev[deskId] || prev[deskId].id !== entry.id) return prev;
        const next = { ...prev };
        delete next[deskId];
        return next;
      });
    }, 1250);
  }, []);

  const cancelDayTransition = useCallback(() => {
    if (dayTransitionTimerRef.current) {
      clearTimeout(dayTransitionTimerRef.current);
      dayTransitionTimerRef.current = null;
    }
    pendingDayEndFnRef.current = null;
    setDayTransition(null);
  }, []);

  const dismissDayTransition = useCallback(() => {
    if (dayTransitionTimerRef.current) {
      clearTimeout(dayTransitionTimerRef.current);
      dayTransitionTimerRef.current = null;
    }
    const pendingFn = pendingDayEndFnRef.current;
    pendingDayEndFnRef.current = null;
    const queuedOffer = pendingMorningOfferRef.current;
    pendingMorningOfferRef.current = null;
    setDayTransition(null);
    if (typeof pendingFn === 'function') {
      pendingFn();
    } else if (queuedOffer) {
      setSpeed(0);
      setBonusTaskOfferModal(queuedOffer);
    }
  }, []);

  const triggerOpeningTransition = useCallback((payload) => {
    if (dayTransitionTimerRef.current) {
      clearTimeout(dayTransitionTimerRef.current);
      dayTransitionTimerRef.current = null;
    }
    pendingDayEndFnRef.current = null;
    setDayTransition({ type: 'opening', ...payload });
  }, []);

  const triggerClosingTransition = useCallback((payload, onComplete, durationMs = 4500) => {
    if (dayTransitionTimerRef.current) {
      clearTimeout(dayTransitionTimerRef.current);
      dayTransitionTimerRef.current = null;
    }
    pendingDayEndFnRef.current = typeof onComplete === 'function' ? onComplete : null;
    setDayTransition({ type: 'closing', durationMs, ...payload });
    dayTransitionTimerRef.current = setTimeout(() => {
      dayTransitionTimerRef.current = null;
      const fn = pendingDayEndFnRef.current;
      pendingDayEndFnRef.current = null;
      setDayTransition(null);
      if (typeof fn === 'function') fn();
    }, durationMs);
  }, []);

  const handleMusicVolumeChange = useCallback((val) => {
    const num = Math.max(0, Math.min(100, Math.round(Number(val) || 0)));
    setMusicVolume(num);
    if (num > 0 && !audioEnabledRef.current) {
      setAudioEnabled(true);
      initAudio();
    }
  }, []);

  const handleSfxVolumeChange = useCallback((val) => {
    const num = Math.max(0, Math.min(100, Math.round(Number(val) || 0)));
    setSfxVolume(num);
    if (num > 0 && !sfxEnabledRef.current) {
      sfxEnabledRef.current = true;
      setSfxEnabled(true);
    }
  }, []);

  const computeTutorialEodStep = (st) => {
    if ((st.unlockedCategories || [1]).length < 2) return getTutorialStepIndex('eod_unlock_cat');
    if ((st.waitingRoomUpgrades || []).length < 1) return getTutorialStepIndex('eod_waiting_room');
    if (!st.desks.some(d => (d.level || 1) >= 2)) return getTutorialStepIndex('eod_upgrade_desk');
    if ((st.guards || 0) + (st.itAdmins || 0) < 1) return getTutorialStepIndex('eod_hire_support');
    return getTutorialStepIndex('eod_start_day2');
  };

  const scrollToTutorialAnchor = (elementId) => {
    if (!elementId) return;
    const el = document.getElementById(elementId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const openTutorialBriefing = () => setTutorialBriefingOpen(true);

  const closeTutorialBriefing = () => {
    setTutorialBriefingOpen(false);
    const step = TUTORIAL_STEPS[tutorialStepRef.current];
    if (!step) return;
    if (step.scrollTarget) {
      setTimeout(() => scrollToTutorialAnchor(step.scrollTarget), 80);
    }
    if (step.id === 'missing_doc') {
      setActiveTab('desks');
      setTimeout(() => {
        const el = document.querySelector('.tutorial-missing-doc-box');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
    }
    if (step.id === 'just_asking') {
      setActiveTab('desks');
      setTimeout(() => {
        const el = document.querySelector('.tutorial-interruption-box');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
    }
    if (step.id === 'server_outage') {
      if (simStateRef.current.serverStatus === 'online') {
        setSimState(prev => prev.serverStatus === 'online'
          ? { ...prev, serverStatus: 'offline', serverFixTimer: 9999 }
          : prev
        );
        addNotification('KEK KH Központi Szerver leállt! Kattintson a felső piros „Szerver hiba!” gombra!', 'error');
      }
      if (speedRef.current === 0) setSpeed(15);
    }
  };

  useEffect(() => {
    if (gameMode !== 'tutorial') return;
    const allowedState = gameState === 'setup' || gameState === 'playing' || (gameState === 'endOfDay' && simState.day === 1);
    if (!allowedState) return;
    const step = TUTORIAL_STEPS[tutorialStep];
    if (!step || !step.showBriefing) return;
    if (step.phase !== gameState) return;
    if (step.phase !== 'setup' && step.day && step.day !== simState.day) return;
    if (gameMenuOpen || inGameGuideOpen || diplomaModalOpen || officeProfileOpen || exitModalOpen || privacyModalOpen || systemAlert) return;
    const key = `${step.phase}:${step.phase === 'setup' ? 0 : simState.day}:${step.id}`;
    if (tutorialBriefingShownKeyRef.current !== key) {
      tutorialBriefingShownKeyRef.current = key;
      setTutorialBriefingOpen(true);
    }
  }, [gameMode, gameState, simState.day, tutorialStep, gameMenuOpen, inGameGuideOpen, diplomaModalOpen, officeProfileOpen, exitModalOpen, privacyModalOpen, systemAlert]);

  useEffect(() => {
    setTutorialCollapsed(false);
    setTutorialInactivityReminderOpen(false);
  }, [tutorialStep, gameMode, gameState]);

  useEffect(() => {
    const isTutorialAllowedState =
      gameMode === 'tutorial' &&
      (gameState === 'setup' || gameState === 'playing' || (gameState === 'endOfDay' && simState.day === 1));
    const step = isTutorialAllowedState ? TUTORIAL_STEPS[tutorialStep] : null;
    const isMatchingStep = Boolean(
      step &&
      step.phase === gameState &&
      (step.phase === 'setup' || !step.day || step.day === simState.day)
    );
    const isWaitingForAction = Boolean(
      isMatchingStep &&
      (step.id === 'day1_wrapping_up' || step.id === 'day2_wrapping_up'
        ? speed !== 60
        : step.id === 'server_outage'
        ? simState.serverStatus === 'offline'
        : true)
    );
    const hasBlockingOverlay = Boolean(
      tutorialBriefingOpen || tutorialInactivityReminderOpen || modeLoading || dayTransition ||
      gameMenuOpen || inGameGuideOpen || diplomaModalOpen || officeProfileOpen ||
      exitModalOpen || privacyModalOpen || systemAlert || englishModalOpen ||
      selectedNewsArticle || mobileGreyMenuOpen
    );

    if (!isWaitingForAction || hasBlockingOverlay) return;

    const delayMs =
      typeof window !== 'undefined' && Number(window.__TUTORIAL_INACTIVITY_MS__) > 0
        ? Number(window.__TUTORIAL_INACTIVITY_MS__)
        : 15000;

    let timerId = null;
    const scheduleTimer = () => {
      if (timerId !== null) clearTimeout(timerId);
      timerId = setTimeout(() => {
        timerId = null;
        if (step.id === 'missing_doc' || step.id === 'just_asking') {
          setActiveTab('desks');
        }
        if (gameState === 'endOfDay') {
          setTutorialReminderFocusNonce((n) => n + 1);
        }
        setTutorialInactivityReminderOpen(true);
      }, delayMs);
    };

    const onActivity = () => {
      scheduleTimer();
    };

    scheduleTimer();
    window.addEventListener('pointerdown', onActivity, { passive: true });
    window.addEventListener('keydown', onActivity, { passive: true });
    window.addEventListener('touchstart', onActivity, { passive: true });
    window.addEventListener('wheel', onActivity, { passive: true });

    return () => {
      if (timerId !== null) clearTimeout(timerId);
      window.removeEventListener('pointerdown', onActivity);
      window.removeEventListener('keydown', onActivity);
      window.removeEventListener('touchstart', onActivity);
      window.removeEventListener('wheel', onActivity);
    };
  }, [
    gameMode,
    gameState,
    simState.day,
    simState.serverStatus,
    tutorialStep,
    speed,
    tutorialBriefingOpen,
    tutorialInactivityReminderOpen,
    modeLoading,
    dayTransition,
    gameMenuOpen,
    inGameGuideOpen,
    diplomaModalOpen,
    officeProfileOpen,
    exitModalOpen,
    privacyModalOpen,
    systemAlert,
    englishModalOpen,
    selectedNewsArticle,
    mobileGreyMenuOpen
  ]);

  useEffect(() => {
    if (gameMode === 'tutorial' && gameState === 'endOfDay' && simState.day === 1) {
      const nextStep = computeTutorialEodStep(simState);
      if (tutorialStep !== nextStep) setTutorialStep(nextStep);
    }
  }, [gameMode, gameState, simState.day, simState.unlockedCategories, simState.waitingRoomUpgrades, simState.desks, simState.guards, simState.itAdmins, tutorialStep]);

  useEffect(() => {
    if (gameMode !== 'tutorial' || gameState !== 'playing') return;
    const currentId = TUTORIAL_STEPS[tutorialStep]?.id;
    if (currentId === 'pause_sim' && speed === 0 && !tutorialBriefingOpen && !gameMenuOpen) {
      const resumeIdx = getTutorialStepIndex('resume_sim');
      if (resumeIdx >= 0) setTutorialStep(resumeIdx);
    } else if (currentId === 'missing_doc' && !simState.desks.some(d => d.activeCustomer?.docPending)) {
      setSimState(prev => {
        if (prev.desks.some(d => d.activeCustomer?.docPending)) return prev;
        const desks = prev.desks.map(d => ({ ...d }));
        const targetDesk = desks.find(d => d.activeCustomer && !d.activeCustomer.docPending);
        if (targetDesk) {
          targetDesk.activeCustomer = { ...targetDesk.activeCustomer, hasMissingDoc: true, docPending: true, docTriggered: true };
        } else if (desks[0]) {
          const docCust = generateCustomer({ forceMissingDoc: true, currentDay: prev.day, unlockedCategories: prev.unlockedCategories });
          desks[0].activeCustomer = { ...docCust, hasMissingDoc: true, docPending: true, docTriggered: true, calledAt: prev.time };
        }
        return { ...prev, desks };
      });
    } else if (currentId === 'just_asking' && !simState.desks.some(d => Boolean(d.interruption))) {
      setSimState(prev => {
        if (prev.desks.some(d => Boolean(d.interruption))) return prev;
        const desks = prev.desks.map(d => ({ ...d }));
        const targetDesk = desks.find(d => d.clerk && !d.activeCustomer?.docPending) || desks[0];
        if (!targetDesk) return prev;
        const dur = 360;
        targetDesk.interruption = {
          remainingSec: dur,
          totalSec: dur,
          quote: JUST_ASKING_QUOTES[0]
        };
        return { ...prev, desks };
      });
    }
  }, [gameMode, gameState, tutorialStep, speed, simState.desks, tutorialBriefingOpen, gameMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const st = escapeStateRef.current;
      const targetTag = (e.target?.tagName || '').toLowerCase();
      const isTyping = targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select' || Boolean(e.target?.isContentEditable);
      const hasOpenModal = Boolean(
        st.systemAlert || st.englishModalOpen || st.storyCardModalData || st.tutorialBriefingOpen ||
        st.tutorialInactivityReminderOpen ||
        st.ratingTerminalData || st.privacyModalOpen || st.careerFinaleModalOpen ||
        st.diplomaModalOpen || st.officeProfileOpen || st.selectedNewsArticle || st.loginModalOpen ||
        st.exitModalOpen || st.ticketModalOpen || st.gameMenuOpen || st.mobileGreyMenuOpen ||
        st.dayTransition || st.modeLoading || st.pmLivePrompt || st.pmLiveGameOver ||
        st.activeDilemmaModal || st.activeStaffEventModal || st.activeMoraleEvent || st.bonusTaskOfferModal || st.weeklyEvalModal
      );

      if (st.modeLoading) {
        return;
      }

      if (st.dayTransition) {
        const isModifierOnly = e.key === 'Shift' || e.key === 'Control' || e.key === 'Alt' || e.key === 'Meta';
        if (!isModifierOnly && !e.repeat) {
          e.preventDefault();
          actionsRef.current.dismissDayTransition?.();
        }
        return;
      }

      if (st.ratingTerminalData && !isTyping && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (!st.ratingTerminalData.submitted && ['1', '2', '3', '4', '5'].includes(e.key)) {
          e.preventDefault();
          const ratingKind = (e.key === '1' || e.key === '2') ? 'sad' : (e.key === '3' ? 'neutral' : 'happy');
          actionsRef.current.submitOfficeRating?.(ratingKind);
          return;
        }
        if (st.ratingTerminalData.submitted && (e.key === 'Enter' || e.key === ' ' || e.code === 'Space') && !e.repeat) {
          e.preventDefault();
          actionsRef.current.citizenRatingNextOrClose?.();
          return;
        }
      }

      if (!isTyping && !e.ctrlKey && !e.metaKey && !e.altKey && st.gameState === 'playing' && !hasOpenModal) {
        const lowerKey = (e.key || '').toLowerCase();
        const isClerkDocModalOpen = Boolean(document.querySelector('[data-clerk-doc-modal="true"]'));
        const isClerkChoiceActive = st.gameMode === 'clerk' && (
          isClerkDocModalOpen ||
          Boolean(document.querySelector('[data-clerk-filing-active="true"]')) ||
          Boolean(document.querySelector('[data-clerk-reject-open="true"]'))
        );

        if (lowerKey === 'm' && !e.repeat && !isClerkDocModalOpen) {
          e.preventDefault();
          actionsRef.current.toggleMuteShortcut?.();
          return;
        }

        if (e.key === '1' || e.key === '2' || e.key === '3') {
          if (isClerkChoiceActive) {
            e.preventDefault();
            window.dispatchEvent(new CustomEvent('kormanyablak-clerk-shortcut', { detail: { key: e.key, code: e.code } }));
            return;
          }
          const nextSpeed = e.key === '1'
            ? 0
            : e.key === '2'
            ? (st.gameMode === 'clerk' ? 1 : 15)
            : (st.gameMode === 'clerk' ? 2 : 60);
          e.preventDefault();
          actionsRef.current.handleSetSpeed?.(nextSpeed);
          return;
        }

        if (st.gameMode === 'clerk') {
          if (isClerkDocModalOpen && lowerKey !== 'i' && e.key !== 'Escape') {
            return;
          }
          if (
            !e.repeat &&
            (e.key === ' ' || e.code === 'Space' || e.key === 'Enter' || ['i', 'a', 's', 'd', 'q', 'w', 'e', 'k'].includes(lowerKey))
          ) {
            e.preventDefault();
            if (lowerKey === 'k') {
              actionsRef.current.handleClerkDrinkCoffee?.();
            } else {
              window.dispatchEvent(new CustomEvent('kormanyablak-clerk-shortcut', { detail: { key: lowerKey === ' ' ? 'space' : lowerKey, code: e.code } }));
            }
            return;
          }
        } else if (st.gameMode === 'customer') {
          if (!e.repeat && (e.key === ' ' || e.code === 'Space' || e.key === 'Enter')) {
            if (!st.myActiveTicket || st.myActiveTicket.status === 'finished') {
              e.preventDefault();
              actionsRef.current.openKioskShortcut?.();
              return;
            }
          }
        } else {
          if (!e.repeat && (e.key === ' ' || e.code === 'Space')) {
            e.preventDefault();
            const resumeSpd = lastActiveSpeedRef.current > 0 ? lastActiveSpeedRef.current : (st.gameMode === 'tutorial' ? 15 : 60);
            actionsRef.current.handleSetSpeed?.(st.speed === 0 ? resumeSpd : 0);
            return;
          }
          if (!e.repeat && lowerKey === 'k') {
            e.preventDefault();
            actionsRef.current.handleCoffeeBoost?.();
            return;
          }
          if (!e.repeat && lowerKey === 'r') {
            e.preventDefault();
            actionsRef.current.handleManualServerReboot?.();
            return;
          }
          if (!e.repeat && lowerKey === 'j' && st.gameMode !== 'normal') {
            e.preventDefault();
            actionsRef.current.handleRepairDamagedDesksShortcut?.();
            return;
          }
        }
      }

      if (e.key !== 'Escape') return;
      if (document.querySelector('[data-clerk-doc-modal="true"]')) return;
      if (st.pmLivePrompt || st.pmLiveGameOver) return;
      if (st.storyIntroModal) { actionsRef.current.handleStoryIntroAdvance?.(); return; }
      if (st.storyTransitionChapterId) { setStoryTransitionChapterId(null); return; }
      if (st.audioMixerOpen) { setAudioMixerOpen(false); return; }
      if (st.systemAlert) {
        const cancelCb = st.systemAlert.onCancel;
        const confirmCb = st.systemAlert.cancelLabel ? null : st.systemAlert.onConfirm;
        setSystemAlert(null);
        if (typeof cancelCb === 'function') cancelCb();
        else if (typeof confirmCb === 'function') confirmCb();
        return;
      }
      if (st.englishModalOpen) { setEnglishModalOpen(false); return; }
      if (st.storyCardModalData) { setStoryCardModalData(null); return; }
      if (st.tutorialInactivityReminderOpen) { setTutorialInactivityReminderOpen(false); return; }
      if (st.tutorialBriefingOpen) { actionsRef.current.closeTutorialBriefing?.(); return; }
      if (st.ratingTerminalData) { setRatingTerminalData(null); setSpeed(60); return; }
      if (st.privacyModalOpen) { setPrivacyModalOpen(false); return; }
      if (st.careerFinaleModalOpen) { setCareerFinaleModalOpen(false); return; }
      if (st.diplomaModalOpen) { setDiplomaModalOpen(false); return; }
      if (st.officeProfileOpen) { setOfficeProfileOpen(false); return; }
      if (st.selectedNewsArticle) { setSelectedNewsArticle(null); return; }
      if (st.loginModalOpen) { setLoginModalOpen(false); return; }
      if (st.exitModalOpen) { setExitModalOpen(false); return; }
      if (st.ticketModalOpen) { setTicketModalOpen(false); return; }
      if (st.gameMenuOpen) { setGameMenuOpen(false); setInGameGuideOpen(false); return; }
      if (st.mobileGreyMenuOpen) { setMobileGreyMenuOpen(false); return; }
      if (st.gameState === 'kauLogin') { setGameState('menu'); return; }
      if ((st.gameState === 'endOfDay' || st.gameState === 'clerkEnd') && !isTyping) {
        e.preventDefault();
        setMobileGreyMenuOpen(true);
        return;
      }
      if (st.gameState === 'playing' && !isTyping) {
        e.preventDefault();
        actionsRef.current.handleOpenGameMenu?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (clerkLockTimerRef.current) clearTimeout(clerkLockTimerRef.current);
    };
  }, []);

  const closeDiplomaModalCb = useCallback(() => actionsRef.current.setDiplomaModalOpen?.(false), []);
  const changeDiplomaHolderNameCb = useCallback((val) => actionsRef.current.updateDiplomaHolderName?.(val), []);
  const downloadDiplomaPngCb = useCallback(() => actionsRef.current.handleDownloadDiplomaPng?.(), []);
  const downloadDiplomaPdfCb = useCallback(() => actionsRef.current.handleDownloadDiplomaPdf?.(), []);
  const openAchievementsFromDiplomaCb = useCallback(() => {
    actionsRef.current.setDiplomaModalOpen?.(false);
    actionsRef.current.openOfficeProfile?.('achievements');
  }, []);
  const changeCareerDiplomaHolderNameCb = useCallback((val) => actionsRef.current.updateCareerDiplomaHolderName?.(val), []);
  const downloadCareerDiplomaPngCb = useCallback(() => actionsRef.current.handleDownloadCareerDiplomaPng?.(), []);
  const downloadCareerDiplomaPdfCb = useCallback(() => actionsRef.current.handleDownloadCareerDiplomaPdf?.(), []);
  const replayCeremonyFanfareCb = useCallback(() => actionsRef.current.replayCeremonyFanfare?.(), []);
  const closeCareerFinaleModalCb = useCallback(() => actionsRef.current.closeCareerFinaleModal?.(), []);
  const openPrivacyModalCb = useCallback(() => actionsRef.current.setPrivacyModalOpen?.(true), []);
  const closePrivacyModalCb = useCallback(() => actionsRef.current.setPrivacyModalOpen?.(false), []);
  const acknowledgePrivacyCb = useCallback(() => actionsRef.current.acknowledgePrivacyPolicy?.(), []);
  const changePassportHolderNameCb = useCallback((val) => actionsRef.current.updatePassportHolderName?.(val), []);
  const handleExportFullProfileJsonCb = useCallback(() => actionsRef.current.handleExportFullProfileJson?.(), []);
  const triggerFileLoadDialogCb = useCallback(() => actionsRef.current.triggerFileLoadDialog?.(), []);
  const dismissDayTransitionCb = useCallback(() => actionsRef.current.dismissDayTransition?.(), []);
  const closeRatingTerminalCb = useCallback(() => actionsRef.current.closeRatingTerminal?.(), []);
  const openPrologueTransitionFromRatingCb = useCallback(() => actionsRef.current.openPrologueTransitionFromRating?.(), []);
  const submitOfficeRatingCb = useCallback((type) => actionsRef.current.handleSubmitOfficeRating?.(type), []);
  const openPassportFromRatingCb = useCallback(() => actionsRef.current.openPassportFromRating?.(), []);
  const openNextTicketFromRatingCb = useCallback(() => actionsRef.current.openNextTicketFromRating?.(), []);
  const openCitizenStoryCardCb = useCallback(() => actionsRef.current.openCitizenStoryCard?.(), []);
  const closeStoryCardModalCb = useCallback(() => actionsRef.current.setStoryCardModalData?.(null), []);
  const downloadStoryPngCb = useCallback((payload) => actionsRef.current.handleDownloadStoryPng?.(payload), []);
  const openTutorialBriefingCb = useCallback(() => actionsRef.current.openTutorialBriefing?.(), []);
  const closeTutorialBriefingCb = useCallback(() => actionsRef.current.closeTutorialBriefing?.(), []);
  const confirmExitToMenuCb = useCallback(() => actionsRef.current.confirmExitToMenu?.(), []);
  const closeKioskModalCb = useCallback(() => actionsRef.current.closeKioskModal?.(), []);
  const toggleA11yModeCb = useCallback(() => actionsRef.current.toggleA11yMode?.(), []);
  const addNotificationCb = useCallback((msg, type) => actionsRef.current.addNotification?.(msg, type), []);
  const openLanguageEasterEggCb = useCallback((lang) => actionsRef.current.openLanguageEasterEgg?.(lang), []);
  const drawTicketCb = useCallback((cat, subCase, opts) => actionsRef.current.handleDrawTicket?.(cat, subCase, opts), []);
  const startChainCb = useCallback((chain, hasApp) => actionsRef.current.handleStartChain?.(chain, hasApp), []);
  const continueChainCb = useCallback(() => actionsRef.current.handleContinueChain?.(), []);
  const redeemEAppointmentCb = useCallback((pin) => actionsRef.current.handleRedeemEAppointment?.(pin), []);
  const switchMobileTicketTabCb = useCallback(() => actionsRef.current.switchMobileTicketTab?.(), []);
  const selectOfficeCb = useCallback((office) => actionsRef.current.selectOffice?.(office), []);
  const resolveMissingDocCb = useCallback((deskId, action) => actionsRef.current.handleResolveMissingDoc?.(deskId, action), []);
  const hireClerkCb = useCallback((deskId) => actionsRef.current.hireClerk?.(deskId), []);
  const fireClerkCb = useCallback((deskId) => actionsRef.current.fireClerk?.(deskId), []);
  const repairDeskCb = useCallback((deskId) => actionsRef.current.repairDesk?.(deskId), []);
  const trainClerkSpecialCb = useCallback((deskId, specId) => actionsRef.current.trainClerkSpecial?.(deskId, specId), []);
  const hireSubstituteCb = useCallback((deskId) => actionsRef.current.hireSubstituteClerk?.(deskId), []);
  const dismissInterruptionCb = useCallback((deskId) => actionsRef.current.dismissDeskInterruption?.(deskId), []);
  const playUiClickSoundCb = useCallback(() => actionsRef.current.playUiClickSound?.(), []);
  const cancelKauLoginCb = useCallback(() => actionsRef.current.cancelKauLogin?.(), []);
  const completeKauLoginCb = useCallback((method) => actionsRef.current.completeKauLogin?.(method), []);
  const showKauInfoCb = useCallback((title, msg) => actionsRef.current.showKauInfo?.(title, msg), []);
  const playScanSoundCb = useCallback(() => actionsRef.current.playScanSound?.(), []);

  const customerActiveDesksCount = ticketModalOpen
    ? Math.max(1, simState.desks.filter(d => d.clerk && d.condition > 0).length)
    : 1;

  useEffect(() => {
    if (a11yMode) {
      document.documentElement.classList.add('a11y-mode');
    } else {
      document.documentElement.classList.remove('a11y-mode');
    }
  }, [a11yMode]);

  const clearMediaSession = () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.mediaSession) {
        navigator.mediaSession.metadata = null;
        navigator.mediaSession.playbackState = 'none';
      }
    } catch (err) {}
  };

  const initAudio = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return null;
        audioCtxRef.current = new AudioContext();
      }
      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
    } catch (err) {}
    return audioCtxRef.current;
  };

  const stopOfficeBgm = () => {
    bgmShouldPlayRef.current = false;
    if (bgmSourceRef.current) {
      try {
        const ctx = audioCtxRef.current;
        const dur = bgmBufferRef.current?.duration || 0;
        if (ctx && dur > 0) {
          bgmOffsetRef.current = Math.max(0, ctx.currentTime - bgmStartedAtRef.current) % dur;
        }
        bgmSourceRef.current.stop();
        bgmSourceRef.current.disconnect();
      } catch (err) {}
      bgmSourceRef.current = null;
    }
    clearMediaSession();
  };

  const startBgmSource = () => {
    const ctx = audioCtxRef.current;
    const buffer = bgmBufferRef.current;
    if (!bgmShouldPlayRef.current || !ctx || !buffer || bgmSourceRef.current) return;
    try {
      if (!bgmGainRef.current) {
        const gain = ctx.createGain();
        gain.gain.value = (Math.max(0, Math.min(100, musicVolumeRef.current)) / 100) * 0.12;
        gain.connect(ctx.destination);
        bgmGainRef.current = gain;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      src.connect(bgmGainRef.current);
      const offset = buffer.duration > 0 ? (bgmOffsetRef.current % buffer.duration) : 0;
      src.start(0, offset);
      bgmStartedAtRef.current = ctx.currentTime - offset;
      bgmSourceRef.current = src;
      clearMediaSession();
    } catch (err) {
      bgmSourceRef.current = null;
    }
  };

  const ensureOfficeBgm = () => {
    bgmShouldPlayRef.current = true;
    initAudio();
    clearMediaSession();
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    if (bgmBufferRef.current) {
      startBgmSource();
      return;
    }
    if (bgmLoadingRef.current) return;
    bgmLoadingRef.current = true;
    fetch(BGM_URL)
      .then((res) => {
        if (!res.ok) throw new Error('BGM fetch failed');
        return res.arrayBuffer();
      })
      .then((arr) => {
        const activeCtx = audioCtxRef.current;
        if (!activeCtx) throw new Error('No AudioContext');
        return activeCtx.decodeAudioData(arr);
      })
      .then((decoded) => {
        bgmBufferRef.current = decoded;
        bgmLoadingRef.current = false;
        if (bgmShouldPlayRef.current) {
          startBgmSource();
        }
      })
      .catch(() => {
        bgmLoadingRef.current = false;
      });
  };

  const stopPartyBgm = () => {
    partyBgmShouldPlayRef.current = false;
    if (partyBgmSourceRef.current) {
      try {
        partyBgmSourceRef.current.stop();
        partyBgmSourceRef.current.disconnect();
      } catch (err) {}
      partyBgmSourceRef.current = null;
    }
    clearMediaSession();
  };

  const startPartyBgmSource = () => {
    const ctx = audioCtxRef.current;
    const buffer = partyBgmBufferRef.current;
    if (!partyBgmShouldPlayRef.current || !ctx || !buffer || partyBgmSourceRef.current) return;
    try {
      if (!partyBgmGainRef.current) {
        const gain = ctx.createGain();
        gain.gain.value = (Math.max(0, Math.min(100, musicVolumeRef.current)) / 100) * 0.16;
        gain.connect(ctx.destination);
        partyBgmGainRef.current = gain;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      src.connect(partyBgmGainRef.current);
      src.start(0, 0);
      partyBgmSourceRef.current = src;
      clearMediaSession();
    } catch (err) {
      partyBgmSourceRef.current = null;
    }
  };

  const ensurePartyBgm = () => {
    partyBgmShouldPlayRef.current = true;
    initAudio();
    clearMediaSession();
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    if (partyBgmBufferRef.current) {
      startPartyBgmSource();
      return;
    }
    if (partyBgmLoadingRef.current) return;
    partyBgmLoadingRef.current = true;
    fetch(PARTY_BGM_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Party BGM fetch failed');
        return res.arrayBuffer();
      })
      .then((arr) => {
        const activeCtx = audioCtxRef.current;
        if (!activeCtx) throw new Error('No AudioContext');
        return activeCtx.decodeAudioData(arr);
      })
      .then((decoded) => {
        partyBgmBufferRef.current = decoded;
        partyBgmLoadingRef.current = false;
        if (partyBgmShouldPlayRef.current) {
          startPartyBgmSource();
        }
      })
      .catch(() => {
        partyBgmLoadingRef.current = false;
      });
  };

  useEffect(() => {
    const isPartyActive = activeMoraleEvent?.type === 'party';
    const shouldPlay = audioEnabled && !careerFinaleModalOpen && !isPartyActive && gameState !== 'menu' && gameState !== 'setup' && gameState !== 'kauLogin';
    if (shouldPlay) {
      ensureOfficeBgm();
    } else {
      stopOfficeBgm();
    }
  }, [audioEnabled, gameState, careerFinaleModalOpen, activeMoraleEvent]);

  useEffect(() => {
    if (audioEnabled && activeMoraleEvent?.type === 'party') {
      ensurePartyBgm();
    } else {
      stopPartyBgm();
    }
  }, [audioEnabled, activeMoraleEvent]);

  useEffect(() => {
    const unlockAudioOnGesture = () => {
      if (!bgmShouldPlayRef.current && !sfxEnabledRef.current) return;
      initAudio();
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume()
          .then(() => {
            if (bgmShouldPlayRef.current && !bgmSourceRef.current) {
              ensureOfficeBgm();
            }
          })
          .catch(() => {});
      } else if (bgmShouldPlayRef.current && !bgmSourceRef.current) {
        ensureOfficeBgm();
      }
    };
    document.addEventListener('pointerdown', unlockAudioOnGesture, { capture: true, passive: true });
    document.addEventListener('keydown', unlockAudioOnGesture, { capture: true, passive: true });
    return () => {
      document.removeEventListener('pointerdown', unlockAudioOnGesture, { capture: true });
      document.removeEventListener('keydown', unlockAudioOnGesture, { capture: true });
    };
  }, []);

  useEffect(() => {
    let lastTouchY = 0;

    const syncModalScrollLock = () => {
      const hasOpenModal = document.querySelector('[role="dialog"][aria-modal="true"]') !== null;
      document.documentElement.classList.toggle('modal-scroll-locked', hasOpenModal);
    };

    const findScrollableInside = (target, dialogRoot) => {
      let node = target instanceof Element ? target : target?.parentElement;
      while (node && dialogRoot.contains(node)) {
        if (node !== dialogRoot) {
          const style = window.getComputedStyle(node);
          const oy = style.overflowY;
          if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && node.scrollHeight > node.clientHeight + 1) {
            return node;
          }
        }
        if (node === dialogRoot) break;
        node = node.parentElement;
      }
      return null;
    };

    const handleWheel = (e) => {
      const dialogs = document.querySelectorAll('[role="dialog"][aria-modal="true"]');
      if (dialogs.length === 0) return;
      const activeDialog = dialogs[dialogs.length - 1];
      const scroller = findScrollableInside(e.target, activeDialog);
      if (!scroller) {
        e.preventDefault();
        return;
      }
      const dy = e.deltaY;
      const atTop = scroller.scrollTop <= 0;
      const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
      if ((dy < 0 && atTop) || (dy > 0 && atBottom)) {
        e.preventDefault();
      }
    };

    const handleTouchStart = (e) => {
      if (e.touches && e.touches.length > 0) {
        lastTouchY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e) => {
      const dialogs = document.querySelectorAll('[role="dialog"][aria-modal="true"]');
      if (dialogs.length === 0) return;
      const activeDialog = dialogs[dialogs.length - 1];
      const scroller = findScrollableInside(e.target, activeDialog);
      if (!scroller) {
        e.preventDefault();
        return;
      }
      const currentY = e.touches && e.touches.length > 0 ? e.touches[0].clientY : lastTouchY;
      const dy = lastTouchY - currentY;
      lastTouchY = currentY;
      const atTop = scroller.scrollTop <= 0;
      const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
      if ((dy < 0 && atTop) || (dy > 0 && atBottom)) {
        e.preventDefault();
      }
    };

    syncModalScrollLock();
    const observer = new MutationObserver(syncModalScrollLock);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['role', 'aria-modal']
    });
    document.addEventListener('wheel', handleWheel, { capture: true, passive: false });
    document.addEventListener('touchstart', handleTouchStart, { capture: true, passive: true });
    document.addEventListener('touchmove', handleTouchMove, { capture: true, passive: false });

    return () => {
      observer.disconnect();
      document.removeEventListener('wheel', handleWheel, { capture: true });
      document.removeEventListener('touchstart', handleTouchStart, { capture: true });
      document.removeEventListener('touchmove', handleTouchMove, { capture: true });
      document.documentElement.classList.remove('modal-scroll-locked');
    };
  }, []);

  useEffect(() => {
    return () => {
      stopOfficeBgm();
      if (bgmGainRef.current) {
        try { bgmGainRef.current.disconnect(); } catch (err) {}
        bgmGainRef.current = null;
      }
      bgmBufferRef.current = null;
      stopPartyBgm();
      if (partyBgmGainRef.current) {
        try { partyBgmGainRef.current.disconnect(); } catch (err) {}
        partyBgmGainRef.current = null;
      }
      partyBgmBufferRef.current = null;
    };
  }, []);

  const stopCeremonyMusic = () => {
    if (ceremonyMusicStopRef.current) {
      try { ceremonyMusicStopRef.current(); } catch (err) {}
      ceremonyMusicStopRef.current = null;
    }
  };

  const playCeremonyMusic = () => {
    stopCeremonyMusic();
    initAudio();
    if (!audioEnabledRef.current || !audioCtxRef.current) return;
    if (typeof startCeremonyAnthem === 'function') {
      ceremonyMusicStopRef.current = startCeremonyAnthem(audioCtxRef.current, (Math.max(0, Math.min(100, musicVolumeRef.current)) / 100) * 1.25);
    }
  };

  const replayCeremonyFanfare = () => {
    if (!audioEnabledRef.current) {
      initAudio();
      setAudioEnabled(true);
      return;
    }
    playCeremonyMusic();
  };

  useEffect(() => {
    if (careerFinaleModalOpen && audioEnabled) {
      playCeremonyMusic();
    } else {
      stopCeremonyMusic();
    }
    return () => stopCeremonyMusic();
  }, [careerFinaleModalOpen, audioEnabled]);

  const playSfx = (kind) => {
    if (!sfxEnabledRef.current) return;
    const volScale = (Math.max(0, Math.min(100, sfxVolumeRef.current)) / 100) * 1.25;
    if (volScale <= 0.01) return;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const minGapMap = {
      dingDong: 850,
      stamp: 400,
      coffee: 700,
      serverAlarm: 1200,
      serverOk: 600,
      keyClick: 80,
      purchase: 120,
      walkout: 900,
      achievement: 500,
      closingBell: 1200
    };
    const minGap = minGapMap[kind] || 200;
    if (sfxThrottleRef.current[kind] && now - sfxThrottleRef.current[kind] < minGap) return;
    sfxThrottleRef.current[kind] = now;
    try {
      const ctx = initAudio() || audioCtxRef.current;
      if (!ctx) return;
      const runSfx = (activeCtx) => {
        if (kind === 'dingDong') playDingDong(activeCtx, volScale);
        else if (kind === 'stamp') playStampThud(activeCtx, volScale);
        else if (kind === 'coffee') playCoffeeSteam(activeCtx, volScale);
        else if (kind === 'serverAlarm') playServerAlarm(activeCtx, volScale);
        else if (kind === 'serverOk') playServerOk(activeCtx, volScale);
        else if (kind === 'keyClick') playKeyClick(activeCtx, volScale);
        else if (kind === 'purchase') playPurchaseChime(activeCtx, volScale);
        else if (kind === 'walkout') playWalkoutSad(activeCtx, volScale);
        else if (kind === 'achievement') playAchievementFanfare(activeCtx, volScale);
        else if (kind === 'closingBell') playClosingBell(activeCtx, volScale);
      };
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        ctx.resume()
          .then(() => {
            if (sfxEnabledRef.current && ctx.state === 'running') runSfx(ctx);
          })
          .catch(() => {});
      } else {
        runSfx(ctx);
      }
    } catch (e) {}
  };

  const playChime = () => playSfx('dingDong');

  const toggleSfxEnabled = () => {
    const next = !sfxEnabledRef.current;
    sfxEnabledRef.current = next;
    setSfxEnabled(next);
    initAudio();
    if (next) playSfx('dingDong');
  };

  const addNotification = (msg, type = 'info') => {
    const id = Date.now() + Math.random();
    const timeStr = formatTime(simStateRef.current.time);
    const entry = { id, msg, type, time: timeStr };
    setNotifications([entry]);
  };

  const unlockAchievement = (id) => {
    if (!id) return;
    const ach = ACHIEVEMENTS.find(a => a.id === id);
    if (!ach || unlockedAchRef.current.includes(id)) return;
    const next = [...unlockedAchRef.current, id];
    unlockedAchRef.current = next;
    setUnlockedAchievements(next);
    try {
      localStorage.setItem('kormanyablak_achievements_v1', JSON.stringify(next));
    } catch (err) {}
    playSfx('achievement');
    addNotification(`Új hivatali kitüntetés megszerezve: „${ach.title}”!`, 'success');
    setAchievementToastQueue(prev => [
      ...prev,
      {
        key: `${ach.id}-${Date.now()}-${Math.random()}`,
        id: ach.id,
        title: ach.title,
        desc: ach.desc,
        icon: ach.icon
      }
    ]);
  };

  const dismissAchievementToast = useCallback(() => {
    setAchievementToastQueue(prev => prev.slice(1));
  }, []);

  const openAchievementsFromToast = useCallback(() => {
    setAchievementToastQueue(prev => prev.slice(1));
    setPrivacyModalOpen(false);
    setGameMenuOpen(false);
    setInGameGuideOpen(false);
    setSelectedNewsArticle(null);
    setDiplomaModalOpen(false);
    setStoryCardModalData(null);
    setOfficeProfileTab('achievements');
    setOfficeProfileOpen(true);
  }, []);

  const updatePlayerName = useCallback((rawName) => {
    const saved = savePlayerName(rawName);
    playerNameRef.current = saved;
    setPlayerName(saved);

    const curPass = citizenPassportRef.current || createDefaultCitizenPassport();
    const nextPass = { ...curPass, holderName: saved || 'Minta János (Állampolgár)' };
    citizenPassportRef.current = nextPass;
    setCitizenPassport(nextPass);
    try { localStorage.setItem('kormanyablak_citizen_passport_v1', JSON.stringify(nextPass)); } catch (err) {}

    if (managerDiplomaRef.current) {
      const nextDip = { ...managerDiplomaRef.current, holderName: saved || 'Tisztelt Hivatalvezető' };
      managerDiplomaRef.current = nextDip;
      setManagerDiploma(nextDip);
      try { localStorage.setItem('kormanyablak_diploma_v1', JSON.stringify(nextDip)); } catch (err) {}
    }

    if (careerDiplomaRef.current) {
      const nextCDip = { ...careerDiplomaRef.current, holderName: saved || 'Tisztelt Főigazgató' };
      careerDiplomaRef.current = nextCDip;
      setCareerDiploma(nextCDip);
      saveCareerDiploma(nextCDip);
    }
    return saved;
  }, []);

  const grantTutorialDiplomaAndAchievement = (stateSnapshot = simStateRef.current) => {
    unlockAchievement('tutorial_graduate');
    const existing = managerDiplomaRef.current || (() => {
      try {
        const raw = localStorage.getItem('kormanyablak_diploma_v1');
        return raw ? JSON.parse(raw) : null;
      } catch (err) {
        return null;
      }
    })();
    const officeName = setupConfigRef.current?.selectedOffice?.name || existing?.officeName || 'Kormányablak Gyakorló Hivatal';
    const baseDip = existing || createDefaultManagerDiploma(officeName);
    const syncedHolder = playerNameRef.current || baseDip.holderName || 'Tisztelt Hivatalvezető';
    const nextDiploma = {
      ...baseDip,
      holderName: syncedHolder,
      officeName,
      issuedAt: existing?.issuedAt || new Date().toLocaleDateString('hu-HU'),
      totalServed: Math.max(existing?.totalServed || 0, stateSnapshot?.stats?.totalServed || 0),
      reputation: stateSnapshot?.reputation ?? existing?.reputation ?? 85
    };
    managerDiplomaRef.current = nextDiploma;
    setManagerDiploma(nextDiploma);
    try {
      localStorage.setItem('kormanyablak_diploma_v1', JSON.stringify(nextDiploma));
    } catch (err) {}
    return nextDiploma;
  };

  const handleDiplomaHolderNameChange = (nextName) => {
    updatePlayerName(nextName);
  };

  const openDiplomaModal = () => {
    if (!managerDiplomaRef.current) {
      const created = {
        ...createDefaultManagerDiploma(setupConfigRef.current?.selectedOffice?.name || 'Kormányablak Gyakorló Hivatal'),
        holderName: playerNameRef.current || 'Tisztelt Hivatalvezető'
      };
      managerDiplomaRef.current = created;
      setManagerDiploma(created);
      try {
        localStorage.setItem('kormanyablak_diploma_v1', JSON.stringify(created));
      } catch (err) {}
    }
    setDiplomaModalOpen(true);
  };

  const handleDownloadDiplomaPng = async () => {
    const d = managerDiplomaRef.current || createDefaultManagerDiploma(setupConfigRef.current?.selectedOffice?.name);
    const fileName = `hivatalvezetoi-oklevel-${(d.serial || '1').replace(/[^A-Za-z0-9_-]/g, '-')}.png`;
    try {
      const canvas = await renderDiplomaToCanvas(d, 2);
      const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
      const url = blob ? URL.createObjectURL(blob) : canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (blob) setTimeout(() => URL.revokeObjectURL(url), 1000);
      addNotification('Hivatalvezetői Oklevél letöltve (.png)!', 'success');
    } catch (err) {
      addNotification('Nem sikerült elkészíteni a PNG oklevelet.', 'error');
    }
  };

  const handleDownloadDiplomaPdf = async () => {
    const d = managerDiplomaRef.current || createDefaultManagerDiploma(setupConfigRef.current?.selectedOffice?.name);
    const fileName = `hivatalvezetoi-oklevel-${(d.serial || '1').replace(/[^A-Za-z0-9_-]/g, '-')}.pdf`;
    try {
      const canvas = await renderDiplomaToCanvas(d, 2);
      const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.94);
      const base64 = jpegDataUrl.split(',')[1];
      const binStr = atob(base64);
      const jpegBytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i++) {
        jpegBytes[i] = binStr.charCodeAt(i);
      }
      const pdfBytes = buildSinglePageJpegPdfBytes(jpegBytes, canvas.width, canvas.height);
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      addNotification('Hivatalvezetői Oklevél letöltve (.pdf)!', 'success');
    } catch (err) {
      addNotification('Nem sikerült elkészíteni a PDF oklevelet.', 'error');
    }
  };

  const handleCareerDiplomaHolderNameChange = (nextName) => {
    updatePlayerName(nextName);
  };

  const handleDownloadCareerDiplomaPng = async () => {
    const d = careerDiplomaRef.current || createDefaultCareerDiploma(setupConfigRef.current?.selectedOffice?.name || 'Kormányablak');
    const fileName = `kormanyablak-arany-oklevel-${(d.serial || '1').replace(/[^A-Za-z0-9_-]/g, '-')}.png`;
    try {
      const canvas = await renderCareerDiplomaToCanvas(d, 2);
      const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
      const url = blob ? URL.createObjectURL(blob) : canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (blob) setTimeout(() => URL.revokeObjectURL(url), 1000);
      addNotification('Kormányablak Arany Díszoklevél letöltve (.png)!', 'success');
    } catch (err) {
      addNotification('Nem sikerült elkészíteni a PNG díszoklevelet.', 'error');
    }
  };

  const handleDownloadCareerDiplomaPdf = async () => {
    const d = careerDiplomaRef.current || createDefaultCareerDiploma(setupConfigRef.current?.selectedOffice?.name || 'Kormányablak');
    const fileName = `kormanyablak-arany-oklevel-${(d.serial || '1').replace(/[^A-Za-z0-9_-]/g, '-')}.pdf`;
    try {
      const canvas = await renderCareerDiplomaToCanvas(d, 2);
      const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.94);
      const base64 = jpegDataUrl.split(',')[1];
      const binStr = atob(base64);
      const jpegBytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i++) {
        jpegBytes[i] = binStr.charCodeAt(i);
      }
      const pdfBytes = buildSinglePageJpegPdfBytes(jpegBytes, canvas.width, canvas.height);
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      addNotification('Kormányablak Arany Díszoklevél letöltve (.pdf)!', 'success');
    } catch (err) {
      addNotification('Nem sikerült elkészíteni a PDF díszoklevelet.', 'error');
    }
  };

  const buildOfficeStoryPayload = (stateSnapshot = simStateRef.current, cfgSnapshot = setupConfigRef.current, modeSnapshot = gameModeRef.current) => {
    const mode = modeSnapshot === 'sandbox' ? 'sandbox' : 'normal';
    const st = stateSnapshot?.stats || {};
    const selectedOffice = cfgSnapshot?.selectedOffice;
    const rep = Math.round(Number(stateSnapshot?.reputation) || 0);
    const repDays = Number(st.reputationDays) || 0;
    const avgReputation = repDays > 0 ? Math.round((Number(st.reputationSum) || 0) / repDays) : rep;
    const projectedMoney = mode === 'sandbox'
      ? 999999999
      : ((Number(stateSnapshot?.money) || 0) - getPendingEndOfDayCosts(stateSnapshot, cfgSnapshot).totalCosts);
    return {
      kind: 'office',
      day: Number(stateSnapshot?.day) || 1,
      mode,
      careerFinaleCompleted: !!stateSnapshot?.careerFinaleCompleted,
      officeName: selectedOffice?.name || 'Kormányablak Hivatal',
      officeTierLabel: getOfficeCareerProfile(selectedOffice).shortLabel,
      totalServed: Number(st.totalServed) || 0,
      dailyServed: Number(st.dailyServed) || 0,
      bestDayServed: Math.max(Number(st.bestDayServed) || 0, Number(st.dailyServed) || 0),
      reputation: rep,
      avgReputation,
      peakReputation: Math.max(Number(st.peakReputation) || 0, rep),
      projectedMoney,
      totalIncome: Math.max(Number(st.totalIncome) || 0, Number(st.dailyIncome) || 0),
      desksCount: (stateSnapshot?.desks || []).length,
      hiredClerks: (stateSnapshot?.desks || []).filter(dk => !!dk.clerk).length,
      unlockedCats: mode === 'sandbox' ? CATEGORIES.length : (stateSnapshot?.unlockedCategories || [1]).length,
      totalCats: CATEGORIES.length,
      totalAppointments: Math.max(Number(st.totalAppointments) || 0, Number(st.dailyAppointments) || 0),
      totalCoffeesBrewed: Number(st.totalCoffeesBrewed) || 0,
      totalWalkouts: Math.max(Number(st.totalWalkouts) || 0, Number(st.dailyWalkouts) || 0),
      totalProblems: Math.max(Number(st.totalProblems) || 0, Number(st.dailyProblems) || 0),
      totalSpecialCompleted: Math.max(Number(st.totalSpecialCompleted) || 0, Number(st.dailySpecialCompleted) || 0),
      totalServerFixes: Number(st.totalServerFixes) || 0,
      employeeOfTheDay: stateSnapshot?.endOfDaySummary?.employeeOfTheDay || null,
      guards: Number(stateSnapshot?.guards) || 0,
      itAdmins: Number(stateSnapshot?.itAdmins) || 0,
      achievementsCount: (unlockedAchRef.current || []).length,
      totalAchievements: ACHIEVEMENTS.length,
      openHour: cfgSnapshot?.openHour || 8,
      closeHour: stateSnapshot?.endOfDaySummary?.closeHourSnapshot || cfgSnapshot?.closeHour || 16,
      issuedAt: new Date().toLocaleDateString('hu-HU')
    };
  };

  const buildCitizenStoryPayload = (ratingSnapshot) => {
    if (!ratingSnapshot) return null;
    const pass = citizenPassportRef.current || createDefaultCitizenPassport();
    const rep = typeof ratingSnapshot.afterRep === 'number'
      ? ratingSnapshot.afterRep
      : Math.round(Number(simStateRef.current?.reputation) || 0);
    return {
      kind: 'citizen',
      ticket: ratingSnapshot.ticket || '101',
      officeName: ratingSnapshot.officeName || setupConfigRef.current?.selectedOffice?.name || 'Kormányablak Hivatal',
      deskId: ratingSnapshot.deskId || 1,
      clerkName: ratingSnapshot.clerkName || 'Ügyintéző',
      caseName: ratingSnapshot.caseName || 'Hivatali ügyintézés',
      categoryName: ratingSnapshot.categoryName || 'Ügyintézés',
      chainTitle: ratingSnapshot.chainTitle || null,
      chainSteps: Array.isArray(ratingSnapshot.chainSteps) ? ratingSnapshot.chainSteps : null,
      waitSec: Number(ratingSnapshot.waitSec) || 0,
      elapsedSec: Number(ratingSnapshot.elapsedSec) || Number(ratingSnapshot.waitSec) || 0,
      queueBefore: Number(ratingSnapshot.queueBefore) || 0,
      hasAppointment: !!ratingSnapshot.hasAppointment,
      waveKey: ratingSnapshot.waveKey || 'STEADY',
      ratingType: ratingSnapshot.ratingType || null,
      reputation: rep,
      newStamps: Array.isArray(ratingSnapshot.newStamps) ? ratingSnapshot.newStamps : [],
      newTrophies: Array.isArray(ratingSnapshot.newTrophies) ? ratingSnapshot.newTrophies : [],
      holderName: pass.holderName || 'Mintapolgár',
      totalStamps: Object.keys(pass.stamps || {}).length,
      totalTrophies: (pass.trophies || []).length,
      totalVisits: Math.max(1, Number(pass.totalVisits) || 1),
      issuedAt: new Date().toLocaleDateString('hu-HU')
    };
  };

  const openOfficeStoryCard = () => setStoryCardModalData(buildOfficeStoryPayload(simStateRef.current, setupConfigRef.current, gameModeRef.current));

  const openCitizenStoryCard = () => {
    const rd = ratingTerminalDataRef.current;
    if (!rd) return;
    setStoryCardModalData(buildCitizenStoryPayload(rd));
  };

  const handleDownloadStoryPng = async (payload) => {
    if (!payload) return;
    const svgString = buildStoryCardSvgString(payload);
    const fileName = payload.kind === 'citizen'
      ? (Array.isArray(payload.chainSteps) && payload.chainSteps.length >= 2
          ? 'kormanyablak-allampolgar-ugylanc-megosztas.png'
          : 'kormanyablak-allampolgar-megosztas.png')
      : `kormanyablak-${payload.mode === 'sandbox' ? 'sandbox' : 'karrier'}-${payload.day || 1}-nap-megosztas.png`;
    try {
      const canvas = await renderStoryCardToCanvas(svgString);
      const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
      const url = blob ? URL.createObjectURL(blob) : canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (blob) setTimeout(() => URL.revokeObjectURL(url), 1000);
      addNotification('9:16 Full HD megosztási kép letöltve (.png)!', 'success');
    } catch (err) {
      addNotification('Nem sikerült elkészíteni a 9:16 PNG képet.', 'error');
    }
  };

  useEffect(() => {
    if (gameMode !== 'normal') return;
    if (gameState !== 'playing' && gameState !== 'endOfDay') return;

    const unlocked = unlockedAchRef.current;
    const needMillion = !unlocked.includes('first_million');
    const needFullJuris = !unlocked.includes('full_jurisdiction');
    const needAllSpecials = !unlocked.includes('all_specials');
    if (!needMillion && !needFullJuris && !needAllSpecials) return;

    if (needMillion && simState.money >= 1000000) {
      unlockAchievement('first_million');
    }
    if (needFullJuris && (simState.unlockedCategories || []).length >= CATEGORIES.length) {
      unlockAchievement('full_jurisdiction');
    }
    if (needAllSpecials) {
      const devs = simState.unlockedSpecialDevs || [];
      const allDevsDone = SPECIAL_CASES.every(s => devs.includes(s.id));
      if (allDevsDone) {
        const allTrained = SPECIAL_CASES.every(s =>
          simState.desks.some(d => d.clerk && (d.specialTrainings || []).includes(s.id))
        );
        if (allTrained) {
          unlockAchievement('all_specials');
        }
      }
    }
  }, [gameMode, gameState, simState.money, simState.unlockedCategories, simState.unlockedSpecialDevs, simState.desks]);

  const rollMorningSickLeave = (desksList, dayNum, prevLastSickDay = 0, guaranteed = false, sickChanceMult = 1.0) => {
    const eligible = (desksList || []).filter(d => d.clerk && !d.isPlayerDesk && !d.clerk.sickToday);
    if (eligible.length < 2) {
      return { desks: desksList, sickDesk: null, sickDeskId: null, sickClerkName: null, rolled: false };
    }
    const shouldTrigger = guaranteed || (dayNum >= 2 && dayNum - prevLastSickDay >= 2 && Math.random() < (0.16 * sickChanceMult));
    if (!shouldTrigger) {
      return { desks: desksList, sickDesk: null, sickDeskId: null, sickClerkName: null, rolled: false };
    }
    const picked = eligible[Math.floor(Math.random() * eligible.length)];
    const updatedDesks = desksList.map(d =>
      d.id === picked.id
        ? { ...d, clerk: { ...d.clerk, sickToday: true, substituteActive: false, substituteName: null } }
        : d
    );
    const updatedPicked = updatedDesks.find(d => d.id === picked.id) || picked;
    return {
      desks: updatedDesks,
      sickDesk: updatedPicked,
      sickDeskId: picked.id,
      sickClerkName: picked.clerk?.name || null,
      rolled: true
    };
  };

  const generateCustomer = (options = {}) => {
    const {
      forceProblematic = false,
      forceAppointment = false,
      forceMissingDoc = false,
      forceSpecialId = null,
      allowSpecial = false,
      unlockedCategories = ALL_CATEGORY_IDS,
      unlockedSpecialDevs = [],
      currentDay = 1,
      dailyEventId = null,
      waitingRoomUpgrades = [],
      complaintMult = 1.0,
      seniorMult = 1.0,
      policyMissingDocAdd = 0
    } = options;

    const isClientMode = gameMode === 'customer';
    const isTutorial = gameMode === 'tutorial';
    const isClerkMode = gameMode === 'clerk';

    const specialPool = SPECIAL_CASES.filter(s => gameMode === 'sandbox' || unlockedSpecialDevs.includes(s.id));
    const shouldSpawnSpecial = !!forceSpecialId || (
      allowSpecial &&
      !isClientMode &&
      !isTutorial &&
      !isClerkMode &&
      specialPool.length > 0 &&
      Math.random() < 0.045
    );

    if (shouldSpawnSpecial) {
      const spec = (forceSpecialId && SPECIAL_CASES.find(s => s.id === forceSpecialId))
        || specialPool[Math.floor(Math.random() * specialPool.length)];
      const ticketNum = 900 + Math.floor(Math.random() * 99) + 1;
      const baseTimeNeeded = Math.floor(Math.random() * (spec.maxTime - spec.minTime + 1)) + spec.minTime;
      return {
        id: `K-${ticketNum}-${Date.now()}-${customerSeqRef.current++}`,
        ticket: `K-${ticketNum}`,
        categoryId: null,
        categoryName: spec.categoryName,
        type: {
          name: spec.caseName,
          minTime: spec.minTime,
          maxTime: spec.maxTime,
          baseReward: spec.baseReward
        },
        isSpecial: true,
        specialId: spec.id,
        specialBonus: spec.specialBonus,
        fallbackReward: spec.fallbackReward,
        timeNeeded: baseTimeNeeded,
        originalTimeNeeded: baseTimeNeeded,
        isProblematic: false,
        persona: null,
        hasAppointment: false,
        hasMissingDoc: false,
        infoDeskFilteredMissingDoc: false,
        docPending: false,
        docTriggered: false,
        waitTime: 0,
        maxPatience: 1200,
        isPlayerTicket: false
      };
    }

    const allowedCats = CATEGORIES.filter(c => unlockedCategories.includes(c.id));
    const pool = allowedCats.length > 0 ? allowedCats : [CATEGORIES[0]];
    const newestCatId = unlockedCategories.length > 1 ? unlockedCategories[unlockedCategories.length - 1] : null;
    const secondNewestCatId = unlockedCategories.length > 2 ? unlockedCategories[unlockedCategories.length - 2] : null;
    const weightedPool = pool.map(cat => {
      let weight = 1.0 + (cat.unlockCost / 100000) * 0.6;
      if (gameMode !== 'sandbox' && gameMode !== 'customer' && !isClerkMode) {
        if (cat.id === newestCatId) weight += 0.8;
        else if (cat.id === secondNewestCatId) weight += 0.35;
      }
      if (dailyEventId === 'EXPIRED_DOCS' && cat.id === 1) {
        weight += 2.2;
      }
      return { cat, weight };
    });
    const totalWeight = weightedPool.reduce((sum, item) => sum + item.weight, 0);
    let rollWeight = Math.random() * totalWeight;
    let category = weightedPool[weightedPool.length - 1].cat;
    for (const item of weightedPool) {
      rollWeight -= item.weight;
      if (rollWeight <= 0) {
        category = item.cat;
        break;
      }
    }
    const subCase = category.cases[Math.floor(Math.random() * category.cases.length)];
    const ticketNum = Math.floor(Math.random() * (category.rangeEnd - category.rangeStart + 1)) + category.rangeStart;

    const problemChance = (currentDay <= 2 || isClientMode || isTutorial) ? 0.0 : 0.08;
    const isProblem = forceProblematic || Math.random() < problemChance;

    const appointmentChance = isTutorial ? 0.15 : (currentDay === 1 ? 0.08 : 0.18);
    const hasAppointment = forceAppointment || (!isClientMode && Math.random() < appointmentChance);

    const missingDocChance = (isClientMode || isTutorial)
      ? 0.0
      : Math.max(0.02, Math.min(0.65,
          (currentDay <= 1 ? 0.05 : 0.14) +
          (dailyEventId === 'PAPER_SHORTAGE' ? 0.10 : 0) +
          (dailyEventId === 'POSTAL_STRIKE' ? 0.12 : 0) +
          (policyMissingDocAdd || 0)
        ));
    let hasMissingDoc = forceMissingDoc || Math.random() < missingDocChance;
    let infoDeskFilteredMissingDoc = false;
    if (
      hasMissingDoc &&
      !forceMissingDoc &&
      Array.isArray(waitingRoomUpgrades) &&
      waitingRoomUpgrades.includes('info_desk') &&
      Math.random() < 0.90
    ) {
      hasMissingDoc = false;
      infoDeskFilteredMissingDoc = true;
    }

    let persona = null;
    if (!isTutorial && !isClientMode && !isProblem) {
      const complaintChance = Math.min(0.40, 0.10 * complaintMult);
      const seniorChance = Math.min(0.35, 0.12 * seniorMult);
      const pRoll = Math.random();
      if (pRoll < complaintChance) {
        persona = 'complaint_lover';
      } else if (pRoll < complaintChance + seniorChance) {
        persona = 'senior';
      }
    }

    const personaTimeMult = persona === 'senior' ? 1.35 : 1.0;
    const personaPatienceMult = persona === 'senior' ? 1.25 : (persona === 'complaint_lover' ? 0.88 : 1.0);

    const eventFeeMult = (dailyEventId === 'EXPIRED_DOCS' && category.id === 1)
      ? 1.15
      : (dailyEventId === 'ONLINE_OUTAGE' ? 1.10 : (dailyEventId === 'POSTAL_STRIKE' ? 1.08 : 1.0));
    const baseTimeNeeded = Math.round(
      (Math.floor(Math.random() * (subCase.maxTime - subCase.minTime + 1)) + subCase.minTime) * personaTimeMult
    );
    const rawPatience = isClerkMode
      ? (1800 + Math.floor(Math.random() * 900))
      : (hasAppointment ? 780 : (1020 + Math.floor(Math.random() * 540)));
    const maxPatience = Math.round(rawPatience * personaPatienceMult);

    return {
      id: `${hasAppointment ? 'E-' : ''}${ticketNum}-${Date.now()}-${customerSeqRef.current++}`,
      ticket: hasAppointment ? `E-${ticketNum}` : `${ticketNum}`,
      categoryId: category.id,
      categoryName: category.name,
      type: {
        name: subCase.name,
        minTime: subCase.minTime,
        maxTime: subCase.maxTime,
        baseReward: Math.round(subCase.baseReward * (hasAppointment ? 1.35 : 1.0) * eventFeeMult)
      },
      isSpecial: false,
      specialId: null,
      timeNeeded: baseTimeNeeded,
      originalTimeNeeded: baseTimeNeeded,
      isProblematic: isProblem,
      persona,
      hasAppointment,
      hasMissingDoc,
      infoDeskFilteredMissingDoc,
      docPending: false,
      docTriggered: false,
      waitTime: 0,
      maxPatience,
      isPlayerTicket: false
    };
  };

  const buildSavePayload = (stateSnapshot = simStateRef.current, cfgSnapshot = setupConfigRef.current, overrides = {}) => {
    const curGameMode = overrides.gameMode || gameModeRef.current;
    const curGameState = overrides.gameState || gameStateRef.current;
    const hasActiveSession = overrides.hasActiveSession !== false;
    const includeCareerAutosave = overrides.includeCareerAutosave !== false;
    return {
      type: 'kormanyablak_unified_save',
      version: 7,
      hasActiveSession,
      savedAt: new Date().toISOString(),
      playerName: playerNameRef.current || '',
      gameMode: curGameMode,
      gameState: curGameState === 'endOfDay' ? 'endOfDay' : 'playing',
      isStorySession: Boolean(overrides.isStorySession !== undefined ? overrides.isStorySession : storySessionActiveRef.current),
      tutorialStep: tutorialStepRef.current,
      sandboxWaveOverride,
      sandboxSpawnMultiplier,
      setupConfig: hasActiveSession ? cfgSnapshot : null,
      simState: hasActiveSession ? stateSnapshot : null,
      ...(includeCareerAutosave ? { careerAutosave: loadCareerAutosave() } : {}),
      clerkRecord: loadClerkRecord(),
      careerRecords: loadCareerRecords(),
      unlockedAchievements: unlockedAchRef.current,
      managerDiploma: managerDiplomaRef.current,
      careerDiploma: careerDiplomaRef.current,
      officeRatings: getOfficeRatingsMap(),
      citizenPassport: citizenPassportRef.current || citizenPassport,
      completedChallenges: loadCompletedChallenges(),
      storyProgress: storyProgressRef.current || loadStoryProgress(),
      uiPrefs: {
        audioEnabled: audioEnabledRef.current,
        sfxEnabled: sfxEnabledRef.current,
        musicVolume: musicVolumeRef.current,
        sfxVolume: sfxVolumeRef.current,
        a11yMode: a11yModeRef.current
      }
    };
  };

  const applyProfileDataFromSave = (parsed) => {
    if (!parsed || typeof parsed !== 'object') return;
    if (Array.isArray(parsed.unlockedAchievements)) {
      const validIds = new Set(ACHIEVEMENTS.map(a => a.id));
      const mergedAch = [...new Set([...(unlockedAchRef.current || []), ...parsed.unlockedAchievements])]
        .filter(id => validIds.has(id));
      unlockedAchRef.current = mergedAch;
      setUnlockedAchievements(mergedAch);
      try { localStorage.setItem('kormanyablak_achievements_v1', JSON.stringify(mergedAch)); } catch (err) {}
    }

    if (parsed.managerDiploma && typeof parsed.managerDiploma === 'object') {
      const prevDip = managerDiplomaRef.current;
      const nextDip = prevDip
        ? {
            ...prevDip,
            ...parsed.managerDiploma,
            holderName: parsed.managerDiploma.holderName || prevDip.holderName || '',
            totalServed: Math.max(prevDip.totalServed || 0, parsed.managerDiploma.totalServed || 0)
          }
        : parsed.managerDiploma;
      managerDiplomaRef.current = nextDip;
      setManagerDiploma(nextDip);
      try { localStorage.setItem('kormanyablak_diploma_v1', JSON.stringify(nextDip)); } catch (err) {}
    }

    if (parsed.careerDiploma && typeof parsed.careerDiploma === 'object') {
      const prevCDip = careerDiplomaRef.current;
      const nextCDip = prevCDip
        ? {
            ...prevCDip,
            ...parsed.careerDiploma,
            holderName: parsed.careerDiploma.holderName || prevCDip.holderName || '',
            totalServed: Math.max(prevCDip.totalServed || 0, parsed.careerDiploma.totalServed || 0),
            daysCompleted: Math.max(prevCDip.daysCompleted || 1, parsed.careerDiploma.daysCompleted || 1)
          }
        : parsed.careerDiploma;
      careerDiplomaRef.current = nextCDip;
      setCareerDiploma(nextCDip);
      saveCareerDiploma(nextCDip);
    }

    if (parsed.clerkRecord && typeof parsed.clerkRecord === 'object') {
      setClerkRecord(mergeClerkRecord(parsed.clerkRecord));
    }

    if (parsed.careerRecords && typeof parsed.careerRecords === 'object') {
      setCareerRecords(mergeCareerRecords(parsed.careerRecords));
    }

    if (parsed.officeRatings && typeof parsed.officeRatings === 'object') {
      mergeOfficeRatings(parsed.officeRatings);
    }

    if (parsed.citizenPassport && typeof parsed.citizenPassport === 'object') {
      const pStamps = parsed.citizenPassport.stamps || {};
      const pTrophies = Array.isArray(parsed.citizenPassport.trophies) ? parsed.citizenPassport.trophies : [];
      const curPass = citizenPassportRef.current || createDefaultCitizenPassport();
      const nextPass = {
        ...curPass,
        passportId: parsed.citizenPassport.passportId || curPass.passportId,
        holderName: parsed.citizenPassport.holderName || curPass.holderName || '',
        stamps: { ...(curPass.stamps || {}), ...pStamps },
        trophies: [...new Set([...(curPass.trophies || []), ...pTrophies])],
        totalVisits: Math.max(curPass.totalVisits || 0, parsed.citizenPassport.totalVisits || 0),
        ratingsGiven: Math.max(curPass.ratingsGiven || 0, parsed.citizenPassport.ratingsGiven || 0)
      };
      citizenPassportRef.current = nextPass;
      setCitizenPassport(nextPass);
      try { localStorage.setItem('kormanyablak_citizen_passport_v1', JSON.stringify(nextPass)); } catch (err) {}
    }

    if (parsed.completedChallenges) {
      setCompletedChallenges(mergeCompletedChallenges(parsed.completedChallenges));
    }

    if (parsed.storyProgress && typeof parsed.storyProgress === 'object') {
      const mergedStory = mergeStoryProgress(parsed.storyProgress);
      storyProgressRef.current = mergedStory;
      setStoryProgress(mergedStory);
    } else if (!storyProgressRef.current?.resetAt) {
      const importedLegacy = detectLegacyCompletedChapters({
        citizenPassport: parsed.citizenPassport || citizenPassportRef.current,
        managerDiploma: parsed.managerDiploma || managerDiplomaRef.current,
        careerDiploma: parsed.careerDiploma || careerDiplomaRef.current,
        clerkRecord: parsed.clerkRecord || loadClerkRecord(),
        completedChallenges: parsed.completedChallenges || loadCompletedChallenges(),
        unlockedAchievements: unlockedAchRef.current,
        careerRecords: parsed.careerRecords || loadCareerRecords(),
        careerAutosave: parsed.careerAutosave || careerAutosave
      });
      if (importedLegacy.completedIds.length > 0) {
        commitStoryProgress((prev) => ({
          ...prev,
          completedChapters: STORY_CHAPTER_ORDER.filter((id) =>
            new Set([...(prev.completedChapters || []), ...importedLegacy.completedIds]).has(id)
          ),
          introSeen: true
        }));
      }
    }

    if (parsed.careerAutosave && parsed.careerAutosave.gameMode === 'normal' && parsed.careerAutosave.simState && parsed.careerAutosave.setupConfig) {
      const savedAuto = saveCareerAutosave(parsed.careerAutosave);
      if (savedAuto) setCareerAutosave(savedAuto);
    }

    const incomingName = (typeof parsed.playerName === 'string' && !isGenericPlayerName(parsed.playerName))
      ? parsed.playerName
      : (parsed.citizenPassport?.holderName && !isGenericPlayerName(parsed.citizenPassport.holderName)
          ? parsed.citizenPassport.holderName
          : (parsed.careerDiploma?.holderName && !isGenericPlayerName(parsed.careerDiploma.holderName)
              ? parsed.careerDiploma.holderName
              : (parsed.managerDiploma?.holderName && !isGenericPlayerName(parsed.managerDiploma.holderName)
                  ? parsed.managerDiploma.holderName
                  : '')));
    if (incomingName) {
      updatePlayerName(incomingName);
    }

    if (parsed.uiPrefs && typeof parsed.uiPrefs === 'object') {
      if (typeof parsed.uiPrefs.audioEnabled === 'boolean') setAudioEnabled(parsed.uiPrefs.audioEnabled);
      if (typeof parsed.uiPrefs.sfxEnabled === 'boolean') setSfxEnabled(parsed.uiPrefs.sfxEnabled);
      if (typeof parsed.uiPrefs.musicVolume === 'number') setMusicVolume(Math.max(0, Math.min(100, Math.round(parsed.uiPrefs.musicVolume))));
      if (typeof parsed.uiPrefs.sfxVolume === 'number') setSfxVolume(Math.max(0, Math.min(100, Math.round(parsed.uiPrefs.sfxVolume))));
      if (typeof parsed.uiPrefs.a11yMode === 'boolean') setA11yMode(parsed.uiPrefs.a11yMode);
    }
  };

  const handleSaveGameToFile = () => {
    try {
      const payload = buildSavePayload(simState, setupConfig, { gameMode, gameState, hasActiveSession: true });
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const safeName = (setupConfig.selectedOffice?.city || 'kormanyablak').toLowerCase().replace(/[^a-z0-9]/g, '_');
      a.href = url;
      a.download = `kormanyablak_${safeName}_nap${simState.day}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      addNotification("Teljes játékállás és profil sikeresen mentve (.json).", "success");
    } catch (err) {
      addNotification("Hiba történt a játékállás mentése közben!", "error");
    }
  };

  const handleExportFullProfileJson = () => {
    try {
      const inSession = gameStateRef.current === 'playing' || gameStateRef.current === 'endOfDay';
      const payload = buildSavePayload(simStateRef.current, setupConfigRef.current, {
        gameMode: gameModeRef.current,
        gameState: gameStateRef.current,
        hasActiveSession: inSession
      });
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `kormanyablak_profil_${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      addNotification("Teljes hivatali profil mentve (.json)!", "success");
    } catch (err) {
      addNotification("Hiba történt a profil mentése közben!", "error");
    }
  };

  const triggerFileLoadDialog = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleUnlockLoadingSecret = useCallback(() => {
    setLoadingSecretUnlocked(true);
    unlockAchievement('loading_secret_finder');
  }, []);

  const toggleLoadingScreensDisabled = useCallback(() => {
    setLoadingScreensDisabled((prev) => {
      const next = !prev;
      addNotification(
        next
          ? 'Humoros betöltőképernyők kikapcsolva (azonnali indítás).'
          : 'Humoros betöltőképernyők visszakapcsolva.',
        'info'
      );
      return next;
    });
  }, []);

  const handleLoadingMinigameSfx = useCallback((kind) => {
    if (kind === 'stamp') playSfx('stamp');
    else if (kind === 'error') playSfx('serverAlarm');
    else if (kind === 'win') playSfx('purchase');
    else if (kind === 'click') playSfx('keyClick');
  }, []);

  const launchWithLoadingScreen = ({ mode, officeName, challengeTitle = null }, onFinish) => {
    if (modeLoadingRef.current) return;
    initAudio();
    cancelDayTransition();
    if (loadingScreensDisabledRef.current) {
      onFinish?.();
      return;
    }
    const session = createLoadingSessionConfig(
      mode,
      officeName || 'Kormányablak Ügyfélszolgálat',
      challengeTitle,
      recentLoadingPostersRef.current
    );
    recentLoadingPostersRef.current = [
      ...recentLoadingPostersRef.current.slice(-3),
      session.poster.id
    ];
    pendingModeStartRef.current = onFinish;
    setModeLoading(session);
  };

  const executeHydrateSavePayload = (parsed, customToast = null) => {
    const s = parsed.simState;
    const cfg = parsed.setupConfig;
    cancelDayTransition();
    clearAllDeskFeedback();
    initAudio();
    if (clerkLockTimerRef.current) {
      clearTimeout(clerkLockTimerRef.current);
      clerkLockTimerRef.current = null;
    }
    clerkActionLockRef.current = false;
    setClerkActionLock(false);
    citizenWaitEventRef.current = null;
    usedCitizenWaitEventsRef.current = [];
    citizenEventNextAtRef.current = 0;
    setCitizenWaitEvent(null);
    setCareerFinaleModalOpen(false);

    const usedNames = s.desks.map(d => d.clerk?.name).filter(Boolean);
    const hydratedDesks = s.desks.map(d => {
      let clerk = d.clerk;
      if (clerk) {
        let nextName = clerk.name;
        let nextTrait = clerk.traitId;
        if (!nextName || (!nextTrait && !d.isPlayerDesk)) {
          const prof = generateClerkProfile(usedNames);
          if (!nextName) {
            nextName = prof.name;
            usedNames.push(nextName);
          }
          if (!nextTrait && !d.isPlayerDesk) {
            nextTrait = prof.traitId;
          }
        }
        clerk = adaptClerkShiftToHours({
          ...clerk,
          name: nextName,
          traitId: nextTrait || null,
          dailyServed: typeof clerk.dailyServed === 'number' ? clerk.dailyServed : 0,
          xp: typeof clerk.xp === 'number' ? clerk.xp : 0,
          totalServed: typeof clerk.totalServed === 'number' ? clerk.totalServed : (typeof clerk.dailyServed === 'number' ? clerk.dailyServed : 0),
          daysWorked: typeof clerk.daysWorked === 'number' ? clerk.daysWorked : Math.max(0, (s.day || 1) - 1),
          morale: typeof clerk.morale === 'number' ? Math.max(0, Math.min(100, clerk.morale)) : 75
        }, cfg.openHour, cfg.closeHour);
      }
      return {
        ...d,
        clerk,
        interruption: d.interruption || null,
        specialTrainings: Array.isArray(d.specialTrainings) ? d.specialTrainings : []
      };
    });

    applyProfileDataFromSave(parsed);

    setGameMode(parsed.gameMode);
    setSetupConfig(cfg);
    setSandboxWaveOverride(parsed.sandboxWaveOverride || 'AUTO');
    setSandboxSpawnMultiplier(typeof parsed.sandboxSpawnMultiplier === 'number' ? parsed.sandboxSpawnMultiplier : 1.0);
    setDailyEventBannerDismissed(false);
    setActiveDilemmaModal(null);
    setBonusTaskOfferModal(null);
    setWeeklyEvalModal(null);
    pendingMorningOfferRef.current = null;
    const hydratedForecast = parsed.gameMode === 'normal'
      ? ensureCalendarForecast(s.calendarForecast, s.day || 1, s.dailyEvent?.id || null)
      : (Array.isArray(s.calendarForecast) ? s.calendarForecast : []);
    setSimState({
      ...s,
      desks: hydratedDesks,
      repProgressCounter: typeof s.repProgressCounter === 'number' ? s.repProgressCounter : 0,
      lastDecreeDay: typeof s.lastDecreeDay === 'number' ? s.lastDecreeDay : 0,
      careerFinaleCompleted: !!s.careerFinaleCompleted,
      careerEndlessMode: !!s.careerEndlessMode,
      waitingRoomUpgrades: Array.isArray(s.waitingRoomUpgrades) ? s.waitingRoomUpgrades : [],
      unlockedCategories: Array.isArray(s.unlockedCategories) && s.unlockedCategories.length > 0
        ? s.unlockedCategories
        : ALL_CATEGORY_IDS,
      revealedCategories: Array.isArray(s.revealedCategories) && s.revealedCategories.length > 0
        ? s.revealedCategories
        : (Array.isArray(s.unlockedCategories) && s.unlockedCategories.length > 0 ? s.unlockedCategories : ALL_CATEGORY_IDS),
      autoCoffeeRevealed: typeof s.autoCoffeeRevealed === 'boolean' ? s.autoCoffeeRevealed : (!!s.autoCoffeeUnlocked || parsed.gameMode === 'sandbox'),
      unlockedSpecialDevs: Array.isArray(s.unlockedSpecialDevs) ? s.unlockedSpecialDevs : [],
      revealedSpecials: Array.isArray(s.revealedSpecials)
        ? s.revealedSpecials
        : (Array.isArray(s.unlockedSpecialDevs) ? s.unlockedSpecialDevs : []),
      purchasedDevelopmentsCount: typeof s.purchasedDevelopmentsCount === 'number' ? s.purchasedDevelopmentsCount : 0,
      consecutiveAppointmentCalls: typeof s.consecutiveAppointmentCalls === 'number' ? s.consecutiveAppointmentCalls : 0,
      insolvencyDays: typeof s.insolvencyDays === 'number' ? s.insolvencyDays : 0,
      challengeId: s.challengeId || null,
      challengeOutcome: s.challengeOutcome || null,
      hitZeroReputationToday: !!s.hitZeroReputationToday,
      lastSickLeaveDay: typeof s.lastSickLeaveDay === 'number' ? s.lastSickLeaveDay : 0,
      pmLive: s.pmLive
        ? { ...createInitialPmLiveState(cfg.openHour || 8), ...s.pmLive }
        : (parsed.gameMode === 'challenge' && s.challengeId === 'tv_marathon'
            ? createInitialPmLiveState(cfg.openHour || 8)
            : null),
      calendarForecast: hydratedForecast,
      officePolicies: (s.officePolicies && typeof s.officePolicies === 'object' && !Array.isArray(s.officePolicies)) ? s.officePolicies : {},
      activeBonusTask: s.activeBonusTask || null,
      lastBonusTaskOutcome: s.lastBonusTaskOutcome || null,
      resolvedDilemmaIds: Array.isArray(s.resolvedDilemmaIds) ? s.resolvedDilemmaIds : [],
      lastDilemmaDay: typeof s.lastDilemmaDay === 'number' ? s.lastDilemmaDay : 0,
      nextDilemmaDay: typeof s.nextDilemmaDay === 'number' ? s.nextDilemmaDay : ((s.lastDilemmaDay || 0) + 1 + Math.floor(Math.random() * 3)),
      dilemmaShownToday: !!s.dilemmaShownToday,
      pendingConsequences: Array.isArray(s.pendingConsequences) ? s.pendingConsequences : [],
      triggeredConsequencesToday: Array.isArray(s.triggeredConsequencesToday) ? s.triggeredConsequencesToday : [],
      pendingStaffEvent: s.pendingStaffEvent || null,
      moraleEventDoneToday: !!s.moraleEventDoneToday,
      weeklyStats: (s.weeklyStats && typeof s.weeklyStats === 'object')
        ? {
            served: 0, left: 0, revenue: 0, netProfit: 0, bonusTasksDone: 0, dilemmasDone: 0, days: [],
            ...s.weeklyStats
          }
        : { served: 0, left: 0, revenue: 0, netProfit: 0, bonusTasksDone: 0, dilemmasDone: 0, days: [] },
      weeklyHistory: Array.isArray(s.weeklyHistory) ? s.weeklyHistory : [],
      lastWeeklyEval: s.lastWeeklyEval || null,
      hadBrokenDeskToday: !!s.hadBrokenDeskToday,
      dailyEvent: s.dailyEvent || null,
      clerkStats: s.clerkStats || null,
      clerkEvaluation: s.clerkEvaluation || null,
      lastGrumbleNotifiedAt: 0,
      endOfDaySummary: s.endOfDaySummary || null,
      currentWave: s.currentWave || TRAFFIC_WAVES.STEADY,
      stats: {
        dailyServed: 0,
        dailyIncome: 0,
        dailyProblems: 0,
        dailyWalkouts: 0,
        dailyAppointments: 0,
        dailySpecialCompleted: 0,
        dailyCoffeesBrewed: 0,
        dailySelfServed: 0,
        dailyInfoDeskSaved: 0,
        dailyJustAskingBlocked: 0,
        dailySeniorPraises: 0,
        dailyComplaintPenalties: 0,
        dailyServedBeforeNoon: 0,
        dailyDocAssists: 0,
        totalServed: 0,
        totalIncome: 0,
        totalWalkouts: 0,
        totalProblems: 0,
        totalAppointments: 0,
        totalSpecialCompleted: 0,
        totalCoffeesBrewed: 0,
        totalServerFixes: 0,
        totalSelfServed: 0,
        totalBonusTasksCompleted: 0,
        totalDilemmasResolved: 0,
        bestDayServed: 0,
        peakReputation: 0,
        reputationSum: 0,
        reputationDays: 0,
        ...(s.stats || {})
      }
    });
    setTutorialStep(Math.min(Math.max(0, parsed.tutorialStep || 0), TUTORIAL_STEPS.length - 1));
    const targetState = parsed.gameState === 'endOfDay' ? 'endOfDay' : 'playing';
    setGameState(targetState);
    setSpeed(targetState === 'endOfDay' ? 0 : (parsed.gameMode === 'clerk' ? 1 : (parsed.gameMode === 'tutorial' ? 15 : 60)));
    setLoginModalOpen(false);
    setGameMenuOpen(false);
    setMyActiveTicket(null);
    setStoryCardModalData(null);
    setPmLivePrompt(null);
    setPmLiveGameOver(null);
    setTutorialBriefingOpen(false);
    tutorialBriefingShownKeyRef.current = null;
    setEodNoticesCollapsed(false);
    setNotifications([]);
    addNotification(customToast || `Mentés betöltve! (${cfg.selectedOffice?.name || 'Kormányablak'} — ${s.day}. nap)`, "success");
  };

  const hydrateSavePayload = (parsed, customToast = null) => {
    const s = parsed?.simState;
    const cfg = parsed?.setupConfig;
    if (
      !s || !cfg || !parsed?.gameMode ||
      !Array.isArray(s.desks) || !Array.isArray(s.queue) ||
      typeof s.time !== 'number' || typeof s.day !== 'number' || typeof s.money !== 'number' ||
      typeof cfg.openHour !== 'number' || typeof cfg.closeHour !== 'number'
    ) {
      throw new Error("Érvénytelen mentésfájl.");
    }
    const challengeTitle = parsed.gameMode === 'challenge'
      ? (getChallengeById(s.challengeId)?.title || null)
      : null;
    launchWithLoadingScreen(
      {
        mode: parsed.gameMode,
        officeName: cfg.selectedOffice?.name || 'Kormányablak Ügyfélszolgálat',
        challengeTitle
      },
      () => executeHydrateSavePayload(parsed, customToast)
    );
  };

  const handleLoadGameFromFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed || typeof parsed !== 'object') {
          throw new Error('Érvénytelen fájl.');
        }

        // 1. Unified v6 profile-only JSON
        if (parsed.type === 'kormanyablak_unified_save' && parsed.hasActiveSession === false) {
          applyProfileDataFromSave(parsed);
          addNotification('Teljes hivatali profil sikeresen betöltve!', 'success');
          return;
        }

        // 2. Legacy standalone Citizen Passport JSON
        if (
          parsed.type === 'kormanyablak_citizen_passport' ||
          (!parsed.simState && parsed.type !== 'kormanyablak_unified_save' && (parsed.citizenPassport || (parsed.stamps && typeof parsed.stamps === 'object')))
        ) {
          const incoming = parsed.citizenPassport || parsed;
          if (!incoming || typeof incoming !== 'object' || typeof incoming.stamps !== 'object') {
            throw new Error('Érvénytelen útlevél fájl.');
          }
          applyProfileDataFromSave({
            citizenPassport: incoming,
            officeRatings: parsed.officeRatings
          });
          addNotification('Régi Állampolgári Útlevél mentés sikeresen beolvasva!', 'success');
          return;
        }

        // 3. Full Game Save (v1–v5 legacy OR v6 with active simState)
        hydrateSavePayload(parsed);
      } catch (err) {
        setSystemAlert({
          title: "Hibás mentésfájl",
          message: "A kiválasztott fájl nem érvényes Kormányablak Szimulátor mentés, profil vagy útlevél (.json)!",
          type: "error"
        });
      }
    };
    reader.readAsText(file);
  };

  const handleResumeCareerAutosave = () => {
    const saved = loadCareerAutosave() || careerAutosave;
    if (!saved) {
      addNotification("Nem található betölthető automatikus Karrier-mentés.", "info");
      return;
    }
    try {
      const fromStory = Boolean(saved.isStorySession);
      setStorySessionActive(fromStory);
      setActiveStoryChapterId(fromStory ? 'chapter_3' : null);
      hydrateSavePayload(saved, `Karrier-mentés betöltve! (${saved.setupConfig?.selectedOffice?.name || 'Kormányablak'} — ${saved.simState?.day || 1}. nap)`);
    } catch (err) {
      clearCareerAutosave();
      setCareerAutosave(null);
      setSystemAlert({
        title: "Sérült automatikus mentés",
        message: "Az automatikus Karrier-mentés adatai megsérültek, ezért törlésre került.",
        type: "error"
      });
    }
  };

  const handleClearCareerAutosave = () => {
    clearCareerAutosave();
    setCareerAutosave(null);
    addNotification("Automatikus Karrier-mentés törölve.", "info");
  };

  // Automatikus Karrier-mentés: napindításkor, napzáráskor (bármilyen EOD változásnál), 5mp-enként játék közben és lap elhagyásakor
  useEffect(() => {
    if (modeLoadingRef.current || gameMode !== 'normal' || (gameState !== 'playing' && gameState !== 'endOfDay')) return;
    const saved = saveCareerAutosave(buildSavePayload(simState, setupConfig, {
      gameMode,
      gameState,
      includeCareerAutosave: false
    }));
    if (saved) setCareerAutosave(saved);
  }, [
    gameMode,
    gameState,
    simState.day,
    gameState === 'endOfDay' ? simState : null
  ]);

  useEffect(() => {
    const flushAutosave = (updateState = true) => {
      if (modeLoadingRef.current || gameModeRef.current !== 'normal') return;
      const gs = gameStateRef.current;
      if (gs !== 'playing' && gs !== 'endOfDay') return;
      const saved = saveCareerAutosave(buildSavePayload(simStateRef.current, setupConfigRef.current, {
        gameMode: gameModeRef.current,
        gameState: gs,
        includeCareerAutosave: false
      }));
      if (saved && updateState) setCareerAutosave(saved);
    };
    const timer = setInterval(() => {
      if (gameModeRef.current === 'normal' && gameStateRef.current === 'playing') {
        flushAutosave(true);
      }
    }, 5000);
    const onUnload = () => flushAutosave(false);
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flushAutosave(false);
    };
    window.addEventListener('beforeunload', onUnload);
    window.addEventListener('pagehide', onUnload);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      clearInterval(timer);
      window.removeEventListener('beforeunload', onUnload);
      window.removeEventListener('pagehide', onUnload);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const openKauLogin = () => {
    initAudio();
    if (kauSession && kauSession.authenticated) {
      setLoginModalOpen(true);
      return;
    }
    setLoginModalOpen(false);
    setGameState('kauLogin');
  };

  const handleKauLogout = () => {
    clearKauSession();
    setKauSession(null);
    setLoginModalOpen(false);
  };

  const openImpresszumModal = () => {
    setSystemAlert({
      title: 'Impresszum',
      type: 'info',
      message: (
        <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
          <div className="flex flex-col items-center text-center bg-slate-50 border border-slate-200 rounded p-3.5 space-y-1.5">
            <AltCoatOfArmsIcon className="w-24 sm:w-28 h-auto block shrink-0" />
            <div className="text-sm font-extrabold text-slate-900 tracking-tight">
              Kormányablak Szimulátor
            </div>
            <div className="text-[11px] font-semibold text-slate-600">
              Közigazgatási szimulációs webalkalmazás
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded p-3 space-y-1.5">
            <div>
              <span className="font-bold text-slate-600">Üzemeltető és alkotó: </span>
              <strong className="text-slate-900">Haga Gergely</strong>
            </div>
            {isIndie2GoHost() && (
              <div>
                <span className="font-bold text-slate-600">Kiadás és tárhely: </span>
                <span className="text-slate-800">
                  <strong>Indie 2 Go</strong> portálkiadás (a portál saját sütijeire és adatkezelésére az{' '}
                  <a
                    href="https://indie2go.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-mo-blue hover:text-mo-blue-dark font-bold"
                  >
                    indie2go.com
                  </a>{' '}
                  szabályzata irányadó)
                </span>
              </div>
            )}
            <div>
              <span className="font-bold text-slate-600">Kapcsolattartási e-mail: </span>
              <a href="mailto:hagagergo@gmail.com" className="underline text-mo-blue hover:text-mo-blue-dark font-bold">
                hagagergo@gmail.com
              </a>
            </div>
            <div>
              <span className="font-bold text-slate-600">Forráskód és projektoldal: </span>
              <a
                href="https://github.com/gergelyhaga/kormanyablakszimulator"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-mo-blue hover:text-mo-blue-dark font-bold break-all"
              >
                https://github.com/gergelyhaga/kormanyablakszimulator
              </a>
            </div>
          </div>
          <div className="bg-blue-50/70 border border-blue-200 rounded p-3 space-y-1.5 text-[11px] text-slate-700 leading-relaxed">
            <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
              <i className="fa-solid fa-gavel text-mo-blue shrink-0" aria-hidden="true"></i>
              <span>Paródia jelleg és jogi álláspont</span>
            </div>
            <p>
              A <strong>Kormányablak Szimulátor</strong> független, ingyenes, non-profit és reklámmentes, szatirikus böngészős játék (paródia). Nem áll kapcsolatban a magyar államigazgatási szervekkel, hivatalos hatósági ügyintézésre nem alkalmas, és valódi személyazonosítást vagy adatgyűjtést nem végez.
            </p>
            <p>
              <strong>Valós elnevezések — valódi állami jelképek nélkül:</strong> álláspontom szerint a közismert közigazgatási elnevezések (pl. Kormányablak, KEK KH, hazai hivatali helyszínek) szatirikus, nem kereskedelmi és megtévesztést kizáró megidézése a paródia és stílusutánzat szabadsága (<em>1999. évi LXXVI. törvény (Szjt.) 34/A. §</em>) mentén elfogadható. Ugyanakkor <strong>Magyarország hivatalos címerét, zászlaját és eredeti állami logóit tudatosan mellőzöm</strong>: a megjelenő embléma egyedi, szatirikus paródia-grafika (pecsétnyomó, dossziék, iratköteges csiga), tiszteletben tartva a <em>2011. évi CCII. törvény</em> rendelkezéseit.
            </p>
            <p>
              <strong>Jóhiszemű együttműködés:</strong> bármely jogosult vagy hatóság észrevétele esetén a fenti e-mail-címen keresztül gyorsan és együttműködően reagálok.
            </p>
          </div>
          <p className="text-[11px] text-slate-700 bg-slate-50 border border-slate-200 rounded p-2.5 leading-relaxed">
            <strong>Forráskód és licenc:</strong> A szimulátor saját forráskódját és egyedi grafikáit a{' '}
            <a
              href="https://polyformproject.org/licenses/noncommercial/1.0.0"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-mo-blue hover:text-mo-blue-dark font-semibold"
            >
              PolyForm Noncommercial License 1.0.0
            </a>{' '}
            feltételei mellett teszem közzé (kizárólag nem kereskedelmi felhasználásra).
          </p>
          <p className="text-[10px] text-slate-500 border-t border-slate-200 pt-2 leading-relaxed">
            Ikonok: Font Awesome 6 Free (
            <a
              href="https://fontawesome.com/license/free"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-mo-blue hover:text-mo-blue-dark font-semibold"
            >
              CC BY 4.0
            </a>
            ) • Keretrendszerek: React, Vite, Tailwind CSS (MIT) • Betűtípusok: Open Sans (SIL OFL 1.1), Roboto Mono (Apache 2.0) via Bunny Fonts • Háttérzene:{' '}
            <a
              href="https://pixabay.com/music/beats-lofi-study-calm-peaceful-chill-hop-112191/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-mo-blue hover:text-mo-blue-dark font-semibold"
            >
              Lofi Study (Pixabay)
            </a>{' '}
            • Céges buli zene:{' '}
            <a
              href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1200091"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-mo-blue hover:text-mo-blue-dark font-semibold"
            >
              „Disco con Tutti”
            </a>{' '}
            — Kevin MacLeod (incompetech.com,{' '}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-mo-blue hover:text-mo-blue-dark font-semibold"
            >
              CC BY 4.0
            </a>
            ) • Hangeffektek és fanfár: Web Audio API • Grafikák: egyedi SVG-k.
          </p>
        </div>
      )
    });
  };

  const handleModeSelect = (mode, opts = {}) => {
    if (!opts?.keepStorySession) {
      setStorySessionActive(false);
      setActiveStoryChapterId(null);
    }
    if (mode === 'challenge') {
      setSetupConfig(prev => ({ ...prev, openHour: 8, closeHour: 16 }));
    } else if (mode === 'normal' || mode === 'sandbox') {
      setSetupConfig(prev => ({ ...prev, openHour: 10, closeHour: 14 }));
    }
    setGameMode(mode);
    setLoginModalOpen(false);
    if (mode === 'tutorial') {
      setSetupConfig(prev => ({ ...prev, openHour: 13, closeHour: 14 }));
      setTutorialStep(getTutorialStepIndex('setup_welcome'));
      setTutorialCollapsed(false);
      tutorialBriefingShownKeyRef.current = null;
    } else if (mode === 'customer') {
      setSetupConfig(prev => ({ ...prev, openHour: 8, closeHour: 16 }));
    } else if (mode === 'clerk') {
      setSetupConfig(prev => ({ ...prev, openHour: 8, closeHour: 12 }));
    }
    setGameState('setup');
  };

  const handleOpenStoryHub = () => {
    stopCeremonyMusic();
    setLoginModalOpen(false);
    setStorySessionActive(false);
    setActiveStoryChapterId(null);
    setStoryTransitionChapterId(null);
    setGameState('storyHub');
  };

  const resolveStoryHomeOffice = useCallback(() => {
    const homeId = storyProgressRef.current?.homeOfficeId;
    if (!homeId) return null;
    return REAL_OFFICES.find((o) => o.id === homeId) || null;
  }, []);

  const launchStoryChapterDirectOrSetup = useCallback((chapterId, opts = {}) => {
    const ch = STORY_CHAPTER_BY_ID[chapterId];
    if (!ch) return;
    if (!isStoryChapterUnlocked(chapterId, storyProgressRef.current?.completedChapters || [])) {
      addNotification('Ez a fejezet még zárolva van — teljesítsd előbb az előző fejezetet!', 'info');
      return;
    }
    if (chapterId === 'prologue' && !opts.skipOpeningIntro && !storyProgressRef.current?.introSeen) {
      commitStoryProgress((prev) => ({
        ...prev,
        introSeen: true
      }));
      setStorySessionActive(true);
      setActiveStoryChapterId('prologue');
      setStoryIntroModal({
        variant: 'opening',
        launchAfterChapterId: 'prologue',
        autoAdvanceOnEnd: true
      });
      return;
    }

    const homeOffice = resolveStoryHomeOffice();
    setStorySessionActive(true);
    storySessionActiveRef.current = true;
    setActiveStoryChapterId(ch.id);

    if (homeOffice && ch.mode !== 'challenge') {
      const nextHours = ch.mode === 'clerk'
        ? { openHour: 8, closeHour: 12 }
        : ch.mode === 'customer'
        ? { openHour: 8, closeHour: 16 }
        : { openHour: 10, closeHour: 14 };
      const nextCfg = { ...setupConfigRef.current, selectedOffice: homeOffice, ...nextHours };
      setupConfigRef.current = nextCfg;
      setSetupConfig(nextCfg);
    }

    // Zökkenőmentes közvetlen indítás: 1. fejezet (Ügyintéző) és Végső fejezet (Szabadjáték)
    // már ismert saját hivatal esetén nem dob vissza az általános előkészítőre!
    if ((chapterId === 'chapter_1' || chapterId === 'epilogue') && homeOffice) {
      const directMode = ch.mode;
      const openHour = directMode === 'clerk' ? 8 : 10;
      const closeHour = directMode === 'clerk' ? 12 : 14;
      setGameMode(directMode);
      gameModeRef.current = directMode;
      const directCfg = { ...setupConfigRef.current, selectedOffice: homeOffice, openHour, closeHour };
      setupConfigRef.current = directCfg;
      setSetupConfig(directCfg);
      actionsRef.current.startGame?.({ mode: directMode, office: homeOffice, openHour, closeHour });
      return;
    }

    handleModeSelect(ch.mode, { keepStorySession: true });
  }, [commitStoryProgress, resolveStoryHomeOffice]);

  const handleLaunchStoryChapter = (chapterId) => {
    launchStoryChapterDirectOrSetup(chapterId);
  };

  const handleStoryIntroAdvance = useCallback(() => {
    const current = storyIntroModal;
    setStoryIntroModal(null);
    if (!current) return;
    if (current.nextTransitionChapterId) {
      setStoryTransitionChapterId(current.nextTransitionChapterId);
      return;
    }
    if (current.launchAfterChapterId) {
      launchStoryChapterDirectOrSetup(current.launchAfterChapterId, { skipOpeningIntro: true });
      return;
    }
  }, [storyIntroModal, launchStoryChapterDirectOrSetup]);

  const handleReturnToStoryHub = () => {
    cancelDayTransition();
    stopCeremonyMusic();
    stopOfficeBgm();
    stopPartyBgm();
    setSpeed(0);
    setDiplomaModalOpen(false);
    setCareerFinaleModalOpen(false);
    setRatingTerminalData(null);
    setStoryCardModalData(null);
    setStoryTransitionChapterId(null);
    setTutorialBriefingOpen(false);
    tutorialBriefingShownKeyRef.current = null;
    setTicketModalOpen(false);
    setMyActiveTicket(null);
    setActiveCitizenChain(null);
    setActiveBooking(null);
    setGameMenuOpen(false);
    setInGameGuideOpen(false);
    setMobileGreyMenuOpen(false);
    setExitModalOpen(false);
    setPmLivePrompt(null);
    setPmLiveGameOver(null);
    setStorySessionActive(false);
    setActiveStoryChapterId(null);
    setGameState('storyHub');
  };

  const handleOpenHourChange = (newHour) => {
    const prevCfg = setupConfigRef.current;
    const clampedOpen = Math.max(6, Math.min(12, Math.floor(newHour)));
    const prevOpen = prevCfg.openHour;
    const prevClose = prevCfg.closeHour;
    const nextClose = prevClose < clampedOpen + 2 ? Math.min(22, clampedOpen + 2) : prevClose;
    if (clampedOpen === prevOpen && nextClose === prevClose) return;
    setupConfigRef.current = { ...prevCfg, openHour: clampedOpen, closeHour: nextClose };
    setSetupConfig(prev => ({ ...prev, openHour: clampedOpen, closeHour: nextClose }));
    setSimState(prev => ({
      ...prev,
      desks: prev.desks.map(d => d.clerk ? {
        ...d,
        clerk: adaptClerkShiftToHours(d.clerk, clampedOpen, nextClose, prevOpen, prevClose)
      } : d)
    }));
  };

  const handleCloseHourChange = (newHour) => {
    const prevCfg = setupConfigRef.current;
    const prevOpen = prevCfg.openHour;
    const prevClose = prevCfg.closeHour;
    const clampedClose = Math.max(prevOpen + 2, Math.min(22, Math.floor(newHour)));
    if (clampedClose === prevClose) return;
    setupConfigRef.current = { ...prevCfg, closeHour: clampedClose };
    setSetupConfig(prev => ({ ...prev, closeHour: clampedClose }));
    setSimState(prev => ({
      ...prev,
      desks: prev.desks.map(d => d.clerk ? {
        ...d,
        clerk: adaptClerkShiftToHours(d.clerk, prevOpen, clampedClose, prevOpen, prevClose)
      } : d)
    }));
  };

  const executeStartGame = (overrideOpts = null) => {
    initAudio();
    if (audioEnabled) {
      ensureOfficeBgm();
    }
    if (clerkLockTimerRef.current) {
      clearTimeout(clerkLockTimerRef.current);
      clerkLockTimerRef.current = null;
    }
    clerkActionLockRef.current = false;
    setClerkActionLock(false);
    citizenWaitEventRef.current = null;
    usedCitizenWaitEventsRef.current = [];
    citizenEventNextAtRef.current = 0;
    setCitizenWaitEvent(null);
    setCareerFinaleModalOpen(false);
    const activeMode = overrideOpts?.mode || gameModeRef.current || gameMode;
    const office = overrideOpts?.office || setupConfigRef.current?.selectedOffice || setupConfig.selectedOffice || REAL_OFFICES[0];

    // Saját történet-hivatal rögzítése a folyamatos kampányélményért
    if (storySessionActiveRef.current && office?.id && activeMode !== 'challenge') {
      const prevStory = storyProgressRef.current || loadStoryProgress();
      if (!prevStory.homeOfficeId || activeMode === 'customer') {
        commitStoryProgress({
          ...prevStory,
          homeOfficeId: String(office.id),
          homeOfficeName: office.name || 'Kormányablak'
        });
      }
    }

    if (activeMode === 'customer') {
      const desksCount = office.defaultDesks || 6;
      const usedNames = [];
      const generatedDesks = Array.from({ length: desksCount }, (_, i) => {
        const prof = generateClerkProfile(usedNames);
        usedNames.push(prof.name);
        return {
          id: i + 1,
          activeCustomer: null,
          condition: 100,
          level: 1,
          specialTrainings: SPECIAL_CASES.map(s => s.id),
          clerk: { shiftStart: 8, shiftEnd: 16, ...prof, dailyServed: 0 }
        };
      });

      let startSec = 8 * 3600 + 300;
      let bookingObj = null;
      let initCount = 6;
      let initWave = TRAFFIC_WAVES.STEADY;

      if (citizenSetupConfig.mode === 'eAppointment') {
        const slot = CITIZEN_E_APPOINTMENT_SLOTS[citizenSetupConfig.slotIndex] || CITIZEN_E_APPOINTMENT_SLOTS[0];
        const slotSeconds = slot.hour * 3600 + slot.minute * 60;
        startSec = Math.max(8 * 3600, slotSeconds - 720);
        bookingObj = {
          pin: citizenSetupConfig.pin,
          slotLabel: slot.label,
          slotSeconds,
          kind: citizenSetupConfig.bookingKind,
          categoryId: citizenSetupConfig.bookingCategoryId,
          chainId: citizenSetupConfig.bookingChainId,
          redeemed: false
        };
      } else {
        const preset = CITIZEN_WALKIN_PRESETS.find(p => p.id === citizenSetupConfig.walkinPreset) || CITIZEN_WALKIN_PRESETS[0];
        startSec = preset.hour * 3600 + preset.minute * 60;
        if (preset.waveKey === 'RUSH') {
          initCount = 9;
          initWave = TRAFFIC_WAVES.RUSH;
        } else if (preset.waveKey === 'CALM') {
          initCount = 4;
          initWave = TRAFFIC_WAVES.CALM;
        }
      }

      let initQ = [];
      for (let i = 0; i < initCount; i++) {
        initQ = enqueueCustomer(initQ, generateCustomer({ currentDay: 1, unlockedCategories: ALL_CATEGORY_IDS }));
      }
      const savedOfficeRep = getSavedOfficeReputation(office.id);

      setActiveBooking(bookingObj);
      setActiveCitizenChain(null);
      setRatingTerminalData(null);
      setTicketModalOpen(false);
      citizenVisitCanceledRef.current = false;
      setDailyEventBannerDismissed(false);
      setGameState('playing');
      setSpeed(60);
      setSimState({
        time: startSec,
        day: 1,
        money: 0,
        reputation: savedOfficeRep,
        repProgressCounter: 0,
        lastDecreeDay: 0,
        careerFinaleCompleted: false,
        careerEndlessMode: false,
        desks: generatedDesks,
        queue: initQ,
        guards: 1,
        itAdmins: 1,
        waitingRoomUpgrades: [],
        serverStatus: 'online',
        serverFixTimer: 0,
        coffeeBoostLeft: 0,
        autoCoffeeUnlocked: false,
        currentWave: initWave,
        waveTimer: 1200,
        endOfDaySummary: null,
        dailyEvent: null,
        clerkStats: null,
        clerkEvaluation: null,
        lastGrumbleNotifiedAt: 0,
        unlockedCategories: ALL_CATEGORY_IDS,
        revealedCategories: ALL_CATEGORY_IDS,
        autoCoffeeRevealed: true,
        unlockedSpecialDevs: SPECIAL_CASES.map(s => s.id),
        revealedSpecials: SPECIAL_CASES.map(s => s.id),
        purchasedDevelopmentsCount: 0,
        consecutiveAppointmentCalls: 0,
        insolvencyDays: 0,
        challengeId: null,
        challengeOutcome: null,
        hitZeroReputationToday: false,
        lastSickLeaveDay: 0,
        pmLive: null,
        stats: {
          dailyServed: 0,
          dailyIncome: 0,
          dailyProblems: 0,
          dailyWalkouts: 0,
          dailyAppointments: 0,
          dailySpecialCompleted: 0,
          dailyCoffeesBrewed: 0,
          dailySelfServed: 0,
          dailyInfoDeskSaved: 0,
          dailyJustAskingBlocked: 0,
          dailySeniorPraises: 0,
          dailyComplaintPenalties: 0,
          totalServed: 0,
          totalIncome: 0,
          totalWalkouts: 0,
          totalProblems: 0,
          totalAppointments: 0,
          totalSpecialCompleted: 0,
          totalCoffeesBrewed: 0,
          totalServerFixes: 0,
          totalSelfServed: 0,
          bestDayServed: 0,
          peakReputation: 0,
          reputationSum: 0,
          reputationDays: 0
        }
      });
      setStoryCardModalData(null);
      setPmLivePrompt(null);
      setPmLiveGameOver(null);
      setTutorialBriefingOpen(false);
      tutorialBriefingShownKeyRef.current = null;
      setMyActiveTicket(null);
      setNotifications([]);
      setGameMenuOpen(false);
      setSetupConfig(prev => ({ ...prev, openHour: 8, closeHour: 16 }));
      addNotification(
        bookingObj
          ? `Üdvözöljük (${office.name})! Nyissa meg a Kioszkot és üsse be az E-Időpont PIN-kódját (${bookingObj.pin})!`
          : `Üdvözöljük (${office.name})! Nyissa meg a Sorszámhúzó Kioszkot és válasszon ügyet vagy többablakos láncot!`,
        "info"
      );
      return;
    }

    if (activeMode === 'clerk') {
      const usedNames = [];
      const clerkDesks = Array.from({ length: 4 }, (_, i) => {
        if (i === 0) {
          return {
            id: 1,
            isPlayerDesk: true,
            activeCustomer: null,
            interruption: null,
            condition: 100,
            level: 2,
            specialTrainings: [],
            clerk: { name: 'ÖN (Szolgálatban)', traitId: null, shiftStart: 8, shiftEnd: 12, dailyServed: 0 }
          };
        }
        const prof = generateClerkProfile(usedNames);
        usedNames.push(prof.name);
        return {
          id: i + 1,
          isPlayerDesk: false,
          activeCustomer: null,
          interruption: null,
          condition: 100,
          level: 1,
          specialTrainings: [],
          clerk: { shiftStart: 8, shiftEnd: 12, ...prof, dailyServed: 0 }
        };
      });
      let initClerkQueue = [];
      for (let i = 0; i < 4; i++) {
        initClerkQueue = enqueueCustomer(
          initClerkQueue,
          generateCustomer({ currentDay: 1, unlockedCategories: ALL_CATEGORY_IDS, allowSpecial: false })
        );
      }
      setActiveTab('desks');
      setDailyEventBannerDismissed(false);
      setSetupConfig(prev => ({ ...prev, openHour: 8, closeHour: 12 }));
      setGameState('playing');
      setSpeed(1);
      const clerkStoryBonuses = storySessionActiveRef.current
        ? computeStoryBonuses(storyProgressRef.current?.completedChapters || [])
        : { clerkStartRepBonus: 0, clerkStartCommissionBonus: 0 };
      setSimState({
        time: 8 * 3600,
        day: 1,
        money: 0,
        reputation: Math.min(100, 85 + clerkStoryBonuses.clerkStartRepBonus),
        repProgressCounter: 0,
        lastDecreeDay: 0,
        careerFinaleCompleted: false,
        careerEndlessMode: false,
        desks: clerkDesks,
        queue: initClerkQueue,
        guards: 1,
        itAdmins: 1,
        waitingRoomUpgrades: [],
        serverStatus: 'online',
        serverFixTimer: 0,
        coffeeBoostLeft: 0,
        autoCoffeeUnlocked: false,
        autoCoffeeRevealed: false,
        currentWave: TRAFFIC_WAVES.CALM,
        waveTimer: 900,
        endOfDaySummary: null,
        dailyEvent: null,
        clerkStats: { served: 0, perfect: 0, mistakes: 0, commission: clerkStoryBonuses.clerkStartCommissionBonus, streak: 0, bestStreak: 0, energy: 100 },
        clerkEvaluation: null,
        lastGrumbleNotifiedAt: 0,
        unlockedCategories: ALL_CATEGORY_IDS,
        revealedCategories: ALL_CATEGORY_IDS,
        unlockedSpecialDevs: [],
        revealedSpecials: [],
        purchasedDevelopmentsCount: 0,
        consecutiveAppointmentCalls: 0,
        insolvencyDays: 0,
        challengeId: null,
        challengeOutcome: null,
        hitZeroReputationToday: false,
        lastSickLeaveDay: 0,
        pmLive: null,
        stats: {
          dailyServed: 0,
          dailyIncome: 0,
          dailyProblems: 0,
          dailyWalkouts: 0,
          dailyAppointments: 0,
          dailySpecialCompleted: 0,
          dailyCoffeesBrewed: 0,
          dailySelfServed: 0,
          dailyInfoDeskSaved: 0,
          dailyJustAskingBlocked: 0,
          dailySeniorPraises: 0,
          dailyComplaintPenalties: 0,
          totalServed: 0,
          totalIncome: 0,
          totalWalkouts: 0,
          totalProblems: 0,
          totalAppointments: 0,
          totalSpecialCompleted: 0,
          totalCoffeesBrewed: 0,
          totalServerFixes: 0,
          totalSelfServed: 0,
          bestDayServed: 0,
          peakReputation: 0,
          reputationSum: 0,
          reputationDays: 0
        }
      });
      setStoryCardModalData(null);
      setPmLivePrompt(null);
      setPmLiveGameOver(null);
      setTutorialBriefingOpen(false);
      tutorialBriefingShownKeyRef.current = null;
      setMyActiveTicket(null);
      setNotifications([]);
      setGameMenuOpen(false);
      addNotification(`${office.name}: Belépett az 1. ablak ügyintézői szolgálatába (08:00–12:00). Hívja be az első állampolgárt!`, "info");
      return;
    }

    const challengeScenario = gameMode === 'challenge' ? getChallengeById(selectedChallengeId) : null;
    const effectiveOpen = gameMode === 'tutorial'
      ? 13
      : (challengeScenario ? (challengeScenario.openHour || 8) : setupConfig.openHour);
    const effectiveClose = gameMode === 'tutorial'
      ? 14
      : (challengeScenario ? (challengeScenario.closeHour || 16) : setupConfig.closeHour);
    if (gameMode === 'tutorial') {
      setSetupConfig(prev => ({ ...prev, openHour: 13, closeHour: 14 }));
      setTutorialStep(getTutorialStepIndex('open_menu'));
      setTutorialCollapsed(false);
    } else if (challengeScenario) {
      setSetupConfig(prev => ({ ...prev, openHour: effectiveOpen, closeHour: effectiveClose }));
    }

    const initialUnlockedCategories = activeMode === 'sandbox'
      ? ALL_CATEGORY_IDS
      : (challengeScenario ? [...challengeScenario.unlockedCategories] : [1]);
    const initialRevealedCategories = activeMode === 'sandbox'
      ? ALL_CATEGORY_IDS
      : (challengeScenario ? [...challengeScenario.unlockedCategories] : [1]);
    const initialSpecialDevs = activeMode === 'sandbox'
      ? SPECIAL_CASES.map(s => s.id)
      : (challengeScenario?.unlockedSpecialDevs ? [...challengeScenario.unlockedSpecialDevs] : []);
    const initialRevealedSpecials = activeMode === 'sandbox'
      ? SPECIAL_CASES.map(s => s.id)
      : (challengeScenario?.unlockedSpecialDevs ? [...challengeScenario.unlockedSpecialDevs] : []);

    const deskCount = challengeScenario ? challengeScenario.startDesks : 2;
    const hiredCount = challengeScenario ? challengeScenario.startHired : 2;
    const usedManagerNames = [];
    let initialDesks = Array.from({ length: deskCount }, (_, i) => {
      let clerk = null;
      if (i < hiredCount) {
        const prof = generateClerkProfile(usedManagerNames);
        usedManagerNames.push(prof.name);
        clerk = { shiftStart: effectiveOpen, shiftEnd: effectiveClose, ...prof, dailyServed: 0 };
      }
      return {
        id: i + 1,
        activeCustomer: null,
        interruption: null,
        condition: 100,
        level: 1,
        specialTrainings: [],
        clerk
      };
    });

    let initialSickDesk = null;
    if (challengeScenario?.guaranteedSickLeave) {
      const sickRoll = rollMorningSickLeave(initialDesks, 1, 0, true);
      initialDesks = sickRoll.desks;
      initialSickDesk = sickRoll.sickDesk;
    }

    const initialDailyEvent = challengeScenario?.forcedDailyEventId
      ? (DAILY_EVENTS.find(ev => ev.id === challengeScenario.forcedDailyEventId) || null)
      : null;

    const officeProfile = getOfficeCareerProfile(office);
    const storyBonuses = storySessionActiveRef.current
      ? computeStoryBonuses(storyProgressRef.current?.completedChapters || [])
      : {
          clerkStartRepBonus: 0,
          clerkStartCommissionBonus: 0,
          careerStartMoneyBonus: 0,
          careerStartRepBonus: 0,
          challengeStartMoneyBonus: 0,
          challengeStartRepBonus: 0,
          sandboxFullRep: false,
          sandboxAutoCoffee: false
        };
    let startMoney = activeMode === 'normal'
      ? officeProfile.startMoney + storyBonuses.careerStartMoneyBonus
      : 65000;
    if (activeMode === 'tutorial') startMoney = 240000;
    if (activeMode === 'sandbox') startMoney = 999999999;
    if (challengeScenario) startMoney = challengeScenario.startMoney + storyBonuses.challengeStartMoneyBonus;
    const startRep = challengeScenario
      ? Math.min(95, challengeScenario.startReputation + storyBonuses.challengeStartRepBonus)
      : activeMode === 'normal'
      ? Math.min(95, 78 + storyBonuses.careerStartRepBonus)
      : activeMode === 'sandbox'
      ? (storyBonuses.sandboxFullRep ? 100 : 82)
      : 82;
    const startAutoCoffee = activeMode === 'sandbox' && Boolean(storyBonuses.sandboxAutoCoffee);
    const startInsolvencyDays = challengeScenario ? (challengeScenario.startInsolvencyDays || 0) : 0;

    if (
      activeMode === 'sandbox' &&
      storySessionActiveRef.current &&
      isStoryChapterUnlocked('epilogue', storyProgressRef.current?.completedChapters || [])
    ) {
      markStoryChapterCompleted('epilogue', { showTransition: true });
    }

    let initialQueue = [];
    if (activeMode === 'tutorial') {
      initialQueue = [
        generateCustomer({ currentDay: 1, unlockedCategories: initialUnlockedCategories }),
        generateCustomer({ currentDay: 1, unlockedCategories: initialUnlockedCategories })
      ];
    }

    setSandboxWaveOverride('AUTO');
    setSandboxSpawnMultiplier(1.0);
    setDailyEventBannerDismissed(false);
    setGameState('playing');
    setSpeed(activeMode === 'tutorial' ? 15 : 60);
    setActiveDilemmaModal(null);
    setBonusTaskOfferModal(null);
    setWeeklyEvalModal(null);
    pendingMorningOfferRef.current = null;
    setSimState({
      time: effectiveOpen * 3600,
      day: 1,
      money: startMoney,
      reputation: startRep,
      repProgressCounter: 0,
      lastDecreeDay: 0,
      careerFinaleCompleted: false,
      careerEndlessMode: false,
      desks: initialDesks,
      queue: initialQueue,
      guards: 0,
      itAdmins: 0,
      waitingRoomUpgrades: [],
      serverStatus: 'online',
      serverFixTimer: 0,
      coffeeBoostLeft: 0,
      autoCoffeeUnlocked: startAutoCoffee,
      autoCoffeeRevealed: activeMode === 'sandbox',
      currentWave: TRAFFIC_WAVES.CALM,
      waveTimer: 900,
      endOfDaySummary: null,
      dailyEvent: initialDailyEvent,
      clerkStats: null,
      clerkEvaluation: null,
      lastGrumbleNotifiedAt: 0,
      unlockedCategories: initialUnlockedCategories,
      revealedCategories: initialRevealedCategories,
      unlockedSpecialDevs: initialSpecialDevs,
      revealedSpecials: initialRevealedSpecials,
      purchasedDevelopmentsCount: 0,
      consecutiveAppointmentCalls: 0,
      insolvencyDays: startInsolvencyDays,
      challengeId: challengeScenario ? challengeScenario.id : null,
      challengeOutcome: null,
      hitZeroReputationToday: startRep <= 0,
      lastSickLeaveDay: initialSickDesk ? 1 : 0,
      pmLive: challengeScenario?.isPmLiveChallenge ? createInitialPmLiveState(effectiveOpen) : null,
      calendarForecast: gameMode === 'normal' ? ensureCalendarForecast([], 1, initialDailyEvent?.id || null) : [],
      officePolicies: {},
      activeBonusTask: null,
      lastBonusTaskOutcome: null,
      resolvedDilemmaIds: [],
      lastDilemmaDay: 0,
      dilemmaShownToday: false,
      staffEventShownToday: false,
      pendingConsequences: [],
      triggeredConsequencesToday: [],
      pendingStaffEvent: null,
      moraleEventDoneToday: false,
      weeklyStats: { served: 0, left: 0, revenue: 0, netProfit: 0, bonusTasksDone: 0, dilemmasDone: 0, days: [] },
      weeklyHistory: [],
      lastWeeklyEval: null,
      hadBrokenDeskToday: false,
      stats: {
        dailyServed: 0,
        dailyIncome: 0,
        dailyProblems: 0,
        dailyWalkouts: 0,
        dailyAppointments: 0,
        dailySpecialCompleted: 0,
        dailyCoffeesBrewed: 0,
        dailySelfServed: 0,
        dailyInfoDeskSaved: 0,
        dailyJustAskingBlocked: 0,
        dailySeniorPraises: 0,
        dailyComplaintPenalties: 0,
        dailyServedBeforeNoon: 0,
        dailyDocAssists: 0,
        totalServed: 0,
        totalIncome: 0,
        totalWalkouts: 0,
        totalProblems: 0,
        totalAppointments: 0,
        totalSpecialCompleted: 0,
        totalCoffeesBrewed: 0,
        totalServerFixes: 0,
        totalSelfServed: 0,
        totalBonusTasksCompleted: 0,
        totalDilemmasResolved: 0,
        bestDayServed: 0,
        peakReputation: 0,
        reputationSum: 0,
        reputationDays: 0
      }
    });
    setStoryCardModalData(null);
    setPmLivePrompt(null);
    setPmLiveGameOver(null);
    setTutorialBriefingOpen(false);
    tutorialBriefingShownKeyRef.current = null;
    setEodNoticesCollapsed(false);
    setMyActiveTicket(null);
    setNotifications([]);
    setGameMenuOpen(false);
    clearAllDeskFeedback();
    if (gameMode === 'normal' || gameMode === 'challenge' || gameMode === 'sandbox') {
      triggerOpeningTransition({
        day: 1,
        officeName: office.name,
        openHour: effectiveOpen,
        closeHour: effectiveClose,
        eventTitle: challengeScenario ? challengeScenario.title : (initialDailyEvent?.title || 'Átlagos ügyfélforgalom'),
        eventDesc: challengeScenario ? '' : (initialDailyEvent?.desc || ''),
        eventIcon: challengeScenario ? (challengeScenario.icon || 'fa-flag') : (initialDailyEvent?.icon || 'fa-calendar-day'),
        subtitle: challengeScenario
          ? challengeScenario.goalSummary
          : (gameMode === 'sandbox' ? 'Rendkívüli Hatáskör aktiválva — minden ügykör elérhető.' : 'Sikeres ügyfélfogadást kívánunk!')
      });
    }
    if (challengeScenario) {
      addNotification(
        `Küldetés — ${challengeScenario.title}: ${challengeScenario.goalSummary}`,
        'warning'
      );
      if (challengeScenario.isPmLiveChallenge) {
        addNotification(
          'ÉLŐ ADÁS INDULT: A Miniszterelnök úr saját stábjával megérkezett a pult elé! Tartsa 0% felett a Live elégedettséget!',
          'info'
        );
      }
      if (initialSickDesk?.clerk) {
        addNotification(
          `Betegszabadság: ${initialSickDesk.clerk.name} (${initialSickDesk.id}. ablak) lebetegedett! Hívjon beugrót (${COSTS.SUBSTITUTE_CLERK_DAILY.toLocaleString()} Ft) vagy dolgozzon kevesebb ablakkal!`,
          'error'
        );
      }
    } else {
      addNotification(
        gameMode === 'sandbox'
          ? `${office.name}: Rendkívüli Hatáskör aktiválva — minden állami ügykör elérhető (${effectiveOpen}:00–${effectiveClose}:00).`
          : `${office.name} (${officeProfile.shortLabel}): Megkezdődött az okmányirodai ügyfélfogadás (${effectiveOpen}:00–${effectiveClose}:00). További ügykörök a nap végén válthatók ki.`,
        "info"
      );
    }
  };

  const handleModeLoadingComplete = useCallback(() => {
    const fn = pendingModeStartRef.current;
    pendingModeStartRef.current = null;
    setModeLoading(null);
    if (typeof fn === 'function') fn();
  }, []);

  const startGame = (overrideOpts = null) => {
    const isRealOverride = overrideOpts && typeof overrideOpts === 'object' && typeof overrideOpts.mode === 'string';
    const opts = isRealOverride ? overrideOpts : null;
    const office = opts?.office || setupConfigRef.current?.selectedOffice || REAL_OFFICES[0];
    const mode = opts?.mode || gameModeRef.current;
    const challengeScenario = mode === 'challenge' ? getChallengeById(selectedChallengeId) : null;
    launchWithLoadingScreen(
      {
        mode,
        officeName: office?.name || 'Kormányablak Ügyfélszolgálat',
        challengeTitle: challengeScenario?.title || null
      },
      () => executeStartGame(opts)
    );
  };

  const executeExitToMenu = () => {
    cancelDayTransition();
    clearAllDeskFeedback();
    setAudioMixerOpen(false);
    if (clerkLockTimerRef.current) {
      clearTimeout(clerkLockTimerRef.current);
      clerkLockTimerRef.current = null;
    }
    clerkActionLockRef.current = false;
    setClerkActionLock(false);
    citizenWaitEventRef.current = null;
    citizenEventNextAtRef.current = 0;
    setCitizenWaitEvent(null);
    setCareerFinaleModalOpen(false);
    setGameState('menu');
    setSpeed(0);
    setTicketModalOpen(false);
    setMyActiveTicket(null);
    setActiveCitizenChain(null);
    setActiveBooking(null);
    setRatingTerminalData(null);
    setStoryCardModalData(null);
    setPmLivePrompt(null);
    setPmLiveGameOver(null);
    setTutorialBriefingOpen(false);
    tutorialBriefingShownKeyRef.current = null;
    setEodNoticesCollapsed(false);
    setOfficeProfileOpen(false);
    citizenVisitCanceledRef.current = false;
    setExitModalOpen(false);
    setGameMenuOpen(false);
    setInGameGuideOpen(false);
    setMobileGreyMenuOpen(false);
    stopOfficeBgm();
  };

  const confirmExitToMenu = () => {
    const gs = gameStateRef.current;
    if (gs === 'menu' || gs === 'setup' || gs === 'kauLogin') {
      pendingModeStartRef.current = null;
      setModeLoading(null);
      executeExitToMenu();
      return;
    }
    if (modeLoadingRef.current) return;
    if (gameModeRef.current === 'normal' && (gs === 'playing' || gs === 'endOfDay')) {
      const saved = saveCareerAutosave(buildSavePayload(simStateRef.current, setupConfigRef.current, {
        gameMode: gameModeRef.current,
        gameState: gs,
        includeCareerAutosave: false
      }));
      if (saved) setCareerAutosave(saved);
    }
    cancelDayTransition();
    setSpeed(0);
    stopOfficeBgm();
    stopPartyBgm();
    setExitModalOpen(false);
    setGameMenuOpen(false);
    setInGameGuideOpen(false);
    setMobileGreyMenuOpen(false);
    setAudioMixerOpen(false);
    launchWithLoadingScreen(
      {
        mode: 'exitToMenu',
        officeName: setupConfigRef.current?.selectedOffice?.name || 'Kormányablak Ügyfélszolgálat'
      },
      () => executeExitToMenu()
    );
  };

  const openLanguageEasterEgg = (lang = 'EN') => {
    setEasterEggLang(lang);
    setEnglishModalOpen(true);
  };

  const openKiosk = (initialView = 'home') => {
    setKioskInitialView(initialView);
    setTicketModalOpen(true);
  };

  const handlePassportHolderNameChange = (val) => {
    updatePlayerName(val);
  };

  const awardCitizenProgress = ({ stampsToAward = [], trophyIds = [], addVisit = false, addRating = false, officeName = '' }) => {
    const current = citizenPassportRef.current || createDefaultCitizenPassport();
    const nextStamps = { ...(current.stamps || {}) };
    const nextTrophies = [...(current.trophies || [])];
    const newStampTitles = [];
    const newTrophyTitles = [];

    for (const sKey of stampsToAward) {
      const prevEntry = nextStamps[sKey];
      if (!prevEntry) {
        const meta = CITIZEN_STAMP_META.find(m => m.key === sKey);
        if (meta) newStampTitles.push(meta.title);
      }
      nextStamps[sKey] = {
        count: (prevEntry?.count || 0) + 1,
        firstAt: prevEntry?.firstAt || new Date().toISOString(),
        lastOffice: officeName || prevEntry?.lastOffice || ''
      };
    }

    for (const tId of trophyIds) {
      if (!nextTrophies.includes(tId)) {
        nextTrophies.push(tId);
        const tMeta = CITIZEN_TROPHIES.find(t => t.id === tId);
        if (tMeta) newTrophyTitles.push(tMeta.title);
      }
    }

    const nextPassport = {
      ...current,
      stamps: nextStamps,
      trophies: nextTrophies,
      totalVisits: (current.totalVisits || 0) + (addVisit ? 1 : 0),
      ratingsGiven: (current.ratingsGiven || 0) + (addRating ? 1 : 0)
    };
    citizenPassportRef.current = nextPassport;
    setCitizenPassport(nextPassport);
    try {
      localStorage.setItem('kormanyablak_citizen_passport_v1', JSON.stringify(nextPassport));
    } catch (err) {}
    return { newStampTitles, newTrophyTitles };
  };

  const handleDrawTicket = (category, subCase, options = {}) => {
    const { hasAppointment = false, chainId = null, chainStepIndex = null } = options;
    const curActive = myActiveTicketRef.current;
    if (curActive && curActive.status !== 'finished') {
      addNotification(`Már van aktív sorszáma (${curActive.ticket})!`, "error");
      setTicketModalOpen(false);
      return { ok: false, close: true };
    }
    const ticketNum = Math.floor(Math.random() * (category.rangeEnd - category.rangeStart + 1)) + category.rangeStart;
    const ticketStr = hasAppointment ? `E-${ticketNum}` : `${ticketNum}`;
    const baseTimeNeeded = Math.floor(Math.random() * (subCase.maxTime - subCase.minTime + 1)) + subCase.minTime;

    const playerCustomer = {
      id: `player-${ticketStr}-${Date.now()}-${customerSeqRef.current++}`,
      ticket: ticketStr,
      categoryId: category.id,
      categoryName: category.name,
      type: {
        name: subCase.name,
        minTime: subCase.minTime,
        maxTime: subCase.maxTime,
        baseReward: Math.round(subCase.baseReward * (hasAppointment ? 1.35 : 1.0))
      },
      timeNeeded: baseTimeNeeded,
      originalTimeNeeded: baseTimeNeeded,
      isProblematic: false,
      hasAppointment,
      hasMissingDoc: false,
      docPending: false,
      docTriggered: false,
      waitTime: 0,
      maxPatience: 99999,
      isPlayerTicket: true
    };

    const queueBefore = hasAppointment
      ? simStateRef.current.queue.filter(c => c.hasAppointment).length
      : simStateRef.current.queue.length;
    const currentWaveKey = simStateRef.current.currentWave?.key || 'STEADY';
    const nowTime = simStateRef.current.time;

    setSimState(prev => ({
      ...prev,
      queue: enqueueCustomer(prev.queue, playerCustomer)
    }));

    citizenVisitCanceledRef.current = false;
    citizenWaitEventRef.current = null;
    citizenEventNextAtRef.current = 0;
    setCitizenWaitEvent(null);

    const nextTicketObj = {
      customerId: playerCustomer.id,
      ticket: ticketStr,
      categoryId: category.id,
      categoryName: category.name,
      caseName: subCase.name,
      joinedTime: nowTime,
      elapsedTime: 0,
      calledAt: null,
      waitSec: 0,
      queueBefore,
      status: 'waiting',
      calledAtDesk: null,
      servedByClerk: null,
      hasAppointment,
      chainId,
      chainStepIndex,
      drawnWaveKey: currentWaveKey
    };
    myActiveTicketRef.current = nextTicketObj;
    setMyActiveTicket(nextTicketObj);

    const preview = {
      ticket: ticketStr,
      categoryName: category.name,
      caseName: subCase.name,
      joinedTime: nowTime,
      queueBefore,
      hasAppointment
    };
    playChime();
    addNotification(`Sorszám kiadva: ${ticketStr} (${hasAppointment ? 'E-Időpont elsőbbségi' : 'Helyszíni várakozás'}).`, 'success');
    return { ok: true, preview };
  };

  const handleStartChain = (chain, hasAppointment = false) => {
    if (!chain || !chain.steps?.length) return { ok: false };
    const step = chain.steps[0];
    const cat = CATEGORIES.find(c => c.id === step.categoryId) || CATEGORIES[0];
    const subCase = {
      name: step.subCaseName,
      minTime: step.minTime || 180,
      maxTime: step.maxTime || 320,
      baseReward: step.baseReward || 2400
    };
    const nextChain = {
      chainId: chain.id,
      stepIndex: 0,
      usedAppointment: hasAppointment,
      lastHandover: null,
      startedAt: simStateRef.current.time,
      completedSteps: []
    };
    activeCitizenChainRef.current = nextChain;
    setActiveCitizenChain(nextChain);
    return handleDrawTicket(cat, subCase, { hasAppointment, chainId: chain.id, chainStepIndex: 0 });
  };

  const handleContinueChain = () => {
    const chainState = activeCitizenChainRef.current;
    if (!chainState) return { ok: false };
    const chain = CITIZEN_CASE_CHAINS.find(c => c.id === chainState.chainId);
    if (!chain) return { ok: false };
    const stepIdx = chainState.stepIndex || 0;
    const step = chain.steps[stepIdx];
    if (!step) return { ok: false };
    const cat = CATEGORIES.find(c => c.id === step.categoryId) || CATEGORIES[0];
    const subCase = {
      name: step.subCaseName,
      minTime: step.minTime || 180,
      maxTime: step.maxTime || 320,
      baseReward: step.baseReward || 2400
    };
    return handleDrawTicket(cat, subCase, { hasAppointment: false, chainId: chain.id, chainStepIndex: stepIdx });
  };

  const handleRedeemEAppointment = (enteredPin = '') => {
    const booking = activeBookingRef.current;
    const enteredDigits = (enteredPin || '').replace(/\D/g, '');
    const expectedDigits = (booking?.pin || '').replace(/\D/g, '');
    if (!booking || booking.redeemed) {
      return { ok: false, error: 'Nincs aktív, még be nem váltott E-Időpont foglalás ehhez a látogatáshoz.' };
    }
    if (enteredDigits.length !== 6 || enteredDigits !== expectedDigits) {
      return { ok: false, error: `Érvénytelen PIN-kód! Kérjük, pontosan üsse be a 6 jegyű KAÜ kódot (${booking.pin}).` };
    }
    const nowTime = simStateRef.current.time;
    const diffSec = nowTime - booking.slotSeconds;
    if (diffSec < -1800) {
      return { ok: false, error: `Még korán érkezett! A(z) ${booking.slotLabel} idősáv leghamarabb 30 perccel előtte aktiválható.` };
    }
    const isOnTime = diffSec <= 1200;
    setActiveBooking(prev => prev ? { ...prev, redeemed: true } : prev);

    if (!isOnTime) {
      addNotification('Több mint 20 percet késett: az E-Időpont elsőbbsége lejárt, normál sorszámot kapott!', 'error');
    }

    if (booking.kind === 'chain') {
      const chain = CITIZEN_CASE_CHAINS.find(c => c.id === booking.chainId) || CITIZEN_CASE_CHAINS[0];
      return handleStartChain(chain, isOnTime);
    } else {
      const cat = CATEGORIES.find(c => c.id === booking.categoryId) || CATEGORIES[0];
      const subCase = cat.cases[Math.floor(Math.random() * cat.cases.length)];
      return handleDrawTicket(cat, subCase, { hasAppointment: isOnTime });
    }
  };

  const handlePlayerTicketFinished = (finishedTicket) => {
    if (!finishedTicket || gameMode !== 'customer') return;
    const officeName = setupConfigRef.current.selectedOffice?.name || 'Kormányablak';
    const closeHourSec = (setupConfigRef.current.closeHour || 16) * 3600;
    const stampsToAward = [];
    if (finishedTicket.categoryId) {
      stampsToAward.push(`cat_${finishedTicket.categoryId}`);
    }

    const chain = finishedTicket.chainId
      ? CITIZEN_CASE_CHAINS.find(c => c.id === finishedTicket.chainId)
      : null;
    const stepIdx = finishedTicket.chainStepIndex || 0;
    const stepWaitSec = typeof finishedTicket.waitSec === 'number'
      ? finishedTicket.waitSec
      : Math.max(0, (finishedTicket.finishedAt || 0) - (finishedTicket.joinedTime || 0));
    const stepElapsedSec = typeof finishedTicket.elapsedTime === 'number' && finishedTicket.elapsedTime > 0
      ? finishedTicket.elapsedTime
      : Math.max(stepWaitSec, (finishedTicket.finishedAt || 0) - (finishedTicket.joinedTime || 0));
    const stepRecord = {
      stepIndex: stepIdx,
      ticket: finishedTicket.ticket,
      stepTitle: chain?.steps?.[stepIdx]?.stepTitle || '',
      caseName: finishedTicket.caseName,
      categoryName: finishedTicket.categoryName,
      deskId: finishedTicket.finishedAtDesk || 1,
      clerkName: finishedTicket.finishedClerk || 'Ügyintéző',
      waitSec: stepWaitSec,
      elapsedSec: stepElapsedSec,
      queueBefore: finishedTicket.queueBefore || 0
    };

    if (chain && stepIdx < chain.steps.length - 1) {
      const completedStep = chain.steps[stepIdx];
      const nextStepIdx = stepIdx + 1;
      awardCitizenProgress({ stampsToAward, officeName });
      const prevChain = activeCitizenChainRef.current;
      const nextChainState = {
        chainId: chain.id,
        stepIndex: nextStepIdx,
        usedAppointment: prevChain?.usedAppointment || !!finishedTicket.hasAppointment,
        lastHandover: completedStep.clerkHandover,
        startedAt: prevChain?.startedAt ?? finishedTicket.joinedTime ?? 0,
        completedSteps: [...(prevChain?.completedSteps || []), stepRecord]
      };
      activeCitizenChainRef.current = nextChainState;
      setActiveCitizenChain(nextChainState);
      addNotification(`${completedStep.clerkHandover} Nyissa meg a Kioszkot a(z) ${nextStepIdx + 1}. sorszámhoz!`, 'info');
      if (window.innerWidth < 768) setActiveTab('ticket');
      return;
    }

    const trophyIds = [];
    if (chain && stepIdx >= chain.steps.length - 1) {
      stampsToAward.push(`chain_${chain.id}`);
      trophyIds.push('chain_master');
    }
    if ((finishedTicket.finishedAt || 0) >= closeHourSec - 1800 || (finishedTicket.joinedTime || 0) >= closeHourSec - 2400) {
      trophyIds.push('last_minute_entry');
    }
    if (!citizenVisitCanceledRef.current) {
      trophyIds.push('paperwork_perfection');
    }
    if (
      finishedTicket.finishedWaveKey === 'RUSH' ||
      finishedTicket.finishedWaveKey === 'BUS_ARRIVED' ||
      finishedTicket.drawnWaveKey === 'RUSH' ||
      finishedTicket.drawnWaveKey === 'BUS_ARRIVED'
    ) {
      trophyIds.push('monday_rush_survivor');
    }
    const prevChainFinal = activeCitizenChainRef.current;
    const hadAppointment = !!(finishedTicket.hasAppointment || prevChainFinal?.usedAppointment);
    if (hadAppointment) {
      trophyIds.push('e_appointment_pro');
    }

    const allChainSteps = chain
      ? [...(prevChainFinal?.completedSteps || []), stepRecord]
      : null;
    const totalWaitSec = allChainSteps
      ? allChainSteps.reduce((sum, s) => sum + (s.waitSec || 0), 0)
      : stepWaitSec;
    const chainStartedAt = chain
      ? (prevChainFinal?.startedAt ?? finishedTicket.joinedTime ?? 0)
      : (finishedTicket.joinedTime || 0);
    const totalElapsedSec = Math.max(totalWaitSec, (finishedTicket.finishedAt || 0) - chainStartedAt);
    const totalQueueBefore = allChainSteps
      ? allChainSteps.reduce((sum, s) => sum + (s.queueBefore || 0), 0)
      : (finishedTicket.queueBefore || 0);

    const rewardRes = awardCitizenProgress({ stampsToAward, trophyIds, addVisit: true, officeName });
    if (storySessionActiveRef.current) {
      markStoryChapterCompleted('prologue', { showTransition: false });
    }
    activeCitizenChainRef.current = null;
    setActiveCitizenChain(null);
    setSpeed(0);
    setRatingTerminalData({
      ticket: finishedTicket.ticket,
      officeId: setupConfigRef.current.selectedOffice?.id || null,
      officeName,
      deskId: finishedTicket.finishedAtDesk || 1,
      clerkName: finishedTicket.finishedClerk || 'Ügyintéző',
      caseName: finishedTicket.caseName || 'Hivatali ügyintézés',
      categoryName: finishedTicket.categoryName || 'Ügyintézés',
      chainTitle: chain?.title || null,
      chainSteps: allChainSteps,
      waitSec: totalWaitSec,
      elapsedSec: totalElapsedSec,
      queueBefore: totalQueueBefore,
      hasAppointment: hadAppointment,
      waveKey: finishedTicket.finishedWaveKey || finishedTicket.drawnWaveKey || 'STEADY',
      newStamps: rewardRes.newStampTitles,
      newTrophies: rewardRes.newTrophyTitles,
      ratingType: null,
      submitted: false
    });
  };

  const handleSubmitOfficeRating = (ratingType) => {
    const currentData = ratingTerminalDataRef.current;
    if (!currentData || currentData.submitted) return;
    const beforeRep = Math.round(simStateRef.current.reputation || 90);
    const delta = ratingType === 'happy'
      ? 4
      : ratingType === 'sad'
      ? -6
      : (beforeRep < 70 ? 1 : 0);
    const afterRep = Math.max(0, Math.min(100, beforeRep + delta));

    setSimState(prev => ({
      ...prev,
      reputation: afterRep
    }));
    saveOfficeReputation(currentData.officeId, afterRep);
    const tRes = awardCitizenProgress({
      trophyIds: ['terminal_rater'],
      addRating: true,
      officeName: currentData.officeName
    });
    setRatingTerminalData(prev => prev ? {
      ...prev,
      submitted: true,
      ratingType,
      beforeRep,
      afterRep,
      delta,
      newTrophies: [...new Set([...(prev.newTrophies || []), ...(tRes.newTrophyTitles || [])])]
    } : null);
    addNotification(
      `Értékelése rögzítve! ${currentData.officeName} hírneve: ${beforeRep}% → ${afterRep}% (${delta >= 0 ? `+${delta}%` : `${delta}%`}).`,
      delta < 0 ? 'error' : 'success'
    );
  };

  const handleCancelTicket = () => {
    if (!myActiveTicket) return;
    const targetId = myActiveTicket.customerId;
    citizenVisitCanceledRef.current = true;
    citizenWaitEventRef.current = null;
    citizenEventNextAtRef.current = 0;
    setCitizenWaitEvent(null);
    const wasChain = !!myActiveTicket.chainId;
    setSimState(prev => ({
      ...prev,
      queue: prev.queue.filter(c => targetId ? c.id !== targetId : !c.isPlayerTicket)
    }));
    setMyActiveTicket(null);
    if (wasChain) setActiveCitizenChain(null);
    addNotification(
      wasChain
        ? 'Megszakította a többlépcsős ügyintézési láncot és elhagyta a várótermet.'
        : 'Érvénytelenítette sorszámát és elhagyta a várótermet.',
      'info'
    );
  };

  const triggerClerkFatigueLock = () => {
    clerkActionLockRef.current = true;
    setClerkActionLock(true);
    if (clerkLockTimerRef.current) clearTimeout(clerkLockTimerRef.current);
    clerkLockTimerRef.current = setTimeout(() => {
      clerkActionLockRef.current = false;
      setClerkActionLock(false);
      clerkLockTimerRef.current = null;
    }, 1100);
  };

  const handleClerkCallNext = () => {
    if (gameMode !== 'clerk') return;
    if (speedRef.current === 0) {
      addNotification("Szünet alatt nem hívható új ügyfél — indítsa el az időt!", "info");
      return;
    }
    if (clerkActionLockRef.current) return;
    const curEnergy = simStateRef.current.clerkStats?.energy ?? 100;
    if (curEnergy <= 0) {
      addNotification("Teljesen kimerült (0% energia)! Igyon egy szolgálati termoszkávét a folytatáshoz.", "error");
      return;
    }
    if (curEnergy < 20) triggerClerkFatigueLock();
    setSimState(prev => {
      if ((prev.clerkStats?.energy ?? 100) <= 0) return prev;
      const playerDesk = prev.desks.find(d => d.isPlayerDesk) || prev.desks[0];
      if (!playerDesk || playerDesk.activeCustomer || prev.queue.length === 0) return prev;

      const nextQueue = [...prev.queue];
      let nextCust;
      let nextConsecutive = prev.consecutiveAppointmentCalls || 0;
      if (nextQueue[0].hasAppointment && nextConsecutive >= 2) {
        const walkInIdx = nextQueue.findIndex(c => !c.hasAppointment);
        if (walkInIdx !== -1) {
          nextCust = { ...nextQueue.splice(walkInIdx, 1)[0] };
          nextConsecutive = 0;
        } else {
          nextCust = { ...nextQueue.shift() };
          nextConsecutive += 1;
        }
      } else {
        nextCust = { ...nextQueue.shift() };
        nextConsecutive = nextCust.hasAppointment ? nextConsecutive + 1 : 0;
      }
      nextCust.calledAt = prev.time;
      nextCust.clerkTask = buildClerkTask(nextCust);

      tickEventsRef.current.push({ type: 'chime' });
      return {
        ...prev,
        queue: nextQueue,
        consecutiveAppointmentCalls: nextConsecutive,
        desks: prev.desks.map(d => (d.isPlayerDesk || d.id === playerDesk.id)
          ? { ...d, activeCustomer: nextCust }
          : d)
      };
    });
  };

  const handleClerkAction = (action, payload = null) => {
    if (gameMode !== 'clerk') return;
    if (speedRef.current === 0) {
      addNotification("Szünet alatt nem végezhető ügyintézés — folytassa a szolgálatot!", "info");
      return;
    }
    if (clerkActionLockRef.current) return;
    const curEnergy = simStateRef.current.clerkStats?.energy ?? 100;
    if (curEnergy <= 0) {
      addNotification("0%-os energiával leállt a pecsételés! Fogyasszon termoszkávét a felső sávban.", "error");
      return;
    }
    if (curEnergy < 20) triggerClerkFatigueLock();
    setSimState(prev => {
      if ((prev.clerkStats?.energy ?? 100) <= 0) return prev;
      const playerDesk = prev.desks.find(d => d.isPlayerDesk) || prev.desks[0];
      const activeCust = playerDesk?.activeCustomer;
      const pTask = activeCust?.clerkTask;
      if (!playerDesk || !activeCust || !pTask) return prev;

      const cStats = prev.clerkStats || { served: 0, perfect: 0, mistakes: 0, commission: 0, streak: 0, bestStreak: 0, energy: 100 };
      const nextClerkStats = { ...cStats };
      const nextStats = { ...prev.stats };
      let nextRep = prev.reputation;
      let updatedActiveCust = activeCust;
      const fatigueMult = (cStats.energy || 0) < 20 ? 0.75 : 1.0;
      const fatigueNote = fatigueMult < 1 ? ' (fáradtság -25%)' : '';

      const finishCase = (isSuccess, earned, notifyMsg, notifyLevel) => {
        nextClerkStats.served += 1;
        nextStats.dailyServed += 1;
        nextStats.totalServed += 1;
        if (activeCust.hasAppointment) nextStats.dailyAppointments += 1;

        if (isSuccess) {
          nextClerkStats.perfect += 1;
          nextClerkStats.streak += 1;
          nextClerkStats.bestStreak = Math.max(nextClerkStats.bestStreak || 0, nextClerkStats.streak);
          nextClerkStats.commission += earned;
          nextStats.dailyIncome += earned;
          nextRep = Math.min(100, nextRep + 1);
          tickEventsRef.current.push({ type: 'sfx', kind: 'stamp' });
        } else {
          nextClerkStats.mistakes += 1;
          nextClerkStats.streak = 0;
          nextRep = Math.max(0, nextRep - 2);
        }
        updatedActiveCust = null;
        tickEventsRef.current.push({ type: 'notify', msg: notifyMsg, level: notifyLevel });
      };

      if (pTask.step === 'docCheck') {
        const defectSuffix = pTask.defectReason ? ` (${pTask.defectReason})` : '';
        if (action === pTask.docExpectedAction) {
          if (action === 'reject') {
            const selectedDefect = payload && typeof payload === 'object' ? payload.defectCode : payload;
            const defectMatched = Boolean(pTask.defectCode && selectedDefect === pTask.defectCode);
            const defectBonus = defectMatched ? 500 : 0;
            const newStreak = nextClerkStats.streak + 1;
            const streakBonus = newStreak >= 3 ? 1000 : 0;
            const earned = Math.round((Math.round(activeCust.type.baseReward * 0.75) + defectBonus + streakBonus) * fatigueMult);
            nextClerkStats.energy = Math.max(0, nextClerkStats.energy - 5);
            const bonusNote = defectBonus > 0
              ? ', pontos jogcím +500 Ft'
              : (selectedDefect && pTask.defectCode ? ', pontosabb jogcímmel +500 Ft járna' : '');
            finishCase(
              true,
              earned,
              `Jogos elutasítás (${activeCust.ticket}): ${pTask.defectReason || 'lejárt/érvénytelen okmány kiszűrve'}! (+${earned.toLocaleString()} Ft jutalék${bonusNote}${fatigueNote})`,
              'success'
            );
          } else {
            nextClerkStats.energy = Math.max(0, nextClerkStats.energy - 2);
            updatedActiveCust = {
              ...activeCust,
              clerkTask: {
                ...pTask,
                step: 'stamp',
                hadAssist: action === 'assist'
              }
            };
          }
        } else {
          nextClerkStats.energy = Math.max(0, nextClerkStats.energy - 8);
          let errMsg = `Alaki hiba (${activeCust.ticket})!`;
          if (pTask.docExpectedAction === 'reject') {
            errMsg = `Alaki hiba (${activeCust.ticket}): érvénytelen vagy lejárt okmányt engedett át${defectSuffix}! Elutasítás lett volna helyes.`;
          } else if (pTask.docExpectedAction === 'assist') {
            errMsg = `Alaki hiba (${activeCust.ticket}): hiányzó melléklet maradt figyelmen kívül${defectSuffix}! Hiánypótlás kellett volna.`;
          } else {
            errMsg = `Indokolatlan akadékoskodás (${activeCust.ticket}): az ügyfél minden irata rendben volt!`;
          }
          finishCase(false, 0, errMsg, 'error');
        }
      } else if (pTask.step === 'stamp') {
        const selectedCatId = typeof payload === 'string' ? payload : payload?.categoryId;
        const selectedFormCode = payload && typeof payload === 'object' ? payload.formCode : null;
        if (selectedCatId !== pTask.correctCategoryId) {
          nextClerkStats.energy = Math.max(0, nextClerkStats.energy - 8);
          const expectedCat = CATEGORIES.find(c => c.id === pTask.correctCategoryId);
          finishCase(
            false,
            0,
            `Téves bélyegző (${activeCust.ticket})! A(z) „${expectedCat?.name || 'helyes ügykör'}” pecsétre lett volna szükség.`,
            'error'
          );
        } else if (pTask.formCode && selectedFormCode && selectedFormCode !== pTask.formCode) {
          nextClerkStats.energy = Math.max(0, nextClerkStats.energy - 8);
          finishCase(
            false,
            0,
            `Téves E-Iktató űrlapkód (${activeCust.ticket})! A kéremlapon szereplő „${pTask.formCode}” kódot kellett volna megadni.`,
            'error'
          );
        } else {
          const newStreak = nextClerkStats.streak + 1;
          const streakBonus = newStreak >= 3 ? 1000 : 0;
          const assistBonus = pTask.hadAssist ? 1500 : 0;
          const iktatoBonus = pTask.formCode && selectedFormCode === pTask.formCode ? 500 : 0;
          const earned = Math.round((Math.round(activeCust.type.baseReward * (pTask.hadAssist ? 1.0 : 0.85)) + assistBonus + iktatoBonus + streakBonus) * fatigueMult);
          nextClerkStats.energy = Math.max(0, nextClerkStats.energy - 6);
          finishCase(
            true,
            earned,
            `Ügyirat lezárva (${activeCust.ticket})! +${earned.toLocaleString()} Ft jutalék${iktatoBonus > 0 ? ' (E-Iktató +500 Ft)' : ''}${streakBonus > 0 ? ' (széria-bónusszal)' : ''}${fatigueNote}.`,
            'success'
          );
        }
      } else if (pTask.step === 'conflict') {
        if (action === pTask.expectedAction) {
          const newStreak = nextClerkStats.streak + 1;
          const streakBonus = newStreak >= 3 ? 1000 : 0;
          const earned = Math.round(((action === 'calm' ? activeCust.type.baseReward + 1500 : Math.round(activeCust.type.baseReward * 0.7)) + streakBonus) * fatigueMult);
          nextClerkStats.energy = Math.max(0, nextClerkStats.energy - 6);
          finishCase(
            true,
            earned,
            action === 'guard'
              ? `Hivatali őrség közbelépett (${activeCust.ticket}): az agresszív ügyfél kivezetve. (+${earned.toLocaleString()} Ft${fatigueNote})`
              : `Higgadt ügyfélkezelés (${activeCust.ticket}): sikeresen lecsendesítette a panaszt! (+${earned.toLocaleString()} Ft${fatigueNote})`,
            'success'
          );
        } else {
          nextClerkStats.energy = Math.max(0, nextClerkStats.energy - 8);
          const errMsg = pTask.expectedAction === 'guard'
            ? `Veszélyes helyzet (${activeCust.ticket}): fenyegetőző ügyfélnél azonnal a Hivatali Őrséget kellett volna hívni!`
            : `Túlzott szigor (${activeCust.ticket}): csak adminisztrációs félreértésről volt szó, higgadt szóval megoldható lett volna.`;
          finishCase(false, 0, errMsg, 'error');
        }
      }

      return {
        ...prev,
        reputation: nextRep,
        clerkStats: nextClerkStats,
        stats: nextStats,
        desks: prev.desks.map(d => (d.isPlayerDesk || d.id === playerDesk.id)
          ? {
              ...d,
              activeCustomer: updatedActiveCust,
              clerk: d.clerk ? { ...d.clerk, dailyServed: nextClerkStats.served } : d.clerk
            }
          : d)
      };
    });
  };

  const handleClerkDrinkCoffee = () => {
    if (gameMode !== 'clerk') return;
    if (speedRef.current === 0) {
      addNotification("Szünet alatt nem tartható kávészünet — indítsa el a műszakot!", "info");
      return;
    }
    if (clerkLockTimerRef.current) {
      clearTimeout(clerkLockTimerRef.current);
      clerkLockTimerRef.current = null;
    }
    clerkActionLockRef.current = false;
    setClerkActionLock(false);
    playSfx('coffee');
    setSimState(prev => {
      const cStats = prev.clerkStats;
      if (!cStats || cStats.energy >= 95) return prev;
      const nextEnergy = Math.min(100, (cStats.energy || 0) + 50);
      tickEventsRef.current.push({
        type: 'notify',
        msg: `Szolgálati termoszkávé elfogyasztva (+5 perc kávészünet, +50% energia → ${Math.round(nextEnergy)}%).`,
        level: 'success'
      });
      return {
        ...prev,
        time: prev.time + 300,
        clerkStats: { ...cStats, energy: nextEnergy }
      };
    });
  };

  const handleClerkFinishShiftEarly = () => {
    if (gameMode !== 'clerk') return;
    const currentStats = simStateRef.current.clerkStats;
    const evaluation = buildClerkEvaluation(currentStats);
    setSpeed(0);
    setSimState(prev => ({
      ...prev,
      clerkEvaluation: buildClerkEvaluation(prev.clerkStats)
    }));
    if (evaluation.served >= 10 && evaluation.mistakes === 0) {
      unlockAchievement('veteran_clerk');
    }
    setClerkRecord(saveClerkRecord(evaluation, setupConfig.selectedOffice?.name || 'Kormányablak'));
    if (storySessionActiveRef.current && (evaluation?.served || 0) >= 3) {
      markStoryChapterCompleted('chapter_1', { showTransition: true });
    }
    setGameState('clerkEnd');
  };

  const applyPmLiveDelta = (pmLive, delta, opts = {}) => {
    if (!pmLive) return null;
    const prevSat = typeof pmLive.satisfaction === 'number' ? pmLive.satisfaction : 50;
    const nextSat = Math.max(0, Math.min(100, Number((prevSat + delta).toFixed(2))));
    const prevViewers = typeof pmLive.viewers === 'number' ? pmLive.viewers : 14800;
    const viewerDelta = typeof opts.viewerDelta === 'number'
      ? opts.viewerDelta
      : Math.round(delta * (delta >= 0 ? 110 : 160));
    const nextViewers = Math.max(2500, Math.min(95000, prevViewers + viewerDelta));
    const prevPulse = pmLive.reactionPulse || { kind: 'positive', seq: 0 };
    const shouldPulse = Boolean(opts.forcePulse || Math.abs(delta) >= 1);
    const nextPulse = shouldPulse
      ? { kind: delta >= 0 ? 'positive' : 'negative', seq: (prevPulse.seq || 0) + 1 }
      : prevPulse;
    let highMoodTriggered = Boolean(pmLive.highMoodTriggered);
    let lastQuote = opts.quote !== undefined ? opts.quote : pmLive.lastQuote;
    if (nextSat <= 0) {
      lastQuote = PM_LIVE_REACTIONS.zero;
    } else if (nextSat >= 80 && !highMoodTriggered) {
      highMoodTriggered = true;
      if (opts.quote === undefined) lastQuote = PM_LIVE_REACTIONS.high;
    } else if (nextSat <= 20 && prevSat > 20 && opts.quote === undefined) {
      lastQuote = PM_LIVE_REACTIONS.lowWarning;
    }
    return {
      ...pmLive,
      satisfaction: nextSat,
      peakSatisfaction: Math.max(pmLive.peakSatisfaction || 50, nextSat),
      viewers: nextViewers,
      peakViewers: Math.max(pmLive.peakViewers || 14800, nextViewers),
      highMoodTriggered,
      lastQuote,
      lastDelta: delta,
      interruptionsAnswered: (pmLive.interruptionsAnswered || 0) + (opts.incrementAnswered ? 1 : 0),
      reactionPulse: nextPulse
    };
  };

  const handleManualServerReboot = () => {
    if (simState.serverStatus === 'online') return;
    const advanceTutorial = gameMode === 'tutorial' && TUTORIAL_STEPS[tutorialStep]?.id === 'server_outage';
    setSimState(prev => {
      let nextQueue = prev.queue;
      if (advanceTutorial) {
        nextQueue = enqueueCustomer(nextQueue, generateCustomer({ forceAppointment: true, currentDay: 2, unlockedCategories: prev.unlockedCategories }));
        if (prev.guards > 0) {
          const rowdyCust = { ...generateCustomer({ currentDay: 2, unlockedCategories: prev.unlockedCategories }), isProblematic: true };
          nextQueue = enqueueCustomer(nextQueue, rowdyCust);
        }
      }
      return {
        ...prev,
        serverStatus: 'online',
        serverFixTimer: 0,
        queue: nextQueue,
        pmLive: prev.pmLive ? applyPmLiveDelta(prev.pmLive, 3, { forcePulse: true }) : prev.pmLive,
        stats: {
          ...prev.stats,
          totalServerFixes: (prev.stats.totalServerFixes || 0) + 1
        }
      };
    });
    playSfx('serverOk');
    addNotification("KEK KH Központi Szerver sikeresen újraindítva!", "success");
    if (advanceTutorial) {
      setTutorialStep(getTutorialStepIndex('fast_forward_day2'));
      addNotification("Kiváló! Megérkezett egy E-Időpontos elsőbbségi ügyfél (+35% illeték). Kattintson a ⏩ (60×) gombra!", "info");
    }
  };

  const handleCoffeeBoost = () => {
    if (simState.coffeeBoostLeft > 0) return;
    const brewCost = simState.autoCoffeeUnlocked ? COSTS.INTERN_COFFEE_BREW : COSTS.COFFEE_BREW;
    if (gameMode !== 'sandbox' && simState.money < brewCost) {
      addNotification(`Nincs elég fedezet a friss presszókávék lefőzéséhez (${brewCost.toLocaleString()} Ft).`, "error");
      return;
    }
    const advanceTutorial = gameMode === 'tutorial' && TUTORIAL_STEPS[tutorialStep]?.id === 'coffee_boost';
    const nextDailyCoffee = (simState.stats?.dailyCoffeesBrewed || 0) + 1;
    setSimState(prev => {
      let desks = prev.desks;
      let queue = prev.queue;
      if (advanceTutorial) {
        desks = prev.desks.map(d => ({ ...d }));
        const targetDesk = desks.find(d => d.activeCustomer && !d.activeCustomer.docPending);
        if (targetDesk) {
          targetDesk.activeCustomer = { ...targetDesk.activeCustomer, hasMissingDoc: true, docPending: true, docTriggered: true };
        } else if (desks[0]) {
          const docCust = generateCustomer({ forceMissingDoc: true, currentDay: 1, unlockedCategories: prev.unlockedCategories });
          desks[0].activeCustomer = { ...docCust, hasMissingDoc: true, docPending: true, docTriggered: true, calledAt: prev.time };
        }
      }
      return {
        ...prev,
        money: gameMode === 'sandbox' ? prev.money : prev.money - brewCost,
        coffeeBoostLeft: 1800,
        desks,
        queue,
        pmLive: prev.pmLive ? applyPmLiveDelta(prev.pmLive, 1.5, { forcePulse: true }) : prev.pmLive,
        stats: {
          ...prev.stats,
          dailyCoffeesBrewed: (prev.stats.dailyCoffeesBrewed || 0) + 1,
          totalCoffeesBrewed: (prev.stats.totalCoffeesBrewed || 0) + 1
        }
      };
    });
    playSfx('coffee');
    if (nextDailyCoffee >= 10 && gameMode !== 'tutorial' && gameMode !== 'customer' && gameMode !== 'clerk') {
      unlockAchievement('caffeine_overdose');
    }
    addNotification(
      simState.autoCoffeeUnlocked
        ? `A Hivatali Gyakornok friss presszót vitt minden ügyintéző asztalához! (-${brewCost.toLocaleString()} Ft, +40% sebesség 30 percre)`
        : "Friss presszókávét vittünk minden ügyintéző asztalához! (+40% ügyintézési sebesség 30 percre)",
      "success"
    );
    if (advanceTutorial) {
      setActiveTab('desks');
      setTutorialStep(getTutorialStepIndex('missing_doc'));
    }
  };

  const handleResolveMissingDoc = (deskId, action) => {
    const assistRepGain = gameMode === 'normal' ? 2 : 3;
    const assistReward = simStateRef.current.dailyEvent?.id === 'PAPER_SHORTAGE' ? 2500 : 1500;
    setSimState(prev => {
      let moneyDelta = 0;
      let repDelta = 0;
      let servedDelta = 0;
      const effAssistReward = prev.dailyEvent?.id === 'PAPER_SHORTAGE' ? 2500 : 1500;

      const desks = prev.desks.map(d => {
        if (d.id !== deskId || !d.activeCustomer) return d;
        if (action === 'assist') {
          moneyDelta = effAssistReward;
          repDelta = assistRepGain;
          return {
            ...d,
            activeCustomer: {
              ...d.activeCustomer,
              docPending: false,
              timeNeeded: d.activeCustomer.timeNeeded + 90
            }
          };
        } else {
          repDelta = -4;
          servedDelta = 0;
          return { ...d, activeCustomer: null };
        }
      });

      const nextPmLive = prev.pmLive
        ? applyPmLiveDelta(prev.pmLive, action === 'assist' ? 2.5 : -3.5, { forcePulse: true })
        : prev.pmLive;
      if (nextPmLive && nextPmLive.satisfaction <= 0) {
        tickEventsRef.current.push({
          type: 'pmLiveGameOver',
          snapshot: {
            viewers: nextPmLive.viewers,
            peakViewers: nextPmLive.peakViewers,
            served: (prev.stats?.totalServed || 0) + servedDelta,
            interruptionsAnswered: nextPmLive.interruptionsAnswered || 0
          }
        });
      }

      return {
        ...prev,
        money: gameMode === 'sandbox' ? prev.money : prev.money + moneyDelta,
        reputation: Math.max(0, Math.min(100, prev.reputation + repDelta)),
        desks,
        pmLive: nextPmLive,
        stats: {
          ...prev.stats,
          dailyIncome: prev.stats.dailyIncome + moneyDelta,
          totalIncome: (prev.stats.totalIncome || 0) + moneyDelta,
          dailyServed: prev.stats.dailyServed + servedDelta,
          dailyDocAssists: (prev.stats.dailyDocAssists || 0) + (action === 'assist' ? 1 : 0)
        }
      };
    });

    if (action === 'assist') {
      playSfx('stamp');
      pushDeskFeedback(deskId, { text: `+${assistReward.toLocaleString()} Ft`, subtext: 'Kiegészítve', tone: 'success' });
      addNotification(`Helyszíni hiánypótlás sikeres (+${assistReward.toLocaleString()} Ft illeték, +${assistRepGain}% elégedettség).`, "success");
    } else {
      playSfx('keyClick');
      pushDeskFeedback(deskId, { text: 'Elutasítva', subtext: '-4% Elég.', tone: 'warning' });
      addNotification("Ügyfél hiánypótlásra elküldve, ablak felszabadítva (-4% elégedettség).", "info");
    }

    if (gameMode === 'tutorial' && TUTORIAL_STEPS[tutorialStep]?.id === 'missing_doc') {
      if (speed === 60) setSpeed(15);
      setActiveTab('desks');
      setTutorialStep(getTutorialStepIndex('just_asking'));
    }
  };



  const handleOpenGameMenu = () => {
    setGameMenuOpen(true);
    if (gameMode === 'tutorial' && gameState === 'playing' && TUTORIAL_STEPS[tutorialStep]?.id === 'open_menu') {
      if (speedRef.current === 0) setSpeed(15);
      setTutorialStep(getTutorialStepIndex('pause_sim'));
    }
  };

  const handleSetSpeed = (newSpeed) => {
    setSpeed(newSpeed);
    if (gameMode !== 'tutorial' || gameState !== 'playing') return;
    const currentId = TUTORIAL_STEPS[tutorialStep]?.id;
    if (currentId === 'pause_sim') {
      if (newSpeed === 0) {
        setTutorialStep(getTutorialStepIndex('resume_sim'));
      } else {
        addNotification("Most a Szünet (⏸) gombot próbáljuk ki — kattints a bal szélső ⏸ Szünet gombra!", "info");
      }
    } else if (currentId === 'resume_sim') {
      if (newSpeed === 15) {
        if (simState.coffeeBoostLeft > 0) {
          setSimState(prev => {
            const desks = prev.desks.map(d => ({ ...d }));
            const targetDesk = desks.find(d => d.activeCustomer && !d.activeCustomer.docPending);
            if (targetDesk) {
              targetDesk.activeCustomer = { ...targetDesk.activeCustomer, hasMissingDoc: true, docPending: true, docTriggered: true };
            } else if (desks[0]) {
              const docCust = generateCustomer({ forceMissingDoc: true, currentDay: 1, unlockedCategories: prev.unlockedCategories });
              desks[0].activeCustomer = { ...docCust, hasMissingDoc: true, docPending: true, docTriggered: true, calledAt: prev.time };
            }
            return { ...prev, desks };
          });
          setActiveTab('desks');
          setTutorialStep(getTutorialStepIndex('missing_doc'));
        } else {
          setTutorialStep(getTutorialStepIndex('coffee_boost'));
        }
      } else if (newSpeed === 60) {
        addNotification("Ez a 60× fő tempó! Most kattints a középső ▶ 15× (Lassított) gombra a gyakorlathoz!", "info");
      } else if (newSpeed === 0) {
        addNotification("Az idő jelenleg áll — kattints a középső ▶ 15× gombra az elindításhoz!", "info");
      }
    } else if (currentId === 'fast_forward_day1' || currentId === 'fast_forward_day2') {
      if (newSpeed === 60) {
        const isDay2 = currentId === 'fast_forward_day2';
        setTutorialStep(getTutorialStepIndex(isDay2 ? 'day2_wrapping_up' : 'day1_wrapping_up'));
        addNotification(
          isDay2
            ? "60× fő tempó aktív! Pillanatokon belül zárul a 2. műszak!"
            : "60× fő tempó aktív! A műszak hamarosan eléri a 14:00-s zárást.",
          "success"
        );
      } else {
        addNotification("A műszak lezárásához kattints a jobb oldali ⏩ 60× (Fő tempó) gombra!", "info");
      }
    }
  };

  const advanceTutorialManual = () => {
    if (TUTORIAL_STEPS[tutorialStep]?.canManualAdvance) {
      setTutorialStep(prev => prev + 1);
    }
  };

  const handleSandboxWaveSelect = (waveKey) => {
    setSandboxWaveOverride(waveKey);
    if (waveKey !== 'AUTO' && TRAFFIC_WAVES[waveKey]) {
      setSimState(prev => ({
        ...prev,
        currentWave: TRAFFIC_WAVES[waveKey],
        waveTimer: 99999
      }));
      addNotification(`Sandbox forgalmi hullám rögzítve: ${TRAFFIC_WAVES[waveKey].name}`, "info");
    } else {
      setSimState(prev => ({ ...prev, waveTimer: 10 }));
      addNotification("Sandbox forgalmi hullám visszaállítva automatikus módra.", "info");
    }
  };

  const triggerSandboxBurst = (count = 5) => {
    setSimState(prev => {
      let q = [...prev.queue];
      for (let i = 0; i < count; i++) {
        q = enqueueCustomer(q, generateCustomer({
          currentDay: prev.day,
          unlockedCategories: prev.unlockedCategories,
          unlockedSpecialDevs: prev.unlockedSpecialDevs || [],
          allowSpecial: true
        }));
      }
      return { ...prev, queue: q };
    });
    addNotification(`+${count} új állampolgár lépett be a váróterembe!`, "info");
  };

  const triggerSandboxSpecial = () => {
    const spec = SPECIAL_CASES[Math.floor(Math.random() * SPECIAL_CASES.length)];
    setSimState(prev => ({
      ...prev,
      queue: enqueueCustomer(prev.queue, generateCustomer({ forceSpecialId: spec.id, currentDay: prev.day }))
    }));
    addNotification(`Különleges hatósági ügyfél érkezett: ${spec.caseName}!`, "info");
  };

  const applySpecialUnlockMilestone = (prev) => {
    const newCount = (prev.purchasedDevelopmentsCount || 0) + 1;
    let revealedSpecials = prev.revealedSpecials || [];
    if (gameMode !== 'sandbox' && newCount % 3 === 0) {
      const nextSpec = SPECIAL_CASES.find(s => !revealedSpecials.includes(s.id) && (s.unlockDay || 1) <= (prev.day || 1));
      if (nextSpec) {
        revealedSpecials = [...revealedSpecials, nextSpec.id];
        tickEventsRef.current.push({
          type: 'notify',
          msg: `Új Különleges Szakrendszer és Képzés nyílt meg (${newCount}. megvásárolt fejlesztés): ${nextSpec.devName}!`,
          level: 'success'
        });
      }
    }
    return { purchasedDevelopmentsCount: newCount, revealedSpecials };
  };

  const warnIfOverspendingAfterPurchase = (remainingMoney) => {
    if (gameMode !== 'normal' || gameState !== 'endOfDay') return;
    const { totalCosts } = getPendingEndOfDayCosts(simState, setupConfig);
    const projected = remainingMoney - totalCosts;
    if (projected < 0) {
      addNotification(
        `Kincstári figyelmeztetés: Túlköltekezte magát a fejlesztésekkel! A mai bérkifizetés után a hivatal egyenlege mínuszba (${projected.toLocaleString()} Ft) fordul.`,
        "error"
      );
    }
  };

  const unlockCategory = (categoryId) => {
    const cat = CATEGORIES.find(c => c.id === categoryId);
    if (!cat || simState.unlockedCategories.includes(categoryId)) return;
    if (gameMode !== 'sandbox' && simState.money < cat.unlockCost) {
      addNotification(`Nincs elegendő költségvetési fedezet a(z) ${cat.name} ügykör kiváltásához (${cat.unlockCost.toLocaleString()} Ft).`, "error");
      return;
    }
    const remainingMoney = simState.money - cat.unlockCost;
    setSimState(prev => {
      const milestone = applySpecialUnlockMilestone(prev);
      return {
        ...prev,
        ...milestone,
        money: gameMode === 'sandbox' ? prev.money : prev.money - cat.unlockCost,
        unlockedCategories: prev.unlockedCategories.includes(categoryId)
          ? prev.unlockedCategories
          : [...prev.unlockedCategories, categoryId]
      };
    });
    playSfx('purchase');
    addNotification(`Hatáskör-átruházási okirat jóváhagyva: ${cat.name} (${cat.authorityName}) feloldva!`, "success");
    warnIfOverspendingAfterPurchase(remainingMoney);
  };

  const developSpecialModule = (specialId) => {
    const spec = SPECIAL_CASES.find(s => s.id === specialId);
    if (!spec || simState.unlockedSpecialDevs.includes(specialId)) return;
    if (gameMode !== 'sandbox' && simState.money < spec.devCost) {
      addNotification(`Nincs elegendő fedezet a(z) „${spec.devName}” kifejlesztéséhez (${spec.devCost.toLocaleString()} Ft).`, "error");
      return;
    }
    const remainingMoney = simState.money - spec.devCost;
    setSimState(prev => {
      const milestone = applySpecialUnlockMilestone(prev);
      return {
        ...prev,
        ...milestone,
        money: gameMode === 'sandbox' ? prev.money : prev.money - spec.devCost,
        unlockedSpecialDevs: prev.unlockedSpecialDevs.includes(specialId)
          ? prev.unlockedSpecialDevs
          : [...prev.unlockedSpecialDevs, specialId]
      };
    });
    playSfx('purchase');
    addNotification(`Központi szakrendszer akkreditálva: ${spec.devName}! Ne felejtse el az ügyintézők képzését sem!`, "success");
    warnIfOverspendingAfterPurchase(remainingMoney);
  };

  const trainClerkSpecial = (deskId, specialId) => {
    const desk = simState.desks.find(d => d.id === deskId);
    const spec = SPECIAL_CASES.find(s => s.id === specialId);
    if (!desk || !desk.clerk || !spec) return;
    if ((desk.specialTrainings || []).includes(specialId)) return;
    if (gameMode !== 'sandbox' && simState.money < spec.trainingCost) {
      addNotification(`Nincs elegendő fedezet a(z) „${spec.trainingName}” elvégzéséhez (${spec.trainingCost.toLocaleString()} Ft).`, "error");
      return;
    }
    const remainingMoney = simState.money - spec.trainingCost;
    setSimState(prev => ({
      ...prev,
      money: gameMode === 'sandbox' ? prev.money : prev.money - spec.trainingCost,
      desks: prev.desks.map(d => d.id === deskId
        ? { ...d, specialTrainings: [...(d.specialTrainings || []), specialId] }
        : d
      )
    }));
    playSfx('purchase');
    addNotification(`${deskId}. sz. ablak tisztviselője megszerezte a(z) „${spec.trainingName}” tanúsítványt!`, "success");
    warnIfOverspendingAfterPurchase(remainingMoney);
  };

  const getDeskRepairCost = (desk) => {
    if (!desk || desk.condition >= 100) return 0;
    return Math.max(500, Math.floor(((100 - desk.condition) / 100) * COSTS.REPAIR_BASE * 2));
  };

  const getTotalRepairAllCost = (desksList = simState.desks) => {
    const damaged = desksList.filter(d => d.condition < 100);
    if (damaged.length === 0) return 0;
    const sum = damaged.reduce((acc, d) => acc + getDeskRepairCost(d), 0);
    return sum + COSTS.REPAIR_ALL_FEE;
  };

  const repairDesk = (deskId) => {
    const desk = simState.desks.find(d => d.id === deskId);
    if (!desk || desk.condition >= 100) return;
    const repairCost = getDeskRepairCost(desk);
    if (simState.money >= repairCost || gameMode === 'sandbox') {
      const remainingMoney = simState.money - repairCost;
      setSimState(prev => ({
        ...prev,
        money: gameMode === 'sandbox' ? prev.money : prev.money - repairCost,
        desks: prev.desks.map(d => d.id === deskId ? { ...d, condition: 100 } : d),
        pmLive: prev.pmLive ? applyPmLiveDelta(prev.pmLive, 1.5, { forcePulse: true }) : prev.pmLive
      }));
      playSfx('purchase');
      addNotification(`${deskId}. sz. ablak restaurálva (${repairCost.toLocaleString()} Ft).`, "success");
      warnIfOverspendingAfterPurchase(remainingMoney);
    }
  };

  const repairAllDesks = () => {
    if (simState.desks.length <= 5) return;
    if (gameMode === 'normal' && gameState !== 'endOfDay') {
      addNotification("Karrier módban ez a fejlesztés / csoportos javítás csak a munkanap végén érhető el!", "info");
      return;
    }
    const totalCost = getTotalRepairAllCost();
    if (totalCost === 0) return;
    if (gameMode !== 'sandbox' && simState.money < totalCost) {
      addNotification(`Nincs elegendő tőke a csoportos karbantartáshoz (${totalCost.toLocaleString()} Ft szükséges).`, "error");
      return;
    }
    const remainingMoney = simState.money - totalCost;
    setSimState(prev => ({
      ...prev,
      money: gameMode === 'sandbox' ? prev.money : prev.money - totalCost,
      desks: prev.desks.map(d => ({ ...d, condition: 100 })),
      pmLive: prev.pmLive ? applyPmLiveDelta(prev.pmLive, 1.5, { forcePulse: true }) : prev.pmLive
    }));
    playSfx('purchase');
    addNotification(`Összes munkaállomás karbantartva! (${totalCost.toLocaleString()} Ft)`, "success");
    warnIfOverspendingAfterPurchase(remainingMoney);
  };

  const handleRepairDamagedDesksShortcut = () => {
    if (gameMode === 'normal' && gameState !== 'endOfDay') {
      addNotification("Karrier módban az ablakok javítása a nap végén lehetséges.", "info");
      return;
    }
    const damaged = simState.desks
      .filter(d => d.condition < 100)
      .sort((a, b) => a.condition - b.condition);
    if (damaged.length === 0) {
      addNotification("Minden ablak 100%-os állapotban van.", "info");
      return;
    }
    const brokenOnly = damaged.filter(d => d.condition <= 0);
    const targets = brokenOnly.length > 0 ? brokenOnly : damaged;
    let availableMoney = simState.money;
    let totalCost = 0;
    const repairedIds = [];
    for (const d of targets) {
      const cost = getDeskRepairCost(d);
      if (gameMode === 'sandbox' || availableMoney >= cost) {
        if (gameMode !== 'sandbox') availableMoney -= cost;
        totalCost += cost;
        repairedIds.push(d.id);
      }
    }
    if (repairedIds.length === 0) {
      const firstCost = getDeskRepairCost(targets[0]);
      addNotification(`Nincs elegendő tőke a javításhoz (${firstCost.toLocaleString()} Ft szükséges).`, "error");
      return;
    }
    const repairedSet = new Set(repairedIds);
    const remainingMoney = gameMode === 'sandbox' ? simState.money : simState.money - totalCost;
    setSimState(prev => ({
      ...prev,
      money: remainingMoney,
      desks: prev.desks.map(d => repairedSet.has(d.id) ? { ...d, condition: 100 } : d),
      pmLive: prev.pmLive ? applyPmLiveDelta(prev.pmLive, 1.5, { forcePulse: true }) : prev.pmLive
    }));
    playSfx('purchase');
    addNotification(
      repairedIds.length === 1
        ? `${repairedIds[0]}. sz. ablak restaurálva (${totalCost.toLocaleString()} Ft).`
        : `${repairedIds.length} elromlott ablak javítva (${totalCost.toLocaleString()} Ft).`,
      "success"
    );
    warnIfOverspendingAfterPurchase(remainingMoney);
  };

  const buyAutoCoffeeMachine = () => {
    if (gameMode === 'normal' && gameState !== 'endOfDay') {
      addNotification("Karrier módban a Hivatali Gyakornok felvétele csak a munkanap végén érhető el!", "info");
      return;
    }
    if (simState.autoCoffeeUnlocked) return;
    if (gameMode !== 'sandbox' && simState.money < COSTS.AUTO_COFFEE_UPGRADE) {
      addNotification(`Nincs elegendő fedezet a Hivatali Gyakornok felvételéhez (${COSTS.AUTO_COFFEE_UPGRADE.toLocaleString()} Ft).`, "error");
      return;
    }
    const remainingMoney = simState.money - COSTS.AUTO_COFFEE_UPGRADE;
    setSimState(prev => {
      const milestone = applySpecialUnlockMilestone(prev);
      return {
        ...prev,
        ...milestone,
        money: gameMode === 'sandbox' ? prev.money : prev.money - COSTS.AUTO_COFFEE_UPGRADE,
        autoCoffeeUnlocked: true,
        coffeeBoostLeft: Math.max(prev.coffeeBoostLeft, 1800)
      };
    });
    playSfx('purchase');
    addNotification(`Hivatali Gyakornok szolgálatba állt! Roham vagy feltorlódott sor esetén automatikusan és kedvezményesen (${COSTS.INTERN_COFFEE_BREW.toLocaleString()} Ft) főzi a presszót.`, "success");
    warnIfOverspendingAfterPurchase(remainingMoney);
  };

  const upgradeDeskLevel = (deskId) => {
    const desk = simState.desks.find(d => d.id === deskId);
    if (!desk || (desk.level || 1) >= 3) return;
    const cost = COSTS.DESK_UPGRADE * (desk.level || 1);
    if (gameMode !== 'sandbox' && simState.money < cost) {
      addNotification(`Nincs elég tőke a szakvizsgához (${cost.toLocaleString()} Ft).`, "error");
      return;
    }
    const remainingMoney = simState.money - cost;
    setSimState(prev => {
      const milestone = applySpecialUnlockMilestone(prev);
      return {
        ...prev,
        ...milestone,
        money: gameMode === 'sandbox' ? prev.money : prev.money - cost,
        desks: prev.desks.map(d => d.id === deskId ? { ...d, level: (d.level || 1) + 1 } : d)
      };
    });
    playSfx('purchase');
    addNotification(`${deskId}. sz. ablak munkatársa sikeres szakvizsgát tett! (+20% sebesség)`, "success");
    warnIfOverspendingAfterPurchase(remainingMoney);
  };

  const hireClerk = (deskId) => {
    const curOpen = Number.isFinite(setupConfigRef.current?.openHour) ? Math.floor(setupConfigRef.current.openHour) : 8;
    const curClose = Number.isFinite(setupConfigRef.current?.closeHour) ? Math.max(curOpen + 1, Math.floor(setupConfigRef.current.closeHour)) : Math.max(curOpen + 1, 16);
    setSimState(prev => {
      const usedNames = prev.desks.map(d => d.clerk?.name).filter(Boolean);
      const profile = generateClerkProfile(usedNames);
      return {
        ...prev,
        desks: prev.desks.map(d => d.id === deskId ? {
          ...d,
          clerk: { shiftStart: curOpen, shiftEnd: curClose, ...profile, dailyServed: 0 }
        } : d)
      };
    });
    playSfx('purchase');
  };

  const fireClerk = (deskId) => {
    if (gameMode === 'tutorial') {
      addNotification("Betanulás alatt nem menthető fel a személyzet.", "info");
      return;
    }
    if (gameMode !== 'sandbox') {
      const activeCount = simState.desks.filter(d => !!d.clerk).length;
      if (activeCount <= 1) {
        addNotification("Legalább 1 aktív tisztviselőnek szolgálatban kell maradnia, hogy a hivatal meg tudjon nyitni!", "error");
        return;
      }
    }
    setSimState(prev => {
      if (gameMode !== 'sandbox' && prev.desks.filter(d => !!d.clerk).length <= 1) {
        return prev;
      }
      return {
        ...prev,
        desks: prev.desks.map(d => d.id === deskId ? { ...d, clerk: null, activeCustomer: null, specialTrainings: [] } : d)
      };
    });
  };

  const updateShift = (deskId, field, value) => {
    const curOpen = setupConfigRef.current.openHour;
    const curClose = setupConfigRef.current.closeHour;
    setSimState(prev => ({
      ...prev,
      desks: prev.desks.map(d => {
        if (d.id !== deskId || !d.clerk) return d;
        const norm = adaptClerkShiftToHours(d.clerk, curOpen, curClose);
        let newStart = norm.shiftStart;
        let newEnd = norm.shiftEnd;
        if (field === 'start') newStart = Math.max(curOpen, Math.min(value, newEnd - 1));
        else newEnd = Math.min(curClose, Math.max(value, newStart + 1));
        return { ...d, clerk: { ...d.clerk, shiftStart: newStart, shiftEnd: newEnd } };
      })
    }));
  };

  const hireGuard = () => {
    setSimState(prev => ({ ...prev, guards: prev.guards + 1 }));
    playSfx('purchase');
  };
  const fireGuard = () => setSimState(prev => ({ ...prev, guards: Math.max(0, prev.guards - 1) }));
  const hireItAdmin = () => {
    setSimState(prev => ({ ...prev, itAdmins: prev.itAdmins + 1 }));
    playSfx('purchase');
  };
  const fireItAdmin = () => setSimState(prev => ({ ...prev, itAdmins: Math.max(0, prev.itAdmins - 1) }));

  const hireSubstituteClerk = (deskId) => {
    const targetDesk = simStateRef.current.desks.find(d => d.id === deskId);
    if (!targetDesk || !targetDesk.clerk?.sickToday || targetDesk.clerk?.substituteActive) return;
    const cost = COSTS.SUBSTITUTE_CLERK_DAILY;
    if (gameMode !== 'sandbox' && simStateRef.current.money < cost) {
      addNotification(`Nincs elegendő tőke a beugró ügyintéző hívásához (${cost.toLocaleString()} Ft).`, "error");
      return;
    }
    const usedNames = simStateRef.current.desks.map(d => d.clerk?.name).filter(Boolean);
    const subProfile = generateClerkProfile(usedNames);
    setSimState(prev => {
      const deskNow = prev.desks.find(d => d.id === deskId);
      if (!deskNow || !deskNow.clerk?.sickToday || deskNow.clerk?.substituteActive) return prev;
      return {
        ...prev,
        money: gameMode === 'sandbox' ? prev.money : (prev.money - cost),
        desks: prev.desks.map(d => d.id === deskId ? {
          ...d,
          clerk: {
            ...d.clerk,
            substituteActive: true,
            substituteName: subProfile.name
          }
        } : d)
      };
    });
    playSfx('purchase');
    addNotification(`Beugró ügyintéző (${subProfile.name}) átvette a(z) ${deskId}. ablakot mára (-${cost.toLocaleString()} Ft).`, "success");
  };

  const dismissDeskInterruption = (deskId) => {
    setSimState(prev => ({
      ...prev,
      desks: prev.desks.map(d => d.id === deskId ? { ...d, interruption: null } : d),
      pmLive: prev.pmLive ? applyPmLiveDelta(prev.pmLive, 1.5, { forcePulse: true }) : prev.pmLive
    }));
    playSfx('keyClick');
    addNotification(`${deskId}. ablak: „Csak kérdezni jöttem!” látogató a sorszámhúzóhoz irányítva.`, "info");
    if (gameMode === 'tutorial' && TUTORIAL_STEPS[tutorialStep]?.id === 'just_asking') {
      if (speedRef.current === 60) setSpeed(15);
      setTutorialStep(getTutorialStepIndex('fast_forward_day1'));
    }
  };

  const handleSelectPmLiveOption = (option) => {
    if (!option || !pmLivePromptRef.current || pmLivePromptRef.current.selectedOption) return;
    const currentPm = simStateRef.current.pmLive || createInitialPmLiveState(setupConfigRef.current.openHour || 8);
    const viewerDelta = option.delta >= 0
      ? (450 + Math.round(option.delta * 80))
      : (-350 + Math.round(option.delta * 60));
    const previewNext = applyPmLiveDelta(currentPm, option.delta, {
      quote: option.reply,
      incrementAnswered: true,
      forcePulse: true,
      viewerDelta
    });
    setSimState(prev => prev.pmLive
      ? {
          ...prev,
          pmLive: applyPmLiveDelta(prev.pmLive, option.delta, {
            quote: option.reply,
            incrementAnswered: true,
            forcePulse: true,
            viewerDelta
          })
        }
      : prev);
    playSfx(option.delta >= 0 ? 'stamp' : 'serverAlarm');
    if (!currentPm.highMoodTriggered && previewNext.highMoodTriggered) {
      addNotification(`Miniszterelnök úr élőben dicséri a hivatalt: „${PM_LIVE_REACTIONS.high}”`, 'success');
    }
    setPmLivePrompt(prev => prev ? {
      ...prev,
      selectedOption: option,
      resultingSatisfaction: previewNext.satisfaction
    } : null);
  };

  const handleContinuePmLivePrompt = () => {
    const curPm = simStateRef.current.pmLive;
    setPmLivePrompt(null);
    if (curPm && curPm.satisfaction <= 0) {
      playSfx('serverAlarm');
      setSpeed(0);
      setPmLiveGameOver({
        viewers: curPm.viewers,
        peakViewers: curPm.peakViewers,
        served: simStateRef.current.stats?.totalServed || 0,
        interruptionsAnswered: curPm.interruptionsAnswered || 0
      });
    } else {
      setSpeed(pmLivePrevSpeedRef.current > 0 ? pmLivePrevSpeedRef.current : 60);
    }
  };

  const handlePmLiveRetry = () => {
    setPmLiveGameOver(null);
    setPmLivePrompt(null);
    startGame();
  };

  const handlePmLiveBack = () => {
    setPmLiveGameOver(null);
    setPmLivePrompt(null);
    setSpeed(0);
    setGameState('setup');
  };

  const buyWaitingRoomUpgrade = (upgradeId) => {
    const up = WAITING_ROOM_UPGRADES.find(u => u.id === upgradeId);
    if (!up) return;
    if ((simState.waitingRoomUpgrades || []).includes(upgradeId)) return;
    if ((gameMode === 'normal' || gameMode === 'tutorial') && simState.day < up.unlockDay) {
      addNotification(`A(z) ${up.name} a(z) ${up.unlockDay}. munkanap végétől váltható ki!`, "info");
      return;
    }
    if (gameMode === 'tutorial' && simState.day === 1 && (simState.waitingRoomUpgrades || []).length >= 1 && computeTutorialEodStep(simState) < getTutorialStepIndex('eod_start_day2') && simState.money - up.cost < 85000) {
      addNotification("Előbb végezze el a többi kötelező betanulási fejlesztést (Szakvizsga, Háttérszolgálat), hogy maradjon rájuk fedezet!", "info");
      return;
    }
    if (gameMode !== 'sandbox' && simState.money < up.cost) {
      addNotification(`Nincs elegendő költségvetési fedezet a(z) „${up.name}” megvásárlásához (${up.cost.toLocaleString()} Ft).`, "error");
      return;
    }
    const remainingMoney = simState.money - up.cost;
    setSimState(prev => {
      if ((prev.waitingRoomUpgrades || []).includes(upgradeId)) return prev;
      const milestone = applySpecialUnlockMilestone(prev);
      return {
        ...prev,
        ...milestone,
        money: gameMode === 'sandbox' ? prev.money : prev.money - up.cost,
        waitingRoomUpgrades: [...(prev.waitingRoomUpgrades || []), upgradeId]
      };
    });
    playSfx('purchase');
    addNotification(`Várótermi fejlesztés telepítve: ${up.name}!`, "success");
    warnIfOverspendingAfterPurchase(remainingMoney);
  };

  const unlockAllWaitingRoomSandbox = () => {
    if (gameMode !== 'sandbox') return;
    setSimState(prev => ({
      ...prev,
      waitingRoomUpgrades: WAITING_ROOM_UPGRADES.map(u => u.id)
    }));
    playSfx('purchase');
    addNotification("Minden várótermi fejlesztés aktiválva (Sandbox)!", "success");
  };

  const buyNewDesk = () => {
    if (simState.desks.length >= MAX_DESKS) {
      addNotification(`Elérte a maximális munkaállomás-kapacitást (${MAX_DESKS} db)!`, "error");
      return;
    }
    if (gameMode === 'tutorial' && simState.day === 1 && computeTutorialEodStep(simState) < getTutorialStepIndex('eod_start_day2') && simState.money - COSTS.NEW_DESK < 115000) {
      addNotification("Előbb végezze el a kötelező betanulási fejlesztéseket (Ügykör-engedély, Váróterem, Szakvizsga, Háttérszolgálat), hogy maradjon rájuk fedezet!", "info");
      return;
    }
    if (simState.money >= COSTS.NEW_DESK || gameMode === 'sandbox') {
      const remainingMoney = simState.money - COSTS.NEW_DESK;
      const nextDeskCount = simState.desks.length + 1;
      const newDeskId = simState.desks.length > 0 ? Math.max(...simState.desks.map(d => d.id)) + 1 : 1;
      setSimState(prev => ({
        ...prev,
        money: gameMode === 'sandbox' ? prev.money : prev.money - COSTS.NEW_DESK,
        desks: [...prev.desks, { id: newDeskId, activeCustomer: null, interruption: null, condition: 100, level: 1, specialTrainings: [], clerk: null }]
      }));
      playSfx('purchase');
      addNotification(`${newDeskId}. sz. új munkaállomás telepítve.`, "success");
      warnIfOverspendingAfterPurchase(remainingMoney);
    } else {
      addNotification(`Nincs elég tőke! (${COSTS.NEW_DESK.toLocaleString()} Ft szükséges)`, "error");
    }
  };

  // --- FŐ SZIMULÁCIÓS CIKLUS ---
  useEffect(() => {
    if (tickEventsRef.current.length === 0) return;
    const events = tickEventsRef.current.splice(0);
    for (const ev of events) {
      if (ev.type === 'notify') {
        addNotification(ev.msg, ev.level);
      } else if (ev.type === 'chime') {
        playChime();
      } else if (ev.type === 'sfx') {
        playSfx(ev.kind);
      } else if (ev.type === 'deskFeedback') {
        pushDeskFeedback(ev.deskId, ev.payload);
      } else if (ev.type === 'ticket') {
        setMyActiveTicket(ev.ticket);
      } else if (ev.type === 'citizenEvent') {
        setCitizenWaitEvent(ev.event);
        if (speedRef.current === 60) setSpeed(15);
      } else if (ev.type === 'playerTicketFinished') {
        handlePlayerTicketFinished(ev.ticket);
      } else if (ev.type === 'unlockAchievement') {
        unlockAchievement(ev.id);
      } else if (ev.type === 'clerkShiftEnd') {
        setSpeed(0);
        playSfx('closingBell');
        if (ev.evaluation) {
          setClerkRecord(saveClerkRecord(ev.evaluation, setupConfig.selectedOffice?.name || 'Kormányablak'));
        }
        if (storySessionActiveRef.current && (ev.evaluation?.served || 0) >= 1) {
          markStoryChapterCompleted('chapter_1', { showTransition: true });
        }
        setGameState('clerkEnd');
      } else if (ev.type === 'setSpeed') {
        setSpeed(ev.value);
      } else if (ev.type === 'dilemma') {
        dilemmaPrevSpeedRef.current = speedRef.current > 0 ? speedRef.current : 60;
        setSpeed(0);
        playSfx('dingDong');
        setActiveDilemmaModal(ev.dilemma);
      } else if (ev.type === 'staffEvent') {
        staffEventPrevSpeedRef.current = speedRef.current > 0 ? speedRef.current : 60;
        setSpeed(0);
        playSfx('dingDong');
        setActiveStaffEventModal(ev.staffEvent);
      } else if (ev.type === 'pmLivePrompt') {
        pmLivePrevSpeedRef.current = speedRef.current > 0 ? speedRef.current : 60;
        setSpeed(0);
        playSfx('dingDong');
        setPmLivePrompt({ scenario: ev.scenario, selectedOption: null });
      } else if (ev.type === 'pmLiveGameOver') {
        setSpeed(0);
        setPmLivePrompt(null);
        playSfx('serverAlarm');
        setPmLiveGameOver(ev.snapshot);
      } else if (ev.type === 'dayEnd') {
        setSpeed(0);
        setPmLivePrompt(null);
        setActiveDilemmaModal(null);
        setActiveStaffEventModal(null);
        citizenWaitEventRef.current = null;
        setCitizenWaitEvent(null);
        if (ev.isCustomer) {
          setTicketModalOpen(false);
          setMyActiveTicket(null);
          setActiveCitizenChain(null);
          setRatingTerminalData(null);
          setStoryCardModalData(null);
          setSystemAlert(ev.citizenCutShort ? {
            title: "GAME OVER — A Kormányablak bezárt (16:00)!",
            message: ev.reason === 'chain'
              ? "Elérkezett a 16:00-s záróra, mielőtt végigért volna a többablakos ügyintézési láncon. A félbemaradt ügyláncot holnap újabb látogatással tudja elölről megkezdeni!"
              : "Elérkezett a 16:00-s záróra, miközben sorszáma még a várólistán állt. A Kormányablak mára bezárt!",
            type: "error"
          } : {
            title: "Hivatali tájékoztatás",
            message: "A munkaidő letelt, a Kormányablak mára bezárt.",
            type: "info"
          });
          setGameState('menu');
        } else {
          playSfx('closingBell');
          const daySnap = simState;
          const cfgSnap = setupConfig;
          const modeSnap = gameMode;
          const weeklyEvalSnap = ev.weeklyEval || null;
          if (weeklyEvalSnap) {
            setCareerRecords(saveWeeklyScoreRecord(weeklyEvalSnap, cfgSnap.selectedOffice?.name || 'Kormányablak'));
          }
          const finalizeDayEnd = () => {
            if (modeSnap === 'tutorial') {
              setTutorialCollapsed(false);
              if (daySnap.day === 1) {
                setTutorialStep(7);
              } else if (daySnap.day >= 2) {
                grantTutorialDiplomaAndAchievement(daySnap);
                if (storySessionActiveRef.current) {
                  markStoryChapterCompleted('chapter_2', { showTransition: false });
                }
                setDiplomaModalOpen(true);
              }
            }
            setGameState('endOfDay');
            const finaleUnlocked = modeSnap === 'normal' && evaluateCareerFinaleUnlock(daySnap, cfgSnap);
            if (weeklyEvalSnap && !finaleUnlocked) {
              setWeeklyEvalModal(weeklyEvalSnap);
            } else if (
              (modeSnap === 'normal' || modeSnap === 'sandbox') &&
              isStoryMilestoneDay(daySnap.day) &&
              !finaleUnlocked
            ) {
              setStoryCardModalData(buildOfficeStoryPayload(daySnap, cfgSnap, modeSnap));
            }
          };
          if (modeSnap === 'tutorial') {
            finalizeDayEnd();
          } else {
            triggerClosingTransition(
              {
                day: daySnap.day,
                officeName: cfgSnap.selectedOffice?.name || 'Kormányablak',
                served: daySnap.stats?.dailyServed || 0,
                income: daySnap.stats?.dailyIncome || 0,
                closeHour: cfgSnap.closeHour || 16
              },
              finalizeDayEnd,
              4500
            );
          }
        }
      } else if (ev.type === 'allBroken') {
        setSpeed(0);
        setSystemAlert({
          title: "Üzemzavar",
          message: "Minden működő munkaállomás meghibásodott. A Kormányablak mára bezárt.",
          type: "error"
        });
        setGameState('menu');
      }
    }
  }, [simState]);

  useEffect(() => {
    const isPausedByOverlay = Boolean(
      gameMenuOpen || mobileGreyMenuOpen || inGameGuideOpen || officeProfileOpen ||
      diplomaModalOpen || privacyModalOpen || exitModalOpen || selectedNewsArticle ||
      systemAlert || careerFinaleModalOpen || englishModalOpen || storyCardModalData ||
      tutorialBriefingOpen || tutorialInactivityReminderOpen || pmLivePrompt ||
      pmLiveGameOver || activeDilemmaModal || activeStaffEventModal || activeMoraleEvent ||
      bonusTaskOfferModal || weeklyEvalModal || dayTransition || modeLoading ||
      storyIntroModal || storyTransitionChapterId
    );
    if (gameState !== 'playing' || speed === 0 || isPausedByOverlay) return;

    const tickIntervalMs = gameMode === 'clerk' ? 1000 : 333;
    const gameSecondsPerTick = gameMode === 'clerk'
      ? (speed === 2 ? 60 : 30)
      : (speed === 60 ? 20 : 5);

    const interval = setInterval(() => {
      setSimState(state => {
        const cfg = setupConfigRef.current;
        const closingTime = cfg.closeHour * 3600;
        const officeProfile = (gameMode === 'normal' || gameMode === 'challenge') ? getOfficeCareerProfile(cfg.selectedOffice) : null;
        const activeChallengeSpec = gameMode === 'challenge' ? getChallengeById(state.challengeId || selectedChallengeId) : null;
        const isTutorialFastWrap = gameMode === 'tutorial' && speed === 60 && (
          TUTORIAL_STEPS[tutorialStepRef.current]?.id === 'day1_wrapping_up' ||
          TUTORIAL_STEPS[tutorialStepRef.current]?.id === 'day2_wrapping_up'
        );
        const stepSeconds = isTutorialFastWrap ? 60 : gameSecondsPerTick;
        const tutorialStepBlockingClose = gameMode === 'tutorial' && (
          (state.day === 1 && tutorialStepRef.current < getTutorialStepIndex('day1_wrapping_up')) ||
          (state.day === 2 && tutorialStepRef.current < getTutorialStepIndex('day2_wrapping_up'))
        );

        const isAfterClose = state.time >= closingTime && !tutorialStepBlockingClose;
        const isQueueEmpty = state.queue.length === 0;
        const areDesksEmpty = state.desks.every(d => !d.activeCustomer);
        const customerBusy = gameMode === 'customer' && (!!activeCitizenChainRef.current || !!ratingTerminalDataRef.current);

        if (gameMode === 'clerk') {
          const playerDesk = state.desks.find(d => d.isPlayerDesk) || state.desks[0];
          if (isAfterClose && !playerDesk?.activeCustomer) {
            const evaluation = buildClerkEvaluation(state.clerkStats);
            if (evaluation.served >= 10 && evaluation.mistakes === 0) {
              tickEventsRef.current.push({ type: 'unlockAchievement', id: 'veteran_clerk' });
            }
            tickEventsRef.current.push({ type: 'clerkShiftEnd', evaluation });
            return {
              ...state,
              clerkEvaluation: evaluation
            };
          }
        } else {
          if (gameMode === 'customer' && isAfterClose) {
            const waitingPlayer = myActiveTicketRef.current?.status === 'waiting';
            const chainBetweenSteps = !!activeCitizenChainRef.current && (!myActiveTicketRef.current || myActiveTicketRef.current.status === 'finished') && !ratingTerminalDataRef.current;
            if ((waitingPlayer && state.time >= closingTime + 300) || chainBetweenSteps) {
              tickEventsRef.current.push({
                type: 'dayEnd',
                isCustomer: true,
                citizenCutShort: true,
                reason: activeCitizenChainRef.current ? 'chain' : 'waiting'
              });
              return state;
            }
          }
          if (isAfterClose && isQueueEmpty && areDesksEmpty && !customerBusy) {
            const eodPolicyMods = (gameMode === 'normal' || gameMode === 'sandbox')
              ? getEffectivePolicyModifiers(state.officePolicies)
              : getEffectivePolicyModifiers({});
            const salaries = Math.round(getExpectedDailySalaries(state.desks) * (eodPolicyMods.salaryMult || 1));
            const guardCosts = Math.round(state.guards * COSTS.GUARD_HIRE * (eodPolicyMods.guardItCostMult || 1));
            const itCosts = Math.round(state.itAdmins * COSTS.IT_ADMIN_HIRE * (eodPolicyMods.guardItCostMult || 1));
            const rawOvertimeSeconds = Math.max(0, state.time - cfg.closeHour * 3600);
            const overtimeSeconds = rawOvertimeSeconds > 1800 ? rawOvertimeSeconds : 0;
            const overtimeHours = overtimeSeconds / 3600;
            const eligibleClerks = state.desks.filter(d => d.clerk && !d.clerk.sickToday && d.clerk.shiftEnd === cfg.closeHour).length;
            const overtimePay = Math.round(eligibleClerks * overtimeHours * (COSTS.CLERK_HOURLY_WAGE * 2));
            const overheadCost = getDailyOverheadCost(state, cfg, gameMode);

            const newDecreeItems = [];
            let nextRevealedCategories = state.revealedCategories || [1];
            let nextAutoCoffeeRevealed = !!state.autoCoffeeRevealed;
            let nextLastDecreeDay = state.lastDecreeDay || 0;
            let nextRevealedSpecials = state.revealedSpecials || [];

            if (gameMode !== 'sandbox' && gameMode !== 'customer') {
              const unlockedCats = state.unlockedCategories || [1];
              const unpurchasedCatCount = nextRevealedCategories.filter(id => !unlockedCats.includes(id)).length;
              const unpurchasedCoffeeCount = (nextAutoCoffeeRevealed && !state.autoCoffeeUnlocked) ? 1 : 0;
              const unpurchasedVisible = unpurchasedCatCount + unpurchasedCoffeeCount;
              const canIssueDecree = gameMode === 'tutorial'
                ? true
                : (state.day === 1 || unpurchasedVisible === 0 || (state.day - nextLastDecreeDay) >= 2);

              if (unpurchasedVisible < 2 && canIssueDecree) {
                const unrevealedCats = CATEGORIES.filter(c => !nextRevealedCategories.includes(c.id));
                const eligibleUnrevealedCats = (gameMode === 'normal' || gameMode === 'challenge')
                  ? unrevealedCats.filter(c => (c.unlockDay || 1) <= state.day)
                  : unrevealedCats;
                const candidates = [];

                if (state.day === 1) {
                  if (gameMode === 'tutorial') {
                    const tutCat = unrevealedCats.find(c => c.id === 2);
                    if (tutCat) candidates.push({ kind: 'cat', item: tutCat });
                  } else {
                    eligibleUnrevealedCats
                      .filter(c => c.id === 2 || c.id === 7)
                      .forEach(c => candidates.push({ kind: 'cat', item: c }));
                  }
                }
                if (candidates.length === 0) {
                  eligibleUnrevealedCats.forEach(c => candidates.push({ kind: 'cat', item: c }));
                  if (!nextAutoCoffeeRevealed && !state.autoCoffeeUnlocked && state.day >= 4) {
                    candidates.push({ kind: 'autoCoffee' });
                  }
                }

                if (candidates.length > 0) {
                  const coffeeCandidate = candidates.find(c => c.kind === 'autoCoffee');
                  const pick = (state.day >= 4 && coffeeCandidate && Math.random() < 0.5)
                    ? coffeeCandidate
                    : candidates[Math.floor(Math.random() * candidates.length)];
                  if (pick.kind === 'cat') {
                    nextRevealedCategories = [...nextRevealedCategories, pick.item.id];
                    newDecreeItems.push(`Ügykör-engedély: ${pick.item.name} (${pick.item.unlockCost.toLocaleString()} Ft)`);
                  } else if (pick.kind === 'autoCoffee') {
                    nextAutoCoffeeRevealed = true;
                    newDecreeItems.push(`Hivatali személyzeti bővítés: Hivatali Gyakornok (${COSTS.AUTO_COFFEE_UPGRADE.toLocaleString()} Ft)`);
                  }
                  nextLastDecreeDay = state.day;
                }
              }

              if (gameMode === 'normal') {
                const earnedSpecialSlots = Math.floor((state.purchasedDevelopmentsCount || 0) / 3);
                if (earnedSpecialSlots > nextRevealedSpecials.length) {
                  const readySpec = SPECIAL_CASES.find(s => !nextRevealedSpecials.includes(s.id) && (s.unlockDay || 1) <= state.day);
                  if (readySpec) {
                    nextRevealedSpecials = [...nextRevealedSpecials, readySpec.id];
                    newDecreeItems.push(`Különleges Szakrendszer: ${readySpec.devName} (${readySpec.devCost.toLocaleString()} Ft)`);
                  }
                }
              }

              if (gameMode === 'normal') {
                WAITING_ROOM_UPGRADES.forEach(upg => {
                  if ((upg.unlockDay || 1) === state.day && !(state.waitingRoomUpgrades || []).includes(upg.id)) {
                    newDecreeItems.push(`Várótermi fejlesztés: ${upg.name} (${upg.cost.toLocaleString()} Ft)`);
                  }
                });
              }

              if (newDecreeItems.length > 0) {
                tickEventsRef.current.push({
                  type: 'notify',
                  msg: `Új miniszteri rendelet! Új fejlesztési lehetőség nyílt meg: ${newDecreeItems.join(', ')}.`,
                  level: 'info'
                });
              }
            }

            let employeeOfTheDay = null;
            if (gameMode !== 'customer' && gameMode !== 'tutorial') {
              const topDesk = state.desks
                .filter(d => d.clerk && !d.clerk.sickToday && (d.clerk.dailyServed || 0) >= 1)
                .sort((a, b) => (b.clerk.dailyServed || 0) - (a.clerk.dailyServed || 0))[0];
              if (topDesk) {
                employeeOfTheDay = {
                  name: topDesk.clerk.name || `${topDesk.id}. sz. Ügyintéző`,
                  deskId: topDesk.id,
                  traitId: topDesk.clerk.traitId || null,
                  served: topDesk.clerk.dailyServed
                };
              }
            }

            let auditDelta = 0;
            let auditMessage = null;
            let eventOutcome = null;
            let eventRepDelta = 0;

            if ((gameMode === 'normal' || gameMode === 'challenge') && state.dailyEvent?.id) {
              const evId = state.dailyEvent.id;
              if (evId === 'CENTRAL_AUDIT') {
                if (state.reputation >= 85) {
                  auditDelta = 25000;
                  auditMessage = `Kiváló vizsgálati jegyzőkönyv! A Kormányhivatali Ellenőrzés (${state.reputation}% elégedettség) 25 000 Ft minőségi jutalommal honorálta a hivatalt!`;
                  tickEventsRef.current.push({ type: 'unlockAchievement', id: 'audit_passed' });
                } else if (state.reputation < 60) {
                  auditDelta = -18000;
                  auditMessage = `Elnöki dorgálás és bírság! A 60% alatti ügyfélmegítélés (${state.reputation}%) miatt az ÁSZ / Kormányhivatal 18 000 Ft közigazgatási bírságot szabott ki.`;
                } else {
                  auditDelta = 0;
                  auditMessage = `A Központi Ellenőrzés mindent szabályszerűnek talált (${state.reputation}% elégedettség). Bírság nincs, de dicséret sem járt.`;
                }
              } else if (evId === 'LOCAL_TV_CREW') {
                const noBrokenDesks = state.desks.every(d => d.condition > 0);
                if (state.stats.dailyWalkouts <= 1 && noBrokenDesks && state.reputation >= 80) {
                  auditDelta = 20000;
                  eventRepDelta = 10;
                  eventOutcome = {
                    kind: 'LOCAL_TV_CREW',
                    title: 'Helyi TV Forgatás — Példás riport!',
                    message: 'A városi tévé esti híradójában dicsérettel mutatták be a tiszta és villámgyors Kormányablakot! (+20 000 Ft, +10% hírnév)',
                    moneyDelta: 20000,
                    repDelta: 10,
                    status: 'good'
                  };
                } else if (state.stats.dailyWalkouts >= 4 || state.reputation < 60) {
                  auditDelta = 0;
                  eventRepDelta = -10;
                  eventOutcome = {
                    kind: 'LOCAL_TV_CREW',
                    title: 'Helyi TV Forgatás — Várótermi botrány!',
                    message: `A kamerák rögzítették a zsúfolt sorokat (${state.stats.dailyWalkouts} távozó), este kellemetlen riport került adásba! (-10% hírnév)`,
                    moneyDelta: 0,
                    repDelta: -10,
                    status: 'bad'
                  };
                } else {
                  eventOutcome = {
                    kind: 'LOCAL_TV_CREW',
                    title: 'Helyi TV Forgatás — Rövid tudósítás',
                    message: 'Semleges hangvételű híradós anyag készült a napi ügyfélforgalomról.',
                    moneyDelta: 0,
                    repDelta: 0,
                    status: 'neutral'
                  };
                }
              } else if (evId === 'INSPECTION_MYSTERY_SHOPPER') {
                if (state.stats.dailyServed >= 18 && state.stats.dailyWalkouts <= 1) {
                  auditDelta = 18000;
                  eventRepDelta = 4;
                  eventOutcome = {
                    kind: 'INSPECTION_MYSTERY_SHOPPER',
                    title: 'Próbavásárlói Minikihívás Teljesítve!',
                    message: `${state.stats.dailyServed} kiszolgált ügyfél mindössze ${state.stats.dailyWalkouts} távozóval! (+18 000 Ft gyorsasági prémium, +4% hírnév)`,
                    moneyDelta: 18000,
                    repDelta: 4,
                    status: 'good'
                  };
                } else {
                  eventOutcome = {
                    kind: 'INSPECTION_MYSTERY_SHOPPER',
                    title: 'Próbavásárlói Minikihívás — Elmaradt prémium',
                    message: `A prémiumhoz min. 18 ügyfél és max. 1 távozó kellett volna (ma: ${state.stats.dailyServed} db / ${state.stats.dailyWalkouts} fő).`,
                    moneyDelta: 0,
                    repDelta: 0,
                    status: 'neutral'
                  };
                }
              } else if (evId === 'DIGITAL_CAMPAIGN') {
                if (state.reputation >= 80) {
                  eventRepDelta = 3;
                  eventOutcome = {
                    kind: 'DIGITAL_CAMPAIGN',
                    title: 'Digitális Kampánynap — Siker!',
                    message: 'A DÁP- és e-ügyintézési kampány során példásan csökkent a várakozási idő! (+3% hírnév)',
                    moneyDelta: 0,
                    repDelta: 3,
                    status: 'good'
                  };
                } else {
                  eventOutcome = {
                    kind: 'DIGITAL_CAMPAIGN',
                    title: 'Digitális Kampánynap lezárult',
                    message: 'A kampány alatt normál ügyfélforgalom zajlott, külön bónuszhoz 80%+ elégedettség kellett volna.',
                    moneyDelta: 0,
                    repDelta: 0,
                    status: 'neutral'
                  };
                }
              }
            }

            let bonusTaskOutcome = null;
            let bonusMoneyDelta = 0;
            let bonusRepDelta = 0;
            let bonusCompletedDelta = 0;
            if (gameMode === 'normal' && state.activeBonusTask) {
              bonusTaskOutcome = evaluateDailyBonusTask(state.activeBonusTask, state);
              if (bonusTaskOutcome) {
                bonusMoneyDelta = bonusTaskOutcome.moneyDelta || 0;
                bonusRepDelta = bonusTaskOutcome.repDelta || 0;
                if (bonusTaskOutcome.success) bonusCompletedDelta = 1;
              }
            }

            const policyModsEnd = gameMode === 'normal' ? getEffectivePolicyModifiers(state.officePolicies) : { moraleDelta: 0 };
            const totalRepBeforeWeekly = Math.max(0, Math.min(100, (state.reputation || 0) + eventRepDelta + bonusRepDelta));
            const dayNetProfit = (state.stats.dailyIncome || 0) + auditDelta + bonusMoneyDelta - (salaries + guardCosts + itCosts + overtimePay + overheadCost);
            const prevWeekly = state.weeklyStats || { served: 0, left: 0, revenue: 0, netProfit: 0, bonusTasksDone: 0, dilemmasDone: 0, days: [] };
            const nextWeeklyStats = {
              served: (prevWeekly.served || 0) + (state.stats.dailyServed || 0),
              left: (prevWeekly.left || 0) + (state.stats.dailyWalkouts || 0),
              revenue: (prevWeekly.revenue || 0) + (state.stats.dailyIncome || 0),
              netProfit: (prevWeekly.netProfit || 0) + dayNetProfit,
              bonusTasksDone: (prevWeekly.bonusTasksDone || 0) + bonusCompletedDelta,
              dilemmasDone: (prevWeekly.dilemmasDone || 0) + (state.dilemmaShownToday ? 1 : 0),
              days: [
                ...(Array.isArray(prevWeekly.days) ? prevWeekly.days : []),
                {
                  day: state.day,
                  weekday: getWeekdayInfo(state.day).shortName,
                  served: state.stats.dailyServed || 0,
                  left: state.stats.dailyWalkouts || 0,
                  netProfit: dayNetProfit
                }
              ].slice(-5)
            };

            let weeklyEval = null;
            let weeklyMoneyDelta = 0;
            let weeklyRepDelta = 0;
            if (gameMode === 'normal' && getWeekdayInfo(state.day).isWeeklyReviewDay) {
              weeklyEval = calculateWeeklyEvaluation(nextWeeklyStats, { ...state, reputation: totalRepBeforeWeekly });
              weeklyMoneyDelta = weeklyEval.bonusMoney || 0;
              weeklyRepDelta = weeklyEval.repDelta || 0;
            }

            const nextEndRep = Math.max(0, Math.min(100, totalRepBeforeWeekly + weeklyRepDelta));
            const nextMoneyEnd = gameMode === 'sandbox' ? state.money : (state.money + auditDelta + bonusMoneyDelta + weeklyMoneyDelta);

            const updatedDesksEnd = state.desks.map(d => {
              if (!d.clerk) return d;
              const workedToday = !(d.clerk.sickToday && !d.clerk.substituteActive);
              const moraleShift = workedToday
                ? ((policyModsEnd.moraleDelta || 0) + ((state.stats.dailyWalkouts || 0) === 0 ? 3 : (state.stats.dailyWalkouts || 0) >= 4 ? -4 : 0))
                : 2;
              return {
                ...d,
                clerk: {
                  ...d.clerk,
                  daysWorked: (d.clerk.daysWorked || 0) + (workedToday ? 1 : 0),
                  morale: Math.max(15, Math.min(100, (d.clerk.morale ?? 75) + moraleShift))
                }
              };
            });

            const forcedMapEnd = {};
            (state.pendingConsequences || []).forEach(c => {
              if (c && c.forcedEventId && c.triggerDay > state.day) forcedMapEnd[c.triggerDay] = c.forcedEventId;
            });
            const nextCalendarForecast = gameMode === 'normal'
              ? ensureCalendarForecast(state.calendarForecast, state.day, state.dailyEvent?.id || null, forcedMapEnd)
              : (state.calendarForecast || []);

            if (gameMode === 'normal') {
              if (state.day >= 1) {
                tickEventsRef.current.push({ type: 'unlockAchievement', id: 'first_day' });
              }
              if (state.stats.dailyServed >= 100 && state.stats.dailyWalkouts === 0) {
                tickEventsRef.current.push({ type: 'unlockAchievement', id: 'stamp_king' });
              }
              if (state.day >= 7) {
                tickEventsRef.current.push({ type: 'unlockAchievement', id: 'career_survivor_7' });
              }
            }

            if (gameMode === 'normal' || gameMode === 'challenge' || gameMode === 'sandbox') {
              if (state.reputation <= 0 || state.hitZeroReputationToday || nextEndRep <= 0) {
                tickEventsRef.current.push({ type: 'unlockAchievement', id: 'everyone_unhappy' });
              }
            }

            if (gameMode === 'tutorial' && state.day >= 2) {
              tickEventsRef.current.push({ type: 'unlockAchievement', id: 'tutorial_graduate' });
            }

            tickEventsRef.current.push({ type: 'dayEnd', isCustomer: gameMode === 'customer', weeklyEval });
            return {
              ...state,
              desks: updatedDesksEnd,
              money: nextMoneyEnd,
              reputation: nextEndRep,
              revealedCategories: nextRevealedCategories,
              revealedSpecials: nextRevealedSpecials,
              autoCoffeeRevealed: nextAutoCoffeeRevealed,
              lastDecreeDay: nextLastDecreeDay,
              activeBonusTask: null,
              lastBonusTaskOutcome: bonusTaskOutcome,
              pendingStaffEvent: null,
              calendarForecast: nextCalendarForecast,
              weeklyStats: nextWeeklyStats,
              lastWeeklyEval: weeklyEval || state.lastWeeklyEval,
              weeklyHistory: weeklyEval
                ? [...(Array.isArray(state.weeklyHistory) ? state.weeklyHistory : []), weeklyEval].slice(-10)
                : (state.weeklyHistory || []),
              stats: {
                ...state.stats,
                totalBonusTasksCompleted: (state.stats.totalBonusTasksCompleted || 0) + bonusCompletedDelta,
                bestDayServed: Math.max(state.stats.bestDayServed || 0, state.stats.dailyServed || 0),
                peakReputation: Math.max(state.stats.peakReputation || 0, nextEndRep),
                reputationSum: (state.stats.reputationSum || 0) + nextEndRep,
                reputationDays: (state.stats.reputationDays || 0) + 1
              },
              endOfDaySummary: {
                salaries,
                guardCosts,
                itCosts,
                overtimePay,
                overheadCost,
                closeHourSnapshot: cfg.closeHour,
                newDecreeItems,
                auditDelta,
                auditMessage,
                eventOutcome,
                employeeOfTheDay,
                bonusTaskOutcome,
                weeklyEval
              }
            };
          }
        }

        let newState = {
          ...state,
          stats: { ...state.stats },
          clerkStats: state.clerkStats ? { ...state.clerkStats } : null,
          queue: state.queue.length > 0 ? state.queue.map(c => ({ ...c })) : state.queue,
          desks: state.desks
        };
        let liveSatDelta = 0;

        newState.time += stepSeconds;
        const weekdayInfo = gameMode === 'normal' ? getWeekdayInfo(newState.day) : null;
        const policyMods = getEffectivePolicyModifiers({});
        const shiftStartSec = (cfg.openHour || 10) * 3600;
        const shiftDurationSec = Math.max(7200, ((cfg.closeHour || 14) * 3600) - shiftStartSec);

        if (
          gameMode === 'normal' &&
          !newState.dilemmaShownToday &&
          newState.day >= Math.max(2, newState.nextDilemmaDay || 2) &&
          newState.time >= (shiftStartSec + Math.round(shiftDurationSec * 0.15)) &&
          newState.time <= (shiftStartSec + Math.round(shiftDurationSec * 0.45)) &&
          !isAfterClose
        ) {
          const nextDilemma = pickNextDilemma(newState.day, newState.resolvedDilemmaIds || []);
          if (nextDilemma) {
            newState.dilemmaShownToday = true;
            newState.lastDilemmaDay = newState.day;
            newState.nextDilemmaDay = newState.day + 1 + Math.floor(Math.random() * 3);
            tickEventsRef.current.push({ type: 'dilemma', dilemma: nextDilemma });
          }
        }

        if (
          gameMode === 'normal' &&
          !newState.staffEventShownToday &&
          newState.day >= 2 &&
          newState.time >= (shiftStartSec + Math.round(shiftDurationSec * 0.62)) &&
          newState.time <= (shiftStartSec + Math.round(shiftDurationSec * 0.85)) &&
          !isAfterClose
        ) {
          newState.staffEventShownToday = true;
          if (Math.random() < 0.50) {
            const ev = pickStaffEvent(newState);
            if (ev) {
              tickEventsRef.current.push({ type: 'staffEvent', staffEvent: ev });
            }
          }
        }

        if (tutorialStepBlockingClose && newState.time >= closingTime - 180) {
          newState.time = closingTime - 180;
        }

        // Kávé bónusz visszaszámlálás
        if (newState.coffeeBoostLeft > 0) {
          newState.coffeeBoostLeft = Math.max(0, newState.coffeeBoostLeft - stepSeconds);
        }

        // KEK KH Szerverleállások
        if (gameMode !== 'customer' && gameMode !== 'clerk') {
          if (newState.serverStatus === 'online' && !isAfterClose) {
            if (gameMode === 'tutorial' && newState.day === 2 && TUTORIAL_STEPS[tutorialStepRef.current]?.id === 'server_outage' && newState.time >= cfg.openHour * 3600 + 4) {
              newState.serverStatus = 'offline';
              newState.serverFixTimer = 9999;
              tickEventsRef.current.push({ type: 'setSpeed', value: 15 });
              tickEventsRef.current.push({ type: 'sfx', kind: 'serverAlarm' });
              tickEventsRef.current.push({
                type: 'notify',
                msg: "KEK KH Központi Szerver leállt! Kattintson a felső piros gombra!",
                level: 'error'
              });
            } else if (gameMode !== 'tutorial' && (newState.day >= 2 || activeChallengeSpec?.isPmLiveChallenge)) {
              const isNightPatch = newState.dailyEvent?.id === 'NIGHT_PATCH';
              const baseOutageRate = (newState.day === 1 && activeChallengeSpec?.isPmLiveChallenge)
                ? 0.00012
                : (isNightPatch ? 0.00036 : 0.00018);
              const outageChance = baseOutageRate * stepSeconds * (weekdayInfo?.outageMult || 1.0) * (policyMods.outageMult || 1.0);
              if (Math.random() < outageChance) {
                newState.serverStatus = 'offline';
                const baseFix = newState.itAdmins > 0 ? Math.max(45, 180 - newState.itAdmins * 50) : 600;
                newState.serverFixTimer = (isNightPatch && newState.itAdmins > 0)
                  ? Math.max(25, Math.round(baseFix * 0.5))
                  : baseFix;
                tickEventsRef.current.push({ type: 'sfx', kind: 'serverAlarm' });
                tickEventsRef.current.push({
                  type: 'notify',
                  msg: newState.itAdmins > 0
                    ? "KEK KH szerverhiba! Az IT Rendszergazda megkezdte a helyreállítást."
                    : "KEK KH Központi Szerver hiba! Kattintson a felső piros gombra az újraindításhoz!",
                  level: 'error'
                });
                if (
                  newState.pmLive &&
                  !(newState.pmLive.usedScenarioIds || []).includes('system_crash') &&
                  (newState.time - (newState.pmLive.lastPromptAt || 0)) >= 900
                ) {
                  newState.pmLive = {
                    ...newState.pmLive,
                    nextPromptAt: Math.min(newState.pmLive.nextPromptAt || (newState.time + 180), newState.time + 180)
                  };
                }
              }
            }
          } else if (newState.serverStatus === 'offline') {
            const isTutorialOutage = gameMode === 'tutorial' && TUTORIAL_STEPS[tutorialStepRef.current]?.id === 'server_outage';
            if (!isTutorialOutage && (newState.itAdmins > 0 || gameMode !== 'tutorial')) {
              newState.serverFixTimer -= stepSeconds;
              if (newState.serverFixTimer <= 0) {
                newState.serverStatus = 'online';
                newState.stats.totalServerFixes = (newState.stats.totalServerFixes || 0) + 1;
                tickEventsRef.current.push({ type: 'sfx', kind: 'serverOk' });
                tickEventsRef.current.push({
                  type: 'notify',
                  msg: "KEK KH Központi Szerver helyreállt!",
                  level: 'success'
                });
              }
            }
          }
        }

        // Hullám-alapú Ügyfél-AI
        const activeDesks = newState.desks.filter(d => d.clerk && !(d.clerk.sickToday && !d.clerk.substituteActive) && (newState.time >= d.clerk.shiftStart * 3600) && (newState.time < d.clerk.shiftEnd * 3600));
        const activeDesksCount = activeDesks.length;
        const secondsLeft = closingTime - newState.time;

        if (gameMode === 'sandbox' && sandboxOverrideRef.current !== 'AUTO' && TRAFFIC_WAVES[sandboxOverrideRef.current]) {
          newState.currentWave = TRAFFIC_WAVES[sandboxOverrideRef.current];
        } else {
          newState.waveTimer -= stepSeconds;
          if (newState.waveTimer <= 0) {
            let nextWave = TRAFFIC_WAVES.STEADY;
            const roll = Math.random();
            if (gameMode === 'tutorial' || (newState.day <= 2 && gameMode !== 'challenge')) {
              if (roll < 0.50) nextWave = TRAFFIC_WAVES.CALM;
              else if (roll < 0.85) nextWave = TRAFFIC_WAVES.STEADY;
              else nextWave = TRAFFIC_WAVES.LULL;
              newState.waveTimer = 900 + Math.floor(Math.random() * 900);
            } else if (newState.day === 3 && gameMode !== 'challenge') {
              if (roll < 0.12) nextWave = TRAFFIC_WAVES.LULL;
              else if (roll < 0.45) nextWave = TRAFFIC_WAVES.CALM;
              else if (roll < 0.88) nextWave = TRAFFIC_WAVES.STEADY;
              else nextWave = TRAFFIC_WAVES.RUSH;
              newState.waveTimer = 750 + Math.floor(Math.random() * 900);
            } else {
              if (roll < 0.15) nextWave = TRAFFIC_WAVES.LULL;
              else if (roll < 0.37) nextWave = TRAFFIC_WAVES.CALM;
              else if (roll < 0.69) nextWave = TRAFFIC_WAVES.STEADY;
              else if (roll < 0.89) nextWave = TRAFFIC_WAVES.RUSH;
              else nextWave = TRAFFIC_WAVES.BUS_ARRIVED;
              const isHeavyWave = nextWave.key === 'RUSH' || nextWave.key === 'BUS_ARRIVED';
              newState.waveTimer = isHeavyWave
                ? (450 + Math.floor(Math.random() * 400))
                : (600 + Math.floor(Math.random() * 900));

              if (nextWave.key === 'BUS_ARRIVED' && activeDesksCount > 0 && secondsLeft > 2400 && newState.queue.length < activeDesksCount * 4) {
                const burst = Math.min(4, Math.max(2, Math.floor(activeDesksCount * 0.7)));
                for (let i = 0; i < burst; i++) {
                  const busCust = generateCustomer({
                    currentDay: newState.day,
                    unlockedCategories: newState.unlockedCategories,
                    unlockedSpecialDevs: newState.unlockedSpecialDevs || [],
                    allowSpecial: true,
                    dailyEventId: newState.dailyEvent?.id || null,
                    waitingRoomUpgrades: newState.waitingRoomUpgrades || [],
                    complaintMult: activeChallengeSpec?.complaintMult || 1.0,
                    policyMissingDocAdd: policyMods.missingDocAdd || 0
                  });
                  if (busCust.infoDeskFilteredMissingDoc) {
                    newState.stats.dailyInfoDeskSaved = (newState.stats.dailyInfoDeskSaved || 0) + 1;
                  }
                  newState.queue = enqueueCustomer(newState.queue, busCust);
                  if (busCust.isSpecial) {
                    tickEventsRef.current.push({
                      type: 'notify',
                      msg: `Ritka különleges ügyfél érkezett a busszal (${busCust.ticket}): ${busCust.type.name}`,
                      level: 'info'
                    });
                  }
                }
                tickEventsRef.current.push({
                  type: 'notify',
                  msg: `Beérkezett a távolsági busz! (+${burst} állampolgár érkezett egyszerre)`,
                  level: 'info'
                });
              }
            }
            newState.currentWave = nextWave;
          }
        }

        // Ügyfél spawn logika (napszak-görbe + Poisson többes érkezés + önkiszolgáló/infópult szűrés)
        let softCap = (gameMode === 'normal' || gameMode === 'challenge')
          ? Math.max(8, activeDesksCount * 4)
          : Math.max(10, activeDesksCount * 5);
        let hardCap = (gameMode === 'normal' || gameMode === 'challenge')
          ? Math.max(16, activeDesksCount * 7)
          : Math.max(20, activeDesksCount * 10);
        if (newState.day <= 2 && gameMode !== 'sandbox' && gameMode !== 'customer' && gameMode !== 'challenge') {
          softCap = Math.min(softCap, 4 + newState.day * 2);
          hardCap = softCap + 4;
        }

        const todProfile = getTimeOfDayTrafficProfile(newState.time, cfg.openHour, cfg.closeHour);
        const startedBelowSoftCap = newState.queue.length <= softCap;

        let spawnChancePerSec = 0;
        if (secondsLeft > (gameMode === 'clerk' ? 900 : gameMode === 'tutorial' ? 600 : 120) && activeDesksCount > 0) {
          const lateClosingBoost = (gameMode !== 'clerk' && gameMode !== 'tutorial' && secondsLeft <= 1500 && newState.day >= 2) ? 1.35 : 1.0;
          if (gameMode === 'customer') {
            spawnChancePerSec = newState.queue.length < activeDesksCount * 2 ? 0.055 : 0.015;
          } else if (gameMode === 'tutorial') {
            spawnChancePerSec = newState.queue.length < 4 ? 0.032 : 0.008;
          } else if (gameMode === 'normal' || gameMode === 'challenge') {
            let baseRate;
            if (newState.day === 1) {
              baseRate = 0.0012 + activeDesksCount * 0.0016;
            } else if (newState.day === 2) {
              baseRate = 0.0016 + activeDesksCount * 0.0020;
            } else if (newState.day === 3) {
              baseRate = 0.0015 + activeDesksCount * 0.0019;
            } else {
              const dayScale = 1 + Math.min(0.85, (newState.day - 4) * 0.11);
              baseRate = (0.0014 + activeDesksCount * 0.00175) * dayScale;
            }
            const onlineOutageMult = newState.dailyEvent?.id === 'ONLINE_OUTAGE'
              ? 1.25
              : (newState.dailyEvent?.id === 'DIGITAL_CAMPAIGN' ? 0.88 : (newState.dailyEvent?.id === 'POSTAL_STRIKE' ? 1.18 : 1.0));
            const weekdayTrafficMult = gameMode === 'normal'
              ? ((weekdayInfo?.spawnMult || 1.0) * (newState.time < (shiftStartSec + 1.5 * 3600) ? (weekdayInfo?.morningSpawnMult || 1.0) : 1.0))
              : 1.0;
            const challengeTrafficMult = activeChallengeSpec?.trafficMult || 1.0;
            spawnChancePerSec = baseRate * newState.currentWave.mult * todProfile.mult * (officeProfile ? officeProfile.trafficMult : 1.0) * onlineOutageMult * challengeTrafficMult * weekdayTrafficMult * lateClosingBoost * (policyMods.spawnMult || 1.0);
          } else if (gameMode === 'clerk') {
            const baseRate = 0.004 + activeDesksCount * 0.0022;
            spawnChancePerSec = baseRate * newState.currentWave.mult * todProfile.mult;
          } else {
            const baseRate = 0.006 + activeDesksCount * 0.0032;
            spawnChancePerSec = baseRate * newState.currentWave.mult * todProfile.mult * sandboxMultRef.current * lateClosingBoost * (policyMods.spawnMult || 1.0);
          }

          if (newState.queue.length > softCap) spawnChancePerSec *= 0.25;
          if (newState.queue.length >= hardCap) spawnChancePerSec = 0;
        }

        if (spawnChancePerSec > 0) {
          const spawnCount = samplePoisson(spawnChancePerSec * stepSeconds);
          const hasSelfService = (newState.waitingRoomUpgrades || []).includes('self_service_kiosk');
          const kioskChance = Math.min(0.65, 0.35 + (policyMods.kioskBonusAdd || 0) + (newState.dailyEvent?.id === 'DIGITAL_CAMPAIGN' ? 0.12 : 0));
          for (let i = 0; i < spawnCount; i++) {
            if (newState.queue.length >= hardCap) break;
            if (startedBelowSoftCap && newState.queue.length > softCap && Math.random() >= 0.25) continue;
            const newCust = generateCustomer({
              currentDay: activeChallengeSpec?.isPmLiveChallenge ? Math.max(2, newState.day) : newState.day,
              unlockedCategories: newState.unlockedCategories,
              unlockedSpecialDevs: newState.unlockedSpecialDevs || [],
              allowSpecial: true,
              dailyEventId: newState.dailyEvent?.id || null,
              waitingRoomUpgrades: newState.waitingRoomUpgrades || [],
              complaintMult: activeChallengeSpec?.complaintMult || 1.0,
              policyMissingDocAdd: policyMods.missingDocAdd || 0
            });
            if (newCust.infoDeskFilteredMissingDoc) {
              newState.stats.dailyInfoDeskSaved = (newState.stats.dailyInfoDeskSaved || 0) + 1;
            }
            // Önkiszolgáló E-Terminál: a rövid alapügyek ~35%-át (+házirend/kampány) a várakozás előtt saját maga elintézi
            if (
              hasSelfService &&
              gameMode !== 'tutorial' &&
              gameMode !== 'customer' &&
              gameMode !== 'clerk' &&
              !newCust.isSpecial &&
              !newCust.isProblematic &&
              !newCust.isPlayerTicket &&
              (newCust.type?.maxTime || 999) <= 280 &&
              Math.random() < kioskChance
            ) {
              const selfFee = Math.round((newCust.type?.baseReward || 1200) * 0.70);
              if (gameMode !== 'sandbox') newState.money += selfFee;
              newState.stats.dailyIncome += selfFee;
              newState.stats.totalIncome = (newState.stats.totalIncome || 0) + selfFee;
              newState.stats.dailyServed++;
              newState.stats.totalServed++;
              newState.stats.dailySelfServed = (newState.stats.dailySelfServed || 0) + 1;
              newState.stats.totalSelfServed = (newState.stats.totalSelfServed || 0) + 1;
              tickEventsRef.current.push({ type: 'sfx', kind: 'keyClick' });
              if ((newState.stats.dailySelfServed || 0) === 1) {
                tickEventsRef.current.push({
                  type: 'notify',
                  msg: `Önkiszolgáló Terminál: ${newCust.ticket} (${newCust.type.name}) sorban állás nélkül elintézve (+${selfFee.toLocaleString()} Ft)!`,
                  level: 'success'
                });
              }
              continue;
            }
            newState.queue = enqueueCustomer(newState.queue, newCust);
            if (newCust.isSpecial) {
              tickEventsRef.current.push({
                type: 'notify',
                msg: `Ritka különleges ügyfél érkezett (${newCust.ticket}): ${newCust.type.name}`,
                level: 'info'
              });
            }
          }
        }

        // Hivatali Gyakornok okos kávéfőzése roham vagy torlódás esetén
        if (
          newState.autoCoffeeUnlocked &&
          newState.coffeeBoostLeft === 0 &&
          !isAfterClose &&
          gameMode !== 'customer' &&
          activeDesksCount > 0 &&
          (
            newState.queue.length >= Math.max(2, activeDesksCount) ||
            newState.currentWave.key === 'RUSH' ||
            newState.currentWave.key === 'BUS_ARRIVED'
          )
        ) {
          const internCoffeeCost = COSTS.INTERN_COFFEE_BREW;
          if (gameMode === 'sandbox' || newState.money >= internCoffeeCost) {
            if (gameMode !== 'sandbox') newState.money -= internCoffeeCost;
            newState.coffeeBoostLeft = 1800;
            newState.stats.totalCoffeesBrewed = (newState.stats.totalCoffeesBrewed || 0) + 1;
            newState.stats.dailyCoffeesBrewed = (newState.stats.dailyCoffeesBrewed || 0) + 1;
            tickEventsRef.current.push({ type: 'sfx', kind: 'coffee' });
            if ((newState.stats.dailyCoffeesBrewed || 0) >= 10) {
              tickEventsRef.current.push({ type: 'unlockAchievement', id: 'caffeine_overdose' });
            }
            tickEventsRef.current.push({
              type: 'notify',
              msg: `A Hivatali Gyakornok rohamot észlelt és lefőzte a friss presszót (-${internCoffeeCost.toLocaleString()} Ft, +40% sebesség 30 percig).`,
              level: 'info'
            });
          }
        }

        // Ügyintézői állóképesség (Ügyintézői Szolgálat)
        if (gameMode === 'clerk' && newState.clerkStats) {
          const pDeskNow = newState.desks.find(d => d.isPlayerDesk) || newState.desks[0];
          const drainRate = pDeskNow?.activeCustomer ? 0.25 : 0.08;
          newState.clerkStats.energy = Math.max(0, newState.clerkStats.energy - (drainRate * (stepSeconds / 40)));
        }

        // Állampolgári Vizit: várótermi interaktív miniesemények
        if (
          gameMode === 'customer' &&
          myActiveTicketRef.current?.status === 'waiting' &&
          !citizenWaitEventRef.current &&
          !isAfterClose
        ) {
          if (!citizenEventNextAtRef.current) {
            citizenEventNextAtRef.current = newState.time + 150 + Math.floor(Math.random() * 120);
          } else if (newState.time >= citizenEventNextAtRef.current) {
            const unusedEvents = CITIZEN_WAIT_EVENTS.filter(ev => !usedCitizenWaitEventsRef.current.includes(ev.id));
            const pool = unusedEvents.length > 0 ? unusedEvents : CITIZEN_WAIT_EVENTS;
            const chosen = pool[Math.floor(Math.random() * pool.length)];
            if (chosen) {
              if (unusedEvents.length === 0) usedCitizenWaitEventsRef.current = [];
              usedCitizenWaitEventsRef.current.push(chosen.id);
              citizenWaitEventRef.current = chosen;
              citizenEventNextAtRef.current = newState.time + 420 + Math.floor(Math.random() * 180);
              tickEventsRef.current.push({ type: 'citizenEvent', event: chosen });
              tickEventsRef.current.push({
                type: 'notify',
                msg: `Várótermi esemény: ${chosen.title} — Válasszon reakciót a sorszám panelen!`,
                level: 'info'
              });
            }
          }
        }

        // Várakozási idő és türelem / távozás
        const wUp = newState.waitingRoomUpgrades || [];
        const heatwaveFactor = newState.dailyEvent?.id === 'HEATWAVE'
          ? (wUp.includes('water_dispenser') ? 1.0 : 1.15)
          : 1.0;
        const lobbyPatienceFactor = Math.max(
          0.55,
          1 -
            (wUp.includes('comfy_chairs') ? 0.15 : 0) -
            (wUp.includes('water_dispenser') ? 0.12 : 0) -
            (wUp.includes('kids_corner') ? 0.18 : 0)
        );
        const calmClerkCount = newState.desks.filter(d => {
          if (!d.clerk || (d.clerk.sickToday && !d.clerk.substituteActive) || d.clerk.traitId !== 'CALM_NATURE') return false;
          return (newState.time >= d.clerk.shiftStart * 3600) &&
            ((newState.time < d.clerk.shiftEnd * 3600) || (isAfterClose && d.clerk.shiftEnd === cfg.closeHour));
        }).length;
        const calmPatienceFactor = Math.max(0.65, 1 - calmClerkCount * 0.12);
        const waitDrainPerTick = stepSeconds * heatwaveFactor * Math.max(0.40, calmPatienceFactor * lobbyPatienceFactor) * (weekdayInfo?.patienceDrainMult || 1.0) * (policyMods.patienceDrainMult || 1.0);

        const remainingQueue = [];
        for (const cust of newState.queue) {
          cust.waitTime += waitDrainPerTick;
          const patienceRatio = cust.waitTime / Math.max(1, cust.maxPatience);
          if (patienceRatio >= 0.65 && !cust.grumbled && !cust.isPlayerTicket) {
            cust.grumbled = true;
            const quotePool = cust.persona === 'complaint_lover' ? COMPLAINT_QUOTES : IMPATIENT_QUOTES;
            const quote = quotePool[Math.floor(Math.random() * quotePool.length)];
            cust.grumbleText = quote;
            if (!newState.lastGrumbleNotifiedAt || Math.abs(newState.time - newState.lastGrumbleNotifiedAt) >= 600) {
              newState.lastGrumbleNotifiedAt = newState.time;
              tickEventsRef.current.push({
                type: 'notify',
                msg: `${cust.persona === 'complaint_lover' ? 'Panaszkönyv-imádó' : 'Ügyfél'} a váróban (${cust.ticket}): „${quote}”`,
                level: 'info'
              });
            }
          }
          if (!cust.isPlayerTicket && gameMode !== 'customer' && gameMode !== 'tutorial' && cust.waitTime >= cust.maxPatience) {
            newState.stats.dailyWalkouts++;
            newState.stats.totalWalkouts = (newState.stats.totalWalkouts || 0) + 1;
            const baseWalkoutLoss = (gameMode === 'normal' || gameMode === 'challenge')
              ? (cust.hasAppointment ? 4 : 2)
              : (cust.hasAppointment ? 5 : 2);
            const isComplaintLover = cust.persona === 'complaint_lover';
            const repLoss = isComplaintLover ? baseWalkoutLoss * 2 : baseWalkoutLoss;
            newState.reputation = Math.max(0, newState.reputation - repLoss);
            liveSatDelta -= isComplaintLover ? 8.5 : 5.5;
            if (isComplaintLover) {
              newState.stats.dailyComplaintPenalties = (newState.stats.dailyComplaintPenalties || 0) + 1;
            }
            tickEventsRef.current.push({
              type: 'sfx',
              kind: 'walkout'
            });
            tickEventsRef.current.push({
              type: 'notify',
              msg: isComplaintLover
                ? `Botrány a váróban (${cust.ticket}): A panaszkönyv-imádó bejegyzést írt és távozott! (-${repLoss}% elégedettség)`
                : `A(z) ${cust.ticket}. sz. ügyfél megunta a várakozást és távozott!`,
              level: 'error'
            });
          } else {
            remainingQueue.push(cust);
          }
        }
        newState.queue = remainingQueue;

        // Saját sorszám státuszának követése (felesleges körönkénti frissítés nélkül)
        const activeTicket = myActiveTicketRef.current;
        let updatedActiveTicket = null;
        let ticketChanged = false;

        // Munkaállomások feldolgozása
        let someoneCalled = false;
        let someoneCompletedCleanly = false;
        const serverFactor = newState.serverStatus === 'offline' ? 0.3 : 1.0;
        const coffeeFactor = newState.coffeeBoostLeft > 0 ? (1 + 0.4 * (policyMods.coffeeBonusMult || 1.0)) : 1.0;
        const repBonus = newState.reputation >= 85 ? 1.15 : 1.0;
        const internshipSpeedMult = newState.dailyEvent?.id === 'STUDENT_INTERNSHIP_DAY' ? 1.15 : 1.0;
        const weekdaySpeedMult = gameMode === 'normal'
          ? ((weekdayInfo?.speedMult || 1.0) * (newState.time >= 14 * 3600 ? (weekdayInfo?.lateSpeedMult || 1.0) : 1.0))
          : 1.0;
        const playerDeskObj = gameMode === 'clerk' ? newState.desks.find(d => d.isPlayerDesk) : null;

        let anyDeskChanged = false;
        const mappedDesks = newState.desks.map(desk => {
          if (gameMode === 'clerk' && desk.isPlayerDesk) {
            return desk;
          }

          if (desk.interruption) {
            const nextRem = desk.interruption.remainingSec - stepSeconds;
            anyDeskChanged = true;
            if (nextRem <= 0) {
              return { ...desk, interruption: null };
            }
            return {
              ...desk,
              interruption: { ...desk.interruption, remainingSec: nextRem }
            };
          }

          const traitId = desk.clerk?.traitId || null;
          const isClerkOnShift = desk.clerk &&
            !(desk.clerk.sickToday && !desk.clerk.substituteActive) &&
            (newState.time >= desk.clerk.shiftStart * 3600) &&
            ((newState.time < desk.clerk.shiftEnd * 3600) || (isAfterClose && desk.clerk.shiftEnd === cfg.closeHour));

          if (desk.activeCustomer) {
            const prevCust = desk.activeCustomer;
            if (prevCust.docPending && prevCust.docTriggered) {
              return desk;
            }

            const efficiency = 0.5 + (desk.condition / 200);
            const levelFactor = 1 + ((desk.level || 1) - 1) * 0.2;
            const traitFactor = traitId === 'FAST_TYPER'
              ? 1.10
              : traitId === 'COFFEE_ADDICT'
              ? (newState.coffeeBoostLeft > 0 ? 1.143 : 0.95)
              : 1.0;
            const clerkRankInfo = getClerkRankInfo(desk.clerk?.xp || 0);
            const mentorAuraBonus = getDeskMentorBonus(newState.desks, desk.id);
            const moraleSpeedFactor = 1 + (((desk.clerk?.morale ?? 75) - 70) / 300);
            const xpMentorFactor = 1 + (clerkRankInfo.speedBonus || 0) + (mentorAuraBonus || 0);
            const bureaucratBonus = traitId === 'BUREAUCRAT' ? 500 : 0;

            const cust = { ...prevCust };
            const updatedDesk = { ...desk, activeCustomer: cust };

            // Hiányzó melléklet felbukkanása ügyintézés közben
            if (cust.hasMissingDoc && !cust.docTriggered && !cust.docPending && gameMode !== 'customer' && gameMode !== 'clerk') {
              const progress = 1 - (cust.timeNeeded / cust.originalTimeNeeded);
              if (progress >= 0.4) {
                cust.docTriggered = true;
                cust.docPending = true;
                tickEventsRef.current.push({
                  type: 'notify',
                  msg: `${updatedDesk.id}. ablak (${cust.ticket}): Hiányzó melléklet! Döntés szükséges.`,
                  level: 'info'
                });
              }
            }

            if (!cust.docPending) {
              const workDone = stepSeconds * efficiency * levelFactor * serverFactor * coffeeFactor * traitFactor * xpMentorFactor * moraleSpeedFactor * weekdaySpeedMult * internshipSpeedMult * (policyMods.speedMult || 1.0);
              cust.timeNeeded -= workDone;

              if (cust.timeNeeded <= 0) {
                const feeMult = (officeProfile ? officeProfile.feeMult : 1.0) * (policyMods.feeMult || 1.0);
                const reward = Math.round((cust.type.baseReward + bureaucratBonus) * repBonus * feeMult);
                const ticketSource = updatedActiveTicket || activeTicket;
                const isThisPlayer = ticketSource && (ticketSource.customerId ? cust.id === ticketSource.customerId : cust.isPlayerTicket);

                if (isThisPlayer) {
                  const clerkLabel = updatedDesk.clerk?.substituteActive
                    ? (updatedDesk.clerk?.substituteName || updatedDesk.clerk?.name)
                    : (updatedDesk.clerk?.name || `${updatedDesk.id}. sz. Ügyintéző`);
                  const computedWaitSec = typeof ticketSource.waitSec === 'number' && ticketSource.waitSec > 0
                    ? ticketSource.waitSec
                    : (typeof ticketSource.calledAt === 'number'
                        ? Math.max(0, ticketSource.calledAt - (ticketSource.joinedTime || ticketSource.calledAt))
                        : Math.max(0, newState.time - (ticketSource.joinedTime || newState.time)));
                  updatedActiveTicket = {
                    ...ticketSource,
                    status: 'finished',
                    calledAtDesk: null,
                    waitSec: computedWaitSec,
                    elapsedTime: Math.max(0, newState.time - (ticketSource.joinedTime || newState.time))
                  };
                  ticketChanged = true;
                  tickEventsRef.current.push({
                    type: 'notify',
                    msg: `Ügyintézése (${cust.ticket}) sikeresen lezárult a(z) ${updatedDesk.id}. sz. ablaknál (${clerkLabel})!`,
                    level: 'success'
                  });
                  tickEventsRef.current.push({
                    type: 'playerTicketFinished',
                    ticket: {
                      ...updatedActiveTicket,
                      finishedAt: newState.time,
                      finishedAtDesk: updatedDesk.id,
                      finishedClerk: clerkLabel,
                      finishedWaveKey: newState.currentWave?.key || 'STEADY'
                    }
                  });
                }

                if (cust.hasAppointment) {
                  newState.stats.dailyAppointments++;
                  newState.stats.totalAppointments = (newState.stats.totalAppointments || 0) + 1;
                }

                if (cust.isSpecial && cust.specialId) {
                  const spec = SPECIAL_CASES.find(s => s.id === cust.specialId);
                  const hasDev = (newState.unlockedSpecialDevs || []).includes(cust.specialId);
                  const hasTraining = (updatedDesk.specialTrainings || []).includes(cust.specialId);

                  if (hasDev && hasTraining) {
                    const fullSpecialReward = Math.round((cust.type.baseReward + (cust.specialBonus || 0) + bureaucratBonus) * repBonus * feeMult);
                    newState.money += fullSpecialReward;
                    newState.stats.dailyIncome += fullSpecialReward;
                    newState.stats.totalIncome = (newState.stats.totalIncome || 0) + fullSpecialReward;
                    newState.stats.dailyServed++;
                    newState.stats.dailySpecialCompleted = (newState.stats.dailySpecialCompleted || 0) + 1;
                    newState.stats.totalSpecialCompleted = (newState.stats.totalSpecialCompleted || 0) + 1;
                    newState.stats.totalServed++;
                    if (updatedDesk.clerk) updatedDesk.clerk = { ...updatedDesk.clerk, dailyServed: (updatedDesk.clerk.dailyServed || 0) + 1, totalServed: (updatedDesk.clerk.totalServed || 0) + 1, xp: (updatedDesk.clerk.xp || 0) + 4 };
                    if (newState.time < 12 * 3600) newState.stats.dailyServedBeforeNoon = (newState.stats.dailyServedBeforeNoon || 0) + 1;
                    newState.reputation = Math.min(100, newState.reputation + 2);
                    updatedDesk.condition = Math.max(0, updatedDesk.condition - (Math.random() * 1.4 * (policyMods.wearMult || 1)));
                    someoneCompletedCleanly = true;
                    tickEventsRef.current.push({
                      type: 'deskFeedback',
                      deskId: updatedDesk.id,
                      payload: { text: `+${fullSpecialReward.toLocaleString()} Ft`, subtext: '+2% Kiemelt', tone: 'success' }
                    });
                    tickEventsRef.current.push({
                      type: 'notify',
                      msg: `Különleges eljárás (${cust.ticket} – ${spec?.shortName || cust.type.name}) teljes körűen lezárva a(z) ${updatedDesk.id}. ablaknál! (+${fullSpecialReward.toLocaleString()} Ft kiemelt illeték)`,
                      level: 'success'
                    });
                  } else {
                    const fallback = cust.fallbackReward || 1200;
                    const missingParts = [];
                    if (!hasDev) missingParts.push(`hivatali fejlesztés («${spec?.devName || 'Szakrendszer'}»)`);
                    if (!hasTraining) missingParts.push(`${updatedDesk.id}. ablak ügyintézői képzése («${spec?.trainingName || 'Szakképesítés'}»)`);
                    newState.money += fallback;
                    newState.stats.dailyIncome += fallback;
                    newState.stats.totalIncome = (newState.stats.totalIncome || 0) + fallback;
                    newState.stats.dailyServed++;
                    newState.stats.totalServed++;
                    if (newState.time < 12 * 3600) newState.stats.dailyServedBeforeNoon = (newState.stats.dailyServedBeforeNoon || 0) + 1;
                    if (updatedDesk.clerk) updatedDesk.clerk = { ...updatedDesk.clerk, dailyServed: (updatedDesk.clerk.dailyServed || 0) + 1, totalServed: (updatedDesk.clerk.totalServed || 0) + 1, xp: (updatedDesk.clerk.xp || 0) + 1 };
                    newState.reputation = Math.max(0, newState.reputation - 2);
                    updatedDesk.condition = Math.max(0, updatedDesk.condition - (Math.random() * 1.0 * (policyMods.wearMult || 1)));
                    tickEventsRef.current.push({
                      type: 'deskFeedback',
                      deskId: updatedDesk.id,
                      payload: { text: `+${fallback.toLocaleString()} Ft`, subtext: '-2% Áttéve', tone: 'warning' }
                    });
                    tickEventsRef.current.push({
                      type: 'notify',
                      msg: `${updatedDesk.id}. ablak (${cust.ticket}): Hatáskör hiányában áttéve a Járási Kormányhivatalba! Hiányzott: ${missingParts.join(' és ')}. Csak ${fallback.toLocaleString()} Ft iktatási díj járt, a kiemelt illeték elveszett.`,
                      level: 'error'
                    });
                  }
                } else if (cust.isProblematic) {
                  newState.stats.dailyProblems++;
                  newState.stats.totalProblems = (newState.stats.totalProblems || 0) + 1;
                  if (newState.guards > 0) {
                    tickEventsRef.current.push({
                      type: 'deskFeedback',
                      deskId: updatedDesk.id,
                      payload: { text: `+${reward.toLocaleString()} Ft`, subtext: 'Megfékezve', tone: 'success' }
                    });
                    tickEventsRef.current.push({
                      type: 'notify',
                      msg: `A hivatali őrség megfékezett egy randalírozó ügyfelet (${cust.ticket}).`,
                      level: 'success'
                    });
                    newState.money += reward;
                    newState.stats.dailyIncome += reward;
                    newState.stats.totalIncome = (newState.stats.totalIncome || 0) + reward;
                    newState.stats.dailyServed++;
                    newState.stats.totalServed++;
                    if (newState.time < 12 * 3600) newState.stats.dailyServedBeforeNoon = (newState.stats.dailyServedBeforeNoon || 0) + 1;
                    someoneCompletedCleanly = true;
                    liveSatDelta += 1.0;
                    if (updatedDesk.clerk) updatedDesk.clerk = { ...updatedDesk.clerk, dailyServed: (updatedDesk.clerk.dailyServed || 0) + 1, totalServed: (updatedDesk.clerk.totalServed || 0) + 1, xp: (updatedDesk.clerk.xp || 0) + 2 };
                  } else if (traitId === 'CALM_NATURE' && Math.random() < 0.5) {
                    tickEventsRef.current.push({
                      type: 'deskFeedback',
                      deskId: updatedDesk.id,
                      payload: { text: `+${reward.toLocaleString()} Ft`, subtext: 'Megfékezve', tone: 'success' }
                    });
                    tickEventsRef.current.push({
                      type: 'notify',
                      msg: `${updatedDesk.clerk?.name || `${updatedDesk.id}. ablak`} (Nyugodt természet) higgadtan leszerelte a hőbörgő ügyfelet (${cust.ticket}).`,
                      level: 'success'
                    });
                    newState.money += reward;
                    newState.stats.dailyIncome += reward;
                    newState.stats.totalIncome = (newState.stats.totalIncome || 0) + reward;
                    newState.stats.dailyServed++;
                    newState.stats.totalServed++;
                    if (newState.time < 12 * 3600) newState.stats.dailyServedBeforeNoon = (newState.stats.dailyServedBeforeNoon || 0) + 1;
                    someoneCompletedCleanly = true;
                    liveSatDelta += 1.0;
                    if (updatedDesk.clerk) updatedDesk.clerk = { ...updatedDesk.clerk, dailyServed: (updatedDesk.clerk.dailyServed || 0) + 1, totalServed: (updatedDesk.clerk.totalServed || 0) + 1, xp: (updatedDesk.clerk.xp || 0) + 3 };
                  } else {
                    const repPenalty = (gameMode === 'normal' || gameMode === 'challenge') ? 4 : 3;
                    tickEventsRef.current.push({
                      type: 'deskFeedback',
                      deskId: updatedDesk.id,
                      payload: { text: 'Terminál sérült!', subtext: `-${repPenalty}% Elég.`, tone: 'error' }
                    });
                    tickEventsRef.current.push({
                      type: 'notify',
                      msg: `A(z) ${cust.ticket}. sz. ügyfél megrongálta a(z) ${updatedDesk.id}. sz. terminált!`,
                      level: 'error'
                    });
                    updatedDesk.condition = Math.max(0, updatedDesk.condition - Math.floor(Math.random() * 20 + 18));
                    newState.reputation = Math.max(0, newState.reputation - repPenalty);
                    liveSatDelta -= 6;
                  }
                } else {
                  newState.money += reward;
                  newState.stats.dailyIncome += reward;
                  newState.stats.totalIncome = (newState.stats.totalIncome || 0) + reward;
                  newState.stats.dailyServed++;
                  newState.stats.totalServed++;
                  if (newState.time < 12 * 3600) newState.stats.dailyServedBeforeNoon = (newState.stats.dailyServedBeforeNoon || 0) + 1;
                  someoneCompletedCleanly = true;
                  if (updatedDesk.clerk) updatedDesk.clerk = { ...updatedDesk.clerk, dailyServed: (updatedDesk.clerk.dailyServed || 0) + 1, totalServed: (updatedDesk.clerk.totalServed || 0) + 1, xp: (updatedDesk.clerk.xp || 0) + 2 };
                  const waitRatio = (cust.waitTime || 0) / Math.max(1, cust.maxPatience || 900);
                  if (waitRatio < 0.5) liveSatDelta += 1.4;
                  else if (waitRatio < 0.85) liveSatDelta += 0.8;
                  else liveSatDelta -= 0.6;
                  if (cust.persona === 'senior' && traitId === 'CALM_NATURE') liveSatDelta += 1.5;
                  let fbSubtext = null;
                  let fbTone = 'success';
                  if (cust.persona === 'senior' && traitId === 'CALM_NATURE') {
                    newState.reputation = Math.min(100, newState.reputation + 3);
                    newState.stats.dailySeniorPraises = (newState.stats.dailySeniorPraises || 0) + 1;
                    newState.repProgressCounter = 0;
                    fbSubtext = '+3% Dicséret!';
                    tickEventsRef.current.push({
                      type: 'notify',
                      msg: `Kedves idős ügyfél (${cust.ticket}) külön megdicsérte ${updatedDesk.clerk?.name || `${updatedDesk.id}. ablak`} türelmes segítségét! (+3% elégedettség)`,
                      level: 'success'
                    });
                  } else if (cust.persona === 'complaint_lover' && waitRatio >= 0.75) {
                    newState.reputation = Math.max(0, newState.reputation - 2);
                    newState.stats.dailyComplaintPenalties = (newState.stats.dailyComplaintPenalties || 0) + 1;
                    newState.repProgressCounter = 0;
                    fbSubtext = '-2% Panasz';
                    fbTone = 'warning';
                    tickEventsRef.current.push({ type: 'sfx', kind: 'walkout' });
                    tickEventsRef.current.push({
                      type: 'notify',
                      msg: `A panaszkönyv-imádó ügyfél (${cust.ticket}) a hosszú sor miatt panaszbejegyzést tett távozáskor (-2% elégedettség).`,
                      level: 'error'
                    });
                  } else if (gameMode === 'normal' || gameMode === 'challenge') {
                    if (waitRatio >= 0.92) {
                      newState.reputation = Math.max(0, newState.reputation - 1);
                      newState.repProgressCounter = 0;
                      fbSubtext = '-1% Elég.';
                      fbTone = 'warning';
                    } else if (waitRatio < 0.75) {
                      const nextProgress = (newState.repProgressCounter || 0) + ((policyMods.repGainMult || 1) > 1 ? 1.15 : 1);
                      if (nextProgress >= 2) {
                        newState.reputation = Math.min(100, newState.reputation + 1);
                        newState.repProgressCounter = Math.max(0, nextProgress - 2);
                        fbSubtext = '+1% Elég.';
                      } else {
                        newState.repProgressCounter = nextProgress;
                      }
                    }
                  } else {
                    newState.reputation = Math.min(100, newState.reputation + 1);
                    fbSubtext = '+1% Elég.';
                  }
                  tickEventsRef.current.push({
                    type: 'deskFeedback',
                    deskId: updatedDesk.id,
                    payload: { text: `+${reward.toLocaleString()} Ft`, subtext: fbSubtext, tone: fbTone }
                  });
                  updatedDesk.condition = Math.max(0, updatedDesk.condition - (Math.random() * 1.2 * (policyMods.wearMult || 1)));
                }
                if (updatedDesk.condition <= 0) {
                  newState.hadBrokenDeskToday = true;
                }
                updatedDesk.activeCustomer = null;
              }
            }
            anyDeskChanged = true;
            return updatedDesk;
          }

          const colleagueBlockedForPlayer = gameMode === 'clerk' && (!playerDeskObj?.activeCustomer && newState.queue.length <= 1);
          const canCall = isClerkOnShift && desk.condition > 0 && newState.queue.length > 0 && !colleagueBlockedForPlayer && !(gameMode === 'clerk' && isAfterClose);
          if (!canCall) {
            return desk;
          }

          const updatedDesk = { ...desk };
          let nextCust;
          if (newState.queue[0].hasAppointment && (newState.consecutiveAppointmentCalls || 0) >= 2) {
            const walkInIdx = newState.queue.findIndex(c => !c.hasAppointment);
            if (walkInIdx !== -1) {
              nextCust = newState.queue.splice(walkInIdx, 1)[0];
              newState.consecutiveAppointmentCalls = 0;
            } else {
              nextCust = newState.queue.shift();
              newState.consecutiveAppointmentCalls = (newState.consecutiveAppointmentCalls || 0) + 1;
            }
          } else {
            nextCust = newState.queue.shift();
            newState.consecutiveAppointmentCalls = nextCust.hasAppointment
              ? (newState.consecutiveAppointmentCalls || 0) + 1
              : 0;
          }
          if (traitId === 'BUREAUCRAT' && !nextCust.isSpecial && !nextCust.hasMissingDoc && gameMode !== 'customer' && gameMode !== 'tutorial' && gameMode !== 'clerk' && Math.random() < 0.10) {
            nextCust.hasMissingDoc = true;
          }
          nextCust.calledAt = newState.time;
          updatedDesk.activeCustomer = nextCust;
          someoneCalled = true;

          const ticketSource = updatedActiveTicket || activeTicket;
          const isThisPlayer = ticketSource && (ticketSource.customerId ? nextCust.id === ticketSource.customerId : nextCust.isPlayerTicket);
          if (isThisPlayer) {
            const ticketWaitSec = typeof ticketSource.calledAt === 'number'
              ? Math.max(0, ticketSource.calledAt - (ticketSource.joinedTime || ticketSource.calledAt))
              : Math.max(0, newState.time - (ticketSource.joinedTime || newState.time));
            updatedActiveTicket = {
              ...ticketSource,
              status: 'called',
              calledAt: newState.time,
              waitSec: ticketWaitSec,
              calledAtDesk: updatedDesk.id,
              servedByClerk: updatedDesk.clerk?.substituteActive
                ? (updatedDesk.clerk?.substituteName || updatedDesk.clerk?.name)
                : (updatedDesk.clerk?.name || `${updatedDesk.id}. sz. Ügyintéző`)
            };
            ticketChanged = true;
            tickEventsRef.current.push({
              type: 'notify',
              msg: `Kérjük, fáradjon a(z) ${updatedDesk.id}. sz. ablakhoz! (${nextCust.ticket})`,
              level: 'info'
            });
          }
          anyDeskChanged = true;
          return updatedDesk;
        });

        // „Csak kérdezni jöttem!” sorszám nélküli ablak-feltartás (normál/kihívás/sandbox)
        if ((gameMode === 'normal' || gameMode === 'challenge' || gameMode === 'sandbox') && !isAfterClose && activeDesksCount > 0 && (newState.day >= 2 || activeChallengeSpec?.justAskingMult)) {
          const jaChance = 0.00055 * (activeChallengeSpec?.justAskingMult || 1.0) * stepSeconds;
          if (Math.random() < jaChance) {
            if (wUp.includes('info_desk') || newState.guards > 0) {
              newState.stats.dailyJustAskingBlocked = (newState.stats.dailyJustAskingBlocked || 0) + 1;
              if ((newState.stats.dailyJustAskingBlocked || 0) === 1 || Math.random() < 0.25) {
                tickEventsRef.current.push({
                  type: 'notify',
                  msg: wUp.includes('info_desk')
                    ? 'Az Információs Pult megállított egy sorszám nélkül berontó „Csak kérdezni jöttem!” látogatót!'
                    : 'A Hivatali Őrség a sorszámhúzó kioszkhoz irányított egy „Csak kérdezni jöttem!” látogatót!',
                  level: 'success'
                });
              }
            } else {
              const candIndices = [];
              mappedDesks.forEach((d, idx) => {
                const onShift = d.clerk &&
                  !(d.clerk.sickToday && !d.clerk.substituteActive) &&
                  (newState.time >= d.clerk.shiftStart * 3600) &&
                  (newState.time < d.clerk.shiftEnd * 3600) &&
                  d.condition > 0 &&
                  !d.interruption;
                if (onShift) candIndices.push(idx);
              });
              if (candIndices.length > 0) {
                const chosenIdx = candIndices[Math.floor(Math.random() * candIndices.length)];
                const targetD = mappedDesks[chosenIdx];
                const dur = 240 + Math.floor(Math.random() * 121);
                mappedDesks[chosenIdx] = {
                  ...targetD,
                  interruption: {
                    remainingSec: dur,
                    totalSec: dur,
                    quote: JUST_ASKING_QUOTES[Math.floor(Math.random() * JUST_ASKING_QUOTES.length)]
                  }
                };
                anyDeskChanged = true;
                tickEventsRef.current.push({
                  type: 'deskFeedback',
                  deskId: targetD.id,
                  payload: { text: 'Megszakítás!', tone: 'warning' }
                });
                tickEventsRef.current.push({
                  type: 'notify',
                  msg: `„Csak kérdezni jöttem!”: Sorszám nélküli látogató tartja fel a(z) ${targetD.id}. ablakot!`,
                  level: 'info'
                });
              }
            }
          }
        }

        if (anyDeskChanged) {
          newState.desks = mappedDesks;
        }

        if (newState.reputation <= 0) {
          newState.hitZeroReputationToday = true;
        }

        // Titkos kitüntetés: Üres hivatal (nyitvatartási időben nincs aktív/nyitott ablak)
        if (
          gameMode !== 'customer' &&
          gameMode !== 'clerk' &&
          gameMode !== 'tutorial' &&
          !isAfterClose &&
          newState.time >= cfg.openHour * 3600 + 60 &&
          activeDesksCount === 0
        ) {
          tickEventsRef.current.push({ type: 'unlockAchievement', id: 'empty_office' });
        }

        if (ticketChanged && updatedActiveTicket) {
          tickEventsRef.current.push({ type: 'ticket', ticket: updatedActiveTicket });
        }

        if (gameMode !== 'customer' && gameMode !== 'clerk') {
          const hiredDesks = newState.desks.filter(d => d.clerk && !(d.clerk.sickToday && !d.clerk.substituteActive));
          if (hiredDesks.length > 0 && hiredDesks.every(d => d.condition === 0)) {
            tickEventsRef.current.push({ type: 'allBroken' });
            return newState;
          }
        }

        if (gameMode === 'challenge' && newState.challengeId === 'tv_marathon' && newState.pmLive) {
          if (newState.serverStatus === 'offline') {
            liveSatDelta -= 0.012 * stepSeconds;
          }
          const brokenDesksCount = newState.desks.filter(
            d => d.clerk && !(d.clerk.sickToday && !d.clerk.substituteActive) && d.condition === 0
          ).length;
          if (brokenDesksCount > 0) {
            liveSatDelta -= 0.008 * brokenDesksCount * stepSeconds;
          }
          if (newState.queue.length >= 6) {
            liveSatDelta -= 0.004 * (newState.queue.length - 5) * stepSeconds;
          }
          const interruptionCount = newState.desks.filter(d => d.interruption).length;
          if (interruptionCount > 0) {
            liveSatDelta -= 0.005 * interruptionCount * stepSeconds;
          }
          const docPendingCount = newState.desks.filter(d => d.activeCustomer?.docPending).length;
          if (docPendingCount > 0) {
            liveSatDelta -= 0.004 * docPendingCount * stepSeconds;
          }

          const prevHighTriggered = Boolean(newState.pmLive.highMoodTriggered);
          const viewerDrift = Math.round((Math.random() - 0.45) * 160 + liveSatDelta * 90);
          let nextPmLive = applyPmLiveDelta(newState.pmLive, liveSatDelta, { viewerDelta: viewerDrift });

          if (!prevHighTriggered && nextPmLive.highMoodTriggered) {
            tickEventsRef.current.push({
              type: 'notify',
              msg: `Miniszterelnök úr élőben dicséri a hivatalt: „${PM_LIVE_REACTIONS.high}”`,
              level: 'success'
            });
          }

          if (nextPmLive.satisfaction <= 0) {
            newState.pmLive = nextPmLive;
            tickEventsRef.current.push({
              type: 'pmLiveGameOver',
              snapshot: {
                viewers: nextPmLive.viewers,
                peakViewers: nextPmLive.peakViewers,
                served: newState.stats.totalServed,
                interruptionsAnswered: nextPmLive.interruptionsAnswered || 0
              }
            });
            return newState;
          }

          if (
            !isAfterClose &&
            newState.time < closingTime - 600 &&
            newState.time >= (nextPmLive.nextPromptAt || 0) &&
            !pmLivePromptRef.current &&
            !pmLiveGameOverRef.current
          ) {
            const { scenario, resetUsed } = pickPmLiveScenario({ ...newState, pmLive: nextPmLive });
            const prevUsed = Array.isArray(nextPmLive.usedScenarioIds) ? nextPmLive.usedScenarioIds : [];
            nextPmLive = {
              ...nextPmLive,
              usedScenarioIds: resetUsed ? [scenario.id] : [...prevUsed, scenario.id],
              lastPromptAt: newState.time,
              nextPromptAt: newState.time + 2100 + Math.floor(Math.random() * 1200)
            };
            tickEventsRef.current.push({ type: 'pmLivePrompt', scenario });
          }

          newState.pmLive = nextPmLive;
        }

        if (someoneCalled) {
          tickEventsRef.current.push({ type: 'chime' });
        }
        if (someoneCompletedCleanly && gameMode !== 'customer') {
          tickEventsRef.current.push({ type: 'sfx', kind: 'stamp' });
        }
        return newState;
      });
    }, tickIntervalMs);

    return () => clearInterval(interval);
  }, [
    gameState, speed, gameMode,
    gameMenuOpen, mobileGreyMenuOpen, inGameGuideOpen, officeProfileOpen,
    diplomaModalOpen, privacyModalOpen, exitModalOpen, selectedNewsArticle,
    systemAlert, careerFinaleModalOpen, englishModalOpen, storyCardModalData,
    tutorialBriefingOpen, tutorialInactivityReminderOpen, pmLivePrompt,
    pmLiveGameOver, activeDilemmaModal, activeStaffEventModal, activeMoraleEvent,
    bonusTaskOfferModal, weeklyEvalModal, dayTransition, modeLoading,
    storyIntroModal, storyTransitionChapterId
  ]);

  const getExpectedDailySalaries = (desks) => {
    return desks.reduce((sum, desk) => {
      if (!desk.clerk || desk.clerk.sickToday) return sum;
      return sum + ((desk.clerk.shiftEnd - desk.clerk.shiftStart) * COSTS.CLERK_HOURLY_WAGE);
    }, 0);
  };

  const getPendingEndOfDayCosts = (state = simState, cfg = setupConfig) => {
    const summary = state.endOfDaySummary;
    const pMods = (gameMode === 'normal' || gameMode === 'sandbox')
      ? getEffectivePolicyModifiers(state.officePolicies)
      : getEffectivePolicyModifiers({});
    const salaries = (summary && Number.isFinite(summary.salaries))
      ? summary.salaries
      : Math.round(getExpectedDailySalaries(state.desks) * (pMods.salaryMult || 1));
    const guardCosts = (summary && Number.isFinite(summary.guardCosts))
      ? summary.guardCosts
      : Math.round(state.guards * COSTS.GUARD_HIRE * (pMods.guardItCostMult || 1));
    const itCosts = (summary && Number.isFinite(summary.itCosts))
      ? summary.itCosts
      : Math.round(state.itAdmins * COSTS.IT_ADMIN_HIRE * (pMods.guardItCostMult || 1));
    const overtimePay = (summary && Number.isFinite(summary.overtimePay))
      ? summary.overtimePay
      : (() => {
          const rawOvertimeSeconds = Math.max(0, state.time - cfg.closeHour * 3600);
          const overtimeSeconds = rawOvertimeSeconds > 1800 ? rawOvertimeSeconds : 0;
          const overtimeHours = overtimeSeconds / 3600;
          const eligibleClerks = state.desks.filter(d => d.clerk && !d.clerk.sickToday && d.clerk.shiftEnd === cfg.closeHour).length;
          return Math.round(eligibleClerks * overtimeHours * (COSTS.CLERK_HOURLY_WAGE * 2));
        })();
    const overheadCost = (summary && Number.isFinite(summary.overheadCost))
      ? summary.overheadCost
      : getDailyOverheadCost(state, cfg, gameMode);
    const totalCosts = salaries + guardCosts + itCosts + overtimePay + overheadCost;
    return { salaries, guardCosts, itCosts, overtimePay, overheadCost, totalCosts };
  };

  const openOfficeProfile = useCallback((tab = 'overview') => {
    setOfficeProfileTab(tab || 'overview');
    setOfficeProfileOpen(true);
  }, []);

  const closeOfficeProfile = useCallback(() => {
    setOfficeProfileOpen(false);
  }, []);

  const launchModeSetup = useCallback((mode, challengeId = null) => {
    stopCeremonyMusic();
    setCareerFinaleModalOpen(false);
    setRatingTerminalData(null);
    setDiplomaModalOpen(false);
    setTutorialBriefingOpen(false);
    tutorialBriefingShownKeyRef.current = null;
    setSpeed(0);
    if (challengeId) setSelectedChallengeId(challengeId);
    setGameMode(mode);
    setSetupConfig(prev => ({ ...prev, openHour: 8, closeHour: 16 }));
    setGameState('setup');
  }, []);

  const handleStartChallengesFromMode = useCallback(() => {
    launchModeSetup('challenge');
  }, [launchModeSetup]);

  const handleStartClerkFromCitizen = useCallback(() => {
    launchModeSetup('clerk');
  }, [launchModeSetup]);

  const handleStartCareerFromCitizen = useCallback(() => {
    launchModeSetup('normal');
  }, [launchModeSetup]);

  const handleStoryContinueFromTutorial = () => {
    if (gameMode === 'tutorial' && simState.day >= 2) {
      grantTutorialDiplomaAndAchievement(simState);
    }
    setTutorialBriefingOpen(false);
    tutorialBriefingShownKeyRef.current = null;
    setDiplomaModalOpen(false);
    markStoryChapterCompleted('chapter_2', { showTransition: false });
    openStoryChapterTransition('chapter_2');
  };

  const handleStartCareerFromTutorial = () => {
    if (storySessionActiveRef.current) {
      handleStoryContinueFromTutorial();
      return;
    }
    if (gameMode === 'tutorial' && simState.day >= 2) {
      grantTutorialDiplomaAndAchievement(simState);
    }
    launchModeSetup('normal');
  };

  const handleNextDay = (opts = null) => {
    const ignoreCoverageWarning = Boolean(opts && typeof opts === 'object' && opts.ignoreCoverageWarning === true);
    if (gameMode === 'tutorial' && simState.day === 1) {
      const pendingStepIdx = computeTutorialEodStep(simState);
      if (pendingStepIdx < getTutorialStepIndex('eod_start_day2')) {
        if (tutorialStep !== pendingStepIdx) setTutorialStep(pendingStepIdx);
        addNotification("A 2. munkanap indítása előtt végezze el mind a négy kötelező betanulási fejlesztést (Ügykör-engedély, Várótermi fejlesztés, Szakvizsga, Háttérszolgálat)!", "info");
        const pendingStep = TUTORIAL_STEPS[pendingStepIdx];
        if (pendingStep?.scrollTarget) scrollToTutorialAnchor(pendingStep.scrollTarget);
        return;
      }
    }

    if (gameMode === 'tutorial' && simState.day >= 2) {
      if (storySessionActiveRef.current) {
        handleStoryContinueFromTutorial();
        return;
      }
      grantTutorialDiplomaAndAchievement(simState);
      setTutorialBriefingOpen(false);
      tutorialBriefingShownKeyRef.current = null;
      setDiplomaModalOpen(false);
      setSystemAlert({
        title: "Betanulás Befejezve!",
        message: "Gratulálunk! Sikeresen elvégezte az Oktatási Központ Hivatalvezetői Betanulását — megkapta az „Okleveles Hivatalvezető” kitüntetést és a névre szóló Hivatalvezetői Oklevelet! Indíthatja rögtön a Hivatalvezetői Karriert vagy megnézheti az eredményeit a Hivatali Aktában.",
        type: "success",
        confirmLabel: "Hivatalvezetői Karrier indítása →",
        onConfirm: () => launchModeSetup('normal'),
        secondaryAction: {
          label: "Saját Hivatali Aktád",
          onClick: () => {
            setGameState('menu');
            openOfficeProfile('career');
          }
        },
        cancelLabel: "Vissza a főmenübe",
        onCancel: () => confirmExitToMenu()
      });
      return;
    }

    if (gameMode !== 'sandbox') {
      const hiredDesks = simState.desks.filter(d => !!d.clerk);
      if (hiredDesks.length === 0) {
        addNotification("Legalább 1 aktív tisztviselőt fel kell venni a következő munkanap indítása előtt!", "error");
        return;
      }
      if (hiredDesks.every(d => d.condition <= 0)) {
        addNotification("Minden személyzettel ellátott munkaállomás meghibásodott! Javítson meg legalább egyet a nyitás előtt.", "error");
        return;
      }
    }

    const activeChallengeForCoverage = gameMode === 'challenge'
      ? getChallengeById(simState.challengeId || selectedChallengeId)
      : null;
    const isFinalChallengeEval = gameMode === 'challenge' && Boolean(activeChallengeForCoverage) && simState.day >= activeChallengeForCoverage.targetDays;
    if (gameMode !== 'tutorial' && !ignoreCoverageWarning && !isFinalChallengeEval) {
      const coverageCheck = getUncoveredOfficeIntervals(simState.desks, setupConfig.openHour, setupConfig.closeHour);
      if (coverageCheck.intervals.length > 0) {
        setSystemAlert({
          title: 'Figyelmeztetés — Nincs nyitva ablak!',
          message: `A következő nyitvatartási időszak(ok)ban egyetlen működő, személyzettel ellátott ablak sincs beosztva: ${coverageCheck.formatted}. Ilyenkor az érkező ügyfelek kiszolgálás nélkül várakoznak, ami súlyos elégedettségvesztést okozhat. Biztosan elindítja így a következő munkanapot?`,
          type: 'warning',
          dataAttr: 'coverage-warning',
          cancelLabel: 'Vissza a beosztáshoz',
          confirmLabel: 'Így is elindítom a napot →',
          onConfirm: () => handleNextDay({ ignoreCoverageWarning: true })
        });
        return;
      }
    }

    const prevInsolvencyDays = simState.insolvencyDays || 0;
    const { totalCosts } = getPendingEndOfDayCosts(simState, setupConfig);
    let newMoney = simState.money - totalCosts;
    let nextInsolvencyDays = prevInsolvencyDays;
    let insolvencyAlert = null;
    let recoveredFromInsolvency = false;
    let survivedBankruptcyNotice = false;

    if (gameMode === 'challenge') {
      const scenario = getChallengeById(simState.challengeId || selectedChallengeId);
      const evalRes = evaluateChallengeProgress(scenario, simState, newMoney);
      if (newMoney < 0) nextInsolvencyDays += 1;
      else nextInsolvencyDays = 0;

      if (nextInsolvencyDays >= 3) {
        setSpeed(0);
        setSystemAlert({
          title: `Küldetés Sikertelen: ${scenario.title}`,
          message: `A hivatal 3 egymást követő munkanapon zárt hiánnyal (${newMoney.toLocaleString()} Ft), a Kincstár felfüggesztette a működést!`,
          type: 'error',
          confirmLabel: 'Újrapróbálás',
          onConfirm: () => startGame()
        });
        return;
      }

      if (evalRes.hardFailed) {
        setSpeed(0);
        setSystemAlert({
          title: `Küldetés Sikertelen: ${scenario.title}`,
          message: evalRes.failureReason || 'Sérült a küldetés feltétele!',
          type: 'error',
          confirmLabel: 'Újrapróbálás',
          onConfirm: () => startGame()
        });
        return;
      }

      if (simState.day >= scenario.targetDays) {
        setSpeed(0);
        if (evalRes.allMet) {
          const nextDone = saveCompletedChallenge(scenario.id);
          setCompletedChallenges(nextDone);
          unlockAchievement('challenge_victor');
          if (scenario.exclusiveAchievementId) {
            unlockAchievement(scenario.exclusiveAchievementId);
          }
          playSfx('stamp');
          const nextChallenge = CHALLENGE_SCENARIOS.find(c => !nextDone.includes(c.id));
          lastCompletedChallengeRef.current = { scenarioId: scenario.id, nextChallenge: nextChallenge || null };
          if (storySessionActiveRef.current) {
            const prevShownCh4 = storyProgressRef.current?.shownTransitions || [];
            if (!prevShownCh4.includes('chapter_4')) {
              markStoryChapterCompleted('chapter_4', { showTransition: true });
              return;
            }
            markStoryChapterCompleted('chapter_4', { showTransition: false });
          }
          const pmLiveSummarySuffix = scenario.isPmLiveChallenge && simState.pmLive
            ? ` • Live elégedettség: ${Math.round(simState.pmLive.satisfaction)}% • Exkluzív kitüntetés feloldva: Abszolút Kormányablak!`
            : '';
          if (nextChallenge) {
            setSystemAlert({
              title: `Küldetés Teljesítve: ${scenario.title}!`,
              message: `Bravó! Sikeresen teljesítette a(z) „${scenario.title}” küldetést (${scenario.targetDays} nap • Záróegyenleg: ${newMoney.toLocaleString()} Ft • Elégedettség: ${simState.reputation}%${pmLiveSummarySuffix}).`,
              type: 'success',
              confirmLabel: `Következő: ${nextChallenge.title} →`,
              onConfirm: () => launchModeSetup('challenge', nextChallenge.id),
              secondaryAction: {
                label: 'Karrier indítása',
                onClick: () => launchModeSetup('normal')
              },
              cancelLabel: 'Összes küldetés',
              onCancel: () => setGameState('setup')
            });
          } else {
            setSystemAlert({
              title: `Minden küldetés teljesítve! (${scenario.title})`,
              message: `Bravó! Sikeresen teljesítette a(z) „${scenario.title}” küldetést (${scenario.targetDays} nap • Záróegyenleg: ${newMoney.toLocaleString()} Ft • Elégedettség: ${simState.reputation}%${pmLiveSummarySuffix}). Minden küldetést letudott!`,
              type: 'success',
              confirmLabel: 'Hivatalvezetői Karrier →',
              onConfirm: () => launchModeSetup('normal'),
              secondaryAction: {
                label: 'Saját Hivatali Aktád',
                onClick: () => openOfficeProfile('career')
              },
              cancelLabel: 'Vissza a főmenübe',
              onCancel: () => confirmExitToMenu()
            });
          }
        } else {
          setSystemAlert({
            title: `Küldetés Sikertelen: ${scenario.title}`,
            message: evalRes.failureReason || 'Sajnos nem teljesült minden célkitűzés az utolsó nap végére.',
            type: 'error',
            confirmLabel: 'Újrapróbálás',
            onConfirm: () => startGame()
          });
        }
        return;
      }

      if (newMoney < 0 && nextInsolvencyDays === 1) {
        insolvencyAlert = {
          title: "Küldetés — Kincstári Figyelmeztetés!",
          message: `A napi levonások után az egyenleg ${newMoney.toLocaleString()} Ft-ra csökkent (1/2 haladék). A küldetés végéig rendezze a mérleget!`,
          type: "warning",
          confirmLabel: "Folytatás",
          onConfirm: () => setSpeed(60)
        };
      } else if (newMoney < 0 && nextInsolvencyDays >= 2) {
        insolvencyAlert = {
          title: "Küldetés — Utolsó Haladék (2/2)!",
          message: `Második egymást követő hiányos zárás (${newMoney.toLocaleString()} Ft)! Ha holnap is mínuszban marad, csőddel ér véget a küldetés!`,
          type: "error",
          confirmLabel: "Folytatás",
          onConfirm: () => setSpeed(60)
        };
      }
    } else if (gameMode === 'normal') {
      if (newMoney < 0) {
        nextInsolvencyDays += 1;
        if (nextInsolvencyDays >= 3) {
          clearCareerAutosave();
          setCareerAutosave(null);
          setSystemAlert({
            title: "Tartós Fizetésképtelenség — Csődeljárás",
            message: `A hivatal immár 3. egymást követő munkanapon zárt költségvetési hiánnyal (${newMoney.toLocaleString()} Ft). A Magyar Államkincstár zárolta a pecséteket és felfüggesztette a Kormányablak működését.`,
            type: "error"
          });
          setSpeed(0);
          setStoryCardModalData(null);
          setGameState('menu');
          return;
        } else if (nextInsolvencyDays === 1) {
          insolvencyAlert = {
            title: "Államkincstári Figyelmeztetés — Túlköltekezés!",
            message: `Túlköltekezte magát a fejlesztésekkel és beruházásokkal: a bérek és rezsi kifizetése után a hivatal egyenlege ${newMoney.toLocaleString()} Ft-ra csökkent! A Magyar Államkincstár első fokon rendkívüli folyószámlahitelt és konszolidációs haladékot engedélyezett — de ha a hiány tartósan fennmarad, a hivatal csődbe megy!`,
            type: "warning",
            confirmLabel: "Értettem, megkezdem a konszolidációt",
            onConfirm: () => setSpeed(60)
          };
        } else {
          insolvencyAlert = {
            title: "UTOLSÓ KINCSTÁRI FELSZÓLÍTÁS — Csődbiztos Kirendelve!",
            message: `A Kormányablak sorozatban a 2. munkanapot zárja mínuszos egyenleggel (${newMoney.toLocaleString()} Ft)! A Kincstár költségvetési csődbiztost rendelt ki. Ha a következő munkanap zárása után is negatívban marad a mérleg, a hivatalt végleg bezárják!`,
            type: "error",
            confirmLabel: "Értettem, utolsó esély",
            onConfirm: () => setSpeed(60)
          };
        }
      } else if (nextInsolvencyDays > 0) {
        if (prevInsolvencyDays >= 2) {
          survivedBankruptcyNotice = true;
        }
        nextInsolvencyDays = 0;
        recoveredFromInsolvency = true;
      }
    } else if (gameMode === 'sandbox') {
      newMoney = 999999999;
      nextInsolvencyDays = 0;
    } else {
      nextInsolvencyDays = 0;
    }

    const nextDay = simState.day + 1;
    const nextOpen = gameMode === 'tutorial' ? 13 : setupConfig.openHour;
    const nextClose = gameMode === 'tutorial' ? 14 : setupConfig.closeHour;
    const activeScenario = gameMode === 'challenge' ? getChallengeById(simState.challengeId || selectedChallengeId) : null;
    const policyModsNext = (gameMode === 'normal' || gameMode === 'sandbox')
      ? getEffectivePolicyModifiers(simState.officePolicies)
      : getEffectivePolicyModifiers({});

    const prevConsequences = Array.isArray(simState.pendingConsequences) ? simState.pendingConsequences : [];
    const dueConsequences = gameMode === 'normal'
      ? prevConsequences.filter(c => c && c.triggerDay <= nextDay)
      : [];
    const remainingConsequences = gameMode === 'normal'
      ? prevConsequences.filter(c => c && c.triggerDay > nextDay)
      : prevConsequences;

    let consequenceMoney = 0;
    let consequenceRep = 0;
    let consequenceMorale = 0;
    let forcedEventFromConsequence = null;
    for (const c of dueConsequences) {
      consequenceMoney += c.money || 0;
      consequenceRep += c.rep || 0;
      consequenceMorale += c.morale || 0;
      if (c.forcedEventId && !forcedEventFromConsequence) {
        forcedEventFromConsequence = c.forcedEventId;
      }
    }

    let nextDailyEvent = null;
    if (gameMode === 'challenge' && activeScenario?.forcedDailyEventId) {
      nextDailyEvent = DAILY_EVENTS.find(ev => ev.id === activeScenario.forcedDailyEventId) || null;
    } else if (forcedEventFromConsequence) {
      nextDailyEvent = DAILY_EVENTS.find(ev => ev.id === forcedEventFromConsequence) || null;
    } else if (gameMode === 'normal') {
      nextDailyEvent = getCalendarDayEvent(simState.calendarForecast, nextDay);
    } else if (gameMode === 'challenge' && nextDay >= 2 && Math.random() < 0.55) {
      const evPool = DAILY_EVENTS.filter(ev => ev.id !== simState.dailyEvent?.id && !(activeScenario?.isPmLiveChallenge && ev.id === 'LOCAL_TV_CREW'));
      nextDailyEvent = evPool[Math.floor(Math.random() * evPool.length)] || null;
    }

    const remainingForcedMap = {};
    remainingConsequences.forEach(c => {
      if (c && c.forcedEventId) remainingForcedMap[c.triggerDay] = c.forcedEventId;
    });
    const refreshedForecast = gameMode === 'normal'
      ? ensureCalendarForecast(simState.calendarForecast, nextDay, nextDailyEvent?.id || null, remainingForcedMap)
      : [];

    const resetWeeklyAfterFriday = gameMode === 'normal' && getWeekdayInfo(simState.day).isWeeklyReviewDay;

    if (gameMode === 'tutorial' && nextDay === 2) {
      setTutorialBriefingOpen(false);
      setTutorialStep(getTutorialStepIndex('server_outage'));
      setTutorialCollapsed(false);
    }

    let rolledSickDeskName = null;
    let rolledSickDeskId = null;

    setDailyEventBannerDismissed(false);
    setEodNoticesCollapsed(false);
    setWeeklyEvalModal(null);
    setActiveDilemmaModal(null);
    setBonusTaskOfferModal(null);
    setSimState(prev => {
      const usedNames = prev.desks.map(d => d.clerk?.name).filter(Boolean);
      const tutorialDay2Queue = (gameMode === 'tutorial' && nextDay === 2)
        ? (() => {
            const newCatId = (prev.unlockedCategories || [1]).find(id => id !== 1) || 2;
            return [
              generateCustomer({ currentDay: 2, unlockedCategories: [newCatId] }),
              generateCustomer({ currentDay: 2, unlockedCategories: [1] })
            ];
          })()
        : [];
      const preppedDesks = prev.desks.map(d => {
        if (!d.clerk) return { ...d, activeCustomer: null, interruption: null };
        let clerkMeta = d.clerk;
        if (!clerkMeta.name || !clerkMeta.traitId) {
          const prof = generateClerkProfile(usedNames);
          usedNames.push(prof.name);
          clerkMeta = { ...clerkMeta, ...prof };
        }
        const normShift = adaptClerkShiftToHours(clerkMeta, nextOpen, nextClose);
        return {
          ...d,
          activeCustomer: null,
          interruption: null,
          clerk: {
            ...clerkMeta,
            dailyServed: 0,
            sickToday: false,
            substituteActive: false,
            substituteName: null,
            morale: Math.max(15, Math.min(100, (clerkMeta.morale ?? 75) + consequenceMorale)),
            shiftStart: normShift.shiftStart,
            shiftEnd: normShift.shiftEnd
          }
        };
      });

      const sickResult = (gameMode === 'normal' || gameMode === 'challenge')
        ? rollMorningSickLeave(preppedDesks, nextDay, prev.lastSickLeaveDay || 0, !!activeScenario?.guaranteedSickLeave, policyModsNext.sickChanceMult || 1.0)
        : { desks: preppedDesks, sickDesk: null, rolled: false };

      if (sickResult.sickDesk) {
        rolledSickDeskName = sickResult.sickDesk.clerk.name;
        rolledSickDeskId = sickResult.sickDesk.id;
      }

      return {
        ...prev,
        time: nextOpen * 3600,
        day: nextDay,
        money: newMoney + consequenceMoney,
        reputation: Math.max(0, Math.min(100, (prev.reputation ?? 82) + consequenceRep)),
        insolvencyDays: nextInsolvencyDays,
        consecutiveAppointmentCalls: 0,
        dailyEvent: nextDailyEvent,
        calendarForecast: refreshedForecast,
        pendingConsequences: remainingConsequences,
        triggeredConsequencesToday: dueConsequences,
        dilemmaShownToday: false,
        staffEventShownToday: false,
        hadBrokenDeskToday: false,
        activeBonusTask: null,
        lastBonusTaskOutcome: null,
        pendingStaffEvent: null,
        moraleEventDoneToday: false,
        weeklyStats: resetWeeklyAfterFriday
          ? { served: 0, left: 0, revenue: 0, netProfit: 0, bonusTasksDone: 0, dilemmasDone: 0, days: [] }
          : (prev.weeklyStats || { served: 0, left: 0, revenue: 0, netProfit: 0, bonusTasksDone: 0, dilemmasDone: 0, days: [] }),
        queue: tutorialDay2Queue,
        serverStatus: 'online',
        serverFixTimer: 0,
        coffeeBoostLeft: 0,
        hitZeroReputationToday: (prev.reputation || 0) <= 0,
        lastSickLeaveDay: sickResult.rolled ? nextDay : (prev.lastSickLeaveDay || 0),
        currentWave: TRAFFIC_WAVES.CALM,
        waveTimer: 900,
        endOfDaySummary: null,
        pmLive: prev.pmLive ? {
          ...prev.pmLive,
          nextPromptAt: nextOpen * 3600 + 3000 + Math.floor(Math.random() * 1800)
        } : null,
        desks: sickResult.desks,
        stats: {
          ...prev.stats,
          dailyServed: 0,
          dailyIncome: 0,
          dailyProblems: 0,
          dailyWalkouts: 0,
          dailyAppointments: 0,
          dailySpecialCompleted: 0,
          dailyCoffeesBrewed: 0,
          dailySelfServed: 0,
          dailyInfoDeskSaved: 0,
          dailyJustAskingBlocked: 0,
          dailySeniorPraises: 0,
          dailyComplaintPenalties: 0,
          dailyServedBeforeNoon: 0,
          dailyDocAssists: 0
        }
      };
    });

    if (gameMode === 'normal' && nextDay >= 2 && Math.random() < 0.70) {
      const task = pickDailyBonusTask(simState, nextDailyEvent, nextOpen);
      if (task) {
        pendingMorningOfferRef.current = { task, day: nextDay, dailyEvent: nextDailyEvent };
      }
    } else {
      pendingMorningOfferRef.current = null;
    }

    setStoryCardModalData(null);
    setMyActiveTicket(null);
    setGameState('playing');
    if (insolvencyAlert) {
      setSpeed(0);
      setSystemAlert(insolvencyAlert);
    } else {
      setSpeed(gameMode === 'clerk' ? 1 : (gameMode === 'tutorial' ? 15 : 60));
    }
    if (recoveredFromInsolvency) {
      addNotification("Költségvetési konszolidáció sikeres! A Magyar Államkincstár megszüntette a fokozott felügyeletet.", "success");
    }
    if (survivedBankruptcyNotice) {
      unlockAchievement('survived_bankruptcy');
    }
    clearAllDeskFeedback();
    if (gameMode === 'normal' || gameMode === 'challenge' || gameMode === 'sandbox') {
      const wk = getWeekdayInfo(nextDay);
      triggerOpeningTransition({
        day: nextDay,
        officeName: setupConfig.selectedOffice?.name || 'Kormányablak',
        openHour: nextOpen,
        closeHour: nextClose,
        eventTitle: nextDailyEvent?.title || 'Átlagos ügyfélforgalom',
        eventDesc: nextDailyEvent?.desc || '',
        eventIcon: nextDailyEvent?.icon || 'fa-calendar-day',
        subtitle: rolledSickDeskName
          ? `Betegszabadság: ${rolledSickDeskName} (${rolledSickDeskId}. ablak)`
          : (gameMode === 'normal' ? `${wk.name} (${wk.weekNumber}. hét) — ${wk.quirkTitle}` : 'Sikeres ügyfélfogadást kívánunk!')
      });
    }
    addNotification(`Új munkanap indult (${nextDay}. nap, ${nextOpen}:00–${nextClose}:00).`, "info");
    if (dueConsequences.length > 0) {
      dueConsequences.forEach(c => {
        const tone = (c.money || 0) < 0 || (c.rep || 0) < 0 ? 'error' : 'success';
        addNotification(`Korábbi döntés utóhatása (${c.dilemmaTitle}): ${c.text}`, tone);
      });
    }
    if (rolledSickDeskId) {
      addNotification(`Betegszabadság (${rolledSickDeskId}. ablak): ${rolledSickDeskName} ma lebetegedett! Hívhat beugrót (${COSTS.SUBSTITUTE_CLERK_DAILY.toLocaleString()} Ft).`, "error");
    }
    if (nextDailyEvent) {
      addNotification(`Miniszteri körlevél (${nextDay}. nap): ${nextDailyEvent.title} — ${nextDailyEvent.desc}`, "info");
    }
  };

  const handleSelectOfficePolicy = (pairId, optionId) => {
    setSimState(prev => {
      const cur = prev.officePolicies || {};
      const next = { ...cur };
      if (next[pairId] === optionId) {
        delete next[pairId];
      } else {
        next[pairId] = optionId;
      }
      return { ...prev, officePolicies: next };
    });
    playSfx('keyClick');
    addNotification('Hivatali Házirend frissítve — a hatások azonnal érvényesek!', 'info');
  };

  const handleResolveDilemmaChoice = (optionId) => {
    if (!activeDilemmaModal) return;
    const res = resolveDilemmaOption(activeDilemmaModal, optionId, simState.day);
    if (!res) return;
    const { option, immediate, pendingConsequence } = res;
    setSimState(prev => {
      const nextPending = pendingConsequence
        ? [...(Array.isArray(prev.pendingConsequences) ? prev.pendingConsequences : []), pendingConsequence]
        : (prev.pendingConsequences || []);
      const nextForcedMap = {};
      nextPending.forEach(c => {
        if (c && c.forcedEventId && c.triggerDay > prev.day) nextForcedMap[c.triggerDay] = c.forcedEventId;
      });
      const nextForecast = gameMode === 'normal'
        ? ensureCalendarForecast(prev.calendarForecast, prev.day, prev.dailyEvent?.id || null, nextForcedMap)
        : (prev.calendarForecast || []);
      const nextDesks = (immediate.morale)
        ? prev.desks.map(d => d.clerk ? {
            ...d,
            clerk: { ...d.clerk, morale: Math.max(15, Math.min(100, (d.clerk.morale ?? 75) + immediate.morale)) }
          } : d)
        : prev.desks;
      return {
        ...prev,
        money: gameMode === 'sandbox' ? prev.money : (prev.money + (immediate.money || 0)),
        reputation: Math.max(0, Math.min(100, (prev.reputation ?? 82) + (immediate.rep || 0))),
        desks: nextDesks,
        resolvedDilemmaIds: [...new Set([...(prev.resolvedDilemmaIds || []), activeDilemmaModal.id])],
        pendingConsequences: nextPending,
        calendarForecast: nextForecast,
        stats: {
          ...prev.stats,
          totalDilemmasResolved: (prev.stats.totalDilemmasResolved || 0) + 1
        }
      };
    });
    playSfx('purchase');
    addNotification(`Döntés rögzítve: „${option.label}”. ${pendingConsequence ? `Utóhatás várható a(z) ${pendingConsequence.triggerDay}. napon!` : ''}`, 'info');
    setActiveDilemmaModal(null);
    setSpeed(dilemmaPrevSpeedRef.current > 0 ? dilemmaPrevSpeedRef.current : 60);
  };

  const handleRespondBonusTask = (accepted) => {
    const offered = bonusTaskOfferModal?.task || null;
    setBonusTaskOfferModal(null);
    if (accepted && offered) {
      setSimState(prev => ({ ...prev, activeBonusTask: offered }));
      playSfx('purchase');
      addNotification(`Napi különfeladat elfogadva: ${offered.title}!`, 'success');
    } else if (offered) {
      playSfx('keyClick');
      addNotification(`Napi különfeladat kihagyva (${offered.title}).`, 'info');
    }
    setSpeed(60);
  };

  const handleResolveStaffEvent = (optionId) => {
    const ev = activeStaffEventModal || simState.pendingStaffEvent;
    if (!ev) return;
    const opt = (ev.options || []).find(o => o.id === optionId);
    if (!opt) return;
    if ((opt.money || 0) < 0 && gameMode !== 'sandbox' && simState.money < Math.abs(opt.money)) {
      addNotification(`Nincs elég fedezet ehhez a döntéshez (${Math.abs(opt.money).toLocaleString('hu-HU')} Ft szükséges)!`, 'error');
      return;
    }
    setSimState(prev => {
      const usedNames = prev.desks.map(d => d.clerk?.name).filter(Boolean);
      const nextDesks = prev.desks.map(d => {
        if (d.id !== ev.deskId || !d.clerk) return d;
        if (opt.replaceClerk) {
          const prof = generateClerkProfile(usedNames);
          return {
            ...d,
            clerk: {
              ...prof,
              shiftStart: d.clerk.shiftStart,
              shiftEnd: d.clerk.shiftEnd,
              dailyServed: 0
            }
          };
        }
        return {
          ...d,
          clerk: {
            ...d.clerk,
            morale: Math.max(15, Math.min(100, (d.clerk.morale ?? 75) + (opt.morale || 0))),
            xp: (d.clerk.xp || 0) + (opt.xp || 0)
          }
        };
      });
      return {
        ...prev,
        money: gameMode === 'sandbox' ? prev.money : (prev.money + (opt.money || 0)),
        reputation: Math.max(0, Math.min(100, (prev.reputation ?? 82) + (opt.rep || 0))),
        desks: nextDesks,
        pendingStaffEvent: null
      };
    });
    playSfx((opt.money || 0) < 0 ? 'purchase' : 'keyClick');
    addNotification(`${ev.title}: ${opt.resultText}`, 'success');
    if (activeStaffEventModal) {
      setActiveStaffEventModal(null);
      setSpeed(staffEventPrevSpeedRef.current > 0 ? staffEventPrevSpeedRef.current : 60);
    }
  };

  const handleStartMoraleEvent = (type) => {
    if (gameState !== 'endOfDay') return;
    if (simState.moraleEventDoneToday) {
      addNotification('Ma már lebonyolított egy hivatali rendezvényt!', 'info');
      return;
    }
    const hiredCount = (simState.desks || []).filter(d => !!d.clerk).length;
    if (hiredCount === 0) {
      addNotification('Előbb vegyen fel legalább egy ügyintézőt!', 'error');
      return;
    }
    const isParty = type === 'party';
    const cost = isParty ? 200000 : 20000;
    if (gameMode !== 'sandbox' && simState.money < cost) {
      addNotification(`Nincs elég fedezet (${cost.toLocaleString('hu-HU')} Ft szükséges)!`, 'error');
      return;
    }
    setSimState(prev => ({
      ...prev,
      money: gameMode === 'sandbox' ? prev.money : (prev.money - cost),
      moraleEventDoneToday: true
    }));
    playSfx('purchase');
    setActiveMoraleEvent({ type: isParty ? 'party' : 'teambuilding' });
  };

  const handleCompleteMoraleEvent = ({ success, skipped, moraleDelta }) => {
    const type = activeMoraleEvent?.type || 'teambuilding';
    const isParty = type === 'party';
    const delta = Number.isFinite(Number(moraleDelta))
      ? Number(moraleDelta)
      : (success ? (isParty ? 30 : 12) : -5);

    setSimState(prev => ({
      ...prev,
      desks: (prev.desks || []).map(d => {
        if (!d.clerk) return d;
        return {
          ...d,
          clerk: {
            ...d.clerk,
            morale: Math.max(0, Math.min(100, Math.round((d.clerk.morale ?? 75) + delta)))
          }
        };
      })
    }));

    if (!skipped) {
      setMoraleMinigamesPlayed(prev => {
        const next = prev + 1;
        saveMoraleMinigameCount(next);
        return next;
      });
    }

    playSfx(success ? 'purchase' : 'walkout');
    const title = isParty ? 'Céges buli' : 'Csapatépítő';
    addNotification(
      skipped
        ? `${title} automatikusan lebonyolítva! Minden ügyintéző morálja +${delta}%.`
        : success
        ? `${title} sikeresen lezajlott! Minden ügyintéző morálja +${delta}%.`
        : `${title} balul sült el… Minden ügyintéző morálja ${delta}%.`,
      success ? 'success' : 'error'
    );
    setActiveMoraleEvent(null);
  };

  const handleCancelMoraleEvent = () => {
    const type = activeMoraleEvent?.type;
    if (type) {
      const refund = type === 'party' ? 200000 : 20000;
      setSimState(prev => ({
        ...prev,
        money: gameMode === 'sandbox' ? prev.money : (prev.money + refund),
        moraleEventDoneToday: false
      }));
    }
    setActiveMoraleEvent(null);
  };

  const openWeeklyEvalModal = () => {
    if (simState.lastWeeklyEval) setWeeklyEvalModal(simState.lastWeeklyEval);
  };

  const evaluateCareerFinaleUnlock = (stateSnapshot, cfgSnapshot) => {
    if (!stateSnapshot || !cfgSnapshot || gameMode !== 'normal' || stateSnapshot.careerFinaleCompleted) return false;
    const unlockedCatCount = (stateSnapshot.unlockedCategories || [1]).length;
    const unlockedSpecCount = (stateSnapshot.unlockedSpecialDevs || []).length;
    const unlockedWaitingRoomCount = (stateSnapshot.waitingRoomUpgrades || []).length;
    const hiredClerksCount = stateSnapshot.desks.filter(d => !!d.clerk).length;
    const projectedAfterWages = stateSnapshot.money - getPendingEndOfDayCosts(stateSnapshot, cfgSnapshot).totalCosts;
    return (
      unlockedCatCount >= CATEGORIES.length &&
      unlockedSpecCount >= SPECIAL_CASES.length &&
      unlockedWaitingRoomCount >= WAITING_ROOM_UPGRADES.length &&
      stateSnapshot.desks.length >= CAREER_FINALE_CONFIG.minDesks &&
      hiredClerksCount >= CAREER_FINALE_CONFIG.minDesks &&
      (stateSnapshot.reputation || 0) >= CAREER_FINALE_CONFIG.minReputation &&
      (stateSnapshot.day || 1) >= CAREER_FINALE_CONFIG.minDay &&
      (stateSnapshot.insolvencyDays || 0) === 0 &&
      projectedAfterWages >= 0
    );
  };

  const grantCareerDiplomaAndAchievement = (stateSnapshot = simStateRef.current, cfgSnapshot = setupConfigRef.current) => {
    unlockAchievement('career_finale');
    const existing = careerDiplomaRef.current || loadCareerDiploma();
    const selectedOffice = cfgSnapshot?.selectedOffice;
    const officeName = selectedOffice?.name || stateSnapshot?.officeName || existing?.officeName || 'Kormányablak Gyakorló Hivatal';
    const officeTierLabel = getOfficeCareerProfile(selectedOffice).shortLabel;
    const defaultHolder = playerNameRef.current || existing?.holderName || managerDiplomaRef.current?.holderName || 'Tisztelt Főigazgató';
    const campaignScore = calculateCampaignScore(stateSnapshot);
    if (gameModeRef.current === 'normal' && stateSnapshot?.day >= 2) {
      setCareerRecords(saveCampaignScoreRecord(campaignScore, officeName, stateSnapshot?.day || 12));
    }
    const nextDiploma = {
      ...createDefaultCareerDiploma(officeName, defaultHolder, {
        officeTierLabel,
        daysCompleted: Math.max(existing?.daysCompleted || 1, stateSnapshot?.day || 1),
        totalServed: Math.max(existing?.totalServed || 0, stateSnapshot?.stats?.totalServed || 0),
        reputation: Math.max(existing?.reputation || 0, stateSnapshot?.reputation ?? 85),
        finalMoney: typeof stateSnapshot?.money === 'number' ? stateSnapshot.money : (existing?.finalMoney || 0),
        desksCount: Math.max(existing?.desksCount || 0, stateSnapshot?.desks?.length || 0),
        unlockedAchievementsCount: unlockedAchRef.current?.length || 1
      }),
      campaignScore: Math.max(existing?.campaignScore || 0, campaignScore.score),
      campaignRank: (campaignScore.score >= (existing?.campaignScore || 0)) ? campaignScore.rank : (existing?.campaignRank || campaignScore.rank),
      campaignRankTitle: (campaignScore.score >= (existing?.campaignScore || 0)) ? campaignScore.rankTitle : (existing?.campaignRankTitle || campaignScore.rankTitle),
      serial: existing?.serial || createDefaultCareerDiploma(officeName).serial,
      issuedAt: existing?.issuedAt || new Date().toLocaleDateString('hu-HU')
    };
    careerDiplomaRef.current = nextDiploma;
    setCareerDiploma(nextDiploma);
    saveCareerDiploma(nextDiploma);
    if (storySessionActiveRef.current) {
      markStoryChapterCompleted('chapter_3', { showTransition: false });
    }
    return nextDiploma;
  };

  const openCareerFinaleModal = (act = 'ceremony') => {
    initAudio();
    if (gameModeRef.current === 'normal' && (simStateRef.current?.careerFinaleCompleted || evaluateCareerFinaleUnlock(simStateRef.current, setupConfigRef.current))) {
      grantCareerDiplomaAndAchievement(simStateRef.current, setupConfigRef.current);
    } else if (!careerDiplomaRef.current) {
      grantCareerDiplomaAndAchievement(simStateRef.current, setupConfigRef.current);
    }
    setCareerFinaleInitialAct(act);
    setCareerFinaleModalOpen(true);
  };

  useEffect(() => {
    if (gameMode !== 'normal' || gameState !== 'endOfDay' || simState.careerFinaleCompleted) return;
    if (evaluateCareerFinaleUnlock(simState, setupConfig)) {
      initAudio();
      grantCareerDiplomaAndAchievement(simState, setupConfig);
      setSimState(prev => prev.careerFinaleCompleted ? prev : { ...prev, careerFinaleCompleted: true });
      setCareerFinaleInitialAct('ceremony');
      setCareerFinaleModalOpen(true);
    }
  }, [gameMode, gameState, simState, setupConfig]);

  const handleFinishCareerFinaleToMenu = () => {
    stopCeremonyMusic();
    if (gameModeRef.current === 'normal' && gameStateRef.current === 'endOfDay') {
      grantCareerDiplomaAndAchievement(simStateRef.current, setupConfigRef.current);
      if (!simStateRef.current?.careerEndlessMode) {
        clearCareerAutosave();
        setCareerAutosave(null);
      }
    }
    setCareerFinaleModalOpen(false);
    setSpeed(0);
    stopOfficeBgm();
    const wasStoryCareer = storySessionActiveRef.current && gameModeRef.current === 'normal';
    launchWithLoadingScreen(
      {
        mode: 'exitToMenu',
        officeName: setupConfigRef.current?.selectedOffice?.name || 'Kormányablak Ügyfélszolgálat'
      },
      () => {
        if (wasStoryCareer) {
          handleReturnToStoryHub();
          if (!(storyProgressRef.current?.shownTransitions || []).includes('chapter_3')) {
            markStoryChapterCompleted('chapter_3', { showTransition: true });
          }
        } else {
          executeExitToMenu();
        }
      }
    );
  };

  const handleContinueCareerEndless = () => {
    stopCeremonyMusic();
    grantCareerDiplomaAndAchievement(simStateRef.current, setupConfigRef.current);
    setSimState(prev => ({
      ...prev,
      careerFinaleCompleted: true,
      careerEndlessMode: true
    }));
    setCareerFinaleModalOpen(false);
    addNotification("Végtelen Üzemmód aktiválva! Folytassa a hivatalt 20 ablakig vagy új rekordokért!", "success");
  };

  const handleResolveCitizenEvent = (choiceId) => {
    const ev = citizenWaitEventRef.current;
    if (!ev || gameMode !== 'customer') return;
    citizenWaitEventRef.current = null;
    setCitizenWaitEvent(null);
    const activeCid = myActiveTicketRef.current?.customerId || null;
    const matchPlayer = (c) => (activeCid ? c.id === activeCid : !!c.isPlayerTicket);

    if (ev.id === 'ticket_swap') {
      if (choiceId === 'swap_accept') {
        setSimState(prev => {
          const idx = prev.queue.findIndex(matchPlayer);
          const nextQueue = [...prev.queue];
          if (idx !== -1 && idx < nextQueue.length - 1) {
            const targetIdx = Math.min(nextQueue.length - 1, idx + 2);
            const [item] = nextQueue.splice(idx, 1);
            nextQueue.splice(targetIdx, 0, item);
          }
          return {
            ...prev,
            queue: nextQueue,
            reputation: Math.min(100, prev.reputation + 3)
          };
        });
        addNotification("Átengedte a helyét az idős úrnak (+3% hírnév, 1–2 hely hátralépés a sorban).", "success");
      } else {
        addNotification("Maradt az eredeti sorszám-sorrendben a váróteremben.", "info");
      }
    } else if (ev.id === 'form_check') {
      if (choiceId === 'form_fix') {
        setSimState(prev => ({
          ...prev,
          queue: prev.queue.map(c => matchPlayer(c) ? { ...c, timeNeeded: Math.max(60, Math.round(c.timeNeeded * 0.65)) } : c)
        }));
        addNotification("Előre kitöltötte a nyomtatványt — az ablaknál 35%-kal gyorsabb lesz az ügyintézés!", "success");
      } else {
        setSimState(prev => ({
          ...prev,
          queue: prev.queue.map(c => matchPlayer(c) ? { ...c, timeNeeded: Math.round(c.timeNeeded * 1.2) } : c)
        }));
        addNotification("Úgy döntött, az ablaknál tisztázza a mezőket (+20% ügyintézési idő).", "info");
      }
    } else if (ev.id === 'kekkh_slowdown') {
      if (choiceId === 'kekkh_help') {
        setSimState(prev => ({
          ...prev,
          reputation: Math.min(100, prev.reputation + 2),
          desks: prev.desks.map(d => (d.activeCustomer && !d.activeCustomer.docPending)
            ? { ...d, activeCustomer: { ...d.activeCustomer, timeNeeded: Math.max(15, d.activeCustomer.timeNeeded - 20) } }
            : d)
        }));
        addNotification("Higgadt segítségnyújtása felgyorsította a pultok haladását (+2% hírnév)!", "success");
      } else {
        setSimState(prev => ({
          ...prev,
          reputation: Math.max(0, prev.reputation - 2)
        }));
        addNotification("A hangoskodás fokozta a feszültséget a váróban (-2% hírnév).", "info");
      }
    } else if (ev.id === 'kiosk_helper') {
      if (choiceId === 'kiosk_assist') {
        setSimState(prev => {
          const idx = prev.queue.findIndex(matchPlayer);
          const nextQueue = [...prev.queue];
          if (idx > 0) {
            const [item] = nextQueue.splice(idx, 1);
            nextQueue.splice(idx - 1, 0, item);
          }
          return {
            ...prev,
            queue: nextQueue,
            reputation: Math.min(100, prev.reputation + 2)
          };
        });
        addNotification("Segített az eltévedt ügyfélnek: 1 hellyel előrébb került a sorban (+2% hírnév)!", "success");
      } else {
        addNotification("Nyugodtan várakozott tovább a sorszámára.", "info");
      }
    }
  };

  actionsRef.current = {
    handleStoryIntroAdvance,
    startGame,
    openOfficeProfile,
    setDiplomaModalOpen,
    openDiplomaModal,
    updateDiplomaHolderName: handleDiplomaHolderNameChange,
    handleDownloadDiplomaPng,
    handleDownloadDiplomaPdf,
    setPrivacyModalOpen,
    acknowledgePrivacyPolicy: () => unlockAchievement('privacy_reader'),
    updatePassportHolderName: handlePassportHolderNameChange,
    handleExportFullProfileJson,
    triggerFileLoadDialog,
    dismissDayTransition,
    closeRatingTerminal: () => {
      const wasStoryPrologue = storySessionActiveRef.current && gameModeRef.current === 'customer';
      const hadRating = Boolean(ratingTerminalDataRef.current);
      setRatingTerminalData(null);
      setSpeed(60);
      if (wasStoryPrologue && hadRating && !(storyProgressRef.current?.shownTransitions || []).includes('prologue')) {
        markStoryChapterCompleted('prologue', { showTransition: true });
      }
    },
    openPrologueTransitionFromRating: () => {
      setRatingTerminalData(null);
      setSpeed(0);
      markStoryChapterCompleted('prologue', { showTransition: false });
      openStoryChapterTransition('prologue');
    },
    handleSubmitOfficeRating,
    openPassportFromRating: () => { setRatingTerminalData(null); openOfficeProfile('passport'); },
    openNextTicketFromRating: () => { setRatingTerminalData(null); setSpeed(60); openKiosk('home'); },
    setStoryCardModalData,
    openCitizenStoryCard,
    handleDownloadStoryPng,
    openTutorialBriefing,
    closeTutorialBriefing,
    confirmExitToMenu,
    closeKioskModal: () => setTicketModalOpen(false),
    toggleA11yMode: () => setA11yMode(prev => !prev),
    addNotification,
    openLanguageEasterEgg,
    handleDrawTicket,
    handleStartChain,
    handleContinueChain,
    handleRedeemEAppointment,
    switchMobileTicketTab: () => setActiveTab('ticket'),
    selectOffice: (office) => setSetupConfig(prev => ({ ...prev, selectedOffice: office })),
    handleResolveMissingDoc,
    hireClerk,
    fireClerk,
    hireSubstituteClerk,
    dismissDeskInterruption,
    repairDesk,
    trainClerkSpecial,
    cancelKauLogin: () => setGameState('menu'),
    completeKauLogin: (method = 'dap') => {
      const session = saveKauSession(method);
      setKauSession(session);
      setGameState('menu');
      setLoginModalOpen(true);
    },
    showKauInfo: (title, message) => setSystemAlert({ title, message, type: 'info' }),
    playScanSound: () => { initAudio(); playChime(); },
    playUiClickSound: () => playSfx('keyClick'),
    openCareerDiplomaModal: () => openCareerFinaleModal('diploma'),
    updateCareerDiplomaHolderName: handleCareerDiplomaHolderNameChange,
    handleDownloadCareerDiplomaPng,
    handleDownloadCareerDiplomaPdf,
    replayCeremonyFanfare,
    closeCareerFinaleModal: () => {
      stopCeremonyMusic();
      setCareerFinaleModalOpen(false);
      if (
        storySessionActiveRef.current &&
        gameModeRef.current === 'normal' &&
        simStateRef.current?.careerFinaleCompleted &&
        !(storyProgressRef.current?.shownTransitions || []).includes('chapter_3')
      ) {
        markStoryChapterCompleted('chapter_3', { showTransition: true });
      }
    },
    handleSetSpeed,
    handleOpenGameMenu,
    handleCoffeeBoost,
    handleManualServerReboot,
    handleRepairDamagedDesksShortcut,
    handleClerkDrinkCoffee,
    openKioskShortcut: () => openKiosk('home'),
    toggleMuteShortcut: () => {
      const shouldUnmute = !audioEnabledRef.current && !sfxEnabledRef.current;
      setAudioEnabled(shouldUnmute);
      setSfxEnabled(shouldUnmute);
      if (shouldUnmute) initAudio();
      addNotification(shouldUnmute ? "Hang és zene visszakapcsolva (M)." : "Hang és zene elnémítva (M).", "info");
    },
    citizenRatingNextOrClose: () => {
      const officeClosed = simState.time >= setupConfig.closeHour * 3600;
      if (!officeClosed) {
        actionsRef.current.openNextTicketFromRating?.();
      } else {
        actionsRef.current.closeRatingTerminal?.();
      }
    }
  };

  const renderCareerFinaleModal = () => (
    <CareerFinaleModal
      isOpen={careerFinaleModalOpen}
      initialAct={careerFinaleInitialAct}
      isReplayOnly={gameState !== 'endOfDay' || gameMode !== 'normal'}
      office={setupConfig.selectedOffice}
      simState={simState}
      diploma={careerDiploma}
      careerRecords={careerRecords}
      unlockedCount={unlockedAchievements.length}
      totalAchievements={ACHIEVEMENTS.length}
      audioEnabled={audioEnabled}
      onToggleAudio={() => { initAudio(); setAudioEnabled(prev => !prev); }}
      onReplayFanfare={replayCeremonyFanfareCb}
      onChangeHolderName={changeCareerDiplomaHolderNameCb}
      onDownloadPng={downloadCareerDiplomaPngCb}
      onDownloadPdf={downloadCareerDiplomaPdfCb}
      onFinishToMenu={handleFinishCareerFinaleToMenu}
      onContinueEndless={handleContinueCareerEndless}
      onStartChallenges={handleStartChallengesFromMode}
      onOpenProfile={() => {
        stopCeremonyMusic();
        setCareerFinaleModalOpen(false);
        openOfficeProfile('career');
      }}
      storySessionActive={storySessionActive}
      onStoryContinueToChallenges={() => {
        stopCeremonyMusic();
        setCareerFinaleModalOpen(false);
        markStoryChapterCompleted('chapter_3', { showTransition: false });
        openStoryChapterTransition('chapter_3');
      }}
      onClose={closeCareerFinaleModalCb}
    />
  );

  // --- KÖZÖS KOMPONENSEK ---
  const renderLeftIconStrip = () => {
    const beginnerArticle = PORTAL_BEGINNER_ARTICLE;
    const codexArticle = PORTAL_CODEX_ARTICLE;
    const iconGuideArticle = PORTAL_ICON_GUIDE_ARTICLE;

    const handleSidebarHomeOrLogin = () => {
      if (gameState === 'menu') openKauLogin();
      else if (gameState === 'playing' || gameState === 'endOfDay') setExitModalOpen(true);
      else confirmExitToMenu();
    };

    const greyBtnClass = (isActive) =>
      `relative w-8 h-8 rounded flex items-center justify-center transition-colors border ${
        isActive
          ? 'bg-white border-white text-slate-800 shadow-sm a11y-invert'
          : 'bg-white/[0.06] hover:bg-white/20 active:bg-white/30 border-transparent text-slate-100/90 hover:text-white'
      }`;

    return (
      <div className="hidden md:flex w-11 bg-mo-gray-bar text-white flex-col items-center py-3 justify-between shrink-0 z-30 select-none">
        <div className="flex flex-col items-center gap-2 text-slate-200/80">
          <button
            type="button"
            data-sidebar-profile="true"
            onClick={() => openOfficeProfile('overview')}
            title="Díszterem — Saját Hivatali Aktád"
            aria-label="Díszterem megnyitása"
            className={greyBtnClass(officeProfileOpen)}
          >
            <i className="fa-solid fa-landmark text-sm"></i>
          </button>

          <div className="w-5 h-px bg-white/20 my-0.5"></div>

          <button
            type="button"
            onClick={handleSidebarHomeOrLogin}
            title={gameState === 'menu' ? 'Játék indítása és játékmód választása' : 'Vissza a főoldalra'}
            aria-label={gameState === 'menu' ? 'Játék indítása és játékmód választása' : 'Vissza a főoldalra'}
            className={greyBtnClass(false)}
          >
            <i className={`fa-solid ${gameState === 'menu' ? 'fa-right-to-bracket' : 'fa-house'} text-xs`}></i>
          </button>

          <button
            type="button"
            onClick={() => setSelectedNewsArticle(beginnerArticle)}
            title="Kezdő útmutató — Mi ez a játék és mik az első lépések?"
            aria-label="Kezdő útmutató megnyitása"
            className={greyBtnClass(Boolean(selectedNewsArticle && selectedNewsArticle.id === 'beginner_guide'))}
          >
            <i className="fa-solid fa-compass text-xs"></i>
          </button>

          <button
            type="button"
            onClick={() => setSelectedNewsArticle(codexArticle)}
            title="Teljes Hivatalvezetői Kódex (12 fejezet)"
            aria-label="Teljes Hivatalvezetői Kódex megnyitása"
            className={greyBtnClass(Boolean(selectedNewsArticle && selectedNewsArticle === codexArticle))}
          >
            <i className="fa-solid fa-book-atlas text-xs"></i>
          </button>

          {iconGuideArticle && (
            <button
              type="button"
              onClick={() => setSelectedNewsArticle(iconGuideArticle)}
              title="Kezelőfelületi ikon- és jelmagyarázat"
              aria-label="Kezelőfelületi ikon- és jelmagyarázat"
              className={greyBtnClass(Boolean(selectedNewsArticle && selectedNewsArticle === iconGuideArticle))}
            >
              <i className="fa-solid fa-icons text-xs"></i>
            </button>
          )}

          {iconGuideArticle && (
            <button
              type="button"
              onClick={() => setSelectedNewsArticle(iconGuideArticle)}
              title="Billentyűparancsok (PC) — Interaktív billentyűzet"
              aria-label="Billentyűparancsok (PC)"
              className={greyBtnClass(Boolean(selectedNewsArticle && selectedNewsArticle === iconGuideArticle))}
            >
              <i className="fa-solid fa-keyboard text-xs"></i>
            </button>
          )}

          <button
            type="button"
            onClick={triggerFileLoadDialog}
            title="Mentett állás betöltése (.json)"
            aria-label="Mentett állás betöltése (.json)"
            className={greyBtnClass(false)}
          >
            <i className="fa-solid fa-folder-open text-xs"></i>
          </button>

          <button
            type="button"
            onClick={() => setPrivacyModalOpen(true)}
            title="Cookie- és adatkezelési tájékoztató"
            aria-label="Cookie- és adatkezelési tájékoztató"
            className={greyBtnClass(privacyModalOpen)}
          >
            <i className="fa-solid fa-shield-halved text-xs"></i>
          </button>
        </div>
        <div className="flex flex-col items-center gap-2.5">
          <div className="relative">
            <button
              type="button"
              data-audio-mixer-btn="true"
              onClick={() => setAudioMixerOpen(prev => !prev)}
              title="Hangbeállítások (Zene és hangeffektek)"
              aria-label="Hangbeállítások"
              aria-expanded={audioMixerOpen}
              className={greyBtnClass(audioMixerOpen)}
            >
              <i className={`fa-solid ${
                (!audioEnabled && !sfxEnabled)
                  ? 'fa-volume-xmark text-slate-400'
                  : audioEnabled
                  ? 'fa-volume-high text-emerald-300'
                  : 'fa-volume-low text-sky-300'
              } text-sm`}></i>
            </button>
            {audioMixerOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setAudioMixerOpen(false)}
                  aria-hidden="true"
                />
                <div
                  data-audio-mixer-popover="true"
                  className="fixed bottom-12 left-12 z-50 w-64 bg-white text-slate-800 border border-slate-300 border-t-4 border-t-mo-blue rounded-[2px] shadow-xl p-3 space-y-2.5 text-xs"
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                    <span className="font-extrabold text-[11px] uppercase tracking-wider text-mo-blue-dark">
                      <i className="fa-solid fa-sliders mr-1.5 text-mo-blue"></i>Hangbeállítások
                    </span>
                    <button
                      type="button"
                      onClick={() => setAudioMixerOpen(false)}
                      aria-label="Hangbeállítások bezárása"
                      className="w-5 h-5 rounded-[2px] hover:bg-slate-100 text-slate-500 hover:text-slate-900 flex items-center justify-center"
                    >
                      <i className="fa-solid fa-xmark text-[11px]"></i>
                    </button>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="flex items-center gap-1.5 text-slate-700">
                        <i className={`fa-solid ${audioEnabled ? 'fa-music text-emerald-700' : 'fa-volume-xmark text-slate-400'} w-3.5 text-center`}></i>
                        <span>Háttérzene</span>
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] text-slate-600">{audioEnabled ? `${musicVolume}%` : 'KI'}</span>
                        <button
                          type="button"
                          onClick={() => { setAudioEnabled(!audioEnabled); initAudio(); }}
                          className={`px-1.5 py-0.5 rounded-[2px] font-mono text-[10px] font-bold border ${audioEnabled ? 'bg-emerald-700 text-white border-emerald-800 a11y-invert' : 'bg-slate-100 text-slate-600 border-slate-300'}`}
                        >
                          {audioEnabled ? 'BE' : 'KI'}
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      data-music-volume-slider="sidebar"
                      value={musicVolume}
                      onChange={(e) => handleMusicVolumeChange(e.target.value)}
                      className="w-full accent-mo-blue cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1 border-t border-slate-100 pt-2">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="flex items-center gap-1.5 text-slate-700">
                        <i className={`fa-solid ${sfxEnabled ? 'fa-volume-high text-mo-blue' : 'fa-volume-off text-slate-400'} w-3.5 text-center`}></i>
                        <span>Hangeffektek</span>
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] text-slate-600">{sfxEnabled ? `${sfxVolume}%` : 'KI'}</span>
                        <button
                          type="button"
                          onClick={toggleSfxEnabled}
                          className={`px-1.5 py-0.5 rounded-[2px] font-mono text-[10px] font-bold border ${sfxEnabled ? 'bg-mo-blue text-white border-mo-blue-dark a11y-invert' : 'bg-slate-100 text-slate-600 border-slate-300'}`}
                        >
                          {sfxEnabled ? 'BE' : 'KI'}
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      data-sfx-volume-slider="sidebar"
                      value={sfxVolume}
                      onChange={(e) => handleSfxVolumeChange(e.target.value)}
                      className="w-full accent-mo-blue cursor-pointer"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const shouldUnmute = !audioEnabled && !sfxEnabled;
                      setAudioEnabled(shouldUnmute);
                      setSfxEnabled(shouldUnmute);
                      if (shouldUnmute) initAudio();
                    }}
                    className="w-full pt-1.5 border-t border-slate-200 text-center text-[10.5px] font-extrabold text-mo-blue hover:text-mo-blue-dark flex items-center justify-center gap-1.5 py-1 hover:bg-slate-50 rounded-[2px]"
                  >
                    <i className={`fa-solid ${(!audioEnabled && !sfxEnabled) ? 'fa-volume-high' : 'fa-volume-xmark'}`}></i>
                    <span>{(!audioEnabled && !sfxEnabled) ? 'Összes hang bekapcsolása' : 'Mind némítása'}</span>
                  </button>
                </div>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={() => setA11yMode(prev => !prev)}
            title={a11yMode ? "Normál nézet visszaállítása" : "Akadálymentesített (nagy kontrasztú, megnövelt betűméretű) nézet"}
            aria-label="Akadálymentesített nézet kapcsolása"
            className={`w-8 h-8 rounded flex items-center justify-center transition-colors border ${a11yMode ? 'bg-yellow-400 text-black border-white font-bold ring-2 ring-white a11y-invert' : 'bg-white/[0.06] hover:bg-white/20 border-transparent hover:text-amber-200'}`}
          >
            <i className="fa-solid fa-wheelchair text-base"></i>
          </button>
        </div>
      </div>
    );
  };

  const renderMobileMenuButton = () => {
    const hasEarnedDiploma = unlockedAchievements.includes('tutorial_graduate') || Boolean(managerDiploma);
    return (
      <button
        type="button"
        onClick={() => setMobileGreyMenuOpen(true)}
        aria-label="Menü megnyitása"
        title="Menü"
        className="md:hidden relative h-8 px-2.5 rounded-[3px] border border-slate-300 bg-slate-50 hover:bg-slate-100 active:bg-slate-200 text-slate-700 font-bold text-xs inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
      >
        <i className="fa-solid fa-bars text-xs"></i>
        {hasEarnedDiploma && (
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 border border-white"></span>
        )}
      </button>
    );
  };

  const renderMobileMenuModal = () => {
    if (!mobileGreyMenuOpen) return null;
    const beginnerArticle = PORTAL_BEGINNER_ARTICLE;
    const codexArticle = PORTAL_CODEX_ARTICLE;
    const iconGuideArticle = PORTAL_ICON_GUIDE_ARTICLE;
    const hasEarnedDiploma = unlockedAchievements.includes('tutorial_graduate') || Boolean(managerDiploma);

    const handleMobileHomeOrLogin = () => {
      setMobileGreyMenuOpen(false);
      if (gameState === 'menu') openKauLogin();
      else if (gameState === 'playing' || gameState === 'endOfDay') setExitModalOpen(true);
      else confirmExitToMenu();
    };

    return (
      <div
        role="dialog"
        aria-modal="true"
        onClick={() => setMobileGreyMenuOpen(false)}
        className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-3 z-[52]"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="modal-panel bg-white border-2 border-slate-500 border-t-4 border-t-mo-blue rounded-[2px] w-full max-w-sm max-h-[90dvh] flex flex-col overflow-hidden"
        >
          <div className="bg-mo-blue text-white border-b border-mo-blue-dark px-3.5 py-2.5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-wide">
              <i className="fa-solid fa-bars"></i>
              <span>Hivatali Portál Menü</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileGreyMenuOpen(false)}
              aria-label="Menü bezárása"
              className="w-7 h-7 rounded-[2px] border border-white/30 hover:bg-mo-blue-dark flex items-center justify-center text-white"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div className="p-3 space-y-2.5 bg-[#eef1f5] overflow-y-auto scrollbar-thin text-xs">
            <div className="bg-white border border-slate-300 rounded-[2px] p-2.5 space-y-1.5">
              <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider border-b border-slate-200 pb-1">
                Gyűjtemény és Haladás
              </div>
              <button
                type="button"
                onClick={() => { setMobileGreyMenuOpen(false); openOfficeProfile('overview'); }}
                className="w-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs py-2 px-2.5 rounded-[2px] flex items-center justify-between gap-2"
              >
                <span className="flex items-center gap-2">
                  <i className="fa-solid fa-landmark text-slate-600 w-4 text-center"></i>
                  <span>Díszterem</span>
                </span>
                <i className="fa-solid fa-chevron-right text-[10px] text-slate-400"></i>
              </button>
            </div>

            <div className="bg-white border border-slate-300 rounded-[2px] p-2.5 space-y-1.5">
              <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider border-b border-slate-200 pb-1">
                Útmutatók és Mentés
              </div>
              {careerAutosave && (
                <button
                  type="button"
                  onClick={() => { setMobileGreyMenuOpen(false); handleResumeCareerAutosave(); }}
                  className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-[2px] border border-emerald-700 bg-emerald-50 hover:bg-emerald-100 font-bold text-emerald-950 text-left"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <i className="fa-solid fa-play text-emerald-700 w-4 text-center shrink-0"></i>
                    <span className="truncate">Karrier folytatása</span>
                  </span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] bg-emerald-700 text-white shrink-0">
                    {careerAutosave.simState?.day || 1}. nap
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() => { setMobileGreyMenuOpen(false); setSelectedNewsArticle(beginnerArticle); }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 font-bold text-slate-800 text-left"
              >
                <i className="fa-solid fa-compass text-emerald-700 w-4 text-center shrink-0"></i>
                <span>Kezdő útmutató — Első lépések</span>
              </button>
              <button
                type="button"
                onClick={() => { setMobileGreyMenuOpen(false); setSelectedNewsArticle(codexArticle); }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 font-bold text-slate-800 text-left"
              >
                <i className="fa-solid fa-book-atlas text-mo-blue w-4 text-center shrink-0"></i>
                <span>Teljes Hivatalvezetői Kódex (12 fejezet)</span>
              </button>
              {iconGuideArticle && (
                <button
                  type="button"
                  onClick={() => { setMobileGreyMenuOpen(false); setSelectedNewsArticle(iconGuideArticle); }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 font-bold text-slate-800 text-left"
                >
                  <i className="fa-solid fa-icons text-mo-blue w-4 text-center shrink-0"></i>
                  <span>Ikon- és Jelmagyarázat</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => { setMobileGreyMenuOpen(false); triggerFileLoadDialog(); }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 font-bold text-slate-800 text-left"
              >
                <i className="fa-solid fa-folder-open text-mo-blue w-4 text-center shrink-0"></i>
                <span>Mentett állás betöltése (.json)</span>
              </button>
            </div>

            <div className="bg-white border border-slate-300 rounded-[2px] p-2.5 space-y-1.5">
              <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider border-b border-slate-200 pb-1">
                Megjelenítés és Hang
              </div>
              <button
                type="button"
                data-mobile-audio-toggle="true"
                aria-expanded={mobileMenuAudioOpen}
                onClick={() => setMobileMenuAudioOpen(prev => !prev)}
                className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 font-bold"
              >
                <span className="flex items-center gap-2 text-slate-800 min-w-0">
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
                  <i className={`fa-solid ${mobileMenuAudioOpen ? 'fa-chevron-up' : 'fa-chevron-down'} text-[10px] text-slate-500`}></i>
                </span>
              </button>
              {mobileMenuAudioOpen && (
                <div
                  data-mobile-audio-panel="true"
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
                        data-music-volume-slider="mobile"
                        value={musicVolume}
                        onChange={(e) => handleMusicVolumeChange(e.target.value)}
                        className="flex-1 accent-mo-blue cursor-pointer"
                      />
                      <span className="font-mono text-[10px] font-bold text-slate-700 w-8 text-right">{musicVolume}%</span>
                    </div>
                  </div>

                  <div className="space-y-1 border-t border-slate-200 pt-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                        <i className={`fa-solid ${sfxEnabled ? 'fa-volume-high text-mo-blue' : 'fa-volume-off text-slate-500'} w-3.5 text-center`}></i>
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
                        data-sfx-volume-slider="mobile"
                        value={sfxVolume}
                        onChange={(e) => handleSfxVolumeChange(e.target.value)}
                        className="flex-1 accent-mo-blue cursor-pointer"
                      />
                      <span className="font-mono text-[10px] font-bold text-slate-700 w-8 text-right">{sfxVolume}%</span>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setA11yMode(prev => !prev)}
                className="w-full flex items-center justify-between px-2.5 py-2 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 font-bold"
              >
                <span className="flex items-center gap-2 text-slate-800">
                  <i className="fa-solid fa-wheelchair text-mo-blue w-4 text-center"></i>
                  <span>Akadálymentesített nézet</span>
                </span>
                <span className={`px-1.5 py-0.5 rounded-[2px] font-mono text-[10px] font-bold border ${a11yMode ? 'bg-yellow-400 text-black border-yellow-600 a11y-invert' : 'bg-slate-100 text-slate-600 border-slate-300'}`}>
                  {a11yMode ? 'AKTÍV' : 'KI'}
                </span>
              </button>

              {effectiveLoadingSecretUnlocked && (
                <button
                  type="button"
                  data-toggle-loading-screens="mobile"
                  onClick={toggleLoadingScreensDisabled}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 font-bold"
                >
                  <span className="flex items-center gap-2 text-slate-800">
                    <i className="fa-solid fa-image text-mo-blue w-4 text-center"></i>
                    <span>Humoros betöltőképernyők</span>
                  </span>
                  <span className={`px-1.5 py-0.5 rounded-[2px] font-mono text-[10px] font-bold border ${loadingScreensDisabled ? 'bg-slate-100 text-slate-600 border-slate-300' : 'bg-emerald-700 text-white border-emerald-800 a11y-invert'}`}>
                    {loadingScreensDisabled ? 'KI' : 'BE'}
                  </span>
                </button>
              )}
            </div>

            <div className="bg-white border border-slate-300 rounded-[2px] p-2.5 space-y-1.5">
              <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider border-b border-slate-200 pb-1">
                Információk
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => { setMobileGreyMenuOpen(false); setPrivacyModalOpen(true); }}
                  className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-[11px] py-2 px-2.5 rounded-[2px] flex items-center justify-center gap-1.5"
                >
                  <i className="fa-solid fa-shield-halved text-mo-blue"></i>
                  <span>Adatkezelés</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setMobileGreyMenuOpen(false); openImpresszumModal(); }}
                  className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-[11px] py-2 px-2.5 rounded-[2px] flex items-center justify-center gap-1.5"
                >
                  <i className="fa-solid fa-circle-info text-mo-blue"></i>
                  <span>Impresszum</span>
                </button>
              </div>
              {gameState !== 'menu' && (
                <>
                  {storySessionActive && (
                    <button
                      type="button"
                      data-mobile-return-story-hub="true"
                      onClick={() => { setMobileGreyMenuOpen(false); handleReturnToStoryHub(); }}
                      className="w-full mt-1 bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-bold text-xs py-2 px-3 rounded-[2px] flex items-center justify-center gap-2"
                    >
                      <i className="fa-solid fa-route"></i>
                      <span>Vissza a Történet módba</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleMobileHomeOrLogin}
                    className="w-full mt-1 bg-red-700 hover:bg-red-800 text-white border border-red-900 font-bold text-xs py-2 px-3 rounded-[2px] flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-house"></i>
                    <span>{storySessionActive ? 'Kilépés a főportálra' : 'Vissza a főoldalra'}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  useEffect(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    if (gameState !== 'menu') {
      document.documentElement.style.setProperty('--szechenyi-bottom', '0px');
      return;
    }
    let rafId = 0;
    const updateBottomOffset = () => {
      rafId = 0;
      const footer = document.querySelector('[data-portal-footer="true"]');
      if (!footer) {
        document.documentElement.style.setProperty('--szechenyi-bottom', '0px');
        return;
      }
      const rect = footer.getBoundingClientRect();
      const overlap = Math.max(0, Math.round(window.innerHeight - rect.top));
      document.documentElement.style.setProperty('--szechenyi-bottom', `${overlap}px`);
    };
    const scheduleUpdate = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateBottomOffset);
    };
    updateBottomOffset();
    window.addEventListener('scroll', scheduleUpdate, { capture: true, passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate, { capture: true });
      window.removeEventListener('resize', scheduleUpdate);
      document.documentElement.style.setProperty('--szechenyi-bottom', '0px');
    };
  }, [gameState, szechenyiDismissed]);

  const renderSzechenyiBadge = () => {
    if (gameState === 'playing' && gameMode === 'challenge' && simState.challengeId === 'tv_marathon') {
      return null;
    }
    const hideBadgeOnMobile = gameState === 'playing' || gameState === 'endOfDay';
    const bottomOffset = gameState === 'playing' ? 'bottom-14 md:bottom-2' : gameState === 'endOfDay' ? 'bottom-16 md:bottom-2' : 'bottom-2';
    if (szechenyiDismissed) {
      return (
        <button
          onClick={() => setSzechenyiDismissed(false)}
          style={gameState === 'menu' ? { bottom: 'calc(var(--szechenyi-bottom, 0px) + 8px)' } : undefined}
          className={`fixed ${bottomOffset} right-2 z-50 bg-mo-blue hover:bg-mo-blue-dark text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-lg border border-white/50 items-center gap-1 ${hideBadgeOnMobile ? 'hidden md:flex' : 'flex'}`}
        >
          <span>SZÉCHENYI 3000</span>
          <i className="fa-solid fa-chevron-up text-[9px]"></i>
        </button>
      );
    }
    return (
      <div className={`szechenyi-corner ${hideBadgeOnMobile ? 'szechenyi-playing' : ''}`}>
        <button
          onClick={() => setSzechenyiDismissed(true)}
          className="absolute top-3 right-3 bg-slate-100 hover:bg-red-100 text-slate-700 hover:text-red-700 border border-slate-300 rounded-full px-2 py-0.5 text-[10px] font-extrabold shadow-sm"
          title="Széchenyi 3000 banner leküldése"
        >
          Leküldés ✕
        </button>
        <div className="text-right mt-4">
          <div className="flex items-center justify-end gap-1.5">
            <span className="text-base sm:text-xl font-extrabold tracking-tight text-slate-800">SZÉCHENYI</span>
            <span className="bg-mo-cyan text-white text-xs sm:text-sm font-black px-1.5 py-0.5 rounded-full">3000</span>
          </div>
          <div className="mt-2 flex items-center justify-end gap-2 text-[8px] sm:text-[9px] text-slate-600 font-bold leading-tight">
            <div className="text-right">
              <div>MAGYARORSZÁG</div>
              <div>ORMÁNYA</div>
            </div>
            <div className="h-6 w-px bg-slate-300"></div>
            <div className="bg-mo-blue text-white px-2 py-1 rounded-sm font-extrabold tracking-wider text-[8px] sm:text-[9px]">
              BEFEKTETÉS A JÖVŐBE
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderEnglishEasterEggModal = () => {
    if (!englishModalOpen) return null;
    const isGerman = easterEggLang === 'DE';
    return (
      <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-2.5 sm:p-4 z-[60]">
        <div className="modal-panel bg-white border-2 border-slate-500 border-t-4 border-t-red-700 rounded-[2px] w-full max-w-md max-h-[90dvh] overflow-y-auto">
          <div className="px-4 py-3 bg-red-700 text-white border-b border-red-800 flex justify-between items-center gap-2">
            <div className="flex items-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-wide">
              <i className="fa-solid fa-language"></i>
              <span>{isGerman ? 'FEHLER 404 — KEIN NÉMET AVAILABLE' : 'ERROR 404 — NO ÁNGOL AVAILABLE'}</span>
            </div>
            <button onClick={() => setEnglishModalOpen(false)} className="w-7 h-7 rounded-[2px] border border-white/30 hover:bg-red-800 text-white flex items-center justify-center shrink-0">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
          <div className="p-4 sm:p-5 space-y-3 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
            <p className="font-bold text-slate-900">
              {isGerman ? 'Sehr geehrter Staatsbürger!' : 'Dear Citizen!'}
            </p>
            <p>
              {isGerman ? (
                <>Das deutsche Sprachmodul ist <em>momentan nem üzemel</em>, weil der einzige Kollege mit német nyelvvizsga hat <strong>továbbképzés</strong> (oder sucht az alagsorban bélyegzőpárnát).</>
              ) : (
                <>The English language module is <em>momentan under konstruksön</em>, because the only colleague who speaks ángol is currently on <strong>betegszabadság</strong> (or went to the posta for illetékbélyeg).</>
              )}
            </p>
            <p className="text-xs bg-amber-50 border border-amber-300 border-l-4 border-l-amber-600 p-2.5 rounded-[2px] text-amber-950">
              {isGerman
                ? 'Bitte kommen Sie vissza jövő kedden zwischen 08:15 und 08:20 mit einem magyar tolmács! Danke schön a megértést!'
                : 'Please bring a Hungarian-speaking rokon, or try again next kedd between 08:15 and 08:20! Köszönjük the understanding!'}
            </p>
            <div className="pt-2 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setEnglishModalOpen(false)}
                className="bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-bold text-xs py-2 px-4 rounded-[2px]"
              >
                {isGerman ? 'Rendben, maradok a Magyarnál' : 'Okay, maradok a Magyarnál'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderHiddenFileInput = () => (
    <input
      ref={fileInputRef}
      type="file"
      accept=".json,application/json"
      onChange={handleLoadGameFromFile}
      className="hidden"
    />
  );

  const renderSystemAlertModal = () => {
    if (!systemAlert) return null;
    const isErr = systemAlert.type === 'error';
    const isWarn = systemAlert.type === 'warning';
    const isOk = systemAlert.type === 'success';
    const handleConfirm = () => {
      const cb = systemAlert.onConfirm;
      setSystemAlert(null);
      if (typeof cb === 'function') cb();
    };
    const handleCancel = () => {
      const cb = systemAlert.onCancel;
      setSystemAlert(null);
      if (typeof cb === 'function') cb();
    };
    const handleSecondaryAction = () => {
      const cb = systemAlert.secondaryAction?.onClick;
      setSystemAlert(null);
      if (typeof cb === 'function') cb();
    };
    return (
      <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-2.5 sm:p-4 z-50">
        <div
          data-coverage-warning={systemAlert.dataAttr === 'coverage-warning' ? 'true' : undefined}
          className={`modal-panel bg-white border-2 border-slate-500 border-t-4 ${isErr ? 'border-t-red-700' : isWarn ? 'border-t-amber-600' : isOk ? 'border-t-emerald-700' : 'border-t-mo-blue'} rounded-[2px] w-full max-w-md max-h-[90dvh] flex flex-col overflow-hidden`}
        >
          <div className={`px-3.5 py-2.5 ${isErr ? 'bg-red-50 text-red-800 border-red-200' : isWarn ? 'bg-amber-50 text-amber-950 border-amber-200' : isOk ? 'bg-emerald-50 text-emerald-900 border-emerald-200' : 'bg-[#eef2f6] text-mo-blue-dark border-slate-300'} border-b flex items-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-wide shrink-0`}>
            <i className={`fa-solid ${(isErr || isWarn) ? 'fa-triangle-exclamation' : isOk ? 'fa-circle-check' : 'fa-circle-info'}`}></i>
            <span>{systemAlert.title}</span>
          </div>
          <div className="p-4 sm:p-5 text-xs text-slate-700 leading-relaxed overflow-y-auto">
            {systemAlert.message}
          </div>
          <div className="px-3.5 py-2.5 bg-[#f4f6f8] border-t border-slate-300 flex flex-wrap justify-end gap-2 shrink-0">
            {systemAlert.cancelLabel && (
              <button
                onClick={handleCancel}
                className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-400 font-bold text-xs py-1.5 px-4 rounded-[2px]"
              >
                {systemAlert.cancelLabel}
              </button>
            )}
            {systemAlert.secondaryAction?.label && (
              <button
                onClick={handleSecondaryAction}
                className={systemAlert.secondaryAction.className || 'bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-900 font-bold text-xs py-1.5 px-4 rounded-[2px]'}
              >
                {systemAlert.secondaryAction.label}
              </button>
            )}
            <button
              onClick={handleConfirm}
              className={`${isErr ? 'bg-red-700 hover:bg-red-800 border-red-900' : isWarn ? 'bg-amber-700 hover:bg-amber-800 border-amber-900' : 'bg-mo-blue hover:bg-mo-blue-dark border-mo-blue-dark'} text-white border font-bold text-xs py-1.5 px-5 rounded-[2px]`}
            >
              {systemAlert.confirmLabel || 'Rendben'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderNewsArticleModal = () => {
    if (!selectedNewsArticle) return null;
    const codexItem = PORTAL_NEWS.find(a => a.title && a.title.startsWith('Teljes Hivatalvezetői Kódex')) || PORTAL_NEWS[1];
    const showCodexShortcut = selectedNewsArticle.id === 'beginner_guide' && codexItem;
    const showLoginCta = selectedNewsArticle.ctaAction === 'login' && gameState === 'menu';
    const hasExtraActions = showCodexShortcut || showLoginCta;
    return (
      <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-2.5 sm:p-4 z-[55]">
        <div className={`modal-panel bg-white border-2 border-slate-500 border-t-4 border-t-mo-blue rounded-[2px] w-full ${selectedNewsArticle.sections ? 'max-w-3xl' : 'max-w-2xl'} max-h-[92dvh] flex flex-col overflow-hidden`}>
          <div className={`p-4 sm:p-5 bg-gradient-to-r ${selectedNewsArticle.color} text-white border-b border-black/20 flex justify-between items-start gap-4 shrink-0`}>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-black/30 px-2 py-0.5 rounded-[2px] inline-flex items-center gap-1.5">
                {selectedNewsArticle.icon && <i className={`fa-solid ${selectedNewsArticle.icon}`}></i>}
                <span>{selectedNewsArticle.featuredBadge || selectedNewsArticle.category}</span>
              </span>
              <h3 className="text-base sm:text-lg font-bold mt-2 leading-snug">{selectedNewsArticle.title}</h3>
            </div>
            <button onClick={() => setSelectedNewsArticle(null)} className="w-7 h-7 rounded-[2px] border border-white/30 hover:bg-black/20 flex items-center justify-center text-white shrink-0">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
          <div className="p-4 sm:p-5 overflow-y-auto space-y-3.5 bg-[#f4f6f8] scrollbar-thin">
            <p className="text-xs sm:text-[13.5px] text-slate-800 bg-white border border-slate-300 rounded-[2px] p-3 leading-relaxed">
              {selectedNewsArticle.body}
            </p>

            {selectedNewsArticle.sections && selectedNewsArticle.sections.length >= 6 && (
              <div className="bg-white border border-slate-300 rounded-[2px] p-3">
                <div className="text-[10px] font-bold text-mo-blue uppercase tracking-wider mb-2 pb-1 border-b border-slate-200 flex items-center gap-1.5">
                  <i className="fa-solid fa-list-ul"></i>
                  <span>Tartalomjegyzék ({selectedNewsArticle.sections.length} fejezet)</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedNewsArticle.sections.map((sec, sIdx) => (
                    <button
                      key={sIdx}
                      type="button"
                      onClick={() => document.getElementById(`codex-sec-${sIdx}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                      className="inline-flex items-center gap-1.5 bg-[#f4f6f8] hover:bg-mo-blue hover:text-white text-slate-800 border border-slate-300 rounded-[2px] px-2 py-1 text-[10px] font-bold"
                    >
                      {sec.icon && <i className={`fa-solid ${sec.icon} ${sec.iconColor || 'text-mo-blue'} text-[10px]`}></i>}
                      <span>{sec.heading}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedNewsArticle.sections && (
              <div className="space-y-2.5 pt-0.5">
                {selectedNewsArticle.sections.map((sec, sIdx) => (
                  <div
                    key={sIdx}
                    id={`codex-sec-${sIdx}`}
                    className={`bg-white border border-slate-300 border-l-4 ${sec.borderClass || 'border-l-mo-blue'} rounded-[2px] p-3 sm:p-3.5 scroll-mt-3`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 mb-2 border-b border-slate-200">
                      <div className="flex items-center gap-2 min-w-0">
                        {sec.icon && (
                          <i className={`fa-solid ${sec.icon} ${sec.iconColor || 'text-mo-blue'} text-sm shrink-0`}></i>
                        )}
                        <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 uppercase tracking-wide leading-snug">
                          {sec.heading}
                        </h4>
                      </div>
                      {sec.badge && (
                        <span className="text-[9.5px] font-mono font-bold uppercase tracking-wider bg-[#f4f6f8] text-slate-700 border border-slate-300 px-2 py-0.5 rounded-[2px] shrink-0">
                          {sec.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {sec.text}
                    </p>
                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="space-y-1.5 mt-2.5 pt-2 border-t border-slate-200">
                        {sec.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 text-xs text-slate-700 leading-snug">
                            <i className={`fa-solid ${b.icon || 'fa-angle-right'} ${sec.iconColor || 'text-mo-blue'} text-[11px] mt-0.5 w-3.5 text-center shrink-0`}></i>
                            <div className="min-w-0">
                              <strong className="text-slate-900 mr-1">{b.label}</strong>
                              <span>{b.detail}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                    {sec.tip && (
                      <div className="mt-2.5 bg-amber-50 border border-amber-300 border-l-4 border-l-amber-600 rounded-[2px] px-2.5 py-1.5 text-[11px] text-amber-950 flex items-start gap-2 leading-snug">
                        <i className="fa-solid fa-lightbulb text-amber-700 mt-0.5 shrink-0"></i>
                        <span><strong>Tipp:</strong> {sec.tip}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {selectedNewsArticle.iconGuide && (
              <div className="space-y-3 pt-1">
                <InteractiveKeyboardGuide defaultMode={gameMode} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedNewsArticle.iconGuide.map((g, gIdx) => (
                    <div
                      key={gIdx}
                      className={`bg-white border border-slate-300 rounded-[2px] p-2.5 items-start gap-2.5 ${
                        g.title?.includes('Billentyűparancs') ? 'hidden md:flex' : 'flex'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-[2px] bg-[#f4f6f8] border border-slate-300 flex items-center justify-center shrink-0">
                        <i className={`fa-solid ${g.icon} ${g.color} text-sm`}></i>
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-800">{g.title}</div>
                        <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{g.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className={`pt-3 border-t border-slate-300 flex flex-wrap items-center gap-2 ${hasExtraActions ? 'justify-between' : 'justify-end'}`}>
              {hasExtraActions && (
                <div className="flex flex-wrap items-center gap-2">
                  {showLoginCta && (
                    <button
                      type="button"
                      onClick={() => { setSelectedNewsArticle(null); openKauLogin(); }}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-900 font-bold text-xs py-2 px-4 rounded-[2px] flex items-center gap-1.5"
                    >
                      <i className="fa-solid fa-right-to-bracket"></i>
                      <span>{isKauAuthenticated ? 'JÁTÉKMÓDOK MEGNYITÁSA' : 'JÁTÉK INDÍTÁSA'}</span>
                    </button>
                  )}
                  {showCodexShortcut && (
                    <button
                      type="button"
                      onClick={() => setSelectedNewsArticle(codexItem)}
                      className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs py-2 px-3.5 rounded-[2px] flex items-center gap-1.5"
                    >
                      <i className="fa-solid fa-book-atlas text-mo-blue"></i>
                      <span>Teljes Kódex megnyitása</span>
                    </button>
                  )}
                </div>
              )}
              <button
                type="button"
                onClick={() => setSelectedNewsArticle(null)}
                className="bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-bold text-xs py-2 px-5 rounded-[2px]"
              >
                Bezárás
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Szűrt cikkek a főmenüben (memoizált + nézetre rövidre zárt)
  const filteredNews = useMemo(() => {
    if (gameState !== 'menu') return [];
    const q = portalSearch.trim().toLowerCase();
    return PORTAL_NEWS.filter(item => {
      const matchesCat = selectedPortalCat === 'ALL' || item.category === selectedPortalCat;
      if (!matchesCat) return false;
      return !q || (item._search ? item._search.includes(q) : false);
    });
  }, [gameState, selectedPortalCat, portalSearch]);

  // Szűrt kormányablakok a setup képernyőn (memoizált + nézetre rövidre zárt)
  const filteredOffices = useMemo(() => {
    if (gameState !== 'setup') return [];
    const q = officeSearch.trim().toLowerCase();
    return REAL_OFFICES.filter(o => {
      const matchesRegion = officeRegionFilter === 'ALL' || o.region === officeRegionFilter;
      if (!matchesRegion) return false;
      return !q || (o._search ? o._search.includes(q) : false);
    });
  }, [gameState, officeRegionFilter, officeSearch]);


  const renderActiveView = () => {
    if (gameState === 'menu') {
      return (
        <MenuView
        acknowledgePrivacyCb={acknowledgePrivacyCb}
        careerAutosave={careerAutosave}
        changeDiplomaHolderNameCb={changeDiplomaHolderNameCb}
        completedChallengesCount={completedChallenges.length}
        closeDiplomaModalCb={closeDiplomaModalCb}
        closePrivacyModalCb={closePrivacyModalCb}
        diplomaModalOpen={diplomaModalOpen}
        downloadDiplomaPdfCb={downloadDiplomaPdfCb}
        downloadDiplomaPngCb={downloadDiplomaPngCb}
        filteredNews={filteredNews}
        handleClearCareerAutosave={handleClearCareerAutosave}
        handleKauLogout={handleKauLogout}
        handleModeSelect={handleModeSelect}
        handleResumeCareerAutosave={handleResumeCareerAutosave}
        isKauAuthenticated={isKauAuthenticated}
        lastAuthMethod={lastAuthMethod}
        loginModalOpen={loginModalOpen}
        managerDiploma={managerDiploma}
        openAchievementsFromDiplomaCb={openAchievementsFromDiplomaCb}
        openImpresszumModal={openImpresszumModal}
        openKauLogin={openKauLogin}
        openLanguageEasterEgg={openLanguageEasterEgg}
        openOfficeProfile={openOfficeProfile}
        playerName={playerName}
        onSavePlayerName={updatePlayerName}
        portalSearch={portalSearch}
        privacyModalOpen={privacyModalOpen}
        renderCareerFinaleModal={renderCareerFinaleModal}
        renderEnglishEasterEggModal={renderEnglishEasterEggModal}
        renderHiddenFileInput={renderHiddenFileInput}
        renderLeftIconStrip={renderLeftIconStrip}
        renderMobileMenuButton={renderMobileMenuButton}
        renderMobileMenuModal={renderMobileMenuModal}
        renderNewsArticleModal={renderNewsArticleModal}
        renderSystemAlertModal={renderSystemAlertModal}
        renderSzechenyiBadge={renderSzechenyiBadge}
        selectedPortalCat={selectedPortalCat}
        setLoginModalOpen={setLoginModalOpen}
        setPortalSearch={setPortalSearch}
        setPrivacyModalOpen={setPrivacyModalOpen}
        setSelectedNewsArticle={setSelectedNewsArticle}
        setSelectedPortalCat={setSelectedPortalCat}
        setSystemAlert={setSystemAlert}
        setupConfig={setupConfig}
        simState={simState}
        storyProgress={storyProgress}
        onOpenStoryHub={handleOpenStoryHub}
        triggerFileLoadDialog={triggerFileLoadDialog}
        unlockedAchievements={unlockedAchievements}
      />
    );
  }

  if (gameState === 'storyHub') {
    return (
      <StoryHubView
        acknowledgePrivacyCb={acknowledgePrivacyCb}
        careerAutosave={careerAutosave}
        changeDiplomaHolderNameCb={changeDiplomaHolderNameCb}
        closeDiplomaModalCb={closeDiplomaModalCb}
        closePrivacyModalCb={closePrivacyModalCb}
        completedChallengesCount={completedChallenges.length}
        diplomaModalOpen={diplomaModalOpen}
        downloadDiplomaPdfCb={downloadDiplomaPdfCb}
        downloadDiplomaPngCb={downloadDiplomaPngCb}
        managerDiploma={managerDiploma}
        onExitToMenu={() => setGameState('menu')}
        onLaunchChapter={handleLaunchStoryChapter}
        onOpenStoryIntro={handleOpenStoryIntro}
        onResetStoryProgress={handleResetStoryProgress}
        onResumeStoryCareer={handleResumeCareerAutosave}
        onViewTransition={(chapterId) => openStoryChapterTransition(chapterId)}
        openAchievementsFromDiplomaCb={openAchievementsFromDiplomaCb}
        privacyModalOpen={privacyModalOpen}
        renderCareerFinaleModal={renderCareerFinaleModal}
        renderEnglishEasterEggModal={renderEnglishEasterEggModal}
        renderHiddenFileInput={renderHiddenFileInput}
        renderLeftIconStrip={renderLeftIconStrip}
        renderMobileMenuButton={renderMobileMenuButton}
        renderMobileMenuModal={renderMobileMenuModal}
        renderNewsArticleModal={renderNewsArticleModal}
        renderSystemAlertModal={renderSystemAlertModal}
        renderSzechenyiBadge={renderSzechenyiBadge}
        storyProgress={storyProgress}
        unlockedAchievements={unlockedAchievements}
      />
    );
  }

  if (gameState === 'kauLogin') {
    return (
      <>
        {renderHiddenFileInput()}
        <KauDapLoginView
          onCancel={cancelKauLoginCb}
          onAuthComplete={completeKauLoginCb}
          onShowInfo={showKauInfoCb}
          onOpenPrivacy={openPrivacyModalCb}
          onScanSuccessSound={playScanSoundCb}
        />
        <PrivacyCookieModal
          isOpen={privacyModalOpen}
          onClose={closePrivacyModalCb}
          privacyReadUnlocked={unlockedAchievements.includes('privacy_reader')}
          onMarkRead={acknowledgePrivacyCb}
        />
        {renderSystemAlertModal()}
      </>
    );
  }

  if (gameState === 'setup') {
    return (
      <SetupView
        acknowledgePrivacyCb={acknowledgePrivacyCb}
        changeDiplomaHolderNameCb={changeDiplomaHolderNameCb}
        citizenSetupConfig={citizenSetupConfig}
        closeDiplomaModalCb={closeDiplomaModalCb}
        closePrivacyModalCb={closePrivacyModalCb}
        closeTutorialBriefingCb={closeTutorialBriefingCb}
        diplomaModalOpen={diplomaModalOpen}
        downloadDiplomaPdfCb={downloadDiplomaPdfCb}
        downloadDiplomaPngCb={downloadDiplomaPngCb}
        filteredOffices={filteredOffices}
        gameMode={gameMode}
        handleCloseHourChange={handleCloseHourChange}
        handleOpenHourChange={handleOpenHourChange}
        managerDiploma={managerDiploma}
        officeRegionFilter={officeRegionFilter}
        officeSearch={officeSearch}
        openAchievementsFromDiplomaCb={openAchievementsFromDiplomaCb}
        openTutorialBriefingCb={openTutorialBriefingCb}
        privacyModalOpen={privacyModalOpen}
        renderCareerFinaleModal={renderCareerFinaleModal}
        renderEnglishEasterEggModal={renderEnglishEasterEggModal}
        renderHiddenFileInput={renderHiddenFileInput}
        renderLeftIconStrip={renderLeftIconStrip}
        renderMobileMenuButton={renderMobileMenuButton}
        renderMobileMenuModal={renderMobileMenuModal}
        renderNewsArticleModal={renderNewsArticleModal}
        renderSystemAlertModal={renderSystemAlertModal}
        renderSzechenyiBadge={renderSzechenyiBadge}
        scrollToTutorialAnchor={scrollToTutorialAnchor}
        selectOfficeCb={selectOfficeCb}
        selectedChallengeId={selectedChallengeId}
        setCitizenSetupConfig={setCitizenSetupConfig}
        setGameState={setGameState}
        setOfficeRegionFilter={setOfficeRegionFilter}
        setOfficeSearch={setOfficeSearch}
        setSelectedChallengeId={setSelectedChallengeId}
        setTutorialCollapsed={setTutorialCollapsed}
        setupConfig={setupConfig}
        completedChallenges={completedChallenges}
        startGame={startGame}
        storyProgress={storyProgress}
        storySessionActive={storySessionActive}
        activeStoryChapter={activeStoryChapterId ? (STORY_CHAPTER_BY_ID[activeStoryChapterId] || null) : null}
        homeOfficeName={storyProgress?.homeOfficeName || ''}
        completedStoryChapters={storyProgress?.completedChapters || []}
        onReturnToStoryHub={handleReturnToStoryHub}
        tutorialBriefingOpen={tutorialBriefingOpen}
        tutorialCollapsed={tutorialCollapsed}
        tutorialStep={tutorialStep}
        unlockedAchievements={unlockedAchievements}
      />
    );
  }

  if (gameState === 'endOfDay') {
    return (
      <EndOfDayView
        acknowledgePrivacyCb={acknowledgePrivacyCb}
        addNotificationCb={addNotificationCb}
        buyAutoCoffeeMachine={buyAutoCoffeeMachine}
        buyNewDesk={buyNewDesk}
        changeDiplomaHolderNameCb={changeDiplomaHolderNameCb}
        closeDiplomaModalCb={closeDiplomaModalCb}
        closePrivacyModalCb={closePrivacyModalCb}
        closeStoryCardModalCb={closeStoryCardModalCb}
        closeTutorialBriefingCb={closeTutorialBriefingCb}
        confirmExitToMenu={confirmExitToMenu}
        developSpecialModule={developSpecialModule}
        diplomaModalOpen={diplomaModalOpen}
        downloadDiplomaPdfCb={downloadDiplomaPdfCb}
        downloadDiplomaPngCb={downloadDiplomaPngCb}
        downloadStoryPngCb={downloadStoryPngCb}
        eodNoticesCollapsed={eodNoticesCollapsed}
        exitModalOpen={exitModalOpen}
        fireClerk={fireClerk}
        fireGuard={fireGuard}
        fireItAdmin={fireItAdmin}
        gameMode={gameMode}
        getDeskRepairCost={getDeskRepairCost}
        getPendingEndOfDayCosts={getPendingEndOfDayCosts}
        getTotalRepairAllCost={getTotalRepairAllCost}
        handleCloseHourChange={handleCloseHourChange}
        handleNextDay={handleNextDay}
        handleOpenHourChange={handleOpenHourChange}
        handleSaveGameToFile={handleSaveGameToFile}
        handleStartCareerFromTutorial={handleStartCareerFromTutorial}
        hireClerk={hireClerk}
        hireGuard={hireGuard}
        hireItAdmin={hireItAdmin}
        managerDiploma={managerDiploma}
        openAchievementsFromDiplomaCb={openAchievementsFromDiplomaCb}
        openCareerFinaleModal={openCareerFinaleModal}
        openDiplomaModal={openDiplomaModal}
        openOfficeProfile={openOfficeProfile}
        openOfficeStoryCard={openOfficeStoryCard}
        openTutorialBriefingCb={openTutorialBriefingCb}
        privacyModalOpen={privacyModalOpen}
        renderCareerFinaleModal={renderCareerFinaleModal}
        renderEnglishEasterEggModal={renderEnglishEasterEggModal}
        renderHiddenFileInput={renderHiddenFileInput}
        renderLeftIconStrip={renderLeftIconStrip}
        renderMobileMenuButton={renderMobileMenuButton}
        renderMobileMenuModal={renderMobileMenuModal}
        renderNewsArticleModal={renderNewsArticleModal}
        renderSystemAlertModal={renderSystemAlertModal}
        renderSzechenyiBadge={renderSzechenyiBadge}
        repairAllDesks={repairAllDesks}
        repairDesk={repairDesk}
        scrollToTutorialAnchor={scrollToTutorialAnchor}
        setEodNoticesCollapsed={setEodNoticesCollapsed}
        setExitModalOpen={setExitModalOpen}
        setGameMenuOpen={setGameMenuOpen}
        setInGameGuideOpen={setInGameGuideOpen}
        setTutorialCollapsed={setTutorialCollapsed}
        setupConfig={setupConfig}
        simState={simState}
        speed={speed}
        storyCardModalData={storyCardModalData}
        storySessionActive={storySessionActive}
        activeStoryChapter={activeStoryChapterId ? (STORY_CHAPTER_BY_ID[activeStoryChapterId] || null) : null}
        completedStoryChapters={storyProgress?.completedChapters || []}
        homeOfficeName={storyProgress?.homeOfficeName || ''}
        onOpenOfficeMenu={() => setMobileGreyMenuOpen(true)}
        onStoryContinueFromTutorial={handleStoryContinueFromTutorial}
        onReturnToStoryHub={handleReturnToStoryHub}
        trainClerkSpecial={trainClerkSpecial}
        triggerFileLoadDialog={triggerFileLoadDialog}
        tutorialBriefingOpen={tutorialBriefingOpen}
        tutorialCollapsed={tutorialCollapsed}
        tutorialReminderFocusNonce={tutorialReminderFocusNonce}
        tutorialStep={tutorialStep}
        buyWaitingRoomUpgrade={buyWaitingRoomUpgrade}
        completedChallenges={completedChallenges}
        handleStartChallengesFromMode={handleStartChallengesFromMode}
        restartChallengeCb={startGame}
        unlockCategory={unlockCategory}
        unlockedAchievements={unlockedAchievements}
        updateShift={updateShift}
        upgradeDeskLevel={upgradeDeskLevel}
        handleSelectOfficePolicy={handleSelectOfficePolicy}
        handleResolveStaffEvent={handleResolveStaffEvent}
        handleStartMoraleEvent={handleStartMoraleEvent}
        moraleMinigamesPlayed={moraleMinigamesPlayed}
        openWeeklyEvalModal={openWeeklyEvalModal}
        careerRecords={careerRecords}
      />
    );
  }

  if (gameState === 'clerkEnd') {
    return (
      <ClerkEndView
        acknowledgePrivacyCb={acknowledgePrivacyCb}
        changeDiplomaHolderNameCb={changeDiplomaHolderNameCb}
        closeDiplomaModalCb={closeDiplomaModalCb}
        closePrivacyModalCb={closePrivacyModalCb}
        confirmExitToMenu={confirmExitToMenu}
        diplomaModalOpen={diplomaModalOpen}
        downloadDiplomaPdfCb={downloadDiplomaPdfCb}
        downloadDiplomaPngCb={downloadDiplomaPngCb}
        managerDiploma={managerDiploma}
        onOpenProfile={() => openOfficeProfile('career')}
        onOpenStoryTransition={() => openStoryChapterTransition('chapter_1')}
        onOpenOfficeMenu={() => setMobileGreyMenuOpen(true)}
        activeStoryChapter={activeStoryChapterId ? (STORY_CHAPTER_BY_ID[activeStoryChapterId] || null) : null}
        completedStoryChapters={storyProgress?.completedChapters || []}
        homeOfficeName={storyProgress?.homeOfficeName || ''}
        storySessionActive={storySessionActive}
        storyClerkChapterCompleted={(storyProgress?.completedChapters || []).includes('chapter_1')}
        onStartCareer={() => launchModeSetup('normal')}
        onStartChallenges={handleStartChallengesFromMode}
        openAchievementsFromDiplomaCb={openAchievementsFromDiplomaCb}
        privacyModalOpen={privacyModalOpen}
        renderCareerFinaleModal={renderCareerFinaleModal}
        renderEnglishEasterEggModal={renderEnglishEasterEggModal}
        renderHiddenFileInput={renderHiddenFileInput}
        renderLeftIconStrip={renderLeftIconStrip}
        renderMobileMenuButton={renderMobileMenuButton}
        renderMobileMenuModal={renderMobileMenuModal}
        renderNewsArticleModal={renderNewsArticleModal}
        renderSystemAlertModal={renderSystemAlertModal}
        renderSzechenyiBadge={renderSzechenyiBadge}
        setupConfig={setupConfig}
        simState={simState}
        startGame={startGame}
        unlockedAchievements={unlockedAchievements}
      />
    );
  }

  return (
    <PlayingView
      a11yMode={a11yMode}
      acknowledgePrivacyCb={acknowledgePrivacyCb}
      activeBooking={activeBooking}
      activeCitizenChain={activeCitizenChain}
      activeTab={activeTab}
      addNotificationCb={addNotificationCb}
      audioEnabled={audioEnabled}
      buyAutoCoffeeMachine={buyAutoCoffeeMachine}
      buyNewDesk={buyNewDesk}
      buyWaitingRoomUpgrade={buyWaitingRoomUpgrade}
      changeDiplomaHolderNameCb={changeDiplomaHolderNameCb}
      citizenPassport={citizenPassport}
      citizenWaitEvent={citizenWaitEvent}
      clerkActionLock={clerkActionLock}
      closeDiplomaModalCb={closeDiplomaModalCb}
      closeKioskModalCb={closeKioskModalCb}
      closePrivacyModalCb={closePrivacyModalCb}
      closeRatingTerminalCb={closeRatingTerminalCb}
      closeStoryCardModalCb={closeStoryCardModalCb}
      closeTutorialBriefingCb={closeTutorialBriefingCb}
      confirmExitToMenu={confirmExitToMenu}
      confirmExitToMenuCb={confirmExitToMenuCb}
      continueChainCb={continueChainCb}
      customerActiveDesksCount={customerActiveDesksCount}
      dailyEventBannerDismissed={dailyEventBannerDismissed}
      diplomaModalOpen={diplomaModalOpen}
      dismissInterruptionCb={dismissInterruptionCb}
      downloadDiplomaPdfCb={downloadDiplomaPdfCb}
      downloadDiplomaPngCb={downloadDiplomaPngCb}
      downloadStoryPngCb={downloadStoryPngCb}
      drawTicketCb={drawTicketCb}
      englishModalOpen={englishModalOpen}
      exitModalOpen={exitModalOpen}
      fireClerkCb={fireClerkCb}
      fireGuard={fireGuard}
      gameMenuOpen={gameMenuOpen}
      gameMode={gameMode}
      getTotalRepairAllCost={getTotalRepairAllCost}
      handleCancelTicket={handleCancelTicket}
      handleClerkAction={handleClerkAction}
      handleClerkCallNext={handleClerkCallNext}
      handleClerkDrinkCoffee={handleClerkDrinkCoffee}
      handleClerkFinishShiftEarly={handleClerkFinishShiftEarly}
      handleCoffeeBoost={handleCoffeeBoost}
      handleManualServerReboot={handleManualServerReboot}
      handleOpenGameMenu={handleOpenGameMenu}
      handleResolveCitizenEvent={handleResolveCitizenEvent}
      handleSandboxWaveSelect={handleSandboxWaveSelect}
      handleSaveGameToFile={handleSaveGameToFile}
      handleSetSpeed={handleSetSpeed}
      hireClerkCb={hireClerkCb}
      hireGuard={hireGuard}
      hireSubstituteCb={hireSubstituteCb}
      inGameGuideOpen={inGameGuideOpen}
      initAudio={initAudio}
      kioskInitialView={kioskInitialView}
      managerDiploma={managerDiploma}
      mobileControlsOpen={mobileControlsOpen}
      myActiveTicket={myActiveTicket}
      notifications={notifications}
      openAchievementsFromDiplomaCb={openAchievementsFromDiplomaCb}
      openCitizenStoryCardCb={openCitizenStoryCardCb}
      openDiplomaModal={openDiplomaModal}
      openKiosk={openKiosk}
      openLanguageEasterEggCb={openLanguageEasterEggCb}
      openNextTicketFromRatingCb={openNextTicketFromRatingCb}
      openPassportFromRatingCb={openPassportFromRatingCb}
      openTutorialBriefingCb={openTutorialBriefingCb}
      playUiClickSoundCb={playUiClickSoundCb}
      privacyModalOpen={privacyModalOpen}
      ratingTerminalData={ratingTerminalData}
      redeemEAppointmentCb={redeemEAppointmentCb}
      renderCareerFinaleModal={renderCareerFinaleModal}
      renderEnglishEasterEggModal={renderEnglishEasterEggModal}
      renderHiddenFileInput={renderHiddenFileInput}
      renderLeftIconStrip={renderLeftIconStrip}
      renderNewsArticleModal={renderNewsArticleModal}
      renderSystemAlertModal={renderSystemAlertModal}
      renderSzechenyiBadge={renderSzechenyiBadge}
      repairAllDesks={repairAllDesks}
      repairDeskCb={repairDeskCb}
      resolveMissingDocCb={resolveMissingDocCb}
      sandboxSpawnMultiplier={sandboxSpawnMultiplier}
      sandboxWaveOverride={sandboxWaveOverride}
      setA11yMode={setA11yMode}
      setActiveTab={setActiveTab}
      setAudioEnabled={setAudioEnabled}
      setDailyEventBannerDismissed={setDailyEventBannerDismissed}
      setExitModalOpen={setExitModalOpen}
      setGameMenuOpen={setGameMenuOpen}
      setInGameGuideOpen={setInGameGuideOpen}
      setMobileControlsOpen={setMobileControlsOpen}
      setMyActiveTicket={setMyActiveTicket}
      setPrivacyModalOpen={setPrivacyModalOpen}
      setSandboxSpawnMultiplier={setSandboxSpawnMultiplier}
      setSelectedNewsArticle={setSelectedNewsArticle}
      setSfxEnabled={setSfxEnabled}
      setSpeed={setSpeed}
      setSystemAlert={setSystemAlert}
      setSzechenyiDismissed={setSzechenyiDismissed}
      setTutorialCollapsed={setTutorialCollapsed}
      setupConfig={setupConfig}
      sfxEnabled={sfxEnabled}
      toggleSfxEnabled={toggleSfxEnabled}
      simState={simState}
      speed={speed}
      startChainCb={startChainCb}
      storyCardModalData={storyCardModalData}
      submitOfficeRatingCb={submitOfficeRatingCb}
      switchMobileTicketTabCb={switchMobileTicketTabCb}
      systemAlert={systemAlert}
      szechenyiDismissed={szechenyiDismissed}
      ticketModalOpen={ticketModalOpen}
      toggleA11yModeCb={toggleA11yModeCb}
      trainClerkSpecialCb={trainClerkSpecialCb}
      triggerFileLoadDialog={triggerFileLoadDialog}
      triggerSandboxBurst={triggerSandboxBurst}
      triggerSandboxSpecial={triggerSandboxSpecial}
      tutorialBriefingOpen={tutorialBriefingOpen}
      tutorialCollapsed={tutorialCollapsed}
      tutorialStep={tutorialStep}
      unlockAllWaitingRoomSandbox={unlockAllWaitingRoomSandbox}
      unlockedAchievements={unlockedAchievements}
      pmLivePrompt={pmLivePrompt}
      pmLiveGameOver={pmLiveGameOver}
      onSelectPmLiveOption={handleSelectPmLiveOption}
      onContinuePmLivePrompt={handleContinuePmLivePrompt}
      onPmLiveRetry={handlePmLiveRetry}
      onPmLiveBack={handlePmLiveBack}
      openOfficeProfile={openOfficeProfile}
      deskFeedbackMap={deskFeedbackMap}
      musicVolume={musicVolume}
      sfxVolume={sfxVolume}
      onChangeMusicVolume={handleMusicVolumeChange}
      onChangeSfxVolume={handleSfxVolumeChange}
      onStartClerkFromCitizen={handleStartClerkFromCitizen}
      onStartCareerFromCitizen={handleStartCareerFromCitizen}
      showPrologueJobOffer={storySessionActive && gameMode === 'customer' && Boolean(ratingTerminalData)}
      onOpenPrologueTransition={openPrologueTransitionFromRatingCb}
      storySessionActive={storySessionActive}
      activeStoryChapter={activeStoryChapterId ? (STORY_CHAPTER_BY_ID[activeStoryChapterId] || null) : null}
      completedStoryChapters={storyProgress?.completedChapters || []}
      homeOfficeName={storyProgress?.homeOfficeName || ''}
      onReturnToStoryHub={handleReturnToStoryHub}
      loadingSecretUnlocked={effectiveLoadingSecretUnlocked}
      loadingScreensDisabled={loadingScreensDisabled}
      onToggleLoadingScreensDisabled={toggleLoadingScreensDisabled}
      careerRecords={careerRecords}
    />
    );
  };

  return (
    <>
      {renderActiveView()}
      <AchievementUnlockToast
        item={achievementToastQueue[0] || null}
        queueCount={achievementToastQueue.length}
        onDismiss={dismissAchievementToast}
        onOpenAchievements={openAchievementsFromToast}
      />
      <OfficeProfileModal
        isOpen={officeProfileOpen}
        initialTab={officeProfileTab}
        onClose={closeOfficeProfile}
        unlockedAchievements={unlockedAchievements}
        managerDiploma={managerDiploma}
        careerDiploma={careerDiploma}
        citizenPassport={citizenPassport}
        clerkRecord={clerkRecord}
        careerRecords={careerRecords}
        careerAutosave={careerAutosave}
        completedChallenges={completedChallenges}
        storyProgress={storyProgress}
        liveSimState={simState}
        liveGameMode={gameMode}
        liveOffice={setupConfig.selectedOffice}
        playerName={playerName}
        onChangePlayerName={updatePlayerName}
        onOpenTutorialDiploma={openDiplomaModal}
        onOpenCareerDiploma={() => openCareerFinaleModal('diploma')}
        onOpenStoryIntro={handleOpenStoryIntro}
        onResetStoryProgress={handleResetStoryProgress}
        onChangePassportHolderName={changePassportHolderNameCb}
        onExportPassportJson={handleExportFullProfileJsonCb}
        onTriggerPassportImport={triggerFileLoadDialogCb}
      />
      <DilemmaModal
        dilemma={activeDilemmaModal}
        day={simState.day}
        onChoose={handleResolveDilemmaChoice}
      />
      <StaffEventModal
        staffEvent={activeStaffEventModal}
        money={simState.money}
        gameMode={gameMode}
        onChoose={handleResolveStaffEvent}
      />
      {activeMoraleEvent && (
        <MoraleEventModal
          eventType={activeMoraleEvent.type}
          playedCount={moraleMinigamesPlayed}
          onComplete={handleCompleteMoraleEvent}
          onCancel={handleCancelMoraleEvent}
        />
      )}
      <DailyBonusTaskModal
        task={bonusTaskOfferModal?.task || null}
        day={bonusTaskOfferModal?.day || simState.day}
        dailyEvent={bonusTaskOfferModal?.dailyEvent || null}
        onAccept={() => handleRespondBonusTask(true)}
        onDecline={() => handleRespondBonusTask(false)}
      />
      <WeeklyEvaluationModal
        evaluation={weeklyEvalModal}
        careerRecords={careerRecords}
        officeName={setupConfig.selectedOffice?.name}
        onClose={() => setWeeklyEvalModal(null)}
      />
      <TutorialInactivityOverlay
        isOpen={tutorialInactivityReminderOpen}
        step={gameMode === 'tutorial' ? TUTORIAL_STEPS[tutorialStep] : null}
        speed={speed}
        serverOffline={simState.serverStatus === 'offline'}
        onDismiss={() => setTutorialInactivityReminderOpen(false)}
        onOpenBriefing={openTutorialBriefingCb}
      />
      {modeLoading && (
        <ModeLoadingScreen
          session={modeLoading}
          onComplete={handleModeLoadingComplete}
          loadingSecretUnlocked={effectiveLoadingSecretUnlocked}
          loadingScreensDisabled={loadingScreensDisabled}
          onUnlockLoadingSecret={handleUnlockLoadingSecret}
          onToggleLoadingScreensDisabled={toggleLoadingScreensDisabled}
          onPlayMinigameSfx={handleLoadingMinigameSfx}
        />
      )}
      {dayTransition && (
        <div
          role="dialog"
          aria-modal="true"
          data-day-transition={dayTransition.type}
          onClick={dismissDayTransitionCb}
          className="fixed inset-0 z-[70] bg-slate-900/70 flex items-center justify-center p-4 cursor-pointer animate-fade-in"
        >
          <div className={`w-full max-w-md bg-white border border-slate-400 border-t-4 ${dayTransition.type === 'closing' ? 'border-t-amber-600' : 'border-t-mo-blue'} rounded-[2px] shadow-2xl overflow-hidden text-slate-800`}>
            <div className={`px-4 py-2.5 flex items-center justify-between border-b ${dayTransition.type === 'closing' ? 'bg-amber-50 border-amber-200 text-amber-950' : 'bg-[#eef2f6] border-slate-300 text-mo-blue-dark'}`}>
              <span className="text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5">
                <i className={`fa-solid ${dayTransition.type === 'closing' ? 'fa-bell text-amber-600' : 'fa-door-open text-mo-blue'}`}></i>
                <span>{dayTransition.type === 'closing' ? 'Munkanap vége' : 'Ügyfélfogadás megnyitása'}</span>
              </span>
              <span className="font-mono text-[11px] font-bold">
                {dayTransition.type === 'closing'
                  ? `${dayTransition.closeHour || 16}:00`
                  : `${dayTransition.openHour || 8}:00–${dayTransition.closeHour || 16}:00`}
              </span>
            </div>
            <div className="p-5 text-center space-y-2.5">
              <div className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                {dayTransition.type === 'closing'
                  ? `Záróra! (${dayTransition.day}. nap)`
                  : `${dayTransition.day}. munkanap`}
              </div>
              <div className="text-xs font-bold text-slate-600 truncate">
                {dayTransition.officeName}
              </div>
              {dayTransition.type === 'closing' ? (
                <div className="pt-1 flex items-center justify-center gap-4 text-xs font-mono">
                  <span className="px-2.5 py-1 bg-slate-100 border border-slate-300 rounded-[2px]">
                    Ügyek: <strong className="text-mo-blue-dark">{dayTransition.served ?? 0} db</strong>
                  </span>
                  <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-300 rounded-[2px] text-emerald-900">
                    Bevétel: <strong>+{(dayTransition.income ?? 0).toLocaleString()} Ft</strong>
                  </span>
                </div>
              ) : (
                <div data-day-transition-event="true" className="bg-slate-50 border border-slate-200 rounded-[2px] px-3.5 py-2.5 text-xs text-slate-700 w-full space-y-1">
                  <div className="inline-flex items-center justify-center gap-2 font-extrabold text-slate-900 leading-snug">
                    <i className={`fa-solid ${dayTransition.eventIcon || 'fa-calendar-day'} text-mo-blue shrink-0`}></i>
                    <span>{dayTransition.eventTitle}</span>
                  </div>
                  {dayTransition.eventDesc && (
                    <p data-day-transition-event-desc="true" className="text-[11.5px] text-slate-600 leading-relaxed font-normal">
                      {dayTransition.eventDesc}
                    </p>
                  )}
                </div>
              )}
              {dayTransition.subtitle && (
                <p className="text-[11px] text-slate-500 leading-snug">{dayTransition.subtitle}</p>
              )}
              <div className="pt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {dayTransition.type === 'closing'
                  ? 'Kattintson vagy nyomjon meg egy gombot az azonnali folytatáshoz'
                  : 'Kattintson vagy nyomjon meg bármilyen gombot a kezdéshez'}
              </div>
            </div>
            {dayTransition.type === 'closing' && (
              <div className="h-1 bg-amber-100 overflow-hidden" aria-hidden="true">
                <div
                  key={`${dayTransition.day}-closing-bar`}
                  className="h-full bg-amber-600 closing-countdown-bar"
                  style={{ animationDuration: `${dayTransition.durationMs || 4500}ms` }}
                ></div>
              </div>
            )}
          </div>
        </div>
      )}
      <StoryTransitionModal
        chapterId={storyTransitionChapterId}
        homeOfficeName={storyProgress?.homeOfficeName || ''}
        nextChallenge={
          lastCompletedChallengeRef.current?.nextChallenge ||
          CHALLENGE_SCENARIOS.find((c) => !completedChallenges.includes(c.id)) ||
          null
        }
        onClose={() => setStoryTransitionChapterId(null)}
        onStartNextChapter={(mode) => {
          setStoryTransitionChapterId(null);
          const nextCh = STORY_CHAPTER_BY_MODE[mode];
          if (nextCh) handleLaunchStoryChapter(nextCh.id);
        }}
        onReplayCutscene={(chId) => {
          openStoryChapterTransition(chId);
        }}
        onOpenDiploma={() => {
          setStoryTransitionChapterId(null);
          openDiplomaModal();
        }}
        onOpenNextChallenge={(challengeId) => {
          setStoryTransitionChapterId(null);
          setStorySessionActive(true);
          setActiveStoryChapterId('chapter_4');
          launchModeSetup('challenge', challengeId);
        }}
        onReturnToStoryHub={() => {
          setStoryTransitionChapterId(null);
          handleReturnToStoryHub();
        }}
        onExitToMenu={() => {
          setStoryTransitionChapterId(null);
          handleReturnToStoryHub();
        }}
      />
      <StoryIntroModal
        isOpen={Boolean(storyIntroModal)}
        variant={storyIntroModal?.variant || 'opening'}
        playerName={playerName}
        officeName={storyProgress?.homeOfficeName || setupConfig.selectedOffice?.name || ''}
        autoAdvanceOnEnd={Boolean(storyIntroModal?.autoAdvanceOnEnd)}
        recommendedChapterTitle={
          getRecommendedChapter(storyProgress?.completedChapters || []).shortTitle
        }
        onClose={handleStoryIntroAdvance}
        onFinish={handleStoryIntroAdvance}
        onAdvance={handleStoryIntroAdvance}
        onStartRecommended={() => {
          const current = storyIntroModal;
          if (current?.nextTransitionChapterId || current?.launchAfterChapterId) {
            handleStoryIntroAdvance();
            return;
          }
          setStoryIntroModal(null);
          const rec = getRecommendedChapter(storyProgress?.completedChapters || []);
          if (rec) {
            handleLaunchStoryChapter(rec.id);
          }
        }}
        initAudio={initAudio}
        audioCtxRef={audioCtxRef}
        sfxVolume={sfxVolume}
      />
    </>
  );
}

export default App;
