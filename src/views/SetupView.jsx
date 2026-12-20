import { AchievementsModal } from '../components/AchievementsModal';
import { AltCoatOfArmsIcon, OktatasiBagolyIcon } from '../components/BrandIcons';
import { CitizenPassportModal } from '../components/CitizenPassportModal';
import { ManagerDiplomaModal } from '../components/ManagerDiplomaModal';
import { OfficeSelectorList } from '../components/OfficeSelectorList';
import { PrivacyCookieModal } from '../components/PrivacyCookieModal';
import { CATEGORIES } from '../data/categories';
import { CHALLENGE_SCENARIOS } from '../data/challenges';
import { CITIZEN_CASE_CHAINS, CITIZEN_E_APPOINTMENT_SLOTS, CITIZEN_WALKIN_PRESETS, TOTAL_CITIZEN_STAMPS } from '../data/citizenMode';
import { ALL_REGIONS, REAL_OFFICES } from '../data/offices';
import { generateBookingPin, getOfficeCareerProfile } from '../engine/simulation';
import { getSavedOfficeReputation } from '../engine/storage';

const MODE_LABELS = {
  normal: 'Hivatalvezetői Karrier',
  tutorial: 'Hivatalvezetői Betanulás',
  customer: 'Állampolgári Vizit',
  challenge: 'Küldetések',
  sandbox: 'Rendkívüli Hatáskör (Sandbox)',
  clerk: 'Ügyintézői Szolgálat',
};

const MODE_CODE = {
  normal: 'KIR-01',
  tutorial: 'OKT-00',
  customer: 'UGY-03',
  challenge: 'KUL-04',
  sandbox: 'SBX-99',
  clerk: 'ABK-02',
};

