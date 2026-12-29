import { memo } from 'react';

export const RatingTerminalModal = memo(({
  data,
  reputation,
  officeClosed,
  onClose,
  onSubmitRating,
  onOpenPassport,
  onNextTicket,
  onExitToMenu,
  onOpenStoryCard,
  onStartClerk,
  onStartCareer,
  showPrologueJobOffer = false,
  onOpenPrologueTransition,
  storySessionActive = false
}) => {
  if (!data) return null;
  const d = data;
  const isChainFinished = Array.isArray(d.chainSteps) && d.chainSteps.length >= 2;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-950/85 flex items-center justify-center p-2 sm:p-4 z-[60] animate-fade-in">
      <div className="modal-panel kiosk-bezel w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded p-2 sm:p-3 text-slate-100 shadow-2xl">
        <div className="flex items-center justify-between pb-2 px-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-300 truncate">
            KORMÁNYABLAK • ÜGYFÉL-ELÉGEDETTSÉGI TERMINÁL
          </span>
          <button
            onClick={onClose}
            className="w-6 h-6 rounded-full bg-slate-700 hover:bg-red-600 text-white flex items-center justify-center text-xs shrink-0"
            title="Kihagyás és folytatás"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="bg-white text-slate-800 rounded border-2 border-slate-900 overflow-hidden">
          <div className="bg-gradient-to-r from-mo-blue to-sky-700 text-white px-3 sm:px-4 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs font-extrabold uppercase tracking-wide">
                {isChainFinished ? `Ügylánc Teljesítve (${d.chainSteps.length} lépés)` : `Ügyintézés Lezárva (${d.ticket})`}
              </div>
              <div className="text-[11px] text-sky-100 mt-0.5 truncate">
                {d.officeName} • {d.deskId}. ablak ({d.clerkName})
              </div>
            </div>
            <span className="bg-white/15 border border-white/30 px-2.5 py-1 rounded text-xs font-mono font-extrabold shrink-0">
              Hírnév: {reputation}%
            </span>
          </div>

          <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
            {(d.newStamps?.length > 0 || d.newTrophies?.length > 0) && (
              <div className="bg-amber-50 border border-amber-300 rounded p-3 space-y-1.5 text-xs">
                <div className="font-extrabold text-amber-950 flex items-center gap-1.5">
                  <i className="fa-solid fa-passport text-red-700"></i>
                  <span>Új bejegyzések az Állampolgári Útlevélbe!</span>
                </div>
                {d.newStamps?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {d.newStamps.map((st, idx) => (
                      <span key={idx} className="bg-white border border-amber-300 text-mo-blue font-extrabold text-[10px] px-2 py-0.5 rounded-full">
                        ✓ Pecsét: {st}
                      </span>
                    ))}
                  </div>
                )}
                {d.newTrophies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {d.newTrophies.map((tr, idx) => (
                      <span key={idx} className="bg-emerald-100 border border-emerald-300 text-emerald-900 font-extrabold text-[10px] px-2 py-0.5 rounded-full">
                        ★ Trófea: {tr}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {!d.submitted ? (
              <div className="space-y-3 text-center">
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900 uppercase">
                    Hogyan értékelné a mai kiszolgálást?
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Szavazata közvetlenül módosítja ezen Kormányablak országos hírnevét!
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 pt-1">
                  <button
                    onClick={() => onSubmitRating('happy')}
                    className="rating-dome-btn bg-emerald-500 hover:bg-emerald-600 text-white rounded p-2 sm:p-3 flex flex-col items-center gap-1 sm:gap-1.5 border-2 border-emerald-700"
                  >
                    <i className="fa-regular fa-face-smile text-2xl sm:text-4xl"></i>
                    <span className="text-[11px] sm:text-xs font-extrabold">Elégedett</span>
                    <span className="text-[9px] sm:text-[10px] font-mono bg-black/20 px-1.5 py-0.5 rounded">+4% hírnév <span className="desktop-shortcut-hint hidden md:inline">[4–5]</span></span>
                  </button>

                  <button
                    onClick={() => onSubmitRating('neutral')}
                    className="rating-dome-btn bg-amber-400 hover:bg-amber-500 text-slate-950 rounded p-2 sm:p-3 flex flex-col items-center gap-1 sm:gap-1.5 border-2 border-amber-600"
                  >
                    <i className="fa-regular fa-face-meh text-2xl sm:text-4xl"></i>
                    <span className="text-[11px] sm:text-xs font-extrabold">Semleges</span>
                    <span className="text-[9px] sm:text-[10px] font-mono bg-black/15 px-1.5 py-0.5 rounded">0% / +1% <span className="desktop-shortcut-hint hidden md:inline">[3]</span></span>
                  </button>

                  <button
                    onClick={() => onSubmitRating('sad')}
                    className="rating-dome-btn bg-red-600 hover:bg-red-700 text-white rounded p-2 sm:p-3 flex flex-col items-center gap-1 sm:gap-1.5 border-2 border-red-800"
                  >
                    <i className="fa-regular fa-face-frown text-2xl sm:text-4xl"></i>
                    <span className="text-[11px] sm:text-xs font-extrabold">Elégedetlen</span>
                    <span className="text-[9px] sm:text-[10px] font-mono bg-black/20 px-1.5 py-0.5 rounded">-6% hírnév <span className="desktop-shortcut-hint hidden md:inline">[1–2]</span></span>
                  </button>
                </div>

                {onOpenStoryCard && (
                  <button
                    type="button"
                    onClick={onOpenStoryCard}
                    className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-950 border border-indigo-300 font-bold text-[11px] py-2 px-3 rounded flex items-center justify-center gap-1.5"
                  >
                    <i className="fa-solid fa-mobile-screen-button text-indigo-700"></i>
                    <span>Megosztás (9:16 Full HD PNG) • tipp: előbb értékelhetsz is!</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3 text-center animate-fade-in">
                <div className="bg-emerald-50 border border-emerald-300 rounded p-3">
                  <div className="text-xs font-extrabold uppercase text-emerald-900">
                    <i className="fa-solid fa-check-circle mr-1.5"></i>Köszönjük állampolgári visszajelzését!
                  </div>
                  <div className="text-sm font-mono font-black text-slate-800 mt-1">
                    Hivatal hírneve: {d.beforeRep}% →{' '}
                    <span className={d.delta > 0 ? 'text-emerald-700' : d.delta < 0 ? 'text-red-600' : 'text-amber-700'}>
                      {d.afterRep}% ({d.delta >= 0 ? `+${d.delta}%` : `${d.delta}%`})
                    </span>
                  </div>
                </div>

                {onOpenStoryCard && (
                  <button
                    type="button"
                    onClick={onOpenStoryCard}
                    className="w-full bg-gradient-to-r from-indigo-600 via-mo-blue to-sky-600 hover:from-indigo-700 hover:to-sky-700 text-white font-extrabold text-xs py-2.5 px-3 rounded shadow flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-share-nodes"></i>
                    <span>Megosztás (9:16 Full HD PNG)</span>
                  </button>
                )}

                <div className={`grid grid-cols-1 ${storySessionActive ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-2`}>
                  <button
                    onClick={onOpenPassport}
                    className="bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 font-bold text-xs py-2 px-3 rounded"
                  >
                    <i className="fa-solid fa-passport mr-1 text-red-700"></i> Útlevél
                  </button>
                  <button
                    onClick={() => { if (!officeClosed) onNextTicket(); }}
                    disabled={officeClosed}
                    className="bg-mo-blue hover:bg-mo-blue-dark disabled:bg-slate-300 disabled:text-slate-500 text-white font-bold text-xs py-2 px-3 rounded inline-flex items-center justify-center gap-1"
                  >
                    <i className="fa-solid fa-ticket mr-0.5"></i>
                    <span>{officeClosed ? 'A hivatal bezárt' : 'Újabb ügy'}</span>
                    {!officeClosed && <kbd className="desktop-shortcut-hint hidden md:inline px-1 py-0 text-[8.5px] font-mono bg-black/20 rounded">Enter</kbd>}
                  </button>
                  {!storySessionActive && (
                    <button
                      onClick={onExitToMenu}
                      className="bg-slate-700 hover:bg-slate-800 text-white font-bold text-xs py-2 px-3 rounded"
                    >
                      <i className="fa-solid fa-door-open mr-1"></i> Kilépés
                    </button>
                  )}
                </div>

                {showPrologueJobOffer && onOpenPrologueTransition && (
                  <div className="bg-sky-50 border-2 border-sky-400 rounded-[3px] p-3 text-left space-y-2">
                    <div className="flex items-start gap-2">
                      <i className="fa-solid fa-thumbtack text-red-600 mt-0.5 shrink-0"></i>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono font-extrabold uppercase text-sky-800">
                          Faliújság-értesítő • Prológus teljesítve
                        </div>
                        <div className="text-xs font-extrabold text-slate-900 leading-snug">
                          Megüresedett az 1-es ablak — állásajánlat érkezett!
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      data-rating-open-prologue="true"
                      onClick={onOpenPrologueTransition}
                      className="w-full h-9 bg-sky-700 hover:bg-sky-800 text-white font-extrabold text-xs rounded-[2px] flex items-center justify-center gap-1.5"
                    >
                      <i className="fa-solid fa-film text-amber-300 text-[11px]"></i>
                      <span>Átvezető jelenet & 1. fejezet: Ügyintézői Szolgálat →</span>
                    </button>
                  </div>
                )}

                {!storySessionActive && (onStartClerk || onStartCareer) && (
                  <div className="pt-2 border-t border-slate-200 space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Próbálja ki a pult másik oldalát is:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {onStartClerk && (
                        <button
                          type="button"
                          onClick={onStartClerk}
                          className="bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-300 font-bold text-[11px] py-1.5 px-3 rounded flex items-center justify-center gap-1.5"
                        >
                          <i className="fa-solid fa-stamp"></i>
                          <span>Ügyintézői Szolgálat →</span>
                        </button>
                      )}
                      {onStartCareer && (
                        <button
                          type="button"
                          onClick={onStartCareer}
                          className="bg-blue-50 hover:bg-blue-100 text-mo-blue border border-mo-blue/40 font-bold text-[11px] py-1.5 px-3 rounded flex items-center justify-center gap-1.5"
                        >
                          <i className="fa-solid fa-briefcase"></i>
                          <span>Hivatalvezetői Karrier →</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});
