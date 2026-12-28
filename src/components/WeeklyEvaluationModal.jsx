import React from 'react';

export function WeeklyEvaluationModal({ evaluation, careerRecords, officeName, onClose }) {
  if (!evaluation) return null;
  const isPositiveBonus = (evaluation.bonusMoney || 0) >= 0;
  const isNewRecord = careerRecords && evaluation.score >= (careerRecords.bestWeeklyScore || 0) && evaluation.score > 0;

  return (
    <div
      data-weekly-eval-modal="true"
      className="fixed inset-0 z-[125] bg-slate-950/75 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div className="w-full max-w-xl bg-white border-2 border-mo-blue shadow-2xl overflow-hidden my-auto">
        <div className="bg-mo-blue text-white px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 border-b-4 border-amber-400">
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-widest text-amber-200">
              Pénteki zárás • {evaluation.weekNumber}. hét vége
            </div>
            <h2 className="text-lg sm:text-xl font-black leading-tight">
              Heti Minisztériumi Értékelés
            </h2>
            <div className="text-[11px] text-blue-100 truncate">{officeName || 'Kormányablak'}</div>
          </div>
          <div className={`shrink-0 px-3 py-1.5 border-2 font-black text-center ${evaluation.rankBadge || 'bg-white text-mo-blue border-amber-400'}`}>
            <div className="text-[9px] uppercase tracking-wider leading-none">Rang</div>
            <div className="text-2xl leading-tight">{evaluation.rank}</div>
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 p-3">
            <div>
              <div className="text-[10px] font-bold uppercase text-slate-500">Hivatali minősítés</div>
              <div className="text-base font-black text-slate-900">{evaluation.rankTitle}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold uppercase text-slate-500">Teljesítménypont</div>
              <div className="text-2xl font-black text-mo-blue tabular-nums">
                {evaluation.score}<span className="text-sm text-slate-500">/100</span>
              </div>
              {isNewRecord && (
                <div className="text-[10px] font-black uppercase text-amber-700">
                  <i className="fa-solid fa-crown mr-1"></i>Új heti csúcs!
                </div>
              )}
            </div>
          </div>

          <p className="text-sm text-slate-700 italic border-l-4 border-mo-blue pl-3 py-1 bg-blue-50/40">
            {evaluation.summaryNote}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            <div className="border border-slate-200 p-2 bg-white">
              <div className="text-[10px] font-bold uppercase text-slate-500">Kiszolgálva</div>
              <div className="text-lg font-black text-slate-900 tabular-nums">{evaluation.served}</div>
            </div>
            <div className="border border-slate-200 p-2 bg-white">
              <div className="text-[10px] font-bold uppercase text-slate-500">Távozott</div>
              <div className={`text-lg font-black tabular-nums ${evaluation.left <= 3 ? 'text-emerald-700' : 'text-rose-700'}`}>{evaluation.left}</div>
            </div>
            <div className="border border-slate-200 p-2 bg-white">
              <div className="text-[10px] font-bold uppercase text-slate-500">Heti eredmény</div>
              <div className={`text-sm sm:text-base font-black tabular-nums ${evaluation.netProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {evaluation.netProfit >= 0 ? '+' : ''}{evaluation.netProfit.toLocaleString('hu-HU')} Ft
              </div>
            </div>
            <div className="border border-slate-200 p-2 bg-white">
              <div className="text-[10px] font-bold uppercase text-slate-500">Különfeladat</div>
              <div className="text-lg font-black text-indigo-800 tabular-nums">{evaluation.bonusTasksDone}</div>
            </div>
          </div>

          <div className={`p-3 border-2 flex flex-wrap items-center justify-between gap-2 ${
            isPositiveBonus ? 'bg-emerald-50 border-emerald-400 text-emerald-950' : 'bg-rose-50 border-rose-400 text-rose-950'
          }`}>
            <div className="font-bold text-xs sm:text-sm">
              <i className={`fa-solid ${isPositiveBonus ? 'fa-award' : 'fa-triangle-exclamation'} mr-1.5`}></i>
              {isPositiveBonus ? 'Minisztériumi heti támogatás / korrekció:' : 'Minisztériumi heti levonás:'}
            </div>
            <div className="font-black text-sm sm:text-base tabular-nums">
              {evaluation.bonusMoney > 0 ? '+' : ''}{(evaluation.bonusMoney || 0).toLocaleString('hu-HU')} Ft
              {evaluation.repDelta !== 0 && (
                <span className="ml-2 text-xs">
                  ({evaluation.repDelta > 0 ? '+' : ''}{evaluation.repDelta}% hírnév)
                </span>
              )}
            </div>
          </div>

          {careerRecords && careerRecords.bestWeeklyScore > 0 && (
            <div className="text-[11px] text-slate-600 flex items-center justify-between border-t border-slate-200 pt-2">
              <span>Eddigi legjobb heti pontszám:</span>
              <strong className="text-slate-900">
                {careerRecords.bestWeeklyScore}/100 ({careerRecords.bestWeeklyRank})
              </strong>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full bg-mo-blue hover:bg-blue-900 text-white font-black text-sm py-2.5 px-4 border border-blue-950 cursor-pointer"
          >
            Rendben, folytatás a nap végi összegzéshez
          </button>
        </div>
      </div>
    </div>
  );
}
