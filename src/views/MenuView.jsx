import { AchievementsModal } from '../components/AchievementsModal';
import { AltCoatOfArmsIcon } from '../components/BrandIcons';
import logoVerticalSvg from '../../assets/images/logo_vertical.svg';
import { CitizenPassportModal } from '../components/CitizenPassportModal';
import { HelpTooltipButton } from '../components/HelpTooltipButton';
import { ManagerDiplomaModal } from '../components/ManagerDiplomaModal';
import { PrivacyCookieModal } from '../components/PrivacyCookieModal';
import { CATEGORIES } from '../data/categories';
import { ACHIEVEMENTS } from '../data/gameplay';
import { PORTAL_HIGHLIGHTS } from '../data/portal';

export default function MenuView({
  achievementsModalOpen,
  acknowledgePrivacyCb,
  careerAutosave,
  changeDiplomaHolderNameCb,
  changePassportHolderNameCb,
  citizenPassport,
  closeAchievementsModalCb,
  closeDiplomaModalCb,
  closePassportModalCb,
  closePrivacyModalCb,
  completedChallengesCount = 0,
  diplomaModalOpen,
  downloadDiplomaPdfCb,
  downloadDiplomaPngCb,
  filteredNews,
  handleClearCareerAutosave,
  handleExportPassportJsonCb,
  handleKauLogout,
  handleModeSelect,
  handleResumeCareerAutosave,
  isKauAuthenticated,
  lastAuthMethod,
  loginModalOpen,
  managerDiploma,
  openAchievementsFromDiplomaCb,
  openCareerDiplomaFromAchievementsCb,
  openDiplomaFromAchievementsCb,
  openImpresszumModal,
  openKauLogin,
  openLanguageEasterEgg,
  openOfficeProfile,
  passportModalOpen,
  portalSearch,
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
  selectedPortalCat,
  setLoginModalOpen,
  setPortalSearch,
  setPrivacyModalOpen,
  setSelectedNewsArticle,
  setSelectedPortalCat,
  setSystemAlert,
  setupConfig,
  simState,
  triggerFileLoadDialog,
  triggerPassportImportCb,
  unlockedAchievements,
}) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white text-slate-800 relative">
      {renderHiddenFileInput()}
      {renderLeftIconStrip()}

      {/* BAL OLDALI FEHÉR KATEGÓRIAMENÜ */}
      <aside className="hidden lg:flex w-[238px] bg-white border-r border-slate-200 shadow-[1px_0_6px_rgba(0,0,0,0.04)] flex-col shrink-0">
        <div className="pt-4 pb-3 px-4 flex flex-col items-center">
          <img
            src={logoVerticalSvg}
            alt="Kormányablak Szimulátor"
            className="menu-desktop-logo w-[164px] max-w-full h-auto object-contain select-none"
          />
        </div>

        <div className="mx-5 border-b border-slate-300"></div>

        <div className="py-4 px-5 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={openKauLogin}
            className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold text-[11px] py-2 px-7 rounded-[3px] shadow-sm transition-colors active:scale-95 tracking-wider uppercase"
          >
            {isKauAuthenticated ? 'JÁTÉKMÓDOK' : 'BEJELENTKEZÉS'}
          </button>

          {isKauAuthenticated && (
            <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold text-emerald-700">
              <i className="fa-solid fa-circle-check text-[9px]"></i>
              <span>{lastAuthMethod === 'ukp' ? 'Ügyfélkapu+' : 'DÁP'} aktív</span>
              <span className="text-slate-300">•</span>
              <button
                type="button"
                onClick={handleKauLogout}
                className="text-slate-500 hover:text-red-600 underline"
              >
                Kilépés
              </button>
            </div>
          )}

          {careerAutosave && (
            <button
              type="button"
              onClick={handleResumeCareerAutosave}
              className="w-full max-w-[230px] bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 font-extrabold text-[11px] py-1.5 px-3 rounded-[3px] flex items-center justify-center gap-1.5 transition-colors"
            >
              <i className="fa-solid fa-play text-emerald-600"></i>
              <span className="truncate">Karrier folytatása ({careerAutosave.simState?.day || 1}. nap)</span>
            </button>
          )}

          <button
            type="button"
            onClick={triggerFileLoadDialog}
            className="text-[11px] font-semibold text-slate-500 hover:text-mo-blue flex items-center justify-center gap-1.5 py-0.5 transition-colors"
          >
            <i className="fa-solid fa-folder-open text-mo-blue"></i>
            <span>Mentés betöltése (.json)</span>
          </button>

          {openOfficeProfile && (
            <button
              type="button"
              onClick={() => openOfficeProfile('overview')}
              className="w-full max-w-[230px] bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 font-bold text-[11px] py-1.5 px-3 rounded-[3px] flex items-center justify-between gap-1.5 transition-colors"
            >
              <span className="flex items-center gap-1.5 truncate">
                <i className="fa-solid fa-id-card-clip text-amber-700 shrink-0"></i>
                <span className="truncate">Saját Hivatali Aktád</span>
              </span>
              <span className="font-mono text-[9.5px] bg-white border border-amber-300 px-1 rounded shrink-0">
                {unlockedAchievements.length}/{ACHIEVEMENTS.length}
              </span>
            </button>
          )}
        </div>

        <div className="mx-5 border-b border-slate-300"></div>

        <nav className="flex-1 overflow-y-auto py-3 px-4 space-y-0.5 text-[11px] font-extrabold text-slate-800">
          {CATEGORIES.map(cat => (
            <button
              type="button"
              key={cat.id}
              onClick={() => setSelectedPortalCat(cat.name)}
              className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors ${
                selectedPortalCat === cat.name
                  ? 'bg-blue-50/70 text-mo-blue border-l-2 border-mo-blue a11y-invert'
                  : 'hover:bg-slate-50 hover:text-mo-blue'
              }`}
            >
              <span className="truncate">{cat.name}</span>
              <i className="fa-solid fa-chevron-down text-[10px] text-slate-700 shrink-0"></i>
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSelectedPortalCat('ALL')}
            className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors ${
              selectedPortalCat === 'ALL'
                ? 'bg-blue-50/70 text-mo-blue border-l-2 border-mo-blue a11y-invert'
                : 'hover:bg-slate-50 hover:text-mo-blue'
            }`}
          >
            <span>ÖSSZES ÚTMUTATÓ ÉS HÍR</span>
            <i className="fa-solid fa-chevron-right text-[10px] text-slate-700 shrink-0"></i>
          </button>
        </nav>
      </aside>

      {/* FŐ TARTALOM */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* FELSŐ KERESŐ ÉS NYELVVÁLASZTÓ SÁV */}
        <header className="bg-white border-b border-mo-border lg:border-b-0 px-3 sm:px-4 md:px-8 lg:px-10 pt-3 lg:pt-6 pb-2.5 lg:pb-3 flex flex-col gap-2.5">
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden w-full justify-between pb-1.5 border-b border-slate-100">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <AltCoatOfArmsIcon className="w-3.5 h-6 sm:w-4 sm:h-7 inline-block shrink-0" />
              <span data-mobile-brand-title="true" className="font-extrabold text-mo-blue text-[12px] min-[390px]:text-[13px] sm:text-sm leading-tight">
                Kormányablak Szimulátor
              </span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={openKauLogin}
                className="bg-mo-blue hover:bg-mo-blue-dark text-white font-extrabold text-[11px] sm:text-xs py-1.5 px-2.5 sm:px-3.5 rounded-[3px] shadow-sm shrink-0"
              >
                {isKauAuthenticated ? 'JÁTÉKMÓDOK' : 'BEJELENTKEZÉS'}
              </button>
              {renderMobileMenuButton()}
            </div>
          </div>

          <div className="max-w-6xl mx-auto w-full flex flex-wrap items-center justify-between gap-4">
            <div className="flex-1 min-w-[180px] flex items-center border border-slate-500 rounded-[2px] overflow-hidden bg-white h-9">
              <input
                type="text"
                value={portalSearch}
                onChange={(e) => setPortalSearch(e.target.value)}
                placeholder="KERESÉS A TARTALOMBAN"
                className="flex-1 min-w-0 px-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 outline-none"
              />
              <span className="px-3 h-full flex items-center justify-center text-mo-blue border-l border-slate-300 bg-white">
                <i className="fa-solid fa-magnifying-glass text-xs"></i>
              </span>
            </div>

            <div className="flex items-center gap-3.5 text-xs font-extrabold shrink-0">
              <button
                type="button"
                onClick={openImpresszumModal}
                className="text-[11px] font-extrabold tracking-wide text-slate-900 hover:text-mo-blue hidden sm:inline cursor-pointer transition-colors"
                title="Impresszum és elérhetőségek megnyitása"
              >
                KAPCSOLAT
              </button>
              <div className="flex items-center gap-1">
                <span className="w-7 h-7 rounded-full bg-mo-blue text-white flex items-center justify-center text-[10px] font-extrabold a11y-invert">HU</span>
                <button
                  type="button"
                  onClick={() => openLanguageEasterEgg('EN')}
                  className="px-1.5 h-7 rounded-full hover:text-mo-blue text-slate-900 flex items-center justify-center text-[11px] font-extrabold transition-colors"
                  title="English version"
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* MOBIL KATEGÓRIAVÁLASZTÓ */}
        <div className="lg:hidden px-3 py-2 bg-slate-50 border-b border-mo-border flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setSelectedPortalCat('ALL')}
            className={`px-2.5 py-1 rounded text-[11px] font-bold whitespace-nowrap border ${selectedPortalCat === 'ALL' ? 'bg-mo-blue text-white border-mo-blue a11y-invert' : 'bg-white text-slate-700 border-slate-300'}`}
          >
            Összes
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedPortalCat(cat.name)}
              className={`px-2.5 py-1 rounded text-[11px] font-bold whitespace-nowrap border ${selectedPortalCat === cat.name ? 'bg-mo-blue text-white border-mo-blue a11y-invert' : 'bg-white text-slate-700 border-slate-300'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* HÍREK ÉS KIEMELT SÁV */}
        <div className="flex-1 overflow-y-auto px-4 md:px-8 lg:px-10 pt-2 pb-40">
          {/* EGYÉRTELMŰ INDÍTÓPULT */}
          <div className="max-w-6xl mx-auto mb-5 bg-slate-50 border border-slate-300 border-t-4 border-t-mo-blue rounded-[3px] p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-extrabold text-mo-blue uppercase tracking-wide truncate">
                  Kormányablak Szimulátor
                </h2>
                <HelpTooltipButton
                  text="A Saját Hivatali Aktában egy helyen látja az okleveleit, útlevelét, kitüntetéseit, ügyintézői rangját és karrier-haladását."
                  label="Indítópult és Hivatali Akta súgó"
                />
              </div>
              <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                Indítsa el a betanulást, a hivatalvezetői karriert, egy küldetést vagy látogasson el ügyfélként!
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                data-start-game-cta="true"
                onClick={openKauLogin}
                className="flex-1 sm:flex-none bg-mo-blue hover:bg-mo-blue-dark text-white font-extrabold text-xs sm:text-sm py-2.5 px-5 rounded-[3px] shadow-sm inline-flex items-center justify-center gap-2 tracking-wide whitespace-nowrap a11y-invert"
              >
                <i className="fa-solid fa-play"></i>
                <span>Játék indítása</span>
              </button>
              {careerAutosave && (
                <button
                  type="button"
                  onClick={handleResumeCareerAutosave}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2.5 px-3.5 rounded-[3px] shadow-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap a11y-invert"
                >
                  <i className="fa-solid fa-forward-step"></i>
                  <span>Karrier folytatása ({careerAutosave.simState?.day || 1}. nap)</span>
                </button>
              )}
              {openOfficeProfile && (
                <button
                  type="button"
                  data-open-office-profile="true"
                  onClick={() => openOfficeProfile('overview')}
                  className="bg-white hover:bg-amber-50 border-2 border-amber-400 text-slate-900 font-extrabold text-xs py-2 px-3 rounded-[3px] inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <i className="fa-solid fa-id-card-clip text-amber-700"></i>
                  <span>Saját Hivatali Aktád</span>
                  <span className="font-mono text-[10px] bg-amber-100 text-amber-950 border border-amber-300 px-1.5 py-0.5 rounded">
                    {unlockedAchievements.length}/{ACHIEVEMENTS.length}
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* HÍREK RÁCS */}
            <div className="xl:col-span-3">
              <div className="flex items-center justify-between mb-3.5">
                <h1 className="text-lg font-extrabold text-slate-900">
                  {selectedPortalCat === 'ALL' ? 'Hírek' : selectedPortalCat}
                </h1>
                {selectedPortalCat !== 'ALL' && (
                  <button onClick={() => setSelectedPortalCat('ALL')} className="text-xs font-bold text-mo-blue hover:underline">
                    Összes mutatása
                  </button>
                )}
              </div>

              {filteredNews.length === 0 ? (
                <div className="bg-slate-50 border border-slate-200 rounded p-8 text-center text-sm text-slate-500">
                  Nincs a keresésnek megfelelő cikk vagy tájékoztató.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-7">
                  {filteredNews.map((article, idx) => {
                    const isStarter = article.id === 'beginner_guide';
                    return (
                      <article
                        key={article.id || idx}
                        onClick={() => setSelectedNewsArticle(article)}
                        className="group cursor-pointer flex flex-col"
                      >
                        <div className={`h-36 rounded-[2px] overflow-hidden bg-gradient-to-br ${article.color} p-3.5 flex flex-col justify-between text-white relative ${
                          isStarter ? 'ring-2 ring-emerald-500 ring-offset-2' : ''
                        }`}>
                          <span className={`text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-[2px] self-start inline-flex items-center gap-1 ${
                            article.featuredBadge ? 'bg-amber-400 text-slate-950 shadow-sm a11y-invert' : 'bg-black/25 text-white'
                          }`}>
                            {article.featuredBadge && <i className="fa-solid fa-star text-[8px]"></i>}
                            <span>{article.featuredBadge || article.category}</span>
                          </span>
                          <i className={`fa-solid ${article.icon} text-4xl opacity-85 self-end group-hover:scale-110 transition-transform`}></i>
                        </div>
                        <div className="pt-2.5 flex-1 flex flex-col">
                          <h2 className={`text-[13px] font-bold leading-[1.35] ${
                            isStarter ? 'text-emerald-950 group-hover:text-emerald-700' : 'text-slate-900 group-hover:text-mo-blue'
                          }`}>
                            {article.title}
                          </h2>
                          <p className="text-[11.5px] text-slate-500 mt-1 line-clamp-2 leading-snug">
                            {article.desc}
                          </p>
                          {isStarter && (
                            <div className="mt-1.5 text-[11px] font-extrabold text-emerald-700 inline-flex items-center gap-1">
                              <span>Kezdd itt • Első lépések</span>
                              <i className="fa-solid fa-chevron-right text-[9px]"></i>
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            {/* JOBB OLDALI KIEMELT SÁV */}
            <aside className="xl:col-span-1">
              <h2 className="text-lg font-extrabold text-slate-900 mb-3.5">Kiemelt</h2>
              <div className="space-y-3.5">
                {PORTAL_HIGHLIGHTS.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedNewsArticle(item)}
                    className="w-full text-left pl-2.5 pr-1 py-0.5 border-l-[3px] border-mo-cyan hover:bg-blue-50/70 flex items-center justify-between gap-2 transition-colors group"
                  >
                    <span className="text-[12px] font-bold text-slate-900 group-hover:text-mo-blue leading-snug">
                      {item.title}
                    </span>
                    <i className="fa-solid fa-chevron-right text-[10px] text-slate-800 shrink-0"></i>
                  </button>
                ))}
              </div>
            </aside>
          </div>
        </div>

        {/* ALSÓ PORTÁL LÁBLÉC AZ APRÓ ALTERNATÍV CÍMERREL */}
        <footer className="bg-white border-t border-mo-border px-3 sm:px-4 md:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 shrink-0 z-20">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
            <span className="font-semibold truncate">© Kormányablak Szimulátor</span>
            <span className="sm:hidden text-slate-300" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => setPrivacyModalOpen(true)}
              className="sm:hidden font-semibold text-slate-600 hover:text-mo-blue underline truncate"
            >
              Cookie & Adatkezelés
            </button>
            <span className="sm:hidden text-slate-300" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={openImpresszumModal}
              className="sm:hidden font-semibold text-slate-600 hover:text-mo-blue underline truncate"
            >
              Impresszum
            </button>
          </div>
          <div className="hidden sm:flex items-center justify-center">
            <AltCoatOfArmsIcon />
          </div>
          <div className="hidden sm:flex items-center gap-3 font-semibold text-slate-500">
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-mo-blue">Vissza az oldal tetejére</button>
            <button
              type="button"
              onClick={() => setPrivacyModalOpen(true)}
              className="hover:text-mo-blue"
            >
              Cookie- és adatkezelési tájékoztató
            </button>
            <button
              type="button"
              onClick={openImpresszumModal}
              className="hover:text-mo-blue"
            >
              Impresszum
            </button>
            <button
              type="button"
              onClick={() => setSystemAlert({ title: 'ÁSZF', message: 'A szimulátor ingyenesen, szórakoztató céllal használható; valós hatósági ügyintézésre nem alkalmas.', type: 'info' })}
              className="hover:text-mo-blue"
            >
              ÁSZF
            </button>
          </div>
        </footer>
      </div>

      {renderNewsArticleModal()}
      {renderMobileMenuModal()}

      {/* KAÜ BEJELENTKEZÉS / JÁTÉKMÓD VÁLASZTÓ MODAL */}
      {loginModalOpen && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-2.5 sm:p-4 z-50 animate-fade-in">
          <div className="modal-panel bg-white border-t-4 border-mo-blue rounded w-full max-w-2xl max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 bg-mo-blue text-white flex justify-between items-center gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <i className="fa-solid fa-key text-mo-cyan shrink-0"></i>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-extrabold uppercase tracking-wide">Központi Azonosítási Ügynök (KAÜ)</h3>
                    <span className="inline-flex items-center gap-1 bg-emerald-400/20 border border-emerald-300/60 text-emerald-200 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full">
                      <i className="fa-solid fa-circle-check"></i> {lastAuthMethod === 'ukp' ? 'Ügyfélkapu+' : 'DÁP'}
                    </span>
                  </div>
                  <p className="text-[11px] text-blue-100 mt-0.5">
                    {lastAuthMethod === 'ukp'
                      ? 'Aktív Ügyfélkapu+ munkamenet! A böngésző nyitva tartása alatt nem kell újra bejelentkeznie.'
                      : 'Aktív DÁP munkamenet! A böngésző nyitva tartása alatt nem kell újra bejelentkeznie.'}
                  </p>
                </div>
              </div>
              <button onClick={() => setLoginModalOpen(false)} className="w-8 h-8 rounded hover:bg-white/10 flex items-center justify-center text-white shrink-0">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-4 bg-mo-bg scrollbar-thin">
              {careerAutosave && (
                <div className="bg-emerald-50 border-2 border-emerald-400 rounded-lg p-3.5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="bg-emerald-600 text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded">Automatikus Karrier-mentés</span>
                      <span className="text-[11px] font-mono font-bold text-emerald-900">
                        {careerAutosave.simState?.day || 1}. nap • {(careerAutosave.simState?.money || 0).toLocaleString()} Ft • {careerAutosave.simState?.reputation ?? 76}%
                      </span>
                    </div>
                    <div className="text-xs font-extrabold text-slate-900 mt-1 truncate">
                      {careerAutosave.setupConfig?.selectedOffice?.name || 'Korábbi hivatalvezetői karrier'}
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Mentve: {careerAutosave.savedAt ? new Date(careerAutosave.savedAt).toLocaleString('hu-HU') : 'Automatikusan'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleClearCareerAutosave}
                      className="px-2.5 py-2 rounded border border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-300 text-slate-600 hover:text-rose-700 text-[11px] font-bold transition-colors"
                      title="Automatikus karrier-mentés törlése"
                    >
                      Törlés
                    </button>
                    <button
                      type="button"
                      onClick={handleResumeCareerAutosave}
                      className="px-3.5 py-2 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold uppercase tracking-wider shadow-sm transition-colors flex items-center gap-1.5"
                    >
                      <i className="fa-solid fa-play"></i>
                      <span>Karrier folytatása</span>
                    </button>
                  </div>
                </div>
              )}
              <div className="space-y-2.5">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <i className="fa-solid fa-star text-mo-blue"></i>
                  <span>Fő játékmódok</span>
                </div>

                <button
                  onClick={() => handleModeSelect('tutorial')}
                  className="w-full bg-white hover:bg-emerald-50 border-2 border-emerald-500 rounded-lg p-3 sm:p-4 text-left transition-colors shadow-sm flex items-start gap-2.5 sm:gap-3 group"
                >
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-emerald-100 text-emerald-700 border border-emerald-300 flex items-center justify-center shrink-0 text-sm sm:text-lg mt-0.5">
                    <i className="fa-solid fa-graduation-cap"></i>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
                      <span className="text-emerald-800 font-extrabold text-[13px] sm:text-sm">Oktatási Központ gyakorlati képzése (Tutorial)</span>
                      <span className="text-[9.5px] sm:text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded-full">
                        Ajánlott kezdőknek
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                      Pörgős képzés során sajátítsd el a hivatalvezetés minden csínját-bínját. A képzés végén zsebeld be az oklevelet!
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => handleModeSelect('normal')}
                  className="w-full bg-white hover:bg-blue-50 border-2 border-mo-blue rounded-lg p-3 sm:p-4 text-left transition-colors shadow-sm flex items-start gap-2.5 sm:gap-3 group"
                >
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-blue-100 text-mo-blue border border-blue-300 flex items-center justify-center shrink-0 text-sm sm:text-lg mt-0.5">
                    <i className="fa-solid fa-briefcase"></i>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
                      <span className="text-mo-blue font-extrabold text-[13px] sm:text-sm">Hivatalvezetői Karrier</span>
                      <span className="text-[9.5px] sm:text-[10px] font-extrabold uppercase bg-mo-blue text-white px-2 py-0.5 rounded-full a11y-invert">
                        Fő játékmód
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                      Teljes értékű költségvetési és személyzeti gazdálkodás: fokozatosan feloldható ügykörök, különleges K-9xx eljárások, váratlan események, tisztviselői tulajdonságok és kitüntetések.
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => handleModeSelect('customer')}
                  className="w-full bg-white hover:bg-sky-50 border-2 border-mo-cyan rounded-lg p-3 sm:p-4 text-left transition-colors shadow-sm flex items-start gap-2.5 sm:gap-3 group"
                >
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-sky-100 text-sky-700 border border-sky-300 flex items-center justify-center shrink-0 text-sm sm:text-lg mt-0.5">
                    <i className="fa-solid fa-ticket"></i>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
                      <span className="text-sky-800 font-extrabold text-[13px] sm:text-sm">Állampolgári Vizit</span>
                      <span className="text-[9.5px] sm:text-[10px] font-extrabold uppercase bg-sky-100 text-sky-800 border border-sky-300 px-2 py-0.5 rounded-full">
                        Látogatói élmény
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                      Lépjen be ügyfélként bármelyik hazai Kormányablakba: foglaljon E-Időpontot, használja a sorszámhúzó Kioszkot, vigyen végig 3 ablakos ügyintézési láncokat, gyűjtsön Útlevél-pecséteket és értékeljen kilépéskor!
                    </p>
                  </div>
                </button>
              </div>

              <div className="pt-2.5 border-t border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                    Kiegészítő / kísérleti módok
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Kisebb extrák és tesztmódok
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    onClick={() => handleModeSelect('challenge')}
                    className="sm:col-span-2 bg-amber-50 hover:bg-amber-100/80 border-2 border-amber-300 rounded-lg p-2.5 sm:p-3 text-left transition-colors flex items-center justify-between gap-2.5 sm:gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-amber-950 mb-0.5">
                        <i className="fa-solid fa-trophy text-amber-600"></i>
                        <span>Küldetések</span>
                      </div>
                      <p className="text-[11px] text-amber-900/80 leading-snug">
                        Előre beállított válsághelyzetek és küldetések: Csőd szélén, Hőhullám, Élőben a hivatal és Influenzaszezon.
                      </p>
                    </div>
                    <span className="text-[11px] font-extrabold px-2 py-0.5 rounded border border-amber-400 bg-white text-amber-900 shrink-0">
                      {completedChallengesCount}/4
                    </span>
                  </button>

                  <button
                    onClick={() => handleModeSelect('sandbox')}
                    className="bg-slate-50 hover:bg-white border border-slate-300 rounded-lg p-2.5 sm:p-3 text-left transition-colors"
                  >
                    <div className="flex items-center gap-2 text-xs font-extrabold text-slate-700 mb-1">
                      <i className="fa-solid fa-sliders text-amber-600"></i>
                      <span>Rendkívüli Hatáskör (Sandbox)</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      Korlátlan tőke, azonnal nyitott ügykörök és szabadon tesztelhető forgalmi hullámok.
                    </p>
                  </button>

                  <button
                    onClick={() => handleModeSelect('clerk')}
                    className="bg-slate-50 hover:bg-white border border-slate-300 rounded-lg p-2.5 sm:p-3 text-left transition-colors"
                  >
                    <div className="flex items-center gap-2 text-xs font-extrabold text-slate-700 mb-1">
                      <i className="fa-solid fa-stamp text-indigo-600"></i>
                      <span>Ügyintézői Szolgálat (Hivatalnok)</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      08:00–12:00-s pultos szolgálat az 1. ablaknál: valósághű személyi, jogosítvány, útlevél, feltételes lakcímkártya és egyedi ügylapok ellenőrzése.
                    </p>
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleKauLogout}
                  className="bg-white hover:bg-red-50 text-slate-700 hover:text-red-700 border border-slate-300 hover:border-red-300 font-bold text-xs py-2 sm:py-1.5 px-2.5 sm:px-3 rounded flex items-center justify-center gap-1.5 transition-colors"
                  title="KAÜ munkamenet lezárása — következő belépésnél újra választhat DÁP vagy Ügyfélkapu+ között"
                >
                  <i className="fa-solid fa-right-from-bracket"></i> Kijelentkezés
                </button>
                <button
                  type="button"
                  onClick={triggerFileLoadDialog}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs py-2 sm:py-1.5 px-2.5 sm:px-3 rounded flex items-center justify-center gap-1.5"
                >
                  <i className="fa-solid fa-folder-open"></i> Mentés (.json)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {renderPassportFileInput()}
      {renderSzechenyiBadge()}
      {renderSystemAlertModal()}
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
