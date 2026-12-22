import { memo, useEffect, useState } from 'react';
import { CATEGORIES, SPECIAL_CASES } from '../data/categories';
import { CHALLENGE_SCENARIOS } from '../data/challenges';
import { CITIZEN_STAMP_META, CITIZEN_TROPHIES, TOTAL_CITIZEN_STAMPS } from '../data/citizenMode';
import { ACHIEVEMENTS } from '../data/gameplay';
import { CAREER_FINALE_CONFIG } from '../data/offices';
import { CLERK_RANK_ORDER } from '../engine/storage';

const PROFILE_TABS = [
  { id: 'overview', label: 'Áttekintés', icon: 'fa-landmark' },
  { id: 'achievements', label: 'Kitüntetések', icon: 'fa-trophy' },
  { id: 'documents', label: 'Oklevelek & Útlevél', icon: 'fa-scroll' },
  { id: 'career', label: 'Karrier & Rang', icon: 'fa-chart-line' }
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
  careerAutosave = null,
  completedChallenges = [],
  liveSimState = null,
  liveGameMode = null,
  liveOffice = null,
  onOpenTutorialDiploma,
  onOpenCareerDiploma,
  onOpenPassport,
  onLaunchMode,
  onResumeCareer
}) => {
  const [activeTab, setActiveTab] = useState(initialTab || 'overview');

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab || 'overview');
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const hasTutorialDiploma = unlockedAchievements.includes('tutorial_graduate') || Boolean(managerDiploma);
  const hasCareerDiploma = unlockedAchievements.includes('career_finale') || Boolean(careerDiploma);
  const stamps = citizenPassport?.stamps || {};
  const stampCount = Object.keys(stamps).length;
  const trophyCount = (citizenPassport?.trophies || []).length;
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
        hiredClerks: (careerAutosave.simState.desks || []).filter(d => !!d.clerk).length,
        totalDesks: (careerAutosave.simState.desks || []).length,
        finaleDone: Boolean(careerAutosave.simState.careerFinaleCompleted),
        isLive: false
      }
    : null;

  const careerCriteria = careerSource ? [
    {
      id: 'jurisdiction',
      label: `Hatáskör (${CATEGORIES.length} ügykör + ${SPECIAL_CASES.length} K-9xx)`,
      done: careerSource.unlockedCats >= CATEGORIES.length && careerSource.unlockedSpecs >= SPECIAL_CASES.length,
      status: `${careerSource.unlockedCats}/${CATEGORIES.length} • ${careerSource.unlockedSpecs}/${SPECIAL_CASES.length}`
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
  ] : [];

  const handleLaunch = (mode) => {
    onClose();
    onLaunchMode?.(mode);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-office-profile-modal="true"
      onClick={onClose}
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
              <i className="fa-solid fa-id-card-clip text-amber-300 text-base"></i>
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wide truncate">
                Saját Hivatali Aktád • Díszterem
              </h3>
              <p className="text-[10.5px] sm:text-[11px] text-blue-100 truncate">
                Oklevelek, útlevél, kitüntetések, ügyintézői rang és karrier haladás egy helyen
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Hivatali akta bezárása"
            className="w-7 h-7 rounded-[2px] border border-white/30 hover:bg-mo-blue-dark flex items-center justify-center text-white shrink-0"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Fülsor */}
        <div className="bg-slate-100 border-b border-slate-300 px-2 sm:px-4 pt-2 flex items-end gap-1 overflow-x-auto no-scrollbar shrink-0">
          {PROFILE_TABS.map(tab => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-profile-tab={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 px-2.5 sm:px-3.5 py-2 text-[11px] sm:text-xs font-extrabold rounded-t-[3px] border border-b-0 flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-white text-mo-blue border-slate-300 border-t-2 border-t-mo-blue -mb-px pb-[9px]'
                    : 'bg-slate-200/70 hover:bg-white/80 text-slate-600 border-transparent'
                }`}
              >
                <i className={`fa-solid ${tab.icon} text-[10.5px]`}></i>
                <span>{tab.label}</span>
                {tab.id === 'achievements' && (
                  <span className="font-mono text-[9.5px] bg-amber-100 text-amber-900 border border-amber-300 px-1 rounded">
                    {achCount}/{ACHIEVEMENTS.length}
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
              {/* 1. Oklevelek */}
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
                        <button type="button" onClick={() => { onClose(); onOpenTutorialDiploma?.(); }} className="text-[10px] font-extrabold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded">
                          Megnyitás →
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-500">Zárolt</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-700 font-semibold">Arany Díszoklevél (Mintahivatal)</span>
                      {hasCareerDiploma ? (
                        <button type="button" onClick={() => { onClose(); onOpenCareerDiploma?.(); }} className="text-[10px] font-extrabold text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-300 px-2 py-0.5 rounded">
                          Megnyitás →
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-500">Zárolt</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('documents')}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-[11px] py-1.5 px-2.5 rounded-[2px]"
                  >
                    Oklevelek részletesen
                  </button>
                  {!hasTutorialDiploma && (
                    <button
                      type="button"
                      onClick={() => handleLaunch('tutorial')}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-[11px] py-1.5 px-2.5 rounded-[2px]"
                    >
                      Betanulás →
                    </button>
                  )}
                </div>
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
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => { onClose(); onOpenPassport?.(); }}
                    className="flex-1 bg-red-800 hover:bg-red-900 text-white font-bold text-[11px] py-1.5 px-2.5 rounded-[2px]"
                  >
                    Útlevél megnyitása
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLaunch('customer')}
                    className="bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-[11px] py-1.5 px-2.5 rounded-[2px]"
                  >
                    Vizit →
                  </button>
                </div>
              </div>

              {/* 3. Kitüntetések */}
              <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 flex flex-col justify-between gap-2.5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-1.5">
                    <span className="text-xs font-extrabold text-slate-900 uppercase flex items-center gap-1.5">
                      <i className="fa-solid fa-trophy text-amber-600"></i> Kitüntetések
                    </span>
                    <span className="text-[10px] font-mono font-bold bg-amber-50 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded">
                      {achCount}/{ACHIEVEMENTS.length} ({achPct}%)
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
                      <span className="text-[9.5px] font-bold text-slate-500 px-1 py-0.5">+{achCount - 4} további</span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('achievements')}
                  className="w-full bg-amber-50 hover:bg-amber-100 border border-amber-400 text-amber-950 font-bold text-[11px] py-1.5 px-2.5 rounded-[2px]"
                >
                  Összes kitüntetés megtekintése →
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
                      {clerkRecord ? `${clerkRecord.shiftsCompleted} műszak` : 'Új'}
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
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleLaunch('clerk')}
                    className="flex-1 bg-mo-blue hover:bg-mo-blue-dark text-white font-bold text-[11px] py-1.5 px-2.5 rounded-[2px]"
                  >
                    Ügyintézői műszak →
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('career')}
                    className="bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-[11px] py-1.5 px-2.5 rounded-[2px]"
                  >
                    Ranglétra
                  </button>
                </div>
              </div>

              {/* 5. Karrier & Küldetések (teljes szélesség) */}
              <div className="md:col-span-2 bg-white border border-slate-300 border-l-4 border-l-mo-blue rounded-[2px] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
                      Hatáskör: <strong>{careerSource.unlockedCats}/{CATEGORIES.length}</strong>
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-600">
                      Még nincs mentett karrier-állásod. Indítsd el a Hivatalvezetői Karriert vagy egy rövid Küldetést!
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  {careerAutosave && !careerSource?.isLive && onResumeCareer && (
                    <button
                      type="button"
                      onClick={() => { onClose(); onResumeCareer(); }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2 px-3 rounded-[2px]"
                    >
                      Folytatás ({careerAutosave.simState?.day || 1}. nap) →
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleLaunch('normal')}
                    className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold text-xs py-2 px-3 rounded-[2px]"
                  >
                    Új Karrier
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLaunch('challenge')}
                    className="bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-400 font-bold text-xs py-2 px-3 rounded-[2px]"
                  >
                    Küldetések →
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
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
                      <div className="flex flex-wrap items-center justify-between gap-1 border-b border-slate-200 pb-1">
                        <div className={`text-xs font-bold ${unlocked ? 'text-slate-900' : 'text-slate-600'}`}>
                          {isHiddenSecret ? '????' : ach.title}
                        </div>
                        <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-[2px] border ${
                          unlocked ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-slate-100 text-slate-500 border-slate-300'
                        }`}>
                          {unlocked ? '✓ Megszerezve' : 'Zárolt'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-snug">{isHiddenSecret ? '????' : ach.desc}</p>
                      {ach.id === 'tutorial_graduate' && unlocked && onOpenTutorialDiploma && (
                        <button
                          type="button"
                          onClick={() => { onClose(); onOpenTutorialDiploma(); }}
                          className="mt-2 bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-900 font-bold text-[10px] px-2.5 py-1 rounded-[2px] flex items-center gap-1 a11y-invert"
                        >
                          <i className="fa-solid fa-scroll"></i>
                          <span>Oklevél megtekintése →</span>
                        </button>
                      )}
                      {ach.id === 'career_finale' && unlocked && onOpenCareerDiploma && (
                        <button
                          type="button"
                          onClick={() => { onClose(); onOpenCareerDiploma(); }}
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
          )}

          {activeTab === 'documents' && (
            <div className="space-y-3">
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
                      : 'Teljesítsd az Oktatási Központ Betanulás módját a névre szóló, PNG/PDF-ben letölthető oklevélért.'}
                  </p>
                  {hasTutorialDiploma ? (
                    <button
                      type="button"
                      onClick={() => { onClose(); onOpenTutorialDiploma?.(); }}
                      className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs py-2 rounded-[2px]"
                    >
                      Oklevél megnyitása (PNG/PDF) →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleLaunch('tutorial')}
                      className="w-full bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-500 font-bold text-xs py-2 rounded-[2px]"
                    >
                      Betanulás indítása →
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
                      : 'Érd el a Hivatalvezetői Karrier 4 Mintahivatal-kritériumát az ünnepélyes díjátadóhoz és arany oklevélhez.'}
                  </p>
                  {hasCareerDiploma ? (
                    <button
                      type="button"
                      onClick={() => { onClose(); onOpenCareerDiploma?.(); }}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs py-2 rounded-[2px]"
                    >
                      Arany Díszoklevél & Gála →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleLaunch('normal')}
                      className="w-full bg-white hover:bg-blue-50 text-mo-blue border border-mo-blue font-bold text-xs py-2 rounded-[2px]"
                    >
                      Karrier megnyitása →
                    </button>
                  )}
                </div>
              </div>

              <div className="bg-white border border-slate-300 border-t-4 border-t-[#7f1d1d] rounded-[2px] p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                      <i className="fa-solid fa-passport text-red-700"></i> Állampolgári Útlevél és Pecsétek
                    </div>
                    <div className="text-[11px] text-slate-600">
                      {citizenPassport?.holderName || 'Minta János'} • Okmányszám: <span className="font-mono font-bold">{citizenPassport?.passportId || 'HU-000000'}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => { onClose(); onOpenPassport?.(); }}
                    className="bg-[#7f1d1d] hover:bg-[#5c0f1d] text-white font-bold text-xs py-1.5 px-3 rounded-[2px]"
                  >
                    Teljes Útlevél →
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CITIZEN_STAMP_META.map(st => {
                    const got = Boolean(stamps[st.key]);
                    return (
                      <span
                        key={st.key}
                        className={`text-[10px] font-bold px-2 py-1 rounded-[2px] border inline-flex items-center gap-1 ${
                          got
                            ? 'bg-amber-50 text-amber-950 border-amber-400'
                            : 'bg-slate-100 text-slate-400 border-slate-200'
                        }`}
                      >
                        <i className={`fa-solid ${got ? st.icon : 'fa-lock'} text-[9px]`}></i>
                        <span>{st.title}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'career' && (
            <div className="space-y-3">
              {/* Ügyintézői ranglétra */}
              <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <div>
                    <div className="text-xs font-extrabold text-mo-blue uppercase flex items-center gap-1.5">
                      <i className="fa-solid fa-stamp"></i> Ügyintézői ranglétra
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {clerkRecord
                        ? `Összesen ${clerkRecord.shiftsCompleted} műszak • ${clerkRecord.totalServed} elintézett ügy • +${clerkRecord.totalCommission.toLocaleString()} Ft jutalék`
                        : 'Még nincs rögzített műszakod — indíts egy Ügyintézői Szolgálatot!'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleLaunch('clerk')}
                    className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold text-[11px] py-1.5 px-3 rounded-[2px]"
                  >
                    Műszak indítása →
                  </button>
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

              {/* Karrier haladás */}
              <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <div className="text-xs font-extrabold text-mo-blue uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-crown text-amber-500"></i> Hivatalvezetői Karrier állapota
                  </div>
                  {careerAutosave && !careerSource?.isLive && onResumeCareer && (
                    <button
                      type="button"
                      onClick={() => { onClose(); onResumeCareer(); }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] py-1 px-2.5 rounded-[2px]"
                    >
                      Folytatás ({careerAutosave.simState?.day || 1}. nap) →
                    </button>
                  )}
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

              {/* Küldetések */}
              <div className="bg-white border border-slate-300 rounded-[2px] p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-1.5">
                  <span className="text-xs font-extrabold text-amber-950 uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-flag-checkered text-amber-600"></i> Küldetések ({completedChallenges.length}/{CHALLENGE_SCENARIOS.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => handleLaunch('challenge')}
                    className="text-[11px] font-bold text-mo-blue hover:underline"
                  >
                    Küldetések megnyitása →
                  </button>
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
        <div className="px-3.5 py-2.5 bg-[#f4f6f8] border-t border-slate-300 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-bold text-xs py-1.5 px-5 rounded-[2px]"
          >
            Bezárás
          </button>
        </div>
      </div>
    </div>
  );
});
