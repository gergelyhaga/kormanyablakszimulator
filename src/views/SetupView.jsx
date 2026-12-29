import { ManagerDiplomaModal } from '../components/ManagerDiplomaModal';
import { OfficeSelectorList } from '../components/OfficeSelectorList';
import { PrivacyCookieModal } from '../components/PrivacyCookieModal';
import { StoryChapterBanner } from '../components/StoryChapterBanner';
import { OktatasiTutorialPanel, TutorialBriefingModal } from '../components/TutorialPanel';
import { CATEGORIES } from '../data/categories';
import { CHALLENGE_SCENARIOS } from '../data/challenges';
import { CITIZEN_CASE_CHAINS, CITIZEN_E_APPOINTMENT_SLOTS, CITIZEN_WALKIN_PRESETS } from '../data/citizenMode';
import { ALL_REGIONS, REAL_OFFICES } from '../data/offices';
import { TUTORIAL_STEPS } from '../data/tutorial';
import { computeStoryBonuses } from '../data/storyCampaign';
import { generateBookingPin, getOfficeCareerProfile } from '../engine/simulation';
import { getSavedOfficeReputation } from '../engine/storage';

export default function SetupView({
  acknowledgePrivacyCb,
  changeDiplomaHolderNameCb,
  citizenSetupConfig,
  closeDiplomaModalCb,
  closePrivacyModalCb,
  closeTutorialBriefingCb,
  completedChallenges = [],
  diplomaModalOpen,
  downloadDiplomaPdfCb,
  downloadDiplomaPngCb,
  filteredOffices,
  gameMode,
  handleCloseHourChange,
  handleOpenHourChange,
  managerDiploma,
  officeRegionFilter,
  officeSearch,
  openAchievementsFromDiplomaCb,
  openTutorialBriefingCb,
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
  scrollToTutorialAnchor,
  selectOfficeCb,
  selectedChallengeId,
  setCitizenSetupConfig,
  setGameState,
  setOfficeRegionFilter,
  setOfficeSearch,
  setSelectedChallengeId,
  setTutorialCollapsed,
  setupConfig,
  startGame,
  storyProgress,
  storySessionActive = false,
  activeStoryChapter = null,
  homeOfficeName = '',
  completedStoryChapters = [],
  onReturnToStoryHub,
  tutorialBriefingOpen = false,
  tutorialCollapsed = false,
  tutorialStep = 0,
  unlockedAchievements,
}) {
  const isTutorialSetup = gameMode === 'tutorial' && TUTORIAL_STEPS[tutorialStep]?.phase === 'setup';
  const storyBonuses = computeStoryBonuses(storyProgress?.completedChapters || []);
  const activeModeBonusLabels = storySessionActive ? (storyBonuses.activeLabelsByMode?.[gameMode] || []) : [];
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-mo-bg text-slate-800">
      {renderHiddenFileInput()}
      {renderLeftIconStrip()}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto pb-28 sm:pb-36">
        {isTutorialSetup && (
          <OktatasiTutorialPanel
            step={TUTORIAL_STEPS[tutorialStep]}
            day={0}
            speed={0}
            serverOffline={false}
            collapsed={tutorialCollapsed}
            onToggleCollapse={() => setTutorialCollapsed?.((prev) => !prev)}
            onOpenBriefing={openTutorialBriefingCb}
            onScrollToTarget={scrollToTutorialAnchor}
          />
        )}
        <div className="p-2 sm:p-4 md:p-8">
          <div className="max-w-4xl mx-auto bg-white border-t-4 border-mo-blue rounded shadow-lg overflow-hidden animate-fade-in">
            {storySessionActive && activeStoryChapter && (
              <StoryChapterBanner
                activeChapter={activeStoryChapter}
                completedChapterIds={completedStoryChapters}
                homeOfficeName={homeOfficeName || ''}
                liveGoalText={activeStoryChapter.goalLine}
              />
            )}
            <div className="p-3 sm:p-5 md:p-7 space-y-4 sm:space-y-6">
              {storySessionActive && activeStoryChapter && (
                <div
                  data-setup-story-banner="true"
                  className="bg-blue-50 border border-mo-blue/40 border-l-4 border-l-mo-blue rounded-[2px] px-3 py-2.5 text-xs space-y-1"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[9.5px] font-mono font-extrabold uppercase bg-mo-blue text-white px-1.5 py-0.5 rounded-[2px]">
                      Történet mód • {activeStoryChapter.chapterTag}
                    </span>
                    <strong className="text-slate-900">{activeStoryChapter.title}</strong>
                  </div>
                  <div className="text-[11px] text-slate-700 leading-snug">
                    <strong>Cél:</strong> {activeStoryChapter.goalLine}
                  </div>
                  {homeOfficeName && gameMode !== 'challenge' && gameMode !== 'customer' && (
                    <div className="text-[10.5px] font-semibold text-mo-blue-dark flex items-center gap-1.5 pt-0.5">
                      <i className="fa-solid fa-building-columns text-[10px]"></i>
                      <span>A saját történet-hivatalod előre kijelölve: <strong>{homeOfficeName}</strong></span>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-b border-slate-200 pb-3 sm:pb-4">
                <div className="min-w-0">
                  <h2
                    className="text-lg sm:text-xl font-extrabold text-mo-blue leading-tight flex items-center gap-2"
                    title="Válassza ki, melyik Kormányablakban szeretne játszani; a hivatal mérete meghatározza a kezdő tőkét és a forgalmat."
                  >
                    <span>
                      {storySessionActive && activeStoryChapter
                        ? (gameMode === 'customer'
                            ? 'Prológus — Saját Kormányablak kiválasztása'
                            : gameMode === 'tutorial'
                            ? '2. fejezet — Oktatási Központ (Dr. Pecséthy Béla)'
                            : gameMode === 'normal'
                            ? '3. fejezet — Hivatalvezetői Beiktatás'
                            : gameMode === 'challenge'
                            ? '4. fejezet — Minisztériumi Válságstáb Bevetés'
                            : activeStoryChapter.title)
                        : 'Hivatali Helyszín és Működési Rend'}
                    </span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {storySessionActive && activeStoryChapter
                      ? activeStoryChapter.storyLine
                      : `Válassza ki a ${REAL_OFFICES.length} valós magyarországi Kormányablak egyikét!`}
                  </p>
                </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => (storySessionActive && onReturnToStoryHub ? onReturnToStoryHub() : setGameState('menu'))}
                  className="text-xs font-bold text-slate-600 hover:text-mo-blue border border-slate-300 px-3 py-2 sm:py-1.5 rounded"
                >
                  {storySessionActive ? '← Fejezetek' : '← Vissza a portálra'}
                </button>
                {renderMobileMenuButton()}
              </div>
            </div>

          {gameMode === 'challenge' && (
            <div className="bg-amber-50/70 border border-amber-300 rounded p-3 sm:p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-extrabold text-amber-950 uppercase tracking-wide flex items-center gap-1.5">
                  <i className="fa-solid fa-trophy text-amber-600"></i> Válasszon Küldetést
                </div>
                <span className="text-[11px] font-bold text-amber-900 bg-white border border-amber-300 px-2 py-0.5 rounded shrink-0">
                  {completedChallenges.length}/{CHALLENGE_SCENARIOS.length} teljesítve
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CHALLENGE_SCENARIOS.map((sc) => {
                  const selected = selectedChallengeId === sc.id;
                  const completed = completedChallenges.includes(sc.id);
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      data-challenge-id={sc.id}
                      onClick={() => setSelectedChallengeId(sc.id)}
                      className={`text-left rounded border-2 p-2.5 sm:p-3 transition-colors ${
                        selected
                          ? 'bg-white border-amber-600 shadow-sm'
                          : 'bg-white/80 border-amber-200 hover:border-amber-400'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-extrabold text-xs text-slate-900 flex items-center gap-1.5 min-w-0">
                          <i className={`fa-solid ${sc.icon} text-amber-600 shrink-0`}></i>
                          <span className="truncate">{sc.title}</span>
                        </div>
                        <div className="flex flex-wrap items-center justify-end gap-1 shrink-0">
                          {completed && (
                            <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 px-1.5 py-0.5 rounded">
                              ✓ Kész
                            </span>
                          )}
                          {sc.exclusiveAchievementId && (
                            <span className="text-[10px] font-extrabold bg-rose-100 text-rose-800 border border-rose-300 px-1.5 py-0.5 rounded">
                              Exkluzív kitüntetés
                            </span>
                          )}
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${sc.badgeClass}`}>
                            {sc.difficulty}
                          </span>
                        </div>
                      </div>
                      <div className="text-[11px] text-slate-600 mt-1">{sc.subtitle}</div>
                      <div className="text-[10.5px] font-bold text-amber-950 bg-amber-100/70 border border-amber-200 rounded px-2 py-1 mt-2 leading-snug">
                        {sc.goalSummary}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {gameMode === 'challenge' && (
            <div className="text-xs font-extrabold text-slate-700 uppercase tracking-wide pt-1 border-t border-slate-200">
              Helyszín (opcionális — alapértelmezett: {setupConfig.selectedOffice?.name || REAL_OFFICES[0].name})
            </div>
          )}

          {/* VÁRMEGYE ÉS KERESŐ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-extrabold text-slate-600 uppercase mb-1">Vármegye / Budapest</label>
              <select
                value={officeRegionFilter}
                onChange={(e) => setOfficeRegionFilter(e.target.value)}
                className="w-full border border-slate-300 rounded px-3 py-2 text-xs font-bold bg-white"
              >
                <option value="ALL">Összes vármegye ({REAL_OFFICES.length} Kormányablak)</option>
                {ALL_REGIONS.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-extrabold text-slate-600 uppercase mb-1">Keresés (település, irányítószám, utca)</label>
              <input
                type="text"
                value={officeSearch}
                onChange={(e) => setOfficeSearch(e.target.value)}
                placeholder="Pl. Szeged, 1133, Kossuth..."
                className="w-full border border-slate-300 rounded px-3 py-2 text-xs"
              />
            </div>
          </div>

          {/* KORMÁNYABLAK LISTA */}
          <OfficeSelectorList
            offices={filteredOffices}
            selectedOfficeId={setupConfig.selectedOffice?.id}
            onSelectOffice={selectOfficeCb}
          />

          {/* NYITVATARTÁS (Karrier és Sandbox módban) */}
          {(gameMode === 'normal' || gameMode === 'sandbox') && (
            <div className="bg-slate-50 border border-slate-200 rounded p-3 sm:p-4">
              <div
                className="text-xs font-extrabold text-slate-700 uppercase mb-2.5 sm:mb-3 flex flex-wrap items-center justify-between gap-2"
                title="A nyitás és zárás órája határozza meg a napi műszak hosszát — ügyeljen rá, hogy minden órában dolgozzon legalább egy ablak."
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span>Napi Hivatali Nyitvatartás</span>
                  <span className="text-[10px] font-bold normal-case bg-emerald-50 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded">
                    Ajánlott: 10:00–14:00
                  </span>
                </div>
                {(setupConfig.openHour !== 10 || setupConfig.closeHour !== 14) && (
                  <button
                    type="button"
                    onClick={() => {
                      handleOpenHourChange(10);
                      handleCloseHourChange(14);
                    }}
                    className="text-[10px] font-extrabold normal-case bg-white hover:bg-emerald-50 text-mo-blue border border-slate-300 px-2 py-0.5 rounded cursor-pointer"
                  >
                    Ajánlott visszaállítása (10–14)
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="flex items-center justify-between bg-white border border-slate-300 rounded p-2.5 sm:p-3">
                  <span className="text-xs font-bold text-slate-600">Nyitás:</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleOpenHourChange(Math.max(6, setupConfig.openHour - 1))} className="w-8 h-8 sm:w-7 sm:h-7 rounded bg-slate-200 hover:bg-slate-300 font-bold">-</button>
                    <span className="font-mono font-extrabold text-lg text-mo-blue">{setupConfig.openHour.toString().padStart(2, '0')}:00</span>
                    <button onClick={() => handleOpenHourChange(Math.min(12, setupConfig.openHour + 1))} className="w-8 h-8 sm:w-7 sm:h-7 rounded bg-slate-200 hover:bg-slate-300 font-bold">+</button>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-white border border-slate-300 rounded p-2.5 sm:p-3">
                  <span className="text-xs font-bold text-slate-600">Zárás:</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleCloseHourChange(Math.max(setupConfig.openHour + 2, setupConfig.closeHour - 1))} className="w-8 h-8 sm:w-7 sm:h-7 rounded bg-slate-200 hover:bg-slate-300 font-bold">-</button>
                    <span className="font-mono font-extrabold text-lg text-mo-blue">{setupConfig.closeHour.toString().padStart(2, '0')}:00</span>
                    <button onClick={() => handleCloseHourChange(Math.min(22, setupConfig.closeHour + 1))} className="w-8 h-8 sm:w-7 sm:h-7 rounded bg-slate-200 hover:bg-slate-300 font-bold">+</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {gameMode === 'normal' && (() => {
            const prof = getOfficeCareerProfile(setupConfig.selectedOffice);
            return (
              <div className="bg-blue-50/70 border border-mo-blue/30 rounded p-3.5 space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-extrabold text-mo-blue uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-building-columns"></i>
                    <span>Választott Hivatal Karrier-profilja</span>
                  </span>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded border ${prof.badgeClass}`}>
                    {prof.label}
                  </span>
                </div>
                <p className="text-[11px] text-slate-700 leading-snug">{prof.desc}</p>
                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div className="bg-white border border-slate-200 rounded p-2">
                    <div className="text-[9px] uppercase font-bold text-slate-500">Kezdőtőke</div>
                    <div className="font-mono font-extrabold text-mo-blue">{prof.startMoney.toLocaleString()} Ft</div>
                  </div>
                  <div className="bg-white border border-slate-200 rounded p-2">
                    <div className="text-[9px] uppercase font-bold text-slate-500">Ügyfélforgalom</div>
                    <div className="font-mono font-extrabold text-slate-800">{Math.round(prof.trafficMult * 100)}%</div>
                  </div>
                  <div className="bg-white border border-slate-200 rounded p-2">
                    <div className="text-[9px] uppercase font-bold text-slate-500">Napi alaprezsi</div>
                    <div className="font-mono font-extrabold text-red-700">{prof.baseRent.toLocaleString()} Ft+</div>
                  </div>
                </div>
              </div>
            );
          })()}

          {gameMode === 'clerk' && (
            <div className="bg-indigo-50 border border-indigo-300 rounded p-3.5 text-xs text-indigo-950">
              <strong>Ügyintézői Szolgálat (Hivatalnok Mód):</strong> Üljön be a <strong>1. számú ablak</strong> mögé egy <strong>08:00–12:00</strong> órás délelőtti műszakra! Vizsgálja át az ügyfél pultjára tett okmányokat, futtasson lekérdezést a <strong>KEK KH Integrált Ügyintézői Rendszer (IÜR)</strong> képernyőn, döntsön a pontos jogcímről, majd iktassa az ügyet az űrlapkóddal!
            </div>
          )}

          {gameMode === 'customer' && (() => {
            const savedRep = getSavedOfficeReputation(setupConfig.selectedOffice?.id);
            return (
              <div className="bg-sky-50/70 border-2 border-mo-cyan rounded p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200 pb-2.5">
                  <div>
                    <div className="text-xs font-extrabold text-mo-blue uppercase tracking-wide flex items-center gap-1.5">
                      <i className="fa-solid fa-calendar-days text-mo-cyan"></i>
                      <span>Belépési Mód — Helyszíni Sorszám vagy E-Időpont</span>
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      Kiválasztott hivatal hírneve: <strong className={`font-mono ${savedRep >= 75 ? 'text-emerald-700' : savedRep >= 45 ? 'text-amber-700' : 'text-red-700'}`}>{savedRep}%</strong>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCitizenSetupConfig(prev => ({ ...prev, mode: 'walkin' }))}
                    className={`p-3 rounded border-2 text-left transition-colors ${
                      citizenSetupConfig.mode === 'walkin'
                        ? 'bg-white border-mo-blue shadow-md a11y-invert'
                        : 'bg-white/60 border-slate-300 hover:border-mo-blue/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-extrabold text-xs text-slate-800">
                      <span><i className="fa-solid fa-person-walking mr-1.5 text-mo-blue"></i>Helyszíni „Beeső” Ügyfél</span>
                      {citizenSetupConfig.mode === 'walkin' && <i className="fa-solid fa-circle-check text-mo-blue"></i>}
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                      Szabadon választott érkezési napszak és bármilyen helyszíni ügykör vagy többablakos lánc (normál várakozási idővel).
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCitizenSetupConfig(prev => ({ ...prev, mode: 'eAppointment' }))}
                    className={`p-3 rounded border-2 text-left transition-colors ${
                      citizenSetupConfig.mode === 'eAppointment'
                        ? 'bg-white border-mo-cyan shadow-md a11y-invert'
                        : 'bg-white/60 border-slate-300 hover:border-mo-cyan/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-extrabold text-xs text-slate-800">
                      <span><i className="fa-solid fa-calendar-check mr-1.5 text-mo-cyan"></i>Előzetes E-Időpontfoglalás</span>
                      {citizenSetupConfig.mode === 'eAppointment' && <i className="fa-solid fa-circle-check text-mo-cyan"></i>}
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                      Kap egy 6 jegyű KAÜ PIN-kódot egy fix idősávra: a kioszkban beütve <strong>E-xxx elsőbbségi</strong> sorszámot kap!
                    </p>
                  </button>
                </div>

                {citizenSetupConfig.mode === 'walkin' ? (
                  <div className="bg-white border border-slate-300 rounded p-3 space-y-2">
                    <label className="text-[11px] font-extrabold text-slate-700 uppercase block">
                      Érkezési időpont / Várótermi hangulat:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {CITIZEN_WALKIN_PRESETS.map(preset => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setCitizenSetupConfig(prev => ({ ...prev, walkinPreset: preset.id }))}
                          className={`px-3 py-2 rounded border text-left text-xs transition-colors ${
                            citizenSetupConfig.walkinPreset === preset.id
                              ? 'bg-blue-50 border-mo-blue font-extrabold text-mo-blue a11y-invert'
                              : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{preset.label}</span>
                            <span className="font-mono text-[10px] opacity-80">{preset.timeLabel}</span>
                          </div>
                          <div className="text-[10px] font-normal text-slate-500 mt-0.5">{preset.hint}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="bg-white border border-mo-cyan/60 rounded p-3.5 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-extrabold text-slate-700 uppercase block mb-1">Lefoglalt idősáv:</label>
                        <select
                          value={citizenSetupConfig.slotIndex}
                          onChange={(e) => setCitizenSetupConfig(prev => ({ ...prev, slotIndex: parseInt(e.target.value, 10) }))}
                          className="w-full border border-slate-300 rounded px-2.5 py-2 text-xs font-bold bg-slate-50"
                        >
                          {CITIZEN_E_APPOINTMENT_SLOTS.map((slot, idx) => (
                            <option key={idx} value={idx}>{slot.label} ({slot.desc})</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] font-extrabold text-slate-700 uppercase block mb-1">Ügyintézés tárgya:</label>
                        <select
                          value={citizenSetupConfig.bookingKind === 'chain' ? `chain:${citizenSetupConfig.bookingChainId}` : `cat:${citizenSetupConfig.bookingCategoryId}`}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (val.startsWith('chain:')) {
                              setCitizenSetupConfig(prev => ({ ...prev, bookingKind: 'chain', bookingChainId: val.slice(6) }));
                            } else {
                              setCitizenSetupConfig(prev => ({ ...prev, bookingKind: 'category', bookingCategoryId: parseInt(val.slice(4), 10) }));
                            }
                          }}
                          className="w-full border border-slate-300 rounded px-2.5 py-2 text-xs font-bold bg-slate-50"
                        >
                          <optgroup label="Normál hatósági ügykörök">
                            {CATEGORIES.map(c => (
                              <option key={c.id} value={`cat:${c.id}`}>{c.code} — {c.name}</option>
                            ))}
                          </optgroup>
                          <optgroup label="Többlépcsős ügyintézési láncok (1. lépés)">
                            {CITIZEN_CASE_CHAINS.map(ch => (
                              <option key={ch.id} value={`chain:${ch.id}`}>LÁNC — {ch.title}</option>
                            ))}
                          </optgroup>
                        </select>
                      </div>
                    </div>

                    {citizenSetupConfig.bookingKind === 'chain' && citizenSetupConfig.slotIndex >= 3 && (
                      <div className="bg-red-50 border border-red-300 text-red-900 rounded px-3 py-2 text-[11px] leading-snug flex items-start gap-2">
                        <i className="fa-solid fa-clock text-red-600 mt-0.5 shrink-0"></i>
                        <span>
                          <strong>Késői idősáv figyelmeztetés:</strong> A Kormányablak <strong>16:00-kor bezár</strong>, és a 2–3. lépésnél már normál sorba kerül! Ha zárásig nem ér végig a láncon, a látogatás félbeszakad (Game Over).
                        </span>
                      </div>
                    )}

                    <div className="bg-amber-50 border border-amber-300 rounded px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="text-amber-900 font-bold">KAÜ Foglalási PIN-kódja:</span>{' '}
                        <strong className="font-mono text-base text-slate-900 bg-white px-2 py-0.5 rounded border border-amber-300 ml-1">{citizenSetupConfig.pin}</strong>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCitizenSetupConfig(prev => ({ ...prev, pin: generateBookingPin() }))}
                        className="text-[11px] font-bold text-mo-blue hover:underline flex items-center gap-1"
                      >
                        <i className="fa-solid fa-rotate"></i> Új PIN generálása
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {activeModeBonusLabels.length > 0 && (
            <div
              data-setup-story-bonuses="true"
              className="bg-emerald-50 border border-emerald-300 border-l-4 border-l-emerald-600 rounded-[2px] px-3 py-2.5 text-xs text-emerald-950 space-y-1"
            >
              <div className="font-extrabold flex items-center gap-1.5">
                <i className="fa-solid fa-gift text-emerald-700"></i>
                <span>Aktív Karrierút-bónuszok erre a módra:</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeModeBonusLabels.map((label, idx) => (
                  <span
                    key={idx}
                    className="bg-white border border-emerald-300 text-emerald-900 font-bold text-[10.5px] px-2 py-0.5 rounded-[2px]"
                  >
                    ✓ {label}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              id="tutorial-setup-start"
              onClick={startGame}
              className={`w-full sm:w-auto bg-mo-blue hover:bg-mo-blue-dark text-white font-extrabold text-sm py-3 px-7 rounded shadow-md transition-transform active:scale-95 ${
                isTutorialSetup ? 'tutorial-spotlight' : ''
              }`}
            >
              {gameMode === 'customer'
                ? 'Belépés a Kormányablakba →'
                : gameMode === 'challenge'
                ? 'Küldetés Indítása →'
                : 'Hivatal Megnyitása →'}
            </button>
          </div>
            </div>
          </div>
        </div>
      </div>
      {renderSzechenyiBadge()}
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
      <TutorialBriefingModal
        isOpen={isTutorialSetup && tutorialBriefingOpen}
        step={TUTORIAL_STEPS[tutorialStep]}
        day={0}
        onClose={closeTutorialBriefingCb}
      />
      {renderEnglishEasterEggModal()}
    </div>
  );
}
