import { AchievementsModal } from '../components/AchievementsModal';
import { AltCoatOfArmsIcon } from '../components/BrandIcons';
import logoHorizontalImg from '../../assets/images/logo_horizontal.png';
import logoVerticalSvg from '../../assets/images/logo_vertical.svg';
import { CitizenPassportModal } from '../components/CitizenPassportModal';
import { ManagerDiplomaModal } from '../components/ManagerDiplomaModal';
import { PrivacyCookieModal } from '../components/PrivacyCookieModal';
import { CATEGORIES } from '../data/categories';
import { TOTAL_CITIZEN_STAMPS } from '../data/citizenMode';
import { ACHIEVEMENTS } from '../data/gameplay';
import { PORTAL_HIGHLIGHTS, PORTAL_NEWS } from '../data/portal';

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
  setAchievementsModalOpen,
  setLoginModalOpen,
  setPassportModalOpen,
  setPortalSearch,
  setPrivacyModalOpen,
  setSelectedNewsArticle,
  setSelectedPortalCat,
  setSystemAlert,
  triggerFileLoadDialog,
  triggerPassportImportCb,
  unlockedAchievements,
}) {
  const stampCount = Object.keys(citizenPassport?.stamps || {}).length;
  const codexArticle = PORTAL_NEWS.find(a => a.title && a.title.startsWith('Teljes Hivatalvezetői Kódex')) || PORTAL_NEWS[1];

  return (
    <div className="min-h-screen flex flex-col md:flex-row desk-wood-bg text-ink relative">
      {renderHiddenFileInput()}
      {renderLeftIconStrip()}

      <div className="flex-1 flex flex-col min-w-0">
        {/* FELSŐ IRATTÁR-FEJLÉC (nincs zöld sáv) */}
        <header className="bg-paper border-b-2 border-ink px-3 sm:px-5 lg:px-8 py-2.5 shadow-[0_3px_0_rgba(0,0,0,0.28)] shrink-0 z-20">
          {/* MOBIL FEJLÉC */}
          <div className="flex items-center justify-between gap-2 lg:hidden w-full">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <AltCoatOfArmsIcon className="w-3.5 h-6 sm:w-4 sm:h-7 inline-block shrink-0" />
              <span
                data-mobile-brand-title="true"
                className="font-display font-extrabold text-ink text-[12px] min-[390px]:text-[13px] sm:text-sm leading-tight whitespace-nowrap"
              >
                Kormányablak Szimulátor
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={openKauLogin}
                className={`tactile-btn font-mono font-bold text-[10.5px] sm:text-xs py-1.5 px-2.5 sm:px-3 uppercase tracking-wide shrink-0 text-white a11y-invert ${
                  isKauAuthenticated ? 'bg-mo-blue hover:bg-mo-blue-dark' : 'bg-mo-red hover:bg-mo-red-dark'
                }`}
              >
                {isKauAuthenticated ? 'JÁTÉKMÓDOK' : 'BEJELENTKEZÉS'}
              </button>
              {renderMobileMenuButton()}
            </div>
          </div>

          {/* ASZTALI FEJLÉC */}
          <div className="hidden lg:flex items-center justify-between gap-4 max-w-6xl mx-auto w-full">
            <div className="flex items-center gap-4 min-w-0">
              <img
                src={logoHorizontalImg}
                alt="Kormányablak Szimulátor"
                className="menu-desktop-logo h-9 w-auto object-contain select-none shrink-0"
              />
              <div className="h-7 w-px bg-mo-border-strong shrink-0"></div>
              <div className="min-w-0 leading-tight">
                <div className="font-mono text-[10px] font-bold tracking-wider uppercase text-ink">
                  IKT. SZÁM: KA-322/2026
                </div>
                <div className="font-mono text-[9.5px] text-[#5c5343] uppercase tracking-wider truncate">
                  Hivatali műszak- és aktatologató szimulátor • Paródia
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setAchievementsModalOpen(true)}
                className="tactile-btn bg-paper-warm hover:bg-paper-manila text-ink font-mono font-bold text-[11px] px-2.5 py-1.5 flex items-center gap-1.5"
              >
                <i className="fa-solid fa-trophy text-mo-amber"></i>
                <span>{unlockedAchievements.length}/{ACHIEVEMENTS.length}</span>
              </button>
              <button
                type="button"
                onClick={() => setPassportModalOpen(true)}
                className="tactile-btn bg-paper-warm hover:bg-paper-manila text-ink font-mono font-bold text-[11px] px-2.5 py-1.5 flex items-center gap-1.5"
              >
                <i className="fa-solid fa-passport text-mo-red"></i>
                <span>{stampCount}/{TOTAL_CITIZEN_STAMPS}</span>
              </button>
              <button
                type="button"
                onClick={openImpresszumModal}
                className="tactile-btn bg-paper-warm hover:bg-paper-manila text-ink font-mono font-bold text-[11px] px-2.5 py-1.5 uppercase"
              >
                Impresszum
              </button>
              <div className="flex items-center border-[1.5px] border-ink bg-paper-warm ml-1">
                <span className="px-2 py-1 bg-ink text-paper font-mono font-bold text-[10.5px] a11y-invert">HU</span>
                <button
                  type="button"
                  onClick={() => openLanguageEasterEgg('EN')}
                  className="px-2 py-1 hover:bg-paper-manila text-ink font-mono font-bold text-[10.5px]"
                  title="English version"
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* FŐ ÍRÓASZTAL: 2 OSZLOPOS DOSSZIÉ-ELRENDEZÉS */}
        <main className="flex-1 overflow-y-auto px-3 sm:px-5 lg:px-8 pt-4 sm:pt-6 pb-36">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">

            {/* BAL OSZLOP: SZOLGÁLATI FŐDOSSZIÉ */}
            <section className="lg:col-span-5 min-w-0">
              <div className="inline-flex items-center gap-2 bg-paper-manila border-t-[1.5px] border-x-[1.5px] border-ink px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-ink -mb-[1.5px] relative z-10">
                <i className="fa-solid fa-folder text-mo-amber text-[10px]"></i>
                <span>Dosszié № 01 • Szolgálatfelvétel</span>
              </div>

              <div className="paper-sheet p-4 sm:p-5 space-y-4 relative">
                {/* Apró réz iratkapocs-szegecsek */}
                <span aria-hidden="true" className="hidden sm:block absolute top-2.5 left-2.5 w-2 h-2 rounded-full bg-[#b59f6a] border border-[#5f5030]"></span>
                <span aria-hidden="true" className="hidden sm:block absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#b59f6a] border border-[#5f5030]"></span>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#5c5343]">
                    Ügyintézési Szolgálat
                  </span>
                  <span className="rubber-stamp text-mo-red -rotate-2 text-[9px] px-2 py-0.5 leading-none bg-[#fdf6f4]/80">
                    322 hivatal • paródia
                  </span>
                </div>

                <div className="gazette-rule py-3 text-center">
                  <img
                    src={logoVerticalSvg}
                    alt="Kormányablak Szimulátor"
                    className="hidden sm:block menu-desktop-logo w-[124px] mx-auto mb-2 h-auto object-contain select-none"
                  />
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-ink leading-tight">
                    Hivatali Beléptető és Műszakközpont
                  </h2>
                  <p className="text-xs text-[#4a4235] mt-1.5 leading-relaxed">
                    Foglalja el helyét a pult mögött vagy húzzon sorszámot az ügyféltérben — pecsétpárna, kávéfőző és KEK KH szerver készenlétben.
                  </p>
                </div>

                {/* FŐ PECSÉTES BELÉPÉS / JÁTÉKMÓD GOMB */}
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={openKauLogin}
                    className={`tactile-btn w-full py-3 px-5 font-mono font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 text-white a11y-invert ${
                      isKauAuthenticated ? 'bg-mo-blue hover:bg-mo-blue-dark' : 'bg-mo-red hover:bg-mo-red-dark'
                    }`}
                  >
                    <i className={`fa-solid ${isKauAuthenticated ? 'fa-folder-open' : 'fa-stamp'}`}></i>
                    <span>{isKauAuthenticated ? 'JÁTÉKMÓDOK' : 'BEJELENTKEZÉS'}</span>
                  </button>

                  {isKauAuthenticated && (
                    <div className="bg-mo-green-bg border border-mo-green-border px-3 py-1.5 flex items-center justify-between gap-2 text-[10.5px] font-mono">
                      <span className="text-mo-green-dark font-bold truncate">
                        ✓ HITELESÍTVE: {lastAuthMethod === 'ukp' ? 'ÜGYFÉLKAPU+' : 'DÁP'}
                      </span>
                      <button
                        type="button"
                        onClick={handleKauLogout}
                        className="text-mo-red hover:underline font-bold uppercase shrink-0"
                      >
                        Kijelentkezés
                      </button>
                    </div>
                  )}

                  {careerAutosave && (
                    <div className="bg-mo-amber-bg border-[1.5px] border-ink p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                        <span className="rubber-stamp text-mo-amber px-1.5 py-0.5 text-[8.5px]">Félbehagyott ügy</span>
                        <span className="font-bold text-ink">{careerAutosave.simState?.day || 1}. nap</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleResumeCareerAutosave}
                        className="tactile-btn w-full bg-mo-green hover:bg-mo-green-dark text-white font-mono font-bold text-xs py-2 px-3 flex items-center justify-center gap-2 uppercase"
                      >
                        <i className="fa-solid fa-play text-[10px]"></i>
                        <span>Karrier folytatása ({careerAutosave.simState?.day || 1}. nap)</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* ÍRÓASZTAL-FIÓK GYORSMŰVELETEK */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={triggerFileLoadDialog}
                    className="tactile-btn bg-paper-warm hover:bg-paper-manila text-ink font-mono font-semibold text-[11px] py-2 px-2.5 flex items-center justify-center gap-1.5"
                  >
                    <i className="fa-solid fa-folder-open text-mo-blue"></i>
                    <span>Mentés (.json)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAchievementsModalOpen(true)}
                    className="tactile-btn bg-paper-warm hover:bg-paper-manila text-ink font-mono font-semibold text-[11px] py-2 px-2.5 flex items-center justify-center gap-1.5"
                  >
                    <i className="fa-solid fa-trophy text-mo-amber"></i>
                    <span>Kitüntetések</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPassportModalOpen(true)}
                    className="tactile-btn bg-paper-warm hover:bg-paper-manila text-ink font-mono font-semibold text-[11px] py-2 px-2.5 flex items-center justify-center gap-1.5"
                  >
                    <i className="fa-solid fa-passport text-mo-red"></i>
                    <span>Útlevél ({stampCount}/{TOTAL_CITIZEN_STAMPS})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedNewsArticle(codexArticle)}
                    className="tactile-btn bg-paper-warm hover:bg-paper-manila text-ink font-mono font-semibold text-[11px] py-2 px-2.5 flex items-center justify-center gap-1.5"
                  >
                    <i className="fa-solid fa-book-atlas text-mo-blue"></i>
                    <span>Kódex (12 fej.)</span>
                  </button>
                </div>

                {/* LYUKASZTOTT ÖSSZESÍTŐ LÁBLÉC */}
                <div className="pt-2 border-t-[1.5px] border-dashed border-[#b5a78c] flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#5c5343] uppercase">
                  <span>Küldetések: <strong className="text-ink">{completedChallengesCount}/4</strong></span>
                  <span>Elismerések: <strong className="text-ink">{unlockedAchievements.length}/{ACHIEVEMENTS.length}</strong></span>
                  <span>Sütimentes</span>
                </div>
              </div>
            </section>

            {/* JOBB OSZLOP: HIVATALI KÖZLÖNY ÉS ÜGYVITELI IRATTÁR */}
            <section className="lg:col-span-7 min-w-0">
              <div className="inline-flex items-center gap-2 bg-paper-manila border-t-[1.5px] border-x-[1.5px] border-ink px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-ink -mb-[1.5px] relative z-10">
                <i className="fa-solid fa-newspaper text-mo-blue text-[10px]"></i>
                <span>Irattár • Útmutatók és közlemények</span>
              </div>

              <div className="paper-sheet p-3.5 sm:p-5 space-y-3.5">
                {/* KÖZLÖNY FEJLÉC ÉS KERESŐ */}
                <div className="gazette-rule py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <h1 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-ink uppercase leading-tight">
                      Hivatali Közlöny
                    </h1>
                    <div className="font-mono text-[9.5px] text-[#5c5343] uppercase tracking-wider">
                      Ügyviteli tájékoztatók, oktatóiratok és frissítések
                    </div>
                  </div>
                  <div className="flex items-center bg-[#fffdf8] border-[1.5px] border-ink h-8 px-2.5 w-full sm:w-56 shrink-0">
                    <input
                      type="text"
                      value={portalSearch}
                      onChange={(e) => setPortalSearch(e.target.value)}
                      placeholder="Keresés az iratokban..."
                      className="flex-1 min-w-0 bg-transparent text-xs font-mono text-ink placeholder:text-[#7a6e58] outline-none"
                    />
                    <i className="fa-solid fa-magnifying-glass text-[11px] text-[#5c5343] ml-1.5 shrink-0"></i>
                  </div>
                </div>

                {/* LÉPCSŐZETES MANILA MAPPA-FÜLEK */}
                <div className="overflow-x-auto no-scrollbar sm:overflow-visible flex sm:flex-wrap items-end gap-1 border-b-[1.5px] border-ink pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedPortalCat('ALL')}
                    className={`whitespace-nowrap px-2.5 py-1 font-mono text-[10px] sm:text-[10.5px] transition-colors shrink-0 ${
                      selectedPortalCat === 'ALL'
                        ? 'bg-paper border-t-[1.5px] border-x-[1.5px] border-b border-b-paper border-ink text-ink font-bold sm:border-b-0 sm:-mb-[1.5px] sm:pb-[5.5px] a11y-invert'
                        : 'bg-paper-manila/75 hover:bg-paper-manila border-t border-x border-[#7a6e58] text-[#3a3328] font-semibold'
                    }`}
                  >
                    Összes
                  </button>
                  {CATEGORIES.map(cat => (
                    <button
                      type="button"
                      key={cat.id}
                      onClick={() => setSelectedPortalCat(cat.name)}
                      className={`whitespace-nowrap px-2.5 py-1 font-mono text-[10px] sm:text-[10.5px] transition-colors shrink-0 ${
                        selectedPortalCat === cat.name
                          ? 'bg-paper border-t-[1.5px] border-x-[1.5px] border-b border-b-paper border-ink text-ink font-bold sm:border-b-0 sm:-mb-[1.5px] sm:pb-[5.5px] a11y-invert'
                          : 'bg-paper-manila/75 hover:bg-paper-manila border-t border-x border-[#7a6e58] text-[#3a3328] font-semibold'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>

                {/* EGYSÉGES ARCHÍV IRATLISTA (nincs zöld kiemelés az első híren, nincs nagy ikon-doboz) */}
                {filteredNews.length === 0 ? (
                  <div className="bg-paper-warm border border-dashed border-mo-border-strong p-8 text-center font-mono text-xs text-[#5c5343]">
                    Nincs a keresési feltételeknek megfelelő irat vagy tájékoztató.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filteredNews.map((article, idx) => (
                      <article
                        role="button"
                        tabIndex={0}
                        key={article.id || idx}
                        onClick={() => setSelectedNewsArticle(article)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedNewsArticle(article);
                          }
                        }}
                        className="paper-card group cursor-pointer text-left p-3 flex flex-col justify-between hover:bg-[#f6efe0] active:translate-y-[1px] transition-colors focus:outline-none focus:ring-2 focus:ring-mo-red"
                      >
                        <div className="w-full">
                          <div className="flex items-center justify-between gap-2 pb-1.5 mb-2 border-b border-dashed border-[#b8aa8e] font-mono text-[9.5px]">
                            <span className="flex items-center gap-1.5 text-[#5c5343] font-semibold shrink-0">
                              <i className={`fa-solid ${article.icon} text-mo-blue`}></i>
                              <span>IKT-{String(idx + 1).padStart(2, '0')}</span>
                            </span>
                            <span
                              className={`rubber-stamp px-1.5 py-0.5 text-[8px] leading-none truncate max-w-[165px] ${
                                article.featuredBadge ? 'text-mo-red' : 'text-mo-blue'
                              }`}
                            >
                              {article.featuredBadge || article.category}
                            </span>
                          </div>
                          <h2 className="font-display font-bold text-[13.5px] text-ink group-hover:text-mo-red leading-snug">
                            {article.title}
                          </h2>
                          <p className="text-[11.5px] text-[#4a4235] mt-1.5 line-clamp-2 leading-snug">
                            {article.desc}
                          </p>
                        </div>
                        <div className="mt-2.5 pt-1.5 border-t border-[#e5dcc8] flex items-center justify-between font-mono text-[10px] text-mo-blue group-hover:text-mo-red font-semibold w-full">
                          <span>Ügyirat megnyitása</span>
                          <span>→</span>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                {/* MELLÉKLETEK / KIEMELT HIVATKOZÁSOK */}
                <div className="pt-3 border-t-2 border-ink space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
                    <span>Mellékletek • Kiemelt ügyfélszolgálati hivatkozások</span>
                    <span className="text-[#5c5343]">{PORTAL_HIGHLIGHTS.length} tétel</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {PORTAL_HIGHLIGHTS.map((item, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setSelectedNewsArticle(item)}
                        className="text-left px-2.5 py-1.5 bg-paper-warm hover:bg-paper-manila border border-[#c4b79c] flex items-center justify-between gap-2 group"
                      >
                        <span className="text-[11.5px] font-semibold text-ink group-hover:text-mo-red leading-snug truncate">
                          ▪ {item.title}
                        </span>
                        <span className="font-mono text-[10px] text-[#5c5343] group-hover:text-mo-red shrink-0">→</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>

        {/* ALSÓ KOLOFON SÁV */}
        <footer className="bg-paper border-t-2 border-ink px-3 sm:px-5 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-[#4a4235] shrink-0 z-20">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
            <span className="font-bold text-ink truncate">© Kormányablak Szimulátor</span>
            <span className="hidden sm:inline text-[#9c9078]">•</span>
            <span className="hidden sm:inline">Nem valódi hatósági portál (Paródia)</span>
            <span className="sm:hidden text-[#9c9078]" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => setPrivacyModalOpen(true)}
              className="sm:hidden font-semibold hover:text-mo-red underline truncate"
            >
              Adatkezelés
            </button>
            <span className="sm:hidden text-[#9c9078]" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={openImpresszumModal}
              className="sm:hidden font-semibold hover:text-mo-red underline truncate"
            >
              Impresszum
            </button>
          </div>
          <div className="hidden sm:flex items-center gap-4 font-semibold">
            <button
              type="button"
              onClick={() => setPrivacyModalOpen(true)}
              className="hover:text-mo-red hover:underline"
            >
              Adatkezelés
            </button>
            <button
              type="button"
              onClick={openImpresszumModal}
              className="hover:text-mo-red hover:underline"
            >
              Impresszum
            </button>
            <button
              type="button"
              onClick={() => setSystemAlert({ title: 'ÁSZF', message: 'A szimulátor ingyenesen, szórakoztató céllal használható; valós hatósági ügyintézésre nem alkalmas.', type: 'info' })}
              className="hover:text-mo-red hover:underline"
            >
              ÁSZF
            </button>
          </div>
        </footer>
      </div>

      {renderNewsArticleModal()}
      {renderMobileMenuModal()}

      {/* SZOLGÁLATI BEOSZTÁS ÉS ÜGYKÖR-KIJELÖLŐ ÍV (MÓDVÁLASZTÓ MODAL) */}
      {loginModalOpen && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 bg-[#141712]/80 flex items-center justify-center p-2.5 sm:p-4 z-50">
          <div className="modal-panel paper-sheet w-full max-w-2xl max-h-[92dvh] flex flex-col overflow-hidden">
            <div className="px-4 py-3 bg-[#1e221d] text-paper border-b-2 border-mo-red flex justify-between items-center gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <i className="fa-solid fa-stamp text-[#f2c96b] shrink-0"></i>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-sm sm:text-base font-bold tracking-wide">
                      Szolgálati Beosztás és Módválasztó Ív
                    </h3>
                    <span className="rubber-stamp bg-mo-green text-white border-mo-green-border text-[9px] px-1.5 py-0.5 leading-none">
                      {lastAuthMethod === 'ukp' ? 'Ügyfélkapu+' : 'DÁP'}
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-[#d6cdb8] mt-0.5">
                    KAÜ-SIM • Aktív munkamenet — válasszon szolgálati formát!
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLoginModalOpen(false)}
                aria-label="Bezárás"
                className="w-8 h-8 border border-[#5a5f56] hover:bg-white/10 flex items-center justify-center text-paper shrink-0"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <div className="p-3.5 sm:p-5 overflow-y-auto space-y-4 bg-mo-bg scrollbar-thin">
              {careerAutosave && (
                <div className="bg-mo-amber-bg border-[1.5px] border-ink p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rubber-stamp text-mo-amber px-1.5 py-0.5 text-[8.5px]">Automatikus mentés</span>
                      <span className="text-[11px] font-mono font-bold text-ink">
                        {careerAutosave.simState?.day || 1}. nap • {(careerAutosave.simState?.money || 0).toLocaleString()} Ft • {careerAutosave.simState?.reputation ?? 76}%
                      </span>
                    </div>
                    <div className="font-display text-xs font-bold text-ink mt-1 truncate">
                      {careerAutosave.setupConfig?.selectedOffice?.name || 'Korábbi hivatalvezetői karrier'}
                    </div>
                    <div className="text-[10.5px] font-mono text-[#5c5343]">
                      Mentve: {careerAutosave.savedAt ? new Date(careerAutosave.savedAt).toLocaleString('hu-HU') : 'Automatikusan'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleClearCareerAutosave}
                      className="tactile-btn px-2.5 py-1.5 bg-paper hover:bg-mo-red-bg text-ink hover:text-mo-red text-[11px] font-mono font-bold"
                      title="Automatikus karrier-mentés törlése"
                    >
                      Törlés
                    </button>
                    <button
                      type="button"
                      onClick={handleResumeCareerAutosave}
                      className="tactile-btn px-3 py-1.5 bg-mo-green hover:bg-mo-green-dark text-white text-[11px] font-mono font-bold uppercase flex items-center gap-1.5"
                    >
                      <i className="fa-solid fa-play text-[9px]"></i>
                      <span>Karrier folytatása</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-2.5">
                <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink border-b-[1.5px] border-ink pb-1">
                  Fő szolgálati módok
                </div>

                <button
                  type="button"
                  onClick={() => handleModeSelect('tutorial')}
                  className="paper-card w-full hover:bg-[#f6efe0] p-3 sm:p-3.5 text-left flex items-start gap-3"
                >
                  <span className="font-mono font-bold text-xs bg-[#1e221d] text-paper w-8 h-8 flex items-center justify-center shrink-0 mt-0.5">01</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-0.5">
                      <span className="font-display font-bold text-ink text-[13.5px]">Oktatási Központ gyakorlati képzése (Tutorial)</span>
                      <span className="rubber-stamp text-mo-green text-[8.5px] px-1.5 py-0.5">Kezdőknek</span>
                    </div>
                    <p className="text-[11.5px] text-[#4a4235] leading-snug">
                      Pörgős képzés során sajátítsd el a hivatalvezetés minden csínját-bínját. A képzés végén zsebeld be az oklevelet!
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleModeSelect('normal')}
                  className="paper-card w-full hover:bg-[#f6efe0] p-3 sm:p-3.5 text-left flex items-start gap-3"
                >
                  <span className="font-mono font-bold text-xs bg-mo-red text-white w-8 h-8 flex items-center justify-center shrink-0 mt-0.5">02</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-0.5">
                      <span className="font-display font-bold text-ink text-[13.5px]">Hivatalvezetői Karrier</span>
                      <span className="rubber-stamp text-mo-red text-[8.5px] px-1.5 py-0.5">Fő játékmód</span>
                    </div>
                    <p className="text-[11.5px] text-[#4a4235] leading-snug">
                      Teljes értékű költségvetési és személyzeti gazdálkodás: fokozatosan feloldható ügykörök, különleges K-9xx eljárások, váratlan események, tisztviselői tulajdonságok és kitüntetések.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleModeSelect('customer')}
                  className="paper-card w-full hover:bg-[#f6efe0] p-3 sm:p-3.5 text-left flex items-start gap-3"
                >
                  <span className="font-mono font-bold text-xs bg-mo-blue text-white w-8 h-8 flex items-center justify-center shrink-0 mt-0.5">03</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-0.5">
                      <span className="font-display font-bold text-ink text-[13.5px]">Állampolgári Vizit</span>
                      <span className="rubber-stamp text-mo-blue text-[8.5px] px-1.5 py-0.5">Látogatói élmény</span>
                    </div>
                    <p className="text-[11.5px] text-[#4a4235] leading-snug">
                      Lépjen be ügyfélként bármelyik hazai Kormányablakba: foglaljon E-Időpontot, használja a sorszámhúzó Kioszkot, vigyen végig 3 ablakos ügyintézési láncokat, gyűjtsön Útlevél-pecséteket és értékeljen kilépéskor!
                    </p>
                  </div>
                </button>
              </div>

              <div className="pt-2.5 border-t-[1.5px] border-dashed border-[#8a7d65] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="font-bold uppercase tracking-wider text-ink">
                    Kiegészítő / kísérleti beosztások
                  </span>
                  <span className="text-[#5c5343]">Extrák és tesztmódok</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleModeSelect('challenge')}
                    className="sm:col-span-2 bg-mo-amber-bg hover:bg-[#efddba] border-[1.5px] border-ink shadow-[2px_2px_0_rgba(30,27,22,0.16)] p-3 text-left flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-display text-[13px] font-bold text-ink mb-0.5">
                        <i className="fa-solid fa-trophy text-mo-amber"></i>
                        <span>Küldetések</span>
                      </div>
                      <p className="text-[11px] text-[#4a3b1f] leading-snug">
                        Előre beállított válsághelyzetek és küldetések: Csőd szélén, Hőhullám, Élőben a hivatal és Influenzaszezon.
                      </p>
                    </div>
                    <span className="rubber-stamp text-ink bg-paper text-[11px] px-2 py-0.5 shrink-0">
                      {completedChallengesCount}/4
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleModeSelect('sandbox')}
                    className="paper-card hover:bg-[#f6efe0] p-2.5 sm:p-3 text-left"
                  >
                    <div className="flex items-center gap-2 font-display text-xs font-bold text-ink mb-1">
                      <i className="fa-solid fa-sliders text-mo-amber"></i>
                      <span>Rendkívüli Hatáskör (Sandbox)</span>
                    </div>
                    <p className="text-[11px] text-[#4a4235] leading-snug">
                      Korlátlan tőke, azonnal nyitott ügykörök és szabadon tesztelhető forgalmi hullámok.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleModeSelect('clerk')}
                    className="paper-card hover:bg-[#f6efe0] p-2.5 sm:p-3 text-left"
                  >
                    <div className="flex items-center gap-2 font-display text-xs font-bold text-ink mb-1">
                      <i className="fa-solid fa-stamp text-mo-blue"></i>
                      <span>Ügyintézői Szolgálat (Hivatalnok)</span>
                    </div>
                    <p className="text-[11px] text-[#4a4235] leading-snug">
                      08:00–12:00-s pultos szolgálat az 1. ablaknál: valósághű személyi, jogosítvány, útlevél, feltételes lakcímkártya és egyedi ügylapok ellenőrzése.
                    </p>
                  </button>
                </div>
              </div>

              <div className="pt-2.5 border-t border-mo-border grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleKauLogout}
                  className="tactile-btn bg-paper hover:bg-mo-red-bg text-ink hover:text-mo-red font-mono font-bold text-xs py-2 sm:py-1.5 px-3 flex items-center justify-center gap-1.5 uppercase"
                  title="KAÜ munkamenet lezárása — következő belépésnél újra választhat DÁP vagy Ügyfélkapu+ között"
                >
                  <i className="fa-solid fa-right-from-bracket"></i> Kijelentkezés
                </button>
                <button
                  type="button"
                  onClick={triggerFileLoadDialog}
                  className="tactile-btn bg-[#1e221d] hover:bg-[#2c322b] text-paper font-mono font-bold text-xs py-2 sm:py-1.5 px-3 flex items-center justify-center gap-1.5 uppercase"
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
