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
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white text-[#1c1c1c]">
      {renderHiddenFileInput()}
      {renderLeftIconStrip()}
      <div className="flex-1 flex flex-col min-w-0">
        {/* KIA felső kék csík és fehér címsor */}
        <div className="h-2.5 bg-mo-blue-dark shrink-0"></div>
        <header className="bg-white border-b border-mo-border px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 shrink-0 relative">
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden sm:flex flex-col items-center justify-center bg-white border border-mo-border px-2.5 py-1.5 shadow-[0_2px_4px_rgba(0,0,0,0.08)] shrink-0">
              <AltCoatOfArmsIcon className="w-4 h-7 inline-block" />
              <span className="text-[7.5px] font-bold tracking-widest text-slate-700 uppercase mt-0.5 leading-none">
                Kormányablak
              </span>
            </div>
            <div className="min-w-0">
              <h1 className="gov-serif text-sm sm:text-xl text-mo-blue tracking-wide uppercase font-normal leading-tight">
                <span className="sm:hidden">Hivatalbeállító</span>
                <span className="hidden sm:inline">Központi Hivatalbeállító Alkalmazás</span>
              </h1>
              <div className="text-[10px] sm:text-[10.5px] text-slate-600 truncate">
                {REAL_OFFICES.length} valós magyarországi Kormányablak
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setGameState('menu')}
              className="text-[11px] font-bold text-mo-blue hover:underline border border-mo-border-strong bg-white hover:bg-mo-surface px-2.5 py-1.5 rounded-[2px] whitespace-nowrap"
            >
              ← Vissza
            </button>
            {renderMobileMenuButton()}
          </div>
        </header>

        {/* KIA fő tartalom: bal oldali lépésjelző + jobb szürke panel */}
        <div className="flex-1 overflow-y-auto px-2.5 sm:px-5 md:px-7 py-3 sm:py-5 pb-28 sm:pb-36 bg-white">
          <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-4 items-stretch lg:items-start">
            {/* Bal oldali KIA lépésjelző oszlop (desktop) */}
            <aside className="hidden lg:flex lg:flex-col w-[228px] shrink-0 gap-2.5 select-none">
              {/* 1. lépés */}
              <div className="border border-mo-blue-dark bg-white">
                <div className="bg-mo-blue-dark text-white flex items-center min-h-[38px] relative">
                  <span className="gov-kia-flag bg-mo-ribbon-green text-white font-bold text-xs w-7 h-9 -mt-0.5 flex items-start justify-center pt-1.5 shrink-0 ml-1.5 self-start">1</span>
                  <span className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-wide flex-1 text-center">Bejelentkezés</span>
                </div>
                <div className="px-2.5 py-2 text-[10.5px] flex items-center justify-between text-[#1c1c1c]">
                  <span>Szimulált ügyfél</span>
                  <span className="text-mo-blue font-bold">Aktív</span>
                </div>
              </div>
              {/* 2. lépés */}
              <div className="border border-mo-blue-dark bg-white">
                <div className="bg-mo-blue-dark text-white flex items-center min-h-[38px] relative">
                  <span className="gov-kia-flag bg-mo-ribbon-green text-white font-bold text-xs w-7 h-9 -mt-0.5 flex items-start justify-center pt-1.5 shrink-0 ml-1.5 self-start">2</span>
                  <span className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-wide flex-1 text-center">Ügykör / Mód</span>
                </div>
                <div className="px-2.5 py-2 text-[10.5px] flex items-center justify-between gap-2 text-[#1c1c1c]">
                  <span className="font-semibold truncate">{modeLabel}</span>
                  <button type="button" onClick={() => setGameState('menu')} className="text-mo-blue font-bold hover:underline shrink-0">Módosít</button>
                </div>
              </div>
              {/* 3. lépés (aktív) */}
              <div className="bg-[#0054b4] text-white flex items-center min-h-[42px] relative shadow-[0_1px_2px_rgba(0,0,0,0.18)]">
                <span className="gov-kia-flag bg-mo-ribbon-green text-white font-bold text-xs w-7 h-9 -mt-0.5 flex items-start justify-center pt-1.5 shrink-0 ml-1.5 self-start">3</span>
                <span className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-wide flex-1 text-center leading-tight">Kormányablak választás</span>
              </div>
              {/* 4. lépés (inaktív) */}
              <div className="bg-[#969696] text-white flex items-center min-h-[38px] relative">
                <span className="gov-kia-flag bg-[#b3b3b3] text-white font-bold text-xs w-7 h-9 -mt-0.5 flex items-start justify-center pt-1.5 shrink-0 ml-1.5 self-start">4</span>
                <span className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-wide flex-1 text-center">Műszak indítása</span>
              </div>
              <div className="bg-[#969696] text-white flex items-center min-h-[38px] relative opacity-85">
                <span className="gov-kia-flag bg-[#b3b3b3] text-white font-bold text-xs w-7 h-9 -mt-0.5 flex items-start justify-center pt-1.5 shrink-0 ml-1.5 self-start">5</span>
                <span className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-wide flex-1 text-center">Visszaigazolás</span>
              </div>
            </aside>

            {/* Jobb oldali KIA szürke munkaterület */}
            <div className="flex-1 min-w-0 bg-mo-bg border border-mo-border p-2.5 sm:p-4 space-y-3.5">
              {/* KIA fehér kék-keretes címsáv */}
              <div className="bg-white border border-mo-blue rounded-[2px] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
                <h2 className="gov-serif text-sm sm:text-base text-mo-blue uppercase tracking-wide leading-tight">
                  Hivatali Helyszín és Működési Rend
                </h2>
                <span className="lg:hidden text-[10px] font-bold bg-mo-surface border border-mo-border text-mo-blue px-2 py-0.5 rounded-[2px]">
                  {modeLabel}
                </span>
              </div>

              <div className="bg-white border border-mo-border p-3 sm:p-4 space-y-3.5">
          {gameMode === 'challenge' && (
            <div className="bg-mo-surface border border-mo-border rounded-[2px] p-3 sm:p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2 border-b border-mo-blue pb-1.5">
                <div className="text-xs font-bold text-mo-blue uppercase tracking-wide flex items-center gap-1.5">
                  <i className="fa-solid fa-trophy text-mo-amber"></i> Válasszon Küldetést
                </div>
                <span className="text-[11px] font-bold text-[#1c1c1c] bg-white border border-mo-border-strong px-2 py-0.5 rounded-[2px] font-mono shrink-0">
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
                      className={`text-left rounded-[2px] p-2.5 sm:p-3 ${
                        selected
                          ? 'bg-[#e8f2fc] border-2 border-mo-blue'
                          : 'bg-white border border-mo-blue/70 hover:bg-[#f4f8fc] hover:border-mo-blue'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-1.5">
                        <div className="font-bold text-xs text-mo-blue flex items-center gap-1.5 min-w-0 leading-snug">
                          <i className={`fa-solid ${sc.icon} text-mo-blue shrink-0`}></i>
                          <span>{sc.title}</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1 shrink-0">
                          {completed && (
                            <span className="text-[10px] font-bold bg-mo-green-bg text-mo-green-dark border border-mo-green-border px-1.5 py-0.5 rounded-[2px]">
                              ✓ Kész
                            </span>
                          )}
                          {sc.exclusiveAchievementId && (
                            <span className="text-[10px] font-bold bg-mo-red-bg text-mo-red-dark border border-mo-red-border px-1.5 py-0.5 rounded-[2px]">
                              Exkluzív kitüntetés
                            </span>
                          )}
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-[2px] border ${sc.badgeClass}`}>
                            {sc.difficulty}
                          </span>
                        </div>
                      </div>
                      <div className="text-[11px] text-slate-700 mt-1">{sc.subtitle}</div>
                      <div className="gov-notice text-[10.5px] font-semibold text-[#3b2800] rounded-none px-2 py-1 mt-2 leading-snug">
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
                className="w-full border border-mo-border-strong rounded-[2px] px-3 py-2 text-xs font-semibold bg-white text-[#1c1c1c]"
              >
                <option value="ALL">Összes vármegye ({REAL_OFFICES.length} Kormányablak)</option>
                {ALL_REGIONS.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#1c1c1c] uppercase mb-1">Keresés (település, irányítószám, utca)</label>
              <input
                type="text"
                value={officeSearch}
                onChange={(e) => setOfficeSearch(e.target.value)}
                placeholder="Pl. Szeged, 1133, Kossuth..."
                className="w-full border border-mo-border-strong rounded-[2px] px-3 py-2 text-xs bg-white text-[#1c1c1c]"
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
            <div className="bg-slate-50 border border-slate-200 rounded-sm p-3 sm:p-4">
              <div className="text-xs font-extrabold text-slate-700 uppercase mb-2.5 sm:mb-3">Napi Hivatali Nyitvatartás</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="flex items-center justify-between bg-white border border-slate-300 rounded-sm p-2.5 sm:p-3">
                  <span className="text-xs font-bold text-slate-600">Nyitás:</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleOpenHourChange(Math.max(6, setupConfig.openHour - 1))} className="w-8 h-8 sm:w-7 sm:h-7 rounded-sm bg-slate-200 hover:bg-slate-300 font-bold">-</button>
                    <span className="font-mono font-extrabold text-lg text-mo-blue">{setupConfig.openHour.toString().padStart(2, '0')}:00</span>
                    <button onClick={() => handleOpenHourChange(Math.min(12, setupConfig.openHour + 1))} className="w-8 h-8 sm:w-7 sm:h-7 rounded-sm bg-slate-200 hover:bg-slate-300 font-bold">+</button>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-white border border-slate-300 rounded-sm p-2.5 sm:p-3">
                  <span className="text-xs font-bold text-slate-600">Zárás:</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleCloseHourChange(Math.max(setupConfig.openHour + 2, setupConfig.closeHour - 1))} className="w-8 h-8 sm:w-7 sm:h-7 rounded-sm bg-slate-200 hover:bg-slate-300 font-bold">-</button>
                    <span className="font-mono font-extrabold text-lg text-mo-blue">{setupConfig.closeHour.toString().padStart(2, '0')}:00</span>
                    <button onClick={() => handleCloseHourChange(Math.min(22, setupConfig.closeHour + 1))} className="w-8 h-8 sm:w-7 sm:h-7 rounded-sm bg-slate-200 hover:bg-slate-300 font-bold">+</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {gameMode === 'normal' && (() => {
            const prof = getOfficeCareerProfile(setupConfig.selectedOffice);
            return (
              <div className="bg-blue-50/70 border border-mo-blue/30 rounded-sm p-3.5 space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-extrabold text-mo-blue uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-building-columns"></i>
                    <span>Választott Hivatal Karrier-profilja</span>
                  </span>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-sm border ${prof.badgeClass}`}>
                    {prof.label}
                  </span>
                </div>
                <p className="text-[11px] text-slate-700 leading-snug">{prof.desc}</p>
                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div className="bg-white border border-slate-200 rounded-sm p-2">
                    <div className="text-[9px] uppercase font-bold text-slate-500">Kezdőtőke</div>
                    <div className="font-mono font-extrabold text-mo-blue">{prof.startMoney.toLocaleString()} Ft</div>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-sm p-2">
                    <div className="text-[9px] uppercase font-bold text-slate-500">Ügyfélforgalom</div>
                    <div className="font-mono font-extrabold text-slate-800">{Math.round(prof.trafficMult * 100)}%</div>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-sm p-2">
                    <div className="text-[9px] uppercase font-bold text-slate-500">Napi alaprezsi</div>
                    <div className="font-mono font-extrabold text-red-700">{prof.baseRent.toLocaleString()} Ft+</div>
                  </div>
                </div>
              </div>
            );
          })()}

          {gameMode === 'tutorial' && (
            <div className="border-2 border-[#236b32] rounded-sm overflow-hidden">
              <div className="bg-white px-3 py-2 flex items-center justify-between gap-2 border-b border-[#c4d3c7]">
                <div className="flex items-center gap-2.5">
                  <OktatasiBagolyIcon className="w-9 h-9 shrink-0" />
                  <div>
                    <div className="text-xs font-black text-slate-900 uppercase tracking-tight leading-none">
                      OKTATÁSI KÖZPONT
                    </div>
                    <div className="text-[10px] font-bold text-[#1a5226] uppercase tracking-wider mt-0.5">
                      Hivatalvezetői Betanulás • Képzési Program
                    </div>
                  </div>
                </div>
                <span className="bg-[#236b32] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-sm uppercase a11y-invert">
                  Gyakorlati mód
                </span>
              </div>
              <div className="bg-[#e4ece6] p-3 text-xs text-slate-800 leading-relaxed">
                <strong className="text-[#164620]">Nincs üresjárat — próbáljon ki minden funkciót élesben!</strong> Két pörgős <strong>gyakorló műszak</strong> során kötelezően kipróbálja a Hivatali Menüt, a <strong>3 sebességfokozatot</strong>, a presszókávét, a hiánypótlást, a nap végi beruházásokat (<strong>ügykör, szakvizsga, háttérszolgálat</strong>), valamint a szerverhiba-elhárítást.
              </div>
            </div>
          )}

          {gameMode === 'clerk' && (
            <div className="bg-blue-50 border border-blue-300 rounded-sm p-3.5 text-xs text-mo-blue-dark">
              <strong>Ügyintézői Szolgálat (Hivatalnok Mód):</strong> Üljön be a <strong>1. számú ablak</strong> mögé egy <strong>08:00–12:00</strong> órás délelőtti műszakra! Vizsgálja át az ügyfél pultjára tett okmányokat, futtasson lekérdezést a <strong>KEK KH Integrált Ügyintézői Rendszer (IÜR)</strong> képernyőn, döntsön a pontos jogcímről, majd iktassa az ügyet az űrlapkóddal!
            </div>
          )}

          {gameMode === 'customer' && (() => {
            const savedRep = getSavedOfficeReputation(setupConfig.selectedOffice?.id);
            return (
              <div className="bg-blue-50 border-2 border-mo-blue rounded-sm p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-300 pb-2.5">
                  <div>
                    <div className="text-xs font-extrabold text-mo-blue uppercase tracking-wide flex items-center gap-1.5">
                      <i className="fa-solid fa-calendar-days text-mo-blue"></i>
                      <span>Belépési Mód — Helyszíni Sorszám vagy E-Időpont</span>
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      Kiválasztott hivatal hírneve: <strong className={`font-mono ${savedRep >= 75 ? 'text-mo-green' : savedRep >= 45 ? 'text-amber-700' : 'text-red-700'}`}>{savedRep}%</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPassportModalOpen(true)}
                    className="bg-white hover:bg-red-50 text-red-900 border border-red-300 px-2.5 py-1.5 rounded-sm text-[11px] font-extrabold flex items-center gap-1.5"
                  >
                    <i className="fa-solid fa-passport text-red-700"></i>
                    <span>Útlevél ({Object.keys(citizenPassport.stamps || {}).length}/{TOTAL_CITIZEN_STAMPS} pecsét)</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCitizenSetupConfig(prev => ({ ...prev, mode: 'walkin' }))}
                    className={`p-3 rounded-sm border-2 text-left  ${
                      citizenSetupConfig.mode === 'walkin'
                        ? 'bg-white border-mo-blue  a11y-invert'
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
                    className={`p-3 rounded-sm border-2 text-left  ${
                      citizenSetupConfig.mode === 'eAppointment'
                        ? 'bg-white border-mo-blue  a11y-invert'
                        : 'bg-white/60 border-slate-300 hover:border-mo-blue'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-extrabold text-xs text-slate-800">
                      <span><i className="fa-solid fa-calendar-check mr-1.5 text-mo-blue"></i>Előzetes E-Időpontfoglalás</span>
                      {citizenSetupConfig.mode === 'eAppointment' && <i className="fa-solid fa-circle-check text-mo-blue"></i>}
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                      Kap egy 6 jegyű KAÜ PIN-kódot egy fix idősávra: a kioszkban beütve <strong>E-xxx elsőbbségi</strong> sorszámot kap!
                    </p>
                  </button>
                </div>

                {citizenSetupConfig.mode === 'walkin' ? (
                  <div className="bg-white border border-slate-300 rounded-sm p-3 space-y-2">
                    <label className="text-[11px] font-extrabold text-slate-700 uppercase block">
                      Érkezési időpont / Várótermi hangulat:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {CITIZEN_WALKIN_PRESETS.map(preset => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setCitizenSetupConfig(prev => ({ ...prev, walkinPreset: preset.id }))}
                          className={`px-3 py-2 rounded-sm border text-left text-xs  ${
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
                  <div className="bg-white border border-mo-blue rounded-sm p-3.5 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-extrabold text-slate-700 uppercase block mb-1">Lefoglalt idősáv:</label>
                        <select
                          value={citizenSetupConfig.slotIndex}
                          onChange={(e) => setCitizenSetupConfig(prev => ({ ...prev, slotIndex: parseInt(e.target.value, 10) }))}
                          className="w-full border border-slate-300 rounded-sm px-2.5 py-2 text-xs font-bold bg-slate-50"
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
                          className="w-full border border-slate-300 rounded-sm px-2.5 py-2 text-xs font-bold bg-slate-50"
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
                      <div className="bg-red-50 border border-red-300 text-red-900 rounded-sm px-3 py-2 text-[11px] leading-snug flex items-start gap-2">
                        <i className="fa-solid fa-clock text-red-600 mt-0.5 shrink-0"></i>
                        <span>
                          <strong>Késői idősáv figyelmeztetés:</strong> A Kormányablak <strong>16:00-kor bezár</strong>, és a 2–3. lépésnél már normál sorba kerül! Ha zárásig nem ér végig a láncon, a látogatás félbeszakad (Game Over).
                        </span>
                      </div>
                    )}

                    <div className="bg-amber-50 border border-amber-300 rounded-sm px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="text-amber-900 font-bold">KAÜ Foglalási PIN-kódja:</span>{' '}
                        <strong className="font-mono text-base text-slate-900 bg-white px-2 py-0.5 rounded-sm border border-amber-300 ml-1">{citizenSetupConfig.pin}</strong>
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

          <div className="flex justify-end gap-3 pt-2 border-t border-mo-border">
            <button
              onClick={startGame}
              className="w-full sm:w-auto bg-[#0054b4] hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-bold uppercase tracking-wider text-xs sm:text-[13px] py-2.5 px-7 rounded-[2px] a11y-invert"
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

        {/* KIA alsó sötétkék lábléc sáv */}
        <footer className="hidden md:flex bg-mo-blue-dark text-white/90 text-[10px] tracking-wider uppercase py-2 px-4 items-center justify-center gap-3 shrink-0 select-none">
          <span>Kormányablak Szimulátor</span>
          <span className="text-white/40">|</span>
          <span>Nem valódi ügyintézés (Paródia)</span>
          <span className="text-white/40">|</span>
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
