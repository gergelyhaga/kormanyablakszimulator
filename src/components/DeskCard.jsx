import { memo } from 'react';
import { SPECIAL_CASES } from '../data/categories';
import { CLERK_TRAITS, COSTS } from '../data/gameplay';
import { getClerkRankInfo } from '../data/careerDepth';
import { formatTime } from '../engine/simulation';

export const DeskCard = memo(({
  desk,
  isClerkOnShift,
  isOvertimeNow,
  gameMode,
  unlockedSpecialDevs,
  onResolveMissingDoc,
  onHireClerk,
  onFireClerk,
  onHireSubstitute,
  onDismissInterruption,
  canAffordSubstitute = true,
  onRepairDesk,
  onTrainClerkSpecial,
  highlightMissingDoc = false,
  highlightInterruption = false,
  progressTransitionMs = 0,
  assistReward = 1500,
  feedback = null,
  hasMentorAura = false
}) => {
  const isHired = !!desk.clerk;
  const isDoingOvertime = isClerkOnShift && isOvertimeNow;
  const deskTrainings = desk.specialTrainings || [];
  const clerkTrait = desk.clerk?.traitId ? CLERK_TRAITS[desk.clerk.traitId] : null;
  const clerkRank = isHired ? getClerkRankInfo(desk.clerk?.xp || 0) : null;
  const clerkMorale = isHired ? Math.round(desk.clerk?.morale ?? 75) : 75;
  const activeSpec = desk.activeCustomer?.isSpecial
    ? SPECIAL_CASES.find(s => s.id === desk.activeCustomer.specialId)
    : null;
  const specHasDev = activeSpec ? (unlockedSpecialDevs || []).includes(activeSpec.id) : false;
  const specHasTraining = activeSpec ? deskTrainings.includes(activeSpec.id) : false;

  const cardBorder = desk.condition === 0
    ? 'border-t-red-600 bg-red-50/60'
    : desk.clerk?.sickToday && !desk.clerk.substituteActive
    ? 'border-t-rose-500 bg-rose-50/40'
    : desk.interruption
    ? 'border-t-orange-500 bg-orange-50/40 ring-1 ring-orange-300'
    : (!isHired || (!isClerkOnShift && !desk.activeCustomer))
    ? 'border-t-slate-400 bg-slate-100/70 opacity-85'
    : desk.activeCustomer?.docPending
    ? 'border-t-amber-500 bg-amber-50/40 ring-2 ring-amber-400'
    : desk.activeCustomer?.isSpecial
    ? 'border-t-purple-600 bg-purple-50/30 shadow-md ring-1 ring-purple-300'
    : desk.activeCustomer
    ? 'border-t-mo-blue bg-white shadow-md'
    : 'border-t-emerald-500 bg-white';

  const progressFrac = desk.activeCustomer
    ? Math.min(1, Math.max(0, 1 - (desk.activeCustomer.timeNeeded / Math.max(1, desk.activeCustomer.originalTimeNeeded))))
    : 0;

  const flashClass = feedback?.tone === 'error'
    ? 'desk-flash-error'
    : feedback?.tone === 'warning'
    ? 'desk-flash-warning'
    : feedback?.tone === 'success'
    ? 'desk-flash-success'
    : '';

  const chipClass = feedback?.tone === 'error'
    ? 'bg-red-700 text-white border-red-900'
    : feedback?.tone === 'warning'
    ? 'bg-amber-100 text-amber-950 border-amber-500'
    : 'bg-emerald-700 text-white border-emerald-900';

  return (
    <div
      data-desk-card={desk.id}
      className={`desk-card-perf relative rounded-[2px] border border-slate-300 border-t-4 flex flex-col p-3 min-h-[155px] ${cardBorder} ${flashClass}`}
    >
      {feedback && (
        <div
          key={feedback.id}
          data-desk-feedback={desk.id}
          className="pointer-events-none absolute inset-x-0 bottom-2 z-20 flex justify-center px-2"
        >
          <div className={`desk-float-chip border rounded-[2px] px-2 py-0.5 shadow-md text-[10px] font-mono font-extrabold flex items-center gap-1 whitespace-nowrap ${chipClass}`}>
            <span>{feedback.text}</span>
            {feedback.subtext && (
              <span className="font-sans text-[9px] font-bold opacity-90">{feedback.subtext}</span>
            )}
          </div>
        </div>
      )}
      <div className="flex justify-between items-center border-b border-slate-200 shrink-0 mb-1 pb-1">
        <div className="flex items-center gap-1.5 font-extrabold text-xs text-slate-800">
          <span className="bg-mo-blue text-white rounded flex items-center justify-center font-mono w-5 h-5 text-[11px]">
            {desk.id}
          </span>
          <span>Ablak</span>
          {(desk.level || 1) > 1 && (
            <span
              className="text-[9px] bg-sky-100 text-mo-blue px-1 rounded font-bold select-none"
              title={`Ablak szint: ${desk.level}/3 (+${(desk.level - 1) * 20}% ügyintézési sebesség)`}
            >
              Szint {desk.level}
            </span>
          )}
          {deskTrainings.length > 0 && (
            <span className="text-[9px] bg-purple-100 text-purple-800 px-1 rounded font-bold" title={`Különleges szakképesítések: ${deskTrainings.length} db`}>
              <i className="fa-solid fa-star text-[8px] mr-0.5"></i>{deskTrainings.length}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-bold">
          {gameMode === 'sandbox' && (
            isHired ? (
              <>
                {deskTrainings.length < SPECIAL_CASES.length && (
                  <button
                    onClick={() => SPECIAL_CASES.forEach(s => onTrainClerkSpecial(desk.id, s.id))}
                    className="text-purple-700 hover:underline"
                    title="Összes különleges szakképesítés megadása"
                  >
                    Képez
                  </button>
                )}
                <button onClick={() => onFireClerk(desk.id)} className="text-red-600 hover:underline">Felment</button>
              </>
            ) : (
              <button onClick={() => onHireClerk(desk.id)} className="text-emerald-700 hover:underline">Kinevez</button>
            )
          )}
          <span
            className={`select-none ${desk.condition < 40 ? 'text-red-600' : 'text-slate-500'}`}
            title={`Terminál műszaki állapota: ${Math.round(desk.condition)}%. 0%-nál meghibásodik és javításra szorul!`}
          >
            {Math.round(desk.condition)}%
          </span>
        </div>
      </div>
      {isHired && desk.clerk.name && (
        <div className="flex items-center justify-between gap-1 shrink-0 min-w-0 text-[10px] mb-1">
          <div className="flex items-center gap-1 min-w-0">
            <span className="font-bold text-slate-600 truncate">
              {desk.clerk.substituteActive ? (desk.clerk.substituteName || desk.clerk.name) : desk.clerk.name}
            </span>
            {clerkRank && clerkRank.level > 0 && (
              <span
                className={`text-[8.5px] font-extrabold px-1 rounded border shrink-0 select-none ${clerkRank.badge}`}
                title={`${clerkRank.title} (${clerkRank.xp} XP, +${Math.round(clerkRank.speedBonus * 100)}% tempó${clerkRank.mentorAura > 0 ? ', +8% szomszéd aura' : ''})`}
              >
                {clerkRank.shortTitle}
              </span>
            )}
            {hasMentorAura && (
              <span
                className="text-[8.5px] font-extrabold px-1 rounded bg-amber-100 text-amber-900 border border-amber-300 shrink-0 select-none"
                title="Szomszédos Veterán Csoportvezető mentor-bónusza: +8% tempó"
              >
                +8%
              </span>
            )}
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${clerkMorale >= 70 ? 'bg-emerald-500' : clerkMorale >= 45 ? 'bg-amber-400' : 'bg-rose-500'}`}
              title={`Ügyintézői morál: ${clerkMorale}%`}
            ></span>
            {desk.clerk.substituteActive && (
              <span className="text-[8.5px] font-extrabold px-1 py-0.2 rounded bg-amber-100 text-amber-900 border border-amber-300 shrink-0">
                Beugró
              </span>
            )}
          </div>
          {clerkTrait && (
            <span
              className={`font-extrabold rounded border shrink-0 select-none underline decoration-dotted decoration-current/40 underline-offset-2 md:no-underline text-[9px] px-1.5 py-0.5 ${clerkTrait.badge}`}
              title={`${clerkTrait.name}: ${clerkTrait.shortDesc}`}
            >
              <i className={`fa-solid ${clerkTrait.icon} mr-0.5`}></i>{clerkTrait.name}
            </span>
          )}
        </div>
      )}

      <div className="flex-1 flex flex-col justify-center items-center py-2">
        {desk.condition === 0 ? (
          <div className="text-red-600 flex flex-col items-center text-center">
            <i className="fa-solid fa-triangle-exclamation text-xl mb-1"></i>
            <span className="font-extrabold text-xs">TERMINÁL HIBA</span>
            {gameMode === 'sandbox' && (
              <button onClick={() => onRepairDesk(desk.id)} className="mt-1 bg-red-600 text-white text-[10px] px-2 py-0.5 rounded font-bold inline-flex items-center gap-1"><span>Azonnali javítás</span><kbd className="desktop-shortcut-hint hidden md:inline px-1 py-0 text-[8.5px] font-mono bg-black/25 rounded">J</kbd></button>
            )}
          </div>
        ) : !isHired ? (
          <div className="text-slate-400 flex flex-col items-center">
            <i className="fa-solid fa-user-slash text-lg mb-1 opacity-50"></i>
            <span className="text-[11px] font-semibold">Betöltetlen álláshely</span>
          </div>
        ) : desk.clerk?.sickToday && !desk.clerk.substituteActive ? (
          <div className="w-full bg-rose-50 border border-rose-300 rounded p-2 flex flex-col justify-between gap-2 text-left">
            <div className="space-y-1">
              <div className="text-[11px] font-extrabold text-rose-900 flex items-center gap-1.5">
                <i className="fa-solid fa-bed-pulse text-rose-600"></i>
                <span>Betegszabadság</span>
              </div>
              <p className="text-[10.5px] text-rose-800 leading-snug">
                <strong>{desk.clerk.name}</strong> ma nem dolgozik (nincs bérköltség).
              </p>
            </div>
            {gameMode !== 'customer' && (
              <button
                type="button"
                data-hire-substitute={desk.id}
                onClick={() => onHireSubstitute?.(desk.id)}
                disabled={!canAffordSubstitute}
                className="w-full bg-amber-600 hover:bg-amber-700 disabled:bg-slate-300 disabled:text-slate-500 text-white text-[10.5px] font-extrabold py-2 md:py-1.5 px-2 rounded shadow-xs flex items-center justify-center gap-1"
              >
                <i className="fa-solid fa-user-plus"></i>
                <span>Beugró hívása ({COSTS.SUBSTITUTE_CLERK_DAILY.toLocaleString()} Ft)</span>
              </button>
            )}
          </div>
        ) : desk.interruption ? (
          <div className={`tutorial-interruption-box w-full bg-orange-50 border-2 border-orange-300 rounded-[2px] p-2 flex flex-col justify-between gap-1.5 text-left ${highlightInterruption ? 'tutorial-spotlight' : ''}`}>
            {highlightInterruption && (
              <div className="text-[10px] font-black uppercase bg-[#00995d] text-white rounded-[2px] px-1.5 py-0.5 text-center">
                👆 AKTUÁLIS FELADAT — Küldd el a sorszámhúzóhoz!
              </div>
            )}
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10.5px] font-extrabold text-orange-950 flex items-center gap-1">
                <i className="fa-solid fa-circle-question text-orange-600"></i>
                <span>„Csak kérdezni jöttem!”</span>
              </span>
              {gameMode !== 'tutorial' && (
                <span
                  data-interruption-timer="true"
                  className="text-[9.5px] font-mono font-bold bg-white border border-orange-300 text-orange-800 px-1.5 py-0.5 rounded-[2px] shrink-0"
                >
                  {Math.floor((desk.interruption.remainingSec || 0) / 60)}:{String(Math.floor((desk.interruption.remainingSec || 0) % 60)).padStart(2, '0')}
                </span>
              )}
            </div>
            <p className="text-[10px] text-orange-900 italic leading-snug line-clamp-2">
              „{desk.interruption.quote}”
            </p>
            {gameMode !== 'customer' && (
              <button
                type="button"
                data-dismiss-interruption={desk.id}
                onClick={() => onDismissInterruption?.(desk.id)}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white border border-orange-800 text-[10px] font-extrabold py-2 md:py-1 px-2.5 md:px-2 rounded-[2px]"
              >
                Elküldés a sorszámhúzóhoz
              </button>
            )}
          </div>
        ) : desk.activeCustomer ? (
          <div className="w-full flex flex-col items-center">
            <div className="flex items-center gap-1.5 mb-1 flex-wrap justify-center">
              <span className={`px-2.5 py-0.5 rounded text-sm font-mono font-black border ${
                desk.activeCustomer.isPlayerTicket
                  ? 'bg-mo-blue text-white border-mo-blue'
                  : desk.activeCustomer.isSpecial
                  ? 'bg-purple-100 text-purple-900 border-purple-400'
                  : desk.activeCustomer.hasAppointment
                  ? 'bg-sky-100 text-mo-blue border-mo-cyan'
                  : 'bg-amber-100 text-amber-900 border-amber-300'
              }`}>
                {desk.activeCustomer.ticket} {desk.activeCustomer.isPlayerTicket && "(ÖN)"}
              </span>
              {desk.activeCustomer.isSpecial && (
                <span className="bg-purple-700 text-white text-[9px] font-bold px-1.5 py-0.5 rounded" title="Különleges hatósági eljárás">
                  <i className="fa-solid fa-star"></i>
                </span>
              )}
              {desk.activeCustomer.isProblematic && (
                <span className="bg-red-100 text-red-700 text-[9px] font-bold px-1.5 py-0.5 rounded border border-red-300" title="Agresszív ügyfél!">
                  <i className="fa-solid fa-bolt"></i>
                </span>
              )}
              {desk.activeCustomer.persona === 'senior' && (
                <span className="bg-teal-100 text-teal-800 text-[9px] font-bold px-1.5 py-0.5 rounded border border-teal-300" title="Kedves idős ügyfél (türelmesebb, hosszabb ügyintézés)">
                  <i className="fa-solid fa-person-cane"></i>
                </span>
              )}
              {desk.activeCustomer.persona === 'complaint_lover' && (
                <span className="bg-rose-100 text-rose-800 text-[9px] font-bold px-1.5 py-0.5 rounded border border-rose-300" title="Panaszkönyv-kedvelő ügyfél (2× hírnévvesztés!)">
                  <i className="fa-solid fa-book-open"></i>
                </span>
              )}
            </div>

            <div className={`text-[9px] uppercase font-extrabold mb-0.5 text-center truncate w-full ${desk.activeCustomer.isSpecial ? 'text-purple-800' : 'text-mo-blue'}`}>
              {desk.activeCustomer.categoryName}
            </div>
            <div className="text-[11px] text-center text-slate-600 line-clamp-1 mb-1.5 px-1 w-full truncate font-semibold">
              {desk.activeCustomer.type.name}
            </div>

            {activeSpec && gameMode !== 'customer' && (
              <div className={`w-full text-[9px] font-bold px-1.5 py-1 rounded border mb-1.5 text-center leading-tight ${
                specHasDev && specHasTraining
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-red-50 border-red-300 text-red-800'
              }`}>
                {specHasDev && specHasTraining ? (
                  <span><i className="fa-solid fa-circle-check mr-1"></i>Akkreditált (+{(activeSpec.specialBonus / 1000).toFixed(1)}e Ft)</span>
                ) : (
                  <span>
                    <i className="fa-solid fa-triangle-exclamation mr-1"></i>
                    Hiányzik: {!specHasDev && !specHasTraining
                      ? 'hivatali fejlesztés + ügyintézői képzés!'
                      : !specHasDev
                      ? `fejlesztés (${activeSpec.shortName})`
                      : `ügyintézői képzés (${activeSpec.shortName})`}
                  </span>
                )}
              </div>
            )}

            {desk.activeCustomer.docPending && gameMode !== 'customer' ? (
              <div className={`tutorial-missing-doc-box w-full bg-amber-100 border border-amber-400 rounded p-1.5 mb-1 text-center ${highlightMissingDoc ? 'tutorial-spotlight' : ''}`}>
                {highlightMissingDoc && (
                  <div className="text-[10px] font-black uppercase bg-[#00995d] text-white rounded px-1.5 py-0.5 mb-1">
                    👆 AKTUÁLIS FELADAT — Válassz a két gomb közül!
                  </div>
                )}
                <div className="text-[9px] font-extrabold text-amber-900 mb-1">
                  <i className="fa-solid fa-stamp mr-1"></i> Hiányzó melléklet / nyilatkozat!
                </div>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => onResolveMissingDoc(desk.id, 'assist')}
                    className="flex-1 bg-mo-blue hover:bg-mo-blue-dark text-white text-[10px] md:text-[9px] font-bold py-2 md:py-1 rounded shadow-sm"
                  >
                    Segítség (+{assistReward.toLocaleString()} Ft)
                  </button>
                  <button
                    onClick={() => onResolveMissingDoc(desk.id, 'reject')}
                    className="flex-1 bg-white hover:bg-red-50 text-red-700 border border-red-300 text-[10px] md:text-[9px] font-bold py-2 md:py-1 rounded shadow-sm"
                  >
                    Elküldés
                  </button>
                </div>
              </div>
            ) : (
              <div className="w-full bg-slate-200 rounded-full h-1.5 mb-1 overflow-hidden a11y-progress-track">
                <div
                  key={desk.activeCustomer.id}
                  className={`h-full w-full origin-left a11y-progress-fill ${desk.activeCustomer.isSpecial ? 'bg-purple-600' : desk.activeCustomer.isProblematic ? 'bg-red-500' : 'bg-mo-blue'}`}
                  style={{
                    transform: `scaleX(${progressFrac})`,
                    transition: progressTransitionMs > 0 ? `transform ${progressTransitionMs}ms linear` : 'none',
                    willChange: 'transform'
                  }}
                ></div>
              </div>
            )}

            <div className="flex justify-between w-full text-[9px] text-slate-500 font-semibold">
              {isDoingOvertime ? <span className="text-red-600 font-bold">TÚLÓRA</span> : <span>Hátralévő idő:</span>}
              <span className="font-mono">{formatTime(Math.max(0, desk.activeCustomer.timeNeeded))}</span>
            </div>
          </div>
        ) : !isClerkOnShift ? (
          <div className="text-slate-500 flex flex-col items-center text-center">
            <i className="fa-regular fa-clock text-lg mb-1 opacity-50"></i>
            <span className="text-[10px] font-bold uppercase">Műszakon kívül ({desk.clerk.shiftStart}:00–{desk.clerk.shiftEnd}:00)</span>
          </div>
        ) : (
          <div className="text-emerald-600 flex flex-col items-center">
            <i className="fa-regular fa-circle-check text-lg mb-1 opacity-70"></i>
            <span className="text-[11px] font-bold">Ügyfélhívásra kész</span>
          </div>
        )}
      </div>
    </div>
  );
});
