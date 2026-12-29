import { memo } from 'react';
import logoVerticalSvg from '../../assets/images/logo_vertical.svg';
import { AltCoatOfArmsIcon, KormanyablakSimLogo, OktatasiBagolyIcon } from './BrandIcons';

export const ManagerDiplomaModal = memo(({
  isOpen,
  diploma,
  onClose,
  onChangeHolderName,
  onDownloadPng,
  onDownloadPdf,
  onOpenAchievements,
  canStartCareer = false,
  onStartCareer,
  storyNextAction = null
}) => {
  if (!isOpen || !diploma) return null;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/80 flex items-center justify-center p-0 sm:p-4 z-[65] animate-fade-in">
      <div className="modal-panel bg-white border-t-4 border-[#00995d] rounded-none sm:rounded w-full max-w-2xl h-[100dvh] sm:h-auto sm:max-h-[94dvh] flex flex-col overflow-hidden shadow-2xl">
        <div className="px-3 sm:px-4 py-2 sm:py-2.5 bg-[#00995d] text-white flex justify-between items-center gap-3 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <i className="fa-solid fa-scroll text-base shrink-0"></i>
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wide truncate">
              Oktatási Központ • Hivatalvezetői Oklevél
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded hover:bg-white/15 flex items-center justify-center text-white shrink-0"
            aria-label="Oklevél bezárása"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 sm:p-5 bg-[#d6e4dc] scrollbar-thin">
          <div className="relative overflow-hidden bg-[#fffdf7] border-2 sm:border-4 border-double border-[#00995d] rounded p-3 sm:p-6 shadow-inner text-slate-900">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0" aria-hidden="true">
              <AltCoatOfArmsIcon outlineOnly={true} className="w-44 h-[21rem] sm:w-64 sm:h-[31rem] opacity-[0.14] sm:opacity-[0.22] diploma-watermark" />
            </div>

            <div className="relative z-10 space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between gap-2 sm:gap-3 border-b-2 border-[#00995d]/30 pb-2.5 sm:pb-3">
                <OktatasiBagolyIcon className="w-9 h-9 sm:w-14 sm:h-14 shrink-0" />
                <div className="text-center min-w-0 flex-1">
                  <div className="text-[9px] sm:text-[11px] font-black uppercase tracking-wider sm:tracking-widest text-[#007c4b]">
                    Oktatási Központ • Közigazgatási Vizsgabizottság
                  </div>
                  <h3 className="text-base sm:text-2xl font-black tracking-wide text-slate-900 uppercase mt-0.5 leading-tight">
                    Hivatalvezetői Oklevél
                  </h3>
                  <div className="text-[9px] sm:text-[11px] font-mono font-bold text-slate-500 mt-0.5">
                    Oklevél száma: {diploma.serial}
                  </div>
                </div>
                <img
                  src={logoVerticalSvg}
                  alt="Kormányablak Szimulátor"
                  className="w-12 h-11 sm:w-[72px] sm:h-16 object-contain shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="text-center space-y-2">
                <div className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-slate-500">
                  Kiállítva elismerésül és felhatalmazásul:
                </div>
                <div className="max-w-md mx-auto">
                  <label htmlFor="diploma-holder-input" className="sr-only">Oklevél tulajdonosának neve</label>
                  <input
                    id="diploma-holder-input"
                    type="text"
                    value={diploma.holderName || ''}
                    onChange={(e) => onChangeHolderName?.(e.target.value)}
                    placeholder="Írja be a nevét az oklevélre..."
                    maxLength={48}
                    className="w-full text-center text-base sm:text-xl font-extrabold text-[#007c4b] bg-white/85 border-b-2 border-[#00995d] border-x-0 border-t-0 rounded-none px-2 py-1.5 sm:py-1 focus:outline-none focus:ring-2 focus:ring-[#00995d]/40"
                  />
                  <div className="text-[10px] text-slate-500 mt-1">
                    A fenti név tetszőlegesen átírható — automatikusan mentésre kerül a böngészőben.
                  </div>
                </div>
                <p className="text-[11px] sm:text-sm text-slate-700 leading-relaxed max-w-xl mx-auto pt-1">
                  Igazoljuk, hogy a fenti oklevél tulajdonosa az <strong>Oktatási Központ Hivatalvezetői Betanulás</strong> mindkét gyakorló műszakját, a kötelező vezérlőgyakorlatokat, a nap végi fejlesztéseket és a KEK KH vészhelyzeti szimulációt{' '}
                  <strong className="text-[#007c4b]">Kitűnő (5/5), pecsétbiztos eredménnyel</strong> teljesítette, és jogosult bármelyik magyarországi Kormányablak vezetésére.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 text-center text-[10px] sm:text-[11px]">
                <div className="bg-[#edf5f0]/85 border border-[#00995d]/30 rounded p-1.5 sm:p-2">
                  <div className="text-[9px] uppercase font-bold text-[#006d42]">Gyakorló hivatal</div>
                  <div className="font-extrabold text-slate-900 truncate mt-0.5" title={diploma.officeName}>{diploma.officeName}</div>
                </div>
                <div className="bg-[#edf5f0]/85 border border-[#00995d]/30 rounded p-1.5 sm:p-2">
                  <div className="text-[9px] uppercase font-bold text-[#006d42]">Kiállítás dátuma</div>
                  <div className="font-mono font-extrabold text-slate-900 mt-0.5">{diploma.issuedAt}</div>
                </div>
                <div className="bg-[#edf5f0]/85 border border-[#00995d]/30 rounded p-1.5 sm:p-2">
                  <div className="text-[9px] uppercase font-bold text-[#006d42]">Lezárt ügyiratok</div>
                  <div className="font-mono font-extrabold text-slate-900 mt-0.5">{diploma.totalServed || 0} db</div>
                </div>
                <div className="bg-[#edf5f0]/85 border border-[#00995d]/30 rounded p-1.5 sm:p-2">
                  <div className="text-[9px] uppercase font-bold text-[#006d42]">Záró elégedettség</div>
                  <div className="font-mono font-extrabold text-slate-900 mt-0.5">{diploma.reputation || 85}%</div>
                </div>
              </div>

              <div className="bg-amber-50/90 border border-amber-400 rounded p-2 sm:p-2.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] sm:text-xs">
                <div className="flex items-center gap-2 font-extrabold text-amber-950">
                  <i className="fa-solid fa-trophy text-amber-600 text-sm"></i>
                  <span>Feloldott Kitüntetés: <span className="underline">Okleveles Hivatalvezető</span></span>
                </div>
                {onOpenAchievements && (
                  <button
                    type="button"
                    onClick={onOpenAchievements}
                    className="w-full sm:w-auto text-center bg-white hover:bg-amber-100 text-amber-950 border border-amber-400 font-bold text-[11px] px-2.5 py-1 rounded"
                  >
                    Kitüntetések tábla →
                  </button>
                )}
              </div>

              <div className="pt-2 border-t border-slate-200 grid grid-cols-2 sm:flex sm:flex-row items-center justify-between gap-2.5 sm:gap-4 text-center text-[10px] sm:text-[11px]">
                <div className="min-w-0 sm:min-w-[150px]">
                  <div className="font-serif italic font-bold text-xs sm:text-sm text-slate-800 border-b border-slate-400 pb-0.5 px-1 sm:px-3 truncate">
                    Dr. Bélyegző Béla
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Vizsgabizottsági Elnök</div>
                </div>

                <div className="col-span-2 order-first sm:order-none mx-auto sm:mx-0 passport-stamp w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#cc1635] bg-white/90 flex flex-col items-center justify-center p-1 shrink-0 select-none">
                  <span className="text-[7px] sm:text-[8px] font-black uppercase text-[#007c4b] leading-tight">Oktatási Központ</span>
                  <span className="text-[9px] sm:text-[10px] font-black uppercase text-[#cc1635] tracking-wider my-0.5">HITELES</span>
                  <span className="text-[7px] sm:text-[8px] font-black uppercase text-[#007c4b] leading-tight">Pecsét</span>
                </div>

                <div className="min-w-0 sm:min-w-[150px]">
                  <div className="font-serif italic font-bold text-xs sm:text-sm text-slate-800 border-b border-slate-400 pb-0.5 px-1 sm:px-3 truncate">
                    Ügyirat Aláíró Zoltán
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Képzési Főosztályvezető</div>
                </div>
              </div>

              <div className="border-t border-[#00995d]/20 pt-2.5 flex items-center justify-center">
                <KormanyablakSimLogo />
              </div>
            </div>
          </div>
        </div>

        <div className="p-2.5 sm:p-3 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 shrink-0">
          <div className="grid grid-cols-2 sm:flex items-center gap-2">
            <button
              type="button"
              onClick={onDownloadPng}
              className="bg-white hover:bg-emerald-50 text-slate-800 border border-emerald-400 font-bold text-xs py-2 px-3 rounded flex items-center justify-center gap-1.5"
            >
              <i className="fa-solid fa-image text-[#00995d]"></i>
              <span>PNG letöltése</span>
            </button>
            <button
              type="button"
              onClick={onDownloadPdf}
              className="bg-white hover:bg-red-50 text-slate-800 border border-red-400 font-bold text-xs py-2 px-3 rounded flex items-center justify-center gap-1.5"
            >
              <i className="fa-solid fa-file-pdf text-[#cc1635]"></i>
              <span>PDF letöltése</span>
            </button>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:ml-auto">
            {storyNextAction ? (
              <button
                type="button"
                data-diploma-story-next="true"
                onClick={storyNextAction.onClick}
                className="bg-[#00995d] hover:bg-[#007c4b] text-white font-extrabold text-xs py-2.5 sm:py-2 px-4 rounded shadow-sm flex items-center justify-center gap-1.5 a11y-invert"
              >
                <i className="fa-solid fa-stamp"></i>
                <span>{storyNextAction.label}</span>
              </button>
            ) : canStartCareer && onStartCareer ? (
              <button
                type="button"
                onClick={onStartCareer}
                className="bg-[#00995d] hover:bg-[#007c4b] text-white font-extrabold text-xs py-2.5 sm:py-2 px-4 rounded shadow-sm flex items-center justify-center gap-1.5 a11y-invert"
              >
                <i className="fa-solid fa-briefcase"></i>
                <span>Indulhat a Hivatalvezetői Karrier! →</span>
              </button>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold text-xs py-2.5 sm:py-2 px-4 rounded flex items-center justify-center"
            >
              Bezárás
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});
