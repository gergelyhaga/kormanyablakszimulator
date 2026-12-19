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
    <div className="min-h-screen flex flex-col md:flex-row bg-mo-bg text-slate-800">
      {renderHiddenFileInput()}
      {renderLeftIconStrip()}
      <div className="flex-1 p-3 sm:p-4 md:p-8 overflow-y-auto overflow-x-hidden pb-44 md:pb-40">
        <div className="max-w-2xl mx-auto bg-white border-2 border-slate-600 border-t-4 border-t-mo-blue rounded-sm p-4 sm:p-5 md:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-blue-50 text-mo-blue-dark border border-blue-300 px-2 py-0.5 rounded-sm">
                Ügyintézői Szolgálat • Műszak Lezárva
              </span>
              <h2 className="text-xl font-extrabold text-mo-blue mt-1.5">
                Járási Hivatalvezetői Értékelőlap
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {setupConfig.selectedOffice?.name || 'Kormányablak'} • 1. sz. Ügyfélszolgálati Ablak
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {renderMobileMenuButton()}
              <div className="w-12 h-12 rounded-full bg-amber-100 border-2 border-amber-400 flex items-center justify-center shrink-0">
                <i className="fa-solid fa-award text-amber-600 text-2xl"></i>
              </div>
            </div>
          </div>

          <div className="bg-mo-blue border border-mo-blue-dark text-white rounded-sm p-4">
            <div className="text-[10px] uppercase font-bold text-blue-100">Hivatalos Minősítés</div>
            <div className="text-lg sm:text-xl font-extrabold mt-0.5">{ev.rankTitle}</div>
            <p className="text-xs text-blue-100 mt-1 leading-relaxed">{ev.verdict}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
            <div className="bg-slate-50 border border-slate-200 rounded-sm p-3">
              <div className="text-[10px] font-bold uppercase text-slate-500">Elintézett ügy</div>
              <div className="text-2xl font-mono font-black text-mo-blue mt-0.5">{ev.served} db</div>
            </div>
            <div className="bg-mo-green-bg border border-mo-green-border rounded-sm p-3">
              <div className="text-[10px] font-bold uppercase text-mo-green">Hibátlan ügy</div>
              <div className="text-2xl font-mono font-black text-mo-green mt-0.5">{ev.perfect} db</div>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-sm p-3">
              <div className="text-[10px] font-bold uppercase text-red-700">Alaki hiba</div>
              <div className="text-2xl font-mono font-black text-red-700 mt-0.5">{ev.mistakes} db</div>
            </div>
            <div className="bg-blue-50 border border-blue-300 rounded-sm p-3">
              <div className="text-[10px] font-bold uppercase text-mo-blue-dark">Pontosság</div>
              <div className="text-2xl font-mono font-black text-mo-blue-dark mt-0.5">{ev.accuracy}%</div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-sm p-3">
              <div className="text-[10px] font-bold uppercase text-amber-800">Hibátlan széria</div>
              <div className="text-2xl font-mono font-black text-amber-800 mt-0.5">{ev.bestStreak} db</div>
            </div>
            <div className="bg-mo-green-bg border border-mo-green-border rounded-sm p-3">
              <div className="text-[10px] font-bold uppercase text-mo-green-dark">Összes jutalék</div>
              <div className="text-xl font-mono font-black text-mo-green mt-1">+{ev.commission.toLocaleString()} Ft</div>
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-3 pt-2 border-t border-slate-200">
            <button
              onClick={() => setAchievementsModalOpen(true)}
              className="bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-bold text-xs py-2 px-4 rounded-sm flex items-center gap-1.5"
            >
              <i className="fa-solid fa-trophy text-amber-600"></i> Kitüntetések ({unlockedAchievements.length}/{ACHIEVEMENTS.length})
            </button>
            <div className="flex flex-wrap gap-2 ml-auto">
              <button
                onClick={confirmExitToMenu}
                className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs py-2.5 px-4 rounded-sm"
              >
                Vissza a főmenübe
              </button>
              <button
                onClick={startGame}
                className="bg-mo-blue hover:bg-mo-blue-dark text-white font-extrabold text-xs py-2.5 px-5 rounded-sm"
              >
                Új Ügyintézői Műszak Indítása →
              </button>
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
