import { AchievementsModal } from '../components/AchievementsModal';
import { CitizenPassportModal } from '../components/CitizenPassportModal';
import { ManagerDiplomaModal } from '../components/ManagerDiplomaModal';
import { PrivacyCookieModal } from '../components/PrivacyCookieModal';
import { ACHIEVEMENTS } from '../data/gameplay';

export default function ClerkEndView({
  achievementsModalOpen,
  acknowledgePrivacyCb,
  changeDiplomaHolderNameCb,
  changePassportHolderNameCb,
  citizenPassport,
  closeAchievementsModalCb,
  closeDiplomaModalCb,
  closePassportModalCb,
  closePrivacyModalCb,
  confirmExitToMenu,
  diplomaModalOpen,
  downloadDiplomaPdfCb,
  downloadDiplomaPngCb,
  handleExportPassportJsonCb,
  managerDiploma,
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
  setAchievementsModalOpen,
  setupConfig,
  simState,
  startGame,
  triggerPassportImportCb,
  unlockedAchievements,
}) {
  const ev = simState.clerkEvaluation || {
    served: simState.clerkStats?.served || 0,
    perfect: simState.clerkStats?.perfect || 0,
    mistakes: simState.clerkStats?.mistakes || 0,
    commission: simState.clerkStats?.commission || 0,
    bestStreak: simState.clerkStats?.bestStreak || 0,
    accuracy: 100,
    rankTitle: 'Hivatali Bélyegzőmester',
    verdict: 'A Járási Hivatalvezető elismerő kézfogással és egy meleg kávéval nyugtázta a szolgálatát.'
  };
  return (
    <div className="min-h-screen flex flex-col md:flex-row desk-wood-bg text-ink">
      {renderHiddenFileInput()}
      {renderLeftIconStrip()}
      <div className="flex-1 p-3 sm:p-4 md:p-8 overflow-y-auto overflow-x-hidden pb-44 md:pb-40">
        <div className="max-w-2xl mx-auto paper-sheet rounded-[3px] overflow-hidden">
          {/* Fejléc */}
          <div className="bg-[#1e221d] text-[#faf6ec] border-b-2 border-mo-red px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-[9.5px] font-mono font-bold uppercase tracking-[0.14em] text-[#f5c84c]">
                Ügyintézői Szolgálat • Műszak Lezárva
              </span>
              <h2 className="gov-serif text-lg sm:text-xl font-extrabold text-[#faf6ec] mt-0.5 leading-tight">
                Járási Hivatalvezetői Értékelőlap
              </h2>
              <p className="text-[11px] font-mono text-[#bfb49d] mt-0.5 truncate">
                {setupConfig.selectedOffice?.name || 'Kormányablak'} • 1. sz. Ügyfélszolgálati Ablak
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {renderMobileMenuButton()}
              <div className="w-11 h-11 rounded-[2px] bg-[#2a2f28] border-[1.5px] border-[#f5c84c] flex items-center justify-center shrink-0">
                <i className="fa-solid fa-award text-[#f5c84c] text-xl"></i>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-5">
            <div className="bg-[#1e221d] text-[#faf6ec] border-l-4 border-l-mo-red rounded-[2px] p-4">
              <div className="text-[9.5px] font-mono uppercase tracking-[0.14em] text-[#f5c84c] font-bold">
                Hivatalos Minősítés
              </div>
              <div className="gov-serif text-lg sm:text-xl font-extrabold mt-0.5">{ev.rankTitle}</div>
              <p className="text-xs text-[#ded4be] mt-1 leading-relaxed">{ev.verdict}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 text-center">
              <div className="paper-card p-3">
                <div className="text-[9.5px] font-mono font-bold uppercase text-[#6d624d]">Elintézett ügy</div>
                <div className="text-2xl font-mono font-black text-mo-blue mt-0.5">{ev.served} db</div>
              </div>
              <div className="bg-mo-green-bg border-[1.5px] border-mo-green-border rounded-[2px] p-3">
                <div className="text-[9.5px] font-mono font-bold uppercase text-mo-green-dark">Hibátlan ügy</div>
                <div className="text-2xl font-mono font-black text-mo-green mt-0.5">{ev.perfect} db</div>
              </div>
              <div className="bg-mo-red-bg border-[1.5px] border-mo-red-border rounded-[2px] p-3">
                <div className="text-[9.5px] font-mono font-bold uppercase text-mo-red-dark">Alaki hiba</div>
                <div className="text-2xl font-mono font-black text-mo-red mt-0.5">{ev.mistakes} db</div>
              </div>
              <div className="paper-card p-3">
                <div className="text-[9.5px] font-mono font-bold uppercase text-[#6d624d]">Pontosság</div>
                <div className="text-2xl font-mono font-black text-ink mt-0.5">{ev.accuracy}%</div>
              </div>
              <div className="bg-mo-amber-bg border-[1.5px] border-mo-amber-border rounded-[2px] p-3">
                <div className="text-[9.5px] font-mono font-bold uppercase text-mo-amber">Hibátlan széria</div>
                <div className="text-2xl font-mono font-black text-mo-amber mt-0.5">{ev.bestStreak} db</div>
              </div>
              <div className="bg-mo-green-bg border-[1.5px] border-mo-green-border rounded-[2px] p-3">
                <div className="text-[9.5px] font-mono font-bold uppercase text-mo-green-dark">Összes jutalék</div>
                <div className="text-xl font-mono font-black text-mo-green mt-1">+{ev.commission.toLocaleString()} Ft</div>
              </div>
            </div>

            <div className="perforated-rule"></div>

            <div className="flex flex-wrap justify-between items-center gap-3">
              <button
                onClick={() => setAchievementsModalOpen(true)}
                className="tactile-btn bg-mo-amber-bg hover:bg-[#ecd7a8] text-ink border-[1.5px] border-ink font-mono font-bold text-xs py-2 px-3.5 rounded-[2px] flex items-center gap-1.5"
              >
                <i className="fa-solid fa-trophy text-mo-amber"></i>
                <span>Kitüntetések ({unlockedAchievements.length}/{ACHIEVEMENTS.length})</span>
              </button>
              <div className="flex flex-wrap gap-2 ml-auto">
                <button
                  onClick={confirmExitToMenu}
                  className="tactile-btn bg-paper-warm hover:bg-paper-manila text-ink border-[1.5px] border-ink font-mono font-bold text-xs py-2.5 px-4 rounded-[2px]"
                >
                  Vissza a főmenübe
                </button>
                <button
                  onClick={startGame}
                  className="tactile-btn bg-mo-red hover:bg-mo-red-dark text-[#faf6ec] border-[1.5px] border-ink font-mono font-extrabold text-xs py-2.5 px-5 rounded-[2px] flex items-center gap-1.5"
                >
                  <i className="fa-solid fa-stamp text-[11px]"></i>
                  <span>Új Ügyintézői Műszak Indítása →</span>
                </button>
              </div>
            </div>
          </div>
        </div>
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
