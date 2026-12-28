import React from 'react';

export function DailyBonusTaskModal({ task, day, dailyEvent, onAccept, onDecline }) {
  if (!task) return null;

  return (
    <div
      data-bonus-task-modal="true"
      className="fixed inset-0 z-[118] bg-slate-950/65 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div className="w-full max-w-lg bg-white border-2 border-indigo-700 shadow-2xl overflow-hidden my-auto">
        <div className="bg-indigo-800 text-white px-4 sm:px-5 py-3 flex items-center justify-between gap-2 border-b-4 border-amber-400">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
              <i className={`fa-solid ${task.icon || 'fa-star'} text-amber-300 text-base`}></i>
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-widest text-indigo-200">
                Választható napi különfeladat • {day}. nap
              </div>
              <h2 className="text-base sm:text-lg font-black truncate">{task.title}</h2>
            </div>
          </div>
          <span className="shrink-0 px-2 py-0.5 text-[10px] font-black uppercase bg-amber-400 text-slate-950">
            {task.difficulty}
          </span>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {dailyEvent && (
            <div className="text-[11px] font-semibold text-indigo-900 bg-indigo-50 border border-indigo-200 px-3 py-1.5 flex items-center gap-2">
              <i className={`fa-solid ${dailyEvent.icon || 'fa-calendar-day'} shrink-0`}></i>
              <span>Mai helyzet: <strong>{dailyEvent.title}</strong></span>
            </div>
          )}

          <p className="text-sm font-medium text-slate-800 leading-relaxed bg-slate-50 border border-slate-200 p-3.5">
            {task.desc}
          </p>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="bg-emerald-50 border border-emerald-300 p-3">
              <div className="text-[10px] font-black uppercase text-emerald-800 mb-1">
                <i className="fa-solid fa-trophy mr-1"></i>Sikeres teljesítés
              </div>
              <div className="font-black text-emerald-950">+{task.rewardMoney.toLocaleString('hu-HU')} Ft</div>
              {task.rewardRep > 0 && (
                <div className="font-bold text-emerald-800">+{task.rewardRep}% hírnév</div>
              )}
            </div>
            <div className="bg-rose-50 border border-rose-300 p-3">
              <div className="text-[10px] font-black uppercase text-rose-800 mb-1">
                <i className="fa-solid fa-triangle-exclamation mr-1"></i>Sikertelenség
              </div>
              <div className="font-black text-rose-950">-{task.penaltyMoney.toLocaleString('hu-HU')} Ft</div>
              {task.penaltyRep > 0 ? (
                <div className="font-bold text-rose-800">-{task.penaltyRep}% hírnév</div>
              ) : (
                <div className="font-bold text-slate-500">Nincs hírnévvesztés</div>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <button
              type="button"
              onClick={onAccept}
              className="flex-1 bg-indigo-700 hover:bg-indigo-800 text-white font-black text-sm py-2.5 px-4 border border-indigo-900 cursor-pointer"
            >
              <i className="fa-solid fa-check mr-2"></i>Elvállalom a kihívást
            </button>
            <button
              type="button"
              onClick={onDecline}
              className="sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm py-2.5 px-4 border border-slate-300 cursor-pointer"
            >
              Most kihagyom
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
