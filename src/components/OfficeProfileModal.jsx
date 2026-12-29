import { memo, useEffect, useRef, useState } from 'react';
import { AltCoatOfArmsIcon } from './BrandIcons';
import { CATEGORIES, SPECIAL_CASES } from '../data/categories';
import { CHALLENGE_SCENARIOS } from '../data/challenges';
import { CITIZEN_STAMP_META, CITIZEN_TROPHIES, TOTAL_CITIZEN_STAMPS } from '../data/citizenMode';
import { ACHIEVEMENTS, WAITING_ROOM_UPGRADES } from '../data/gameplay';
import { CAREER_FINALE_CONFIG } from '../data/offices';
import { STORY_CHAPTERS } from '../data/storyCampaign';
import { CLERK_RANK_ORDER } from '../engine/storage';

const PROFILE_TABS = [
  { id: 'overview', label: 'Áttekintés', icon: 'fa-landmark' },
  { id: 'achievements', label: 'Kitüntetések', icon: 'fa-trophy' },
  { id: 'passport', label: 'Útlevél', fullLabel: 'Állampolgári Útlevél', icon: 'fa-passport' },
  { id: 'career', label: 'Karrier', fullLabel: 'Oklevelek & Karrier', icon: 'fa-scroll' }
];

export const OfficeProfileModal = memo(({
  isOpen,
  initialTab = 'overview',
  onClose,
  unlockedAchievements = [],
  managerDiploma = null,
  careerDiploma = null,
  citizenPassport = null,
  clerkRecord = null,
  careerRecords = null,
  careerAutosave = null,
  completedChallenges = [],
  storyProgress = null,
  liveSimState = null,
  liveGameMode = null,
  liveOffice = null,
  playerName = '',
  onChangePlayerName,
  onOpenTutorialDiploma,
  onOpenCareerDiploma,
  onOpenStoryIntro,
  onResetStoryProgress,
  onChangePassportHolderName,
  onExportPassportJson,
  onTriggerPassportImport
}) => {
  const effectiveName = playerName || citizenPassport?.holderName || '';
  const [activeTab, setActiveTab] = useState(initialTab || 'overview');
  const [confirmResetStory, setConfirmResetStory] = useState(false);
  const [nameDraft, setNameDraft] = useState(effectiveName);
  const nameDraftRef = useRef(effectiveName);
  const dirtyNameRef = useRef(false);
  const nameTimerRef = useRef(null);
  const onChangeRef = useRef(onChangePlayerName || onChangePassportHolderName);
  onChangeRef.current = onChangePlayerName || onChangePassportHolderName;

  const flushNameSave = () => {
    if (nameTimerRef.current) {
      clearTimeout(nameTimerRef.current);
      nameTimerRef.current = null;
    }
    if (dirtyNameRef.current) {
      dirtyNameRef.current = false;
      onChangeRef.current?.(nameDraftRef.current);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab || 'overview');
      if (!dirtyNameRef.current) {
        const incoming = playerName || citizenPassport?.holderName || '';
        nameDraftRef.current = incoming;
        setNameDraft(incoming);
      }
    } else {
      flushNameSave();
    }
  }, [isOpen, initialTab, playerName, citizenPassport?.holderName]);

  useEffect(() => {
    return () => flushNameSave();
  }, []);

  if (!isOpen) return null;

  const handleClose = () => {
    setConfirmResetStory(false);
    flushNameSave();
    onClose();
  };

  const hasTutorialDiploma = unlockedAchievements.includes('tutorial_graduate') || Boolean(managerDiploma);
  const hasCareerDiploma = unlockedAchievements.includes('career_finale') || Boolean(careerDiploma);
  const stamps = citizenPassport?.stamps || {};
  const trophies = citizenPassport?.trophies || [];
  const stampCount = Object.keys(stamps).length;
  const trophyCount = trophies.length;
  const achCount = unlockedAchievements.length;
  const achPct = Math.round((achCount / Math.max(1, ACHIEVEMENTS.length)) * 100);
  const bestClerkRankIdx = clerkRecord?.bestRankTitle ? CLERK_RANK_ORDER.indexOf(clerkRecord.bestRankTitle) : -1;

  // Prefer live career state when currently inside career mode; fall back to autosave
  const careerSource = liveGameMode === 'normal' && liveSimState
    ? {
        officeName: liveOffice?.name || 'Aktív Kormányablak',
        day: liveSimState.day || 1,
        money: liveSimState.money || 0,
        reputation: liveSimState.reputation ?? 76,
        unlockedCats: (liveSimState.unlockedCategories || [1]).length,
        unlockedSpecs: (liveSimState.unlockedSpecialDevs || []).length,
        waitingRoomCount: (liveSimState.waitingRoomUpgrades || []).length,
        hiredClerks: (liveSimState.desks || []).filter(d => !!d.clerk).length,
        totalDesks: (liveSimState.desks || []).length,
        finaleDone: Boolean(liveSimState.careerFinaleCompleted),
        isLive: true
      }
    : careerAutosave?.simState
    ? {
        officeName: careerAutosave.setupConfig?.selectedOffice?.name || 'Mentett Kormányablak',
        day: careerAutosave.simState.day || 1,
        money: careerAutosave.simState.money || 0,
        reputation: careerAutosave.simState.reputation ?? 76,
        unlockedCats: (careerAutosave.simState.unlockedCategories || [1]).length,
        unlockedSpecs: (careerAutosave.simState.unlockedSpecialDevs || []).length,
        waitingRoomCount: (careerAutosave.simState.waitingRoomUpgrades || []).length,
        hiredClerks: (careerAutosave.simState.desks || []).filter(d => !!d.clerk).length,
        totalDesks: (careerAutosave.simState.desks || []).length,
        finaleDone: Boolean(careerAutosave.simState.careerFinaleCompleted),
        isLive: false
      }
    : null;

  const careerCriteria = careerSource ? (() => {
    const allJuris = careerSource.unlockedCats >= CATEGORIES.length && careerSource.unlockedSpecs >= SPECIAL_CASES.length;
    const allWr = careerSource.waitingRoomCount >= WAITING_ROOM_UPGRADES.length;
    return [
      {
        id: 'jurisdiction',
        label: 'Teljes hatáskör (ügykörök + K-9xx)',
        done: allJuris,
        status: allJuris ? 'Összes megvan ✓' : 'Folyamatban'
      },
      {
        id: 'waitingRoom',
        label: 'Összes várótermi fejlesztés',
        done: allWr,
        status: allWr ? 'Összes megvan ✓' : 'Folyamatban'
      },
      {
        id: 'desks',
        label: `Min. ${CAREER_FINALE_CONFIG.minDesks} ablak személyzettel`,
        done: Math.min(careerSource.totalDesks, careerSource.hiredClerks) >= CAREER_FINALE_CONFIG.minDesks,
        status: `${Math.min(careerSource.totalDesks, careerSource.hiredClerks)}/${CAREER_FINALE_CONFIG.minDesks}`
      },
      {
        id: 'reputation',
        label: `${CAREER_FINALE_CONFIG.minReputation}%+ Elégedettség`,
        done: careerSource.reputation >= CAREER_FINALE_CONFIG.minReputation,
        status: `${careerSource.reputation}%`
      },
      {
        id: 'days',
        label: `Min. ${CAREER_FINALE_CONFIG.minDay}. munkanap`,
        done: careerSource.day >= CAREER_FINALE_CONFIG.minDay,
        status: `${careerSource.day}/${CAREER_FINALE_CONFIG.minDay}`
      }
    ];
  })() : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-office-profile-modal="true"
      onClick={handleClose}
      className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-2 sm:p-4 z-[60] animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-panel bg-white border-2 border-slate-500 border-t-4 border-t-mo-blue rounded-[2px] w-full max-w-3xl max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Fejléc */}
        <div className="px-3.5 sm:px-5 py-3 bg-mo-blue text-white border-b border-mo-blue-dark flex justify-between items-center gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-[2px] bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
              <i className="fa-solid fa-landmark text-amber-300 text-base"></i>
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wide truncate">
                Díszterem • Saját Hivatali Aktád
              </h3>
              <p className="text-[10.5px] sm:text-[11px] text-blue-100 truncate">
                <span className="sm:hidden">
                  {playerName ? `Tulajdonos: ${playerName}` : 'Saját Hivatali Aktád'}
                </span>
                <span className="hidden sm:inline">
                  {playerName
                    ? `Tulajdonos: ${playerName} • Kitüntetések, Útlevél, oklevelek és karrier`
                    : 'Kitüntetések, Állampolgári Útlevél, oklevelek, ügyintézői rang és karrier haladás'}
                </span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Díszterem bezárása"
            className="w-7 h-7 rounded-[2px] border border-white/30 hover:bg-mo-blue-dark flex items-center justify-center text-white shrink-0"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Fülsor */}
        <div className="bg-slate-100 border-b border-slate-300 px-2 sm:px-4 pt-2 grid grid-cols-4 sm:flex sm:items-end gap-1 shrink-0">
          {PROFILE_TABS.map(tab => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-profile-tab={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`min-w-0 sm:shrink-0 px-1 sm:px-3.5 py-1.5 sm:py-2 text-[10px] sm:text-xs font-extrabold rounded-t-[3px] border border-b-0 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-0.5 sm:gap-1.5 leading-tight whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-white text-mo-blue border-slate-300 border-t-2 border-t-mo-blue -mb-px pb-[7px] sm:pb-[9px]'
                    : 'bg-slate-200/70 hover:bg-white/80 text-slate-600 border-transparent'
                }`}
              >
                <span className="inline-flex items-center gap-1 sm:contents">
                  <i className={`fa-solid ${tab.icon} text-[10.5px]`}></i>
                  {tab.id === 'achievements' && (
                    <span className="sm:hidden font-mono text-[8.5px] leading-none bg-amber-100 text-amber-900 border border-amber-300 px-1 py-0.5 rounded">
                      {achPct}%
                    </span>
                  )}
                </span>
                {tab.fullLabel ? (
                  <>
                    <span className="sm:hidden truncate max-w-full">{tab.label}</span>
                    <span className="hidden sm:inline">{tab.fullLabel}</span>
                  </>
                ) : (
                  <span className="truncate max-w-full">{tab.label}</span>
                )}
                {tab.id === 'achievements' && (
                  <span className="hidden sm:inline font-mono text-[9.5px] bg-amber-100 text-amber-900 border border-amber-300 px-1 rounded">
                    {achPct}%
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tartalom */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 bg-[#eef1f5] scrollbar-thin">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* 1. Kitüntetések */}
              <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 flex flex-col justify-between gap-2.5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-1.5">
                    <span className="text-xs font-extrabold text-slate-900 uppercase flex items-center gap-1.5">
                      <i className="fa-solid fa-trophy text-amber-600"></i> Kitüntetések
                    </span>
                    <span className="text-[10px] font-mono font-bold bg-amber-50 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded">
                      {achPct}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden a11y-progress-track">
                    <div
                      className="h-full bg-amber-500 a11y-progress-fill"
                      style={{ width: `${achPct}%` }}
                    ></div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {achCount === 0 ? (
                      <span className="text-[11px] text-slate-500 italic">Még nincs megszerzett kitüntetés.</span>
                    ) : (
                      unlockedAchievements.slice(0, 4).map(id => {
                        const meta = ACHIEVEMENTS.find(a => a.id === id);
                        if (!meta) return null;
                        return (
                          <span key={id} className="text-[9.5px] font-bold bg-amber-50 text-amber-950 border border-amber-300 px-1.5 py-0.5 rounded inline-flex items-center gap-1">
                            <i className={`fa-solid ${meta.icon} text-amber-600 text-[9px]`}></i>
                            <span>{meta.title}</span>
                          </span>
                        );
                      })
                    )}
                    {achCount > 4 && (
                      <span className="text-[9.5px] font-bold text-slate-500 px-1 py-0.5">Továbbiak a Kitüntetések fülön</span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('achievements')}
                  className="w-full bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-[11px] py-1.5 px-2.5 rounded-[2px]"
                >
                  Kitüntetések fül →
                </button>
              </div>

              {/* 2. Állampolgári Útlevél */}
              <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 flex flex-col justify-between gap-2.5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-1.5">
                    <span className="text-xs font-extrabold text-slate-900 uppercase flex items-center gap-1.5">
                      <i className="fa-solid fa-passport text-red-700"></i> Állampolgári Útlevél
                    </span>
                    <span className="text-[10px] font-mono font-bold bg-red-50 text-red-900 border border-red-300 px-1.5 py-0.5 rounded">
                      {stampCount}/{TOTAL_CITIZEN_STAMPS} pecsét
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
                    <div className="bg-slate-50 border border-slate-200 rounded p-1.5">
                      <div className="text-slate-500 font-bold">Pecsét</div>
                      <div className="font-mono font-extrabold text-red-800 text-xs">{stampCount}/{TOTAL_CITIZEN_STAMPS}</div>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded p-1.5">
                      <div className="text-slate-500 font-bold">Trófea</div>
                      <div className="font-mono font-extrabold text-amber-800 text-xs">{trophyCount}/{CITIZEN_TROPHIES.length}</div>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded p-1.5">
                      <div className="text-slate-500 font-bold">Vizit</div>
                      <div className="font-mono font-extrabold text-mo-blue text-xs">{citizenPassport?.totalVisits || 0} db</div>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('passport')}
                  className="w-full bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-[11px] py-1.5 px-2.5 rounded-[2px]"
                >
                  Útlevél fül →
                </button>
              </div>

              {/* 3. Oklevelek */}
              <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 flex flex-col justify-between gap-2.5">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-1.5">
                    <span className="text-xs font-extrabold text-slate-900 uppercase flex items-center gap-1.5">
                      <i className="fa-solid fa-scroll text-emerald-700"></i> Oklevelek
                    </span>
                    <span className="text-[10px] font-mono font-bold bg-slate-100 border border-slate-300 px-1.5 py-0.5 rounded">
                      {(hasTutorialDiploma ? 1 : 0) + (hasCareerDiploma ? 1 : 0)}/2
                    </span>
                  </div>
                  <div className="text-[11px] space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-700 font-semibold">Betanulási Oklevél</span>
                      {hasTutorialDiploma ? (
                        <button type="button" onClick={() => { handleClose(); onOpenTutorialDiploma?.(); }} className="text-[10px] font-extrabold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded">
                          Megnyitás →
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-500">Zárolt</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-700 font-semibold">Arany Díszoklevél (Mintahivatal)</span>
                      {hasCareerDiploma ? (
                        <button type="button" onClick={() => { handleClose(); onOpenCareerDiploma?.(); }} className="text-[10px] font-extrabold text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-300 px-2 py-0.5 rounded">
                          Megnyitás →
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-500">Zárolt</span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('career')}
                  className="w-full bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-[11px] py-1.5 px-2.5 rounded-[2px]"
                >
                  Oklevelek & Karrier →
                </button>
              </div>

              {/* 4. Ügyintézői rang */}
              <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 flex flex-col justify-between gap-2.5">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-1.5">
                    <span className="text-xs font-extrabold text-slate-900 uppercase flex items-center gap-1.5">
                      <i className="fa-solid fa-stamp text-mo-blue"></i> Ügyintézői rang
                    </span>
                    <span className="text-[10px] font-mono font-bold bg-blue-50 text-mo-blue border border-blue-200 px-1.5 py-0.5 rounded">
                      {clerkRecord ? `${clerkRecord.shiftsCompleted} műszak` : 'Nincs adat'}
                    </span>
                  </div>
                  {clerkRecord ? (
                    <div className="space-y-1.5">
                      <div className="bg-blue-50/70 border border-mo-blue/30 rounded px-2.5 py-1.5">
                        <div className="text-[9.5px] font-bold uppercase text-slate-500">Legmagasabb minősítés</div>
                        <div className="text-xs font-extrabold text-mo-blue">{clerkRecord.bestRankTitle}</div>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
                        <div className="bg-slate-50 border border-slate-200 rounded p-1">
                          <div className="text-slate-500">Ügyek</div>
                          <div className="font-mono font-bold text-slate-800">{clerkRecord.totalServed} db</div>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded p-1">
                          <div className="text-slate-500">Rekord</div>
                          <div className="font-mono font-bold text-emerald-700">{clerkRecord.bestAccuracy}%</div>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded p-1">
                          <div className="text-slate-500">Széria</div>
                          <div className="font-mono font-bold text-amber-700">{clerkRecord.bestStreak} db</div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-600 leading-snug">
                      Még nincs lezárt ügyintézői műszakod. Ülj be az 1. ablakhoz és szerezd meg a Miniszteri Főpecsételő rangot!
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('career')}
                  className="w-full bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-[11px] py-1.5 px-2.5 rounded-[2px]"
                >
                  Ranglétra megtekintése →
                </button>
              </div>

              {/* 5. Karrier & Küldetések összesítő (csak olvasható) */}
              <div className="md:col-span-2 bg-white border border-slate-300 border-l-4 border-l-mo-blue rounded-[2px] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold text-slate-900 uppercase flex items-center gap-1.5">
                      <i className="fa-solid fa-briefcase text-mo-blue"></i> Karrier haladás és Küldetések
                    </span>
                    <span className="text-[10px] font-bold bg-amber-50 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded">
                      Küldetések: {completedChallenges.length}/{CHALLENGE_SCENARIOS.length}
                    </span>
                  </div>
                  {careerSource ? (
                    <div className="text-[11px] text-slate-700 leading-snug">
                      <strong>{careerSource.officeName}</strong> — {careerSource.day}. nap •{' '}
                      <span className="font-mono font-bold text-mo-blue">{careerSource.money.toLocaleString()} Ft</span> •{' '}
                      Elégedettség: <strong className="text-emerald-700">{careerSource.reputation}%</strong> •{' '}
                      Hatáskör: <strong>{careerSource.unlockedCats >= CATEGORIES.length ? 'Összes megvan ✓' : 'Folyamatban'}</strong>
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-600">
                      Még nincs mentett karrier-állásod. Indíts Hivatalvezetői Karriert vagy Küldetést a főoldalról!
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('career')}
                  className="shrink-0 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-[11px] py-1.5 px-3 rounded-[2px]"
                >
                  Részletek →
                </button>
              </div>

              {/* 6. Karrierút (A Sorszámtól a Főigazgatóig) */}
              {(() => {
                const storyDoneIds = Array.isArray(storyProgress?.completedChapters) ? storyProgress.completedChapters : [];
                const storyDoneSet = new Set(storyDoneIds);
                const storyDoneCount = STORY_CHAPTERS.filter((c) => storyDoneSet.has(c.id)).length;
                return (
                  <div
                    data-profile-story-card="true"
                    className="md:col-span-2 bg-white border border-slate-300 border-l-4 border-l-emerald-600 rounded-[2px] p-3.5 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <i className="fa-solid fa-route text-emerald-700 shrink-0"></i>
                        <span className="text-xs font-extrabold text-slate-900 uppercase truncate">
                          Történet mód — A Sorszámtól a Főigazgatóig
                        </span>
                      </div>
                      <span
                        data-profile-story-count="true"
                        className="text-[10px] font-mono font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded-[2px] shrink-0"
                      >
                        {storyDoneCount}/{STORY_CHAPTERS.length} fejezet
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[11px]">
                      {STORY_CHAPTERS.map((ch) => {
                        const done = storyDoneSet.has(ch.id);
                        return (
                          <div
                            key={ch.id}
                            className={`px-2 py-1.5 rounded-[2px] border flex items-center justify-between gap-1.5 min-w-0 ${
                              done
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                                : 'bg-slate-50 border-slate-200 text-slate-500 font-semibold'
                            }`}
                          >
                            <span className="truncate">{ch.shortTitle}</span>
                            <i className={`fa-solid ${done ? 'fa-circle-check text-emerald-600' : 'fa-circle text-slate-300 text-[9px]'} shrink-0`}></i>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {onOpenStoryIntro && (
                          <button
                            type="button"
                            onClick={() => { handleClose(); onOpenStoryIntro('opening'); }}
                            className="h-8 px-2.5 rounded-[2px] bg-blue-50 hover:bg-blue-100 text-mo-blue border border-mo-blue/30 text-[11px] font-bold inline-flex items-center gap-1.5"
                          >
                            <i className="fa-solid fa-film text-[10px]"></i>
                            <span>Intró újranézése</span>
                          </button>
                        )}
                      </div>

                      {onResetStoryProgress && (
                        !confirmResetStory ? (
                          <button
                            type="button"
                            data-profile-story-reset="true"
                            onClick={() => setConfirmResetStory(true)}
                            className="text-[10.5px] font-bold text-slate-500 hover:text-red-700 underline transition-colors"
                          >
                            Sztori előrehaladás nullázása
                          </button>
                        ) : (
                          <div className="flex flex-wrap items-center gap-1.5 bg-red-50 border border-red-300 rounded-[2px] px-2 py-1 text-[10.5px]">
                            <span className="font-bold text-red-900">Biztosan nullázod?</span>
                            <button
                              type="button"
                              data-profile-story-reset-confirm="true"
                              onClick={() => {
                                onResetStoryProgress();
                                setConfirmResetStory(false);
                              }}
                              className="px-2 py-0.5 rounded-[2px] bg-red-700 hover:bg-red-800 text-white font-bold"
                            >
                              Igen
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmResetStory(false)}
                              className="px-2 py-0.5 rounded-[2px] bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold"
                            >
                              Mégse
                            </button>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="space-y-3">
              <div className="bg-white border border-slate-300 rounded-[2px] p-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-2.5">
                <div className="flex items-center justify-between sm:justify-start gap-2 w-full sm:w-auto sm:shrink-0">
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <i className="fa-solid fa-trophy text-amber-600 shrink-0"></i>
                    <span className="text-[11px] sm:text-xs font-extrabold text-slate-900 uppercase">
                      Kitüntetések teljesítettsége
                    </span>
                  </span>
                  <span className="font-mono text-xs font-extrabold text-amber-900 bg-amber-50 border border-amber-300 px-2 py-0.5 rounded-[2px] shrink-0">
                    {achPct}%
                  </span>
                </div>
                <div className="w-full sm:flex-1 h-2.5 shrink-0 bg-slate-200 rounded-full overflow-hidden a11y-progress-track">
                  <div
                    className="h-full bg-amber-500 a11y-progress-fill"
                    style={{ width: `${achPct}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ACHIEVEMENTS.map(ach => {
                  const unlocked = unlockedAchievements.includes(ach.id);
                  const isHiddenSecret = Boolean(ach.secret && !unlocked);
                  return (
                    <div
                      key={ach.id}
                      className={`p-2.5 sm:p-3 rounded-[2px] border flex items-start gap-2.5 ${
                        unlocked
                          ? 'bg-white border-slate-400 border-l-4 border-l-emerald-700'
                          : 'bg-[#f8f9fa] border-slate-300'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-[2px] flex items-center justify-center shrink-0 border ${
                        unlocked
                          ? 'bg-amber-50 text-amber-700 border-amber-300'
                          : 'bg-slate-100 text-slate-400 border-slate-300'
                      }`}>
                        <i className={`fa-solid ${unlocked ? ach.icon : (isHiddenSecret ? 'fa-question' : 'fa-lock')} text-sm`}></i>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2 border-b border-slate-200 pb-1">
                          <div className={`text-xs font-bold leading-snug min-w-0 ${unlocked ? 'text-slate-900' : 'text-slate-600'}`}>
                            {isHiddenSecret ? '????' : ach.title}
                          </div>
                          <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-[2px] border shrink-0 whitespace-nowrap ${
                            unlocked ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-slate-100 text-slate-500 border-slate-300'
                          }`}>
                            {unlocked ? '✓ Megszerezve' : 'Zárolt'}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-snug">{isHiddenSecret ? '????' : ach.desc}</p>
                        {ach.id === 'tutorial_graduate' && unlocked && onOpenTutorialDiploma && (
                          <button
                            type="button"
                            onClick={() => { handleClose(); onOpenTutorialDiploma(); }}
                            className="mt-2 bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-900 font-bold text-[10px] px-2.5 py-1 rounded-[2px] flex items-center gap-1 a11y-invert"
                          >
                            <i className="fa-solid fa-scroll"></i>
                            <span>Oklevél megtekintése →</span>
                          </button>
                        )}
                        {ach.id === 'career_finale' && unlocked && onOpenCareerDiploma && (
                          <button
                            type="button"
                            onClick={() => { handleClose(); onOpenCareerDiploma(); }}
                            className="mt-2 bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-bold text-[10px] px-2.5 py-1 rounded-[2px] flex items-center gap-1 a11y-invert"
                          >
                            <i className="fa-solid fa-crown text-amber-300"></i>
                            <span>Arany Díszoklevél →</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'passport' && citizenPassport && (
            <div className="bg-[#fcfaf5] border border-slate-300 border-t-4 border-t-[#7f1d1d] rounded-[2px] overflow-hidden">
              <div className="p-3 sm:p-4 bg-gradient-to-r from-[#5c0f1d] via-[#7f1d1d] to-[#991b1b] text-amber-100 flex items-center gap-3 border-b-2 border-amber-400">
                <div className="w-10 h-10 rounded-full bg-amber-100 border-2 border-amber-400 flex items-center justify-center shrink-0 shadow">
                  <AltCoatOfArmsIcon className="w-5 h-8" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-amber-300">
                    Állampolgári Útlevél és Pecsétfüzet
                  </h4>
                  <div className="text-[11px] text-amber-100/90 flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5 font-mono">
                    <span>Okmányszám: <strong className="text-white">{citizenPassport.passportId}</strong></span>
                    <span>• Pecsétek: <strong className="text-white">{stampCount}/{TOTAL_CITIZEN_STAMPS}</strong></span>
                    <span>• Trófeák: <strong className="text-white">{trophyCount}/{CITIZEN_TROPHIES.length}</strong></span>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50/70 border-b border-amber-200 px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto sm:flex-1 sm:min-w-[200px]">
                  <span className="font-bold text-slate-700 whitespace-nowrap">Tulajdonos neve:</span>
                  <input
                    type="text"
                    maxLength={40}
                    value={nameDraft}
                    onChange={(e) => {
                      const val = e.target.value;
                      nameDraftRef.current = val;
                      dirtyNameRef.current = true;
                      setNameDraft(val);
                      if (nameTimerRef.current) clearTimeout(nameTimerRef.current);
                      nameTimerRef.current = setTimeout(() => {
                        nameTimerRef.current = null;
                        if (dirtyNameRef.current) {
                          dirtyNameRef.current = false;
                          onChangeRef.current?.(nameDraftRef.current);
                        }
                      }, 180);
                    }}
                    onBlur={flushNameSave}
                    className="bg-white border border-slate-300 rounded px-2.5 py-1.5 sm:py-1 text-xs font-extrabold text-slate-800 w-full sm:flex-1 min-w-0 sm:max-w-[220px]"
                  />
                </div>
                <div className="flex items-center gap-3 text-[11px] font-mono text-slate-600">
                  <span>Lezárt ügy: <strong>{citizenPassport.totalVisits || 0}</strong></span>
                  <span>Értékelés: <strong>{citizenPassport.ratingsGiven || 0}</strong></span>
                </div>
              </div>

              <div className="p-3 sm:p-4 space-y-5">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#7f1d1d] mb-2.5 flex items-center justify-between">
                    <span><i className="fa-solid fa-stamp mr-1.5"></i>Gyűjthető Hatósági Pecsétek</span>
                    <span className="font-mono">{stampCount} / {TOTAL_CITIZEN_STAMPS}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                    {CITIZEN_STAMP_META.map(meta => {
                      const rec = stamps[meta.key];
                      const colorMap = {
                        blue: 'border-mo-blue text-mo-blue bg-blue-50/80',
                        emerald: 'border-emerald-700 text-emerald-800 bg-emerald-50/80',
                        indigo: 'border-indigo-700 text-indigo-800 bg-indigo-50/80'
                      };
                      return (
                        <div
                          key={meta.key}
                          className={`rounded border p-2.5 flex flex-col items-center justify-center text-center min-h-[104px] transition-colors ${
                            rec
                              ? 'bg-white border-amber-400 shadow-sm'
                              : 'bg-slate-100/80 border-dashed border-slate-300 opacity-65'
                          }`}
                        >
                          {rec ? (
                            <div className={`passport-stamp w-14 h-14 rounded-full border-2 flex flex-col items-center justify-center p-1 mb-1 ${colorMap[meta.color] || colorMap.blue}`}>
                              <i className={`fa-solid ${meta.icon} text-xs`}></i>
                              <span className="text-[8px] font-black uppercase leading-none mt-0.5">{meta.shortCode}</span>
                              <span className="text-[7px] font-mono font-bold mt-0.5">{rec.count}×</span>
                            </div>
                          ) : (
                            <div className="w-12 h-12 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 mb-1">
                              <i className="fa-solid fa-lock text-xs"></i>
                            </div>
                          )}
                          <div className="text-[10px] font-extrabold text-slate-800 leading-tight">{meta.title}</div>
                          {rec?.lastOffice && (
                            <div className="text-[8px] text-slate-500 truncate max-w-full mt-0.5">{rec.lastOffice}</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 border-t border-amber-200">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900 mb-2.5 flex items-center justify-between">
                    <span><i className="fa-solid fa-medal mr-1.5 text-amber-600"></i>Ügyfélszolgálati Bravúr-Trófeák</span>
                    <span className="font-mono">{trophyCount} / {CITIZEN_TROPHIES.length}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CITIZEN_TROPHIES.map(tr => {
                      const hasIt = trophies.includes(tr.id);
                      return (
                        <div
                          key={tr.id}
                          className={`p-2.5 rounded border flex items-start gap-2.5 ${
                            hasIt
                              ? 'bg-gradient-to-br from-amber-50 to-emerald-50 border-amber-400 shadow-sm'
                              : 'bg-white border-slate-200 opacity-70'
                          }`}
                        >
                          <div className={`w-9 h-9 rounded flex items-center justify-center shrink-0 border ${
                            hasIt ? 'bg-amber-400 text-slate-950 border-amber-500' : 'bg-slate-100 text-slate-400 border-slate-300'
                          }`}>
                            <i className={`fa-solid ${hasIt ? tr.icon : 'fa-lock'} text-sm`}></i>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-xs font-extrabold text-slate-900 truncate">{tr.title}</span>
                              <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded shrink-0 ${hasIt ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>
                                {hasIt ? '✓ Megvan' : 'Zárolt'}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-600 mt-0.5 leading-snug">{tr.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'career' && (
            <div className="space-y-3">
              {/* Oklevelek */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className={`rounded-[2px] border p-3.5 space-y-2 ${hasTutorialDiploma ? 'bg-white border-emerald-500 border-l-4' : 'bg-slate-50 border-slate-300'}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                      <i className="fa-solid fa-scroll text-emerald-700"></i> Hivatalvezetői Oklevél
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${hasTutorialDiploma ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-slate-200 text-slate-600 border-slate-300'}`}>
                      {hasTutorialDiploma ? '✓ Megszerezve' : 'Zárolt'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {hasTutorialDiploma
                      ? `Kiállítva: ${managerDiploma?.holderName || 'Tisztelt Hivatalvezető'} részére (${managerDiploma?.issuedAt || 'Oktatási Központ'}).`
                      : 'Az Oktatási Központ Betanulás módjának teljesítése után válik megnyithatóvá (PNG/PDF).'}
                  </p>
                  {hasTutorialDiploma && onOpenTutorialDiploma && (
                    <button
                      type="button"
                      onClick={() => { handleClose(); onOpenTutorialDiploma(); }}
                      className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs py-2 rounded-[2px]"
                    >
                      Oklevél megnyitása (PNG/PDF) →
                    </button>
                  )}
                </div>

                <div className={`rounded-[2px] border p-3.5 space-y-2 ${hasCareerDiploma ? 'bg-white border-amber-500 border-l-4' : 'bg-slate-50 border-slate-300'}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                      <i className="fa-solid fa-crown text-amber-600"></i> Arany Díszoklevél
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${hasCareerDiploma ? 'bg-amber-50 text-amber-900 border-amber-400' : 'bg-slate-200 text-slate-600 border-slate-300'}`}>
                      {hasCareerDiploma ? '✓ Megszerezve' : 'Zárolt'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {hasCareerDiploma
                      ? `Országos Mintahivatal: ${careerDiploma?.officeName || 'Kormányablak'} (${careerDiploma?.daysCompleted || 12}. nap).`
                      : 'A Hivatalvezetői Karrier 5 Mintahivatal-kritériumának teljesítése után oldható fel.'}
                  </p>
                  {hasCareerDiploma && onOpenCareerDiploma && (
                    <button
                      type="button"
                      onClick={() => { handleClose(); onOpenCareerDiploma(); }}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs py-2 rounded-[2px]"
                    >
                      Arany Díszoklevél & Gála →
                    </button>
                  )}
                </div>
              </div>

              {/* Ügyintézői ranglétra */}
              <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 space-y-2.5">
                <div className="border-b border-slate-200 pb-2">
                  <div className="text-xs font-extrabold text-mo-blue uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-stamp"></i> Ügyintézői ranglétra
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {clerkRecord
                      ? `Összesen ${clerkRecord.shiftsCompleted} műszak • ${clerkRecord.totalServed} elintézett ügy • +${clerkRecord.totalCommission.toLocaleString()} Ft jutalék`
                      : 'Még nincs rögzített ügyintézői műszakod.'}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {CLERK_RANK_ORDER.map((rankName, idx) => {
                    const reached = idx <= bestClerkRankIdx;
                    const isBest = idx === bestClerkRankIdx;
                    return (
                      <div
                        key={rankName}
                        className={`px-2.5 py-2 rounded-[2px] border text-[11px] flex items-center justify-between gap-2 ${
                          isBest
                            ? 'bg-blue-50 border-mo-blue text-mo-blue font-extrabold'
                            : reached
                            ? 'bg-emerald-50/60 border-emerald-300 text-emerald-900 font-bold'
                            : 'bg-slate-50 border-slate-200 text-slate-500 font-semibold'
                        }`}
                      >
                        <span className="truncate">{idx + 1}. {rankName}</span>
                        <span className="shrink-0 text-[10px]">
                          {isBest ? '★ Rekordod' : reached ? '✓' : '—'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Hivatali Teljesítményrekordok */}
              <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 space-y-2.5">
                <div className="border-b border-slate-200 pb-2">
                  <div className="text-xs font-extrabold text-mo-blue uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-chart-line text-emerald-600"></i> Hivatali Teljesítményrekordok
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Heti pénteki értékelések és kampányzárások legjobb eredményei (helyi böngészőrekord).
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  <div className="bg-blue-50/60 border border-mo-blue/30 rounded px-3 py-2">
                    <div className="text-[10px] font-bold uppercase text-mo-blue">Legjobb heti értékelés</div>
                    {careerRecords && careerRecords.bestWeeklyScore > 0 ? (
                      <div className="mt-0.5 flex items-baseline justify-between gap-2">
                        <strong className="text-base font-black text-slate-900 tabular-nums">
                          {careerRecords.bestWeeklyScore}/100 ({careerRecords.bestWeeklyRank})
                        </strong>
                        <span className="text-[10px] text-slate-500 truncate">{careerRecords.weeksCompleted} hét</span>
                      </div>
                    ) : (
                      <div className="text-slate-500 mt-0.5">Még nincs lezárt munkahét (Péntek).</div>
                    )}
                  </div>
                  <div className="bg-amber-50/60 border border-amber-300 rounded px-3 py-2">
                    <div className="text-[10px] font-bold uppercase text-amber-800">Legjobb kampánypont</div>
                    {careerRecords && careerRecords.bestCampaignScore > 0 ? (
                      <div className="mt-0.5 flex items-baseline justify-between gap-2">
                        <strong className="text-base font-black text-slate-900 tabular-nums">
                          {careerRecords.bestCampaignScore}/100 ({careerRecords.bestCampaignRank})
                        </strong>
                        <span className="text-[10px] text-slate-500 truncate">{careerRecords.campaignsCompleted}× kész</span>
                      </div>
                    ) : (
                      <div className="text-slate-500 mt-0.5">Még nincs befejezett kampányzárás.</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Karrier haladás */}
              <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 space-y-2.5">
                <div className="border-b border-slate-200 pb-2">
                  <div className="text-xs font-extrabold text-mo-blue uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-crown text-amber-500"></i> Hivatalvezetői Karrier állapota
                  </div>
                </div>
                {careerSource ? (
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-800">{careerSource.officeName}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                      {careerCriteria.map(crit => (
                        <div key={crit.id} className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5">
                          <span className={crit.done ? 'text-emerald-800 font-bold' : 'text-slate-700'}>
                            <i className={`fa-solid ${crit.done ? 'fa-circle-check text-emerald-600' : 'fa-circle text-slate-300 text-[9px]'} mr-1.5`}></i>
                            {crit.label}
                          </span>
                          <span className="font-mono text-[10px] text-slate-500 shrink-0">{crit.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-600">
                    Nincs aktív vagy mentett karrier-állás.
                  </p>
                )}
              </div>

              {/* Küldetések (csak olvasható) */}
              <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 space-y-2">
                <div className="border-b border-slate-200 pb-1.5">
                  <span className="text-xs font-extrabold text-amber-950 uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-flag-checkered text-amber-600"></i> Küldetések ({completedChallenges.length}/{CHALLENGE_SCENARIOS.length})
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {CHALLENGE_SCENARIOS.map(sc => {
                    const done = completedChallenges.includes(sc.id);
                    return (
                      <div
                        key={sc.id}
                        className={`px-2.5 py-1.5 rounded-[2px] border text-[11px] flex items-center justify-between gap-2 ${
                          done ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <span className="truncate flex items-center gap-1.5">
                          <i className={`fa-solid ${sc.icon} ${done ? 'text-emerald-600' : 'text-slate-400'}`}></i>
                          <span className="truncate">{sc.title}</span>
                        </span>
                        <span className="text-[10px] shrink-0">{done ? '✓ Kész' : sc.difficulty}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Lábléc */}
        <div className="px-3 sm:px-3.5 py-2.5 bg-[#f4f6f8] border-t border-slate-300 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 shrink-0">
          <div className="grid grid-cols-2 sm:flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
            {onExportPassportJson && (
              <button
                type="button"
                data-export-profile-json="true"
                onClick={() => { flushNameSave(); onExportPassportJson(); }}
                title="Teljes hivatali profil exportálása (karrier, kitüntetések, oklevelek, útlevél, küldetések)"
                className="bg-white hover:bg-slate-100 text-mo-blue-dark border border-slate-300 font-bold text-[11px] sm:text-xs py-1.5 px-2.5 sm:px-3 rounded-[2px] inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <i className="fa-solid fa-download text-mo-blue"></i>
                <span className="sm:hidden">Mentés (.json)</span>
                <span className="hidden sm:inline">Teljes profil mentése (.json)</span>
              </button>
            )}
            {onTriggerPassportImport && (
              <button
                type="button"
                data-import-profile-json="true"
                onClick={onTriggerPassportImport}
                title="Régi játékmentéseket és önálló útlevélfájlokat is beolvas"
                className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-[11px] sm:text-xs py-1.5 px-2.5 sm:px-3 rounded-[2px] inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <i className="fa-solid fa-upload text-slate-600"></i>
                <span>Betöltés (.json)</span>
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-full sm:w-auto sm:ml-auto bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-bold text-xs py-2 sm:py-1.5 px-5 rounded-[2px]"
          >
            Bezárás
          </button>
        </div>
      </div>
    </div>
  );
});
