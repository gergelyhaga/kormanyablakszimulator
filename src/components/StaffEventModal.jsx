import React from 'react';

export function StaffEventModal({ staffEvent, money, gameMode, onChoose }) {
  if (!staffEvent) return null;

  return (
    <div
      data-staff-event-modal="true"
      className="fixed inset-0 z-[119] bg-slate-950/70 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div className="w-full max-w-xl bg-white border-2 border-amber-500 border-t-4 border-t-rose-600 shadow-2xl overflow-hidden my-auto">
        <div className="bg-amber-50 px-4 sm:px-5 py-3 flex items-center justify-between gap-3 border-b border-amber-300">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 bg-rose-600 text-white flex items-center justify-center shrink-0 rounded">
              <i className={`fa-solid ${staffEvent.icon || 'fa-users'} text-base`}></i>
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-black uppercase tracking-wider text-rose-800 truncate">
                Napközbeni csapat-esemény • {staffEvent.deskId}. ablak ({staffEvent.clerkName})
              </div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 leading-tight truncate">
                {staffEvent.title}
              </h2>
            </div>
          </div>
          <span className="shrink-0 px-2 py-0.5 text-[10px] font-black uppercase bg-rose-100 text-rose-900 border border-rose-300 rounded">
            Döntés szükséges
          </span>
        </div>

        <div className="p-4 sm:p-5 space-y-3.5 max-h-[75vh] overflow-y-auto">
          <p className="text-sm leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 p-3.5 rounded">
            {staffEvent.text}
          </p>

          <div className="space-y-2">
            {(staffEvent.options || []).map((opt, idx) => {
              const needMoney = (opt.money || 0) < 0 ? Math.abs(opt.money) : 0;
              const cannotAfford = gameMode !== 'sandbox' && needMoney > 0 && money < needMoney;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={cannotAfford}
                  onClick={() => onChoose(opt.id)}
                  className="w-full text-left p-3 border-2 border-slate-300 hover:border-mo-blue hover:bg-blue-50/70 disabled:opacity-50 disabled:cursor-not-allowed bg-white transition-colors cursor-pointer group rounded"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="w-6 h-6 shrink-0 bg-mo-blue text-white text-xs font-black flex items-center justify-center mt-0.5 rounded group-hover:bg-blue-800">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-extrabold text-slate-900 group-hover:text-mo-blue">
                        {opt.label}
                      </div>
                      <div className="mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5 text-[11px] font-bold">
                        {opt.morale ? (
                          <span className={opt.morale > 0 ? 'text-emerald-700' : 'text-rose-700'}>
                            {opt.morale > 0 ? '+' : ''}{opt.morale} morál
                          </span>
                        ) : null}
                        {opt.xp ? <span className="text-indigo-700">+Tapasztalat</span> : null}
                        {opt.rep ? (
                          <span className={opt.rep > 0 ? 'text-sky-700' : 'text-rose-700'}>
                            {opt.rep > 0 ? '+' : ''}{opt.rep}% hírnév
                          </span>
                        ) : null}
                        {opt.replaceClerk ? <span className="text-amber-800">Új munkatárs</span> : null}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