export default function SetupView({
  achievementsModalOpen,
  acknowledgePrivacyCb,
  changeDiplomaHolderNameCb,
  changePassportHolderNameCb,
  citizenPassport,
  citizenSetupConfig,
  closeAchievementsModalCb,
  closeDiplomaModalCb,
  closePassportModalCb,
  closePrivacyModalCb,
  completedChallenges = [],
  diplomaModalOpen,
  downloadDiplomaPdfCb,
  downloadDiplomaPngCb,
  filteredOffices,
  gameMode,
  handleCloseHourChange,
  handleExportPassportJsonCb,
  handleOpenHourChange,
  managerDiploma,
  officeRegionFilter,
  officeSearch,
  openAchievementsFromDiplomaCb,
  openCareerDiplomaFromAchievementsCb,
  openDiplomaFromAchievementsCb,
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
  selectOfficeCb,
  selectedChallengeId,
  setCitizenSetupConfig,
  setGameState,
  setOfficeRegionFilter,
  setOfficeSearch,
  setPassportModalOpen,
  setSelectedChallengeId,
  setupConfig,
  startGame,
  triggerPassportImportCb,
  unlockedAchievements,
}) {
  const modeLabel = MODE_LABELS[gameMode] || 'Kormányablak';
  const modeCode = MODE_CODE[gameMode] || 'HIV-00';
  const isChallenge = gameMode === 'challenge';

  return (
    <div className="min-h-screen flex flex-col md:flex-row desk-wood-bg text-ink">
      {renderHiddenFileInput()}
      {renderLeftIconStrip()}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sötét dió/grafit hivatalos fejléc vörös tintacsíkkal */}
        <header className="bg-[#1e221d] text-[#f3ebd8] border-b-2 border-mo-red px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="hidden sm:flex flex-col items-center justify-center bg-paper border border-ink px-2 py-1 shrink-0 shadow-[2px_2px_0_rgba(0,0,0,0.35)]">
              <AltCoatOfArmsIcon className="w-3.5 h-6 inline-block" />
            </div>
            <div className="min-w-0">
              <div className="hidden sm:flex items-center gap-2 text-[9.5px] font-mono uppercase tracking-[0.14em] text-[#c9bca2] leading-none mb-0.5">
                <span>IKT: {modeCode}/2026</span>
                <span>•</span>
                <span>{modeLabel}</span>
              </div>
              <h1 className="gov-serif text-[15px] sm:text-xl font-bold text-[#faf6ec] tracking-tight leading-tight truncate">
                <span className="sm:hidden">Kirendelési Okirat</span>
                <span className="hidden sm:inline">Hivatali Kirendelési és Működési Okirat</span>
              </h1>
              <div className="text-[10px] font-mono text-[#bfb49d] truncate">
                {REAL_OFFICES.length} magyarországi Kormányablak • <span className="sm:hidden">{modeLabel}</span><span className="hidden sm:inline">Szolgálati beosztási jegyzék</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setGameState('menu')}
              className="tactile-btn text-[11px] font-bold font-mono uppercase tracking-wide text-ink bg-paper hover:bg-paper-warm border-[1.5px] border-ink px-2.5 py-1.5 rounded-[2px] whitespace-nowrap"
            >
              ← Vissza
            </button>
            {renderMobileMenuButton()}
          </div>
        </header>

        {/* Fő asztali papírdosszié munkaterület */}
        <div className="flex-1 overflow-y-auto px-2.5 sm:px-5 md:px-7 py-3 sm:py-6 pb-28 sm:pb-36">
          <div className="max-w-5xl mx-auto">
            {/* Dossziéfül */}
            <div className="flex flex-wrap items-end justify-between gap-2 px-1">
              <div className="inline-flex items-center gap-2 bg-paper border-[1.5px] border-ink border-b-0 rounded-t-[3px] px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-[0.12em] text-ink relative z-10 -mb-[1.5px]">
                <span className="w-2 h-2 rounded-full bg-mo-red inline-block"></span>
                <span>{isChallenge ? 'Küldetésdosszié' : 'Szolgálati lap'} • {modeCode}</span>
              </div>
              <div className="hidden sm:flex items-center gap-2 pb-1 text-[10px] font-mono uppercase tracking-wider text-[#e2d8c2]">
                <span>01. Mód: {modeLabel}</span>
                <span>→</span>
                <span className="text-[#f5c84c] font-bold">02. Hivataljegyzék</span>
                <span>→</span>
                <span>03. Indítás</span>
              </div>
            </div>

            {/* Fő merített papírlap */}
            <div className="paper-sheet rounded-[3px] rounded-tl-none p-3 sm:p-5 md:p-6 space-y-5 relative">
              {/* Fejléc csík az okiraton belül */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-ink pb-3">
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#6d624d] font-bold">
                    Magyar Köztársasági Paródia • Közigazgatási Nyilvántartás
                  </div>
                  <h2 className="gov-serif text-base sm:text-xl font-extrabold text-ink leading-tight mt-0.5">
                    {isChallenge ? 'Küldetéskijelölő és Helyszínválasztó' : 'Hivatali Helyszín és Működési Rend'}
                  </h2>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="rubber-stamp text-mo-red text-[9.5px] sm:text-[10px] px-2 py-0.5">
                    {modeLabel}
                  </span>
                </div>
              </div>

              {/* 01. KÜLDETÉSKÁRTYÁK (MINDIG A HIVATALLISTA FELETT!) */}
              {isChallenge && (
                <section className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-mo-border pb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono font-bold text-[11px] bg-[#1e221d] text-[#f5c84c] px-1.5 py-0.5 rounded-[2px] shrink-0">
                        01.
                      </span>
                      <h3 className="gov-serif text-sm sm:text-base font-extrabold text-ink flex items-center gap-1.5">
                        <i className="fa-solid fa-trophy text-mo-amber text-xs"></i>
                        <span>Válasszon Küldetést</span>
                      </h3>
                    </div>
                    <span className="text-[10.5px] font-bold text-ink bg-paper-warm border-[1.5px] border-ink px-2 py-0.5 rounded-[2px] font-mono shrink-0">
                      {completedChallenges.length}/{CHALLENGE_SCENARIOS.length} teljesítve
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {CHALLENGE_SCENARIOS.map((sc, idx) => {
                      const selected = selectedChallengeId === sc.id;
                      const completed = completedChallenges.includes(sc.id);
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          data-challenge-id={sc.id}
                          onClick={() => setSelectedChallengeId(sc.id)}
                          className={`text-left rounded-[2px] p-3 sm:p-3.5 transition-colors relative ${
                            selected
                              ? 'bg-[#f7ebd2] border-2 border-mo-red shadow-[3px_3px_0_rgba(168,36,32,0.28)]'
                              : 'paper-card hover:bg-paper-warm'
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-1.5">
                            <div className="min-w-0 flex-1">
                              <div className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-[#6d624d]">
                                ÜGYIRAT № K-{String(idx + 1).padStart(2, '0')}
                              </div>
                              <div className="gov-serif font-extrabold text-sm text-ink flex items-center gap-1.5 min-w-0 leading-snug mt-0.5">
                                <i className={`fa-solid ${sc.icon} ${selected ? 'text-mo-red' : 'text-mo-blue'} shrink-0 text-xs`}></i>
                                <span>{sc.title}</span>
                              </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-1 shrink-0">
                              {completed && (
                                <span className="text-[9.5px] font-mono font-bold bg-mo-green-bg text-mo-green-dark border border-mo-green-border px-1.5 py-0.5 rounded-[2px]">
                                  ✓ Kész
                                </span>
                              )}
                              {sc.exclusiveAchievementId && (
                                <span className="text-[9.5px] font-mono font-bold bg-mo-red-bg text-mo-red-dark border border-mo-red-border px-1.5 py-0.5 rounded-[2px]">
                                  Exkluzív kitüntetés
                                </span>
                              )}
                              <span className={`text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded-[2px] border ${sc.badgeClass}`}>
                                {sc.difficulty}
                              </span>
                            </div>
                          </div>
                          <div className="text-[11px] text-[#453d30] mt-1.5 leading-snug">{sc.subtitle}</div>
                          <div className="gov-notice text-[10.5px] font-semibold text-[#3b2800] rounded-none px-2.5 py-1.5 mt-2.5 leading-snug">
                            {sc.goalSummary}
                          </div>
                          {selected && (
                            <div className="mt-2 flex justify-end">
                              <span className="rubber-stamp text-mo-red text-[8.5px] px-1.5 py-0.5">
                                Kijelölve
                              </span>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 02. VÁRMEGYE, KERESŐ ÉS HIVATALJEGYZÉK */}
              <section className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-mo-border pb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono font-bold text-[11px] bg-[#1e221d] text-[#f5c84c] px-1.5 py-0.5 rounded-[2px] shrink-0">
                      {isChallenge ? '02.' : '01.'}
                    </span>
                    <h3 className="gov-serif text-sm sm:text-base font-extrabold text-ink">
                      {isChallenge
                        ? `Helyszín kiválasztása (opcionális)`
                        : 'Kormányablak kiválasztása'}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-[#6d624d] truncate max-w-full">
                    Aktív: <strong className="text-ink">{setupConfig.selectedOffice?.name || REAL_OFFICES[0].name}</strong>
                  </span>
                </div>

                {/* Vármegye és kereső */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-[#4d4436] uppercase tracking-wider mb-1">
                      Vármegye / Budapest
                    </label>
                    <select
                      value={officeRegionFilter}
                      onChange={(e) => setOfficeRegionFilter(e.target.value)}
                      className="w-full border-[1.5px] border-ink rounded-[2px] px-3 py-2 text-xs font-semibold bg-[#fffdf8] text-ink focus:outline-none focus:border-mo-red"
                    >
                      <option value="ALL">Összes vármegye ({REAL_OFFICES.length} Kormányablak)</option>
                      {ALL_REGIONS.map(r => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-[#4d4436] uppercase tracking-wider mb-1">
                      Keresés (település, irányítószám, utca)
                    </label>
                    <input
                      type="text"
                      value={officeSearch}
                      onChange={(e) => setOfficeSearch(e.target.value)}
                      placeholder="Pl. Szeged, 1133, Kossuth..."
                      className="w-full border-[1.5px] border-ink rounded-[2px] px-3 py-2 text-xs font-mono bg-[#fffdf8] text-ink placeholder:text-[#8c7f68] focus:outline-none focus:border-mo-red"
                    />
                  </div>
                </div>

                {/* Hivataljegyzék */}
                <OfficeSelectorList
                  offices={filteredOffices}
                  selectedOfficeId={setupConfig.selectedOffice?.id}
                  onSelectOffice={selectOfficeCb}
                />
              </section>

              {/* NYITVATARTÁS (Karrier és Sandbox módban) */}
              {(gameMode === 'normal' || gameMode === 'sandbox') && (
                <section className="bg-paper-warm border-[1.5px] border-mo-border-strong rounded-[2px] p-3 sm:p-4 space-y-2.5">
                  <div className="flex items-center gap-2 border-b border-mo-border pb-1.5">
                    <span className="font-mono font-bold text-[11px] bg-[#1e221d] text-[#f5c84c] px-1.5 py-0.5 rounded-[2px] shrink-0">
                      02.
                    </span>
                    <div className="gov-serif text-xs sm:text-sm font-extrabold text-ink uppercase tracking-wide">
                      Napi Hivatali Nyitvatartás
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="flex items-center justify-between bg-[#fffdf8] border-[1.5px] border-ink rounded-[2px] p-2.5 sm:p-3">
                      <span className="text-xs font-mono font-bold text-[#4d4436] uppercase">Nyitás:</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenHourChange(Math.max(6, setupConfig.openHour - 1))}
                          className="tactile-btn w-8 h-8 sm:w-7 sm:h-7 rounded-[2px] border border-ink bg-paper-manila hover:bg-[#d1c3a3] font-mono font-bold text-ink"
                        >-</button>
                        <span className="font-mono font-extrabold text-lg bg-[#1e221d] text-[#f5c84c] px-2 py-0.5 rounded-[2px]">
                          {setupConfig.openHour.toString().padStart(2, '0')}:00
                        </span>
                        <button
                          type="button"
                          onClick={() => handleOpenHourChange(Math.min(12, setupConfig.openHour + 1))}
                          className="tactile-btn w-8 h-8 sm:w-7 sm:h-7 rounded-[2px] border border-ink bg-paper-manila hover:bg-[#d1c3a3] font-mono font-bold text-ink"
                        >+</button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-[#fffdf8] border-[1.5px] border-ink rounded-[2px] p-2.5 sm:p-3">
                      <span className="text-xs font-mono font-bold text-[#4d4436] uppercase">Zárás:</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCloseHourChange(Math.max(setupConfig.openHour + 2, setupConfig.closeHour - 1))}
                          className="tactile-btn w-8 h-8 sm:w-7 sm:h-7 rounded-[2px] border border-ink bg-paper-manila hover:bg-[#d1c3a3] font-mono font-bold text-ink"
                        >-</button>
                        <span className="font-mono font-extrabold text-lg bg-[#1e221d] text-[#f5c84c] px-2 py-0.5 rounded-[2px]">
                          {setupConfig.closeHour.toString().padStart(2, '0')}:00
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCloseHourChange(Math.min(22, setupConfig.closeHour + 1))}
                          className="tactile-btn w-8 h-8 sm:w-7 sm:h-7 rounded-[2px] border border-ink bg-paper-manila hover:bg-[#d1c3a3] font-mono font-bold text-ink"
                        >+</button>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* Hivatal karrier-profilja */}
              {gameMode === 'normal' && (() => {
                const prof = getOfficeCareerProfile(setupConfig.selectedOffice);
                return (
                  <div className="paper-card p-3.5 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-mo-border pb-1.5">
                      <span className="gov-serif font-extrabold text-ink flex items-center gap-1.5">
                        <i className="fa-solid fa-building-columns text-mo-blue"></i>
                        <span>Választott Hivatal Karrier-profilja</span>
                      </span>
                      <span className={`text-[10px] font-mono font-extrabold px-2 py-0.5 rounded-[2px] border ${prof.badgeClass}`}>
                        {prof.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#453d30] leading-snug">{prof.desc}</p>
                    <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                      <div className="bg-[#fffdf8] border border-mo-border-strong rounded-[2px] p-2">
                        <div className="text-[9px] font-mono uppercase font-bold text-[#6d624d]">Kezdőtőke</div>
                        <div className="font-mono font-extrabold text-mo-blue">{prof.startMoney.toLocaleString()} Ft</div>
                      </div>
                      <div className="bg-[#fffdf8] border border-mo-border-strong rounded-[2px] p-2">
                        <div className="text-[9px] font-mono uppercase font-bold text-[#6d624d]">Ügyfélforgalom</div>
                        <div className="font-mono font-extrabold text-ink">{Math.round(prof.trafficMult * 100)}%</div>
                      </div>
                      <div className="bg-[#fffdf8] border border-mo-border-strong rounded-[2px] p-2">
                        <div className="text-[9px] font-mono uppercase font-bold text-[#6d624d]">Napi alaprezsi</div>
                        <div className="font-mono font-extrabold text-mo-red-dark">{prof.baseRent.toLocaleString()} Ft+</div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Betanulás (Tutorial) adatlap */}
              {gameMode === 'tutorial' && (
                <div className="border-[1.5px] border-mo-green-dark rounded-[2px] overflow-hidden">
                  <div className="bg-paper px-3 py-2 flex items-center justify-between gap-2 border-b border-mo-green-border">
                    <div className="flex items-center gap-2.5">
                      <OktatasiBagolyIcon className="w-9 h-9 shrink-0" />
                      <div>
                        <div className="gov-serif text-xs font-extrabold text-ink uppercase tracking-tight leading-none">
                          Oktatási Központ
                        </div>
                        <div className="text-[10px] font-mono font-bold text-mo-green-dark uppercase tracking-wider mt-0.5">
                          Hivatalvezetői Betanulás • Képzési Program
                        </div>
                      </div>
                    </div>
                    <span className="bg-mo-green text-white text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-[2px] uppercase a11y-invert shrink-0">
                      Gyakorlati mód
                    </span>
                  </div>
                  <div className="bg-mo-green-bg p-3 text-xs text-ink leading-relaxed">
                    <strong className="text-mo-green-dark">Nincs üresjárat — próbáljon ki minden funkciót élesben!</strong> Két pörgős <strong>gyakorló műszak</strong> során kötelezően kipróbálja a Hivatali Menüt, a <strong>3 sebességfokozatot</strong>, a presszókávét, a hiánypótlást, a nap végi beruházásokat (<strong>ügykör, szakvizsga, háttérszolgálat</strong>), valamint a szerverhiba-elhárítást.
                  </div>
                </div>
              )}

              {/* Ügyintézői mód adatlap */}
              {gameMode === 'clerk' && (
                <div className="gov-notice px-3.5 py-3 text-xs text-ink leading-relaxed">
                  <strong className="gov-serif text-sm text-mo-blue-dark mr-1.5">Ügyintézői Szolgálat (Hivatalnok Mód):</strong>
                  Üljön be az <strong>1. számú ablak</strong> mögé egy <strong>08:00–12:00</strong> órás délelőtti műszakra! Vizsgálja át az ügyfél pultjára tett okmányokat, futtasson lekérdezést a <strong>KEK KH Integrált Ügyintézői Rendszer (IÜR)</strong> képernyőn, döntsön a pontos jogcímről, majd iktassa az ügyet az űrlapkóddal!
                </div>
              )}

              {/* Állampolgári mód beállításai */}
              {gameMode === 'customer' && (() => {
                const savedRep = getSavedOfficeReputation(setupConfig.selectedOffice?.id);
                return (
                  <div className="bg-paper-warm border-2 border-ink rounded-[2px] p-3.5 sm:p-4 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-mo-border pb-2.5">
                      <div>
                        <div className="gov-serif text-xs sm:text-sm font-extrabold text-ink uppercase tracking-wide flex items-center gap-1.5">
                          <i className="fa-solid fa-calendar-days text-mo-blue"></i>
                          <span>Belépési Mód — Helyszíni Sorszám vagy E-Időpont</span>
                        </div>
                        <div className="text-[11px] font-mono text-[#4d4436] mt-0.5">
                          Kiválasztott hivatal hírneve: <strong className={`${savedRep >= 75 ? 'text-mo-green' : savedRep >= 45 ? 'text-mo-amber' : 'text-mo-red'}`}>{savedRep}%</strong>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPassportModalOpen(true)}
                        className="tactile-btn bg-paper hover:bg-mo-red-bg text-mo-red-dark border-[1.5px] border-mo-red px-2.5 py-1.5 rounded-[2px] text-[11px] font-mono font-bold flex items-center gap-1.5"
                      >
                        <i className="fa-solid fa-passport text-mo-red"></i>
                        <span>Útlevél ({Object.keys(citizenPassport.stamps || {}).length}/{TOTAL_CITIZEN_STAMPS} pecsét)</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setCitizenSetupConfig(prev => ({ ...prev, mode: 'walkin' }))}
                        className={`p-3 rounded-[2px] text-left ${
                          citizenSetupConfig.mode === 'walkin'
                            ? 'bg-[#f7ebd2] border-2 border-mo-red shadow-[2px_2px_0_rgba(168,36,32,0.28)] a11y-invert'
                            : 'bg-[#fffdf8] border-[1.5px] border-mo-border-strong hover:border-ink'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 gov-serif font-extrabold text-xs text-ink">
                          <span><i className="fa-solid fa-person-walking mr-1.5 text-mo-blue"></i>Helyszíni „Beeső” Ügyfél</span>
                          {citizenSetupConfig.mode === 'walkin' && <i className="fa-solid fa-stamp text-mo-red"></i>}
                        </div>
                        <p className="text-[11px] text-[#453d30] mt-1 leading-snug">
                          Szabadon választott érkezési napszak és bármilyen helyszíni ügykör vagy többablakos lánc (normál várakozási idővel).
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCitizenSetupConfig(prev => ({ ...prev, mode: 'eAppointment' }))}
                        className={`p-3 rounded-[2px] text-left ${
                          citizenSetupConfig.mode === 'eAppointment'
                            ? 'bg-[#f7ebd2] border-2 border-mo-red shadow-[2px_2px_0_rgba(168,36,32,0.28)] a11y-invert'
                            : 'bg-[#fffdf8] border-[1.5px] border-mo-border-strong hover:border-ink'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 gov-serif font-extrabold text-xs text-ink">
                          <span><i className="fa-solid fa-calendar-check mr-1.5 text-mo-blue"></i>Előzetes E-Időpontfoglalás</span>
                          {citizenSetupConfig.mode === 'eAppointment' && <i className="fa-solid fa-stamp text-mo-red"></i>}
                        </div>
                        <p className="text-[11px] text-[#453d30] mt-1 leading-snug">
                          Kap egy 6 jegyű KAÜ PIN-kódot egy fix idősávra: a kioszkban beütve <strong>E-xxx elsőbbségi</strong> sorszámot kap!
                        </p>
                      </button>
                    </div>

                    {citizenSetupConfig.mode === 'walkin' ? (
                      <div className="bg-[#fffdf8] border-[1.5px] border-mo-border-strong rounded-[2px] p-3 space-y-2">
                        <label className="text-[10.5px] font-mono font-bold text-[#4d4436] uppercase block">
                          Érkezési időpont / Várótermi hangulat:
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {CITIZEN_WALKIN_PRESETS.map(preset => (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() => setCitizenSetupConfig(prev => ({ ...prev, walkinPreset: preset.id }))}
                              className={`px-3 py-2 rounded-[2px] border text-left text-xs ${
                                citizenSetupConfig.walkinPreset === preset.id
                                  ? 'bg-[#f7ebd2] border-2 border-mo-red font-extrabold text-ink a11y-invert'
                                  : 'bg-paper border-mo-border hover:bg-paper-warm text-[#453d30]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span>{preset.label}</span>
                                <span className="font-mono text-[10px] opacity-80">{preset.timeLabel}</span>
                              </div>
                              <div className="text-[10px] font-normal text-[#6d624d] mt-0.5">{preset.hint}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="bg-[#fffdf8] border-[1.5px] border-ink rounded-[2px] p-3.5 space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-[10px] font-mono font-bold text-[#4d4436] uppercase block mb-1">Lefoglalt idősáv:</label>
                            <select
                              value={citizenSetupConfig.slotIndex}
                              onChange={(e) => setCitizenSetupConfig(prev => ({ ...prev, slotIndex: parseInt(e.target.value, 10) }))}
                              className="w-full border-[1.5px] border-ink rounded-[2px] px-2.5 py-2 text-xs font-bold bg-paper text-ink"
                            >
                              {CITIZEN_E_APPOINTMENT_SLOTS.map((slot, idx) => (
                                <option key={idx} value={idx}>{slot.label} ({slot.desc})</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="text-[10px] font-mono font-bold text-[#4d4436] uppercase block mb-1">Ügyintézés tárgya:</label>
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
                              className="w-full border-[1.5px] border-ink rounded-[2px] px-2.5 py-2 text-xs font-bold bg-paper text-ink"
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
                          <div className="bg-mo-red-bg border border-mo-red-border text-mo-red-dark rounded-[2px] px-3 py-2 text-[11px] leading-snug flex items-start gap-2">
                            <i className="fa-solid fa-clock text-mo-red mt-0.5 shrink-0"></i>
                            <span>
                              <strong>Késői idősáv figyelmeztetés:</strong> A Kormányablak <strong>16:00-kor bezár</strong>, és a 2–3. lépésnél már normál sorba kerül! Ha zárásig nem ér végig a láncon, a látogatás félbeszakad (Game Over).
                            </span>
                          </div>
                        )}

                        <div className="gov-notice px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div>
                            <span className="text-[#3b2800] font-bold">KAÜ Foglalási PIN-kódja:</span>{' '}
                            <strong className="font-mono text-base text-[#f5c84c] bg-[#1e221d] px-2 py-0.5 rounded-[2px] ml-1">{citizenSetupConfig.pin}</strong>
                          </div>
                          <button
                            type="button"
                            onClick={() => setCitizenSetupConfig(prev => ({ ...prev, pin: generateBookingPin() }))}
                            className="text-[11px] font-mono font-bold text-mo-blue hover:underline flex items-center gap-1"
                          >
                            <i className="fa-solid fa-rotate"></i> Új PIN generálása
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Indító pecsétsor */}
              <div className="perforated-rule"></div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="hidden sm:block text-[10.5px] font-mono text-[#6d624d]">
                  Záradék: A műszak megkezdése előtt ellenőrizze a beosztást.
                </div>
                <button
                  onClick={startGame}
                  className="tactile-btn w-full sm:w-auto bg-mo-red hover:bg-mo-red-dark text-[#faf6ec] border-[1.5px] border-ink font-mono font-bold uppercase tracking-wider text-xs sm:text-[13px] py-2.5 px-7 rounded-[2px] a11y-invert flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-stamp text-xs"></i>
                  <span>
                    {gameMode === 'customer'
                      ? 'Belépés a Kormányablakba →'
                      : gameMode === 'challenge'
                      ? 'Küldetés Indítása →'
                      : 'Hivatal Megnyitása →'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sötét alsó lábléc */}
        <footer className="hidden md:flex bg-[#1e221d] text-[#c9bca2] border-t-2 border-mo-red text-[10px] font-mono tracking-wider uppercase py-2 px-4 items-center justify-center gap-3 shrink-0 select-none">
          <span>Kormányablak Szimulátor</span>
          <span className="text-[#5e5645]">|</span>
          <span>Nem valódi ügyintézés (Paródia)</span>
          <span className="text-[#5e5645]">|</span>
          <span>Adatvédelmi tájékoztató</span>
        </footer>
      </div>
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
      {renderEnglishEasterEggModal()}
    </div>
  );
}
