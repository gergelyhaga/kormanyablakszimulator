import React from 'react';

export function DilemmaModal({ dilemma, day, onChoose }) {
  if (!dilemma) return null;

  return (
    <div
      data-dilemma-modal="true"
      className="fixed inset-0 z-[120] bg-slate-950/70 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div className="w-full max-w-2xl bg-white border-2 border-mo-blue shadow-2xl overflow-hidden my-auto">
        <div className="bg-mo-blue text-white px-4 sm:px-5 py-3 flex items-center justify-between gap-3 border-b-4 border-amber-400">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
              <i className={`fa-solid ${dilemma.icon || 'fa-envelope-open-text'} text-lg text-amber-300`}></i>
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-widest text-amber-200 truncate">
                Minisztériumi körlevél • {dilemma.refCode || `MK-${day}/2026`}
              </div>
              <h2 className="text-base sm:text-lg font-black leading-tight truncate">
                {dilemma.title}
              </h2>
            </div>
          </div>
          <span className="shrink-0 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider bg-amber-400 text-slate-950">
            Döntés szükséges
          </span>
        </div>

        <div className="p-4 sm:p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 border-b border-slate-200 pb-2">
            <span>Feladó: <strong className="text-slate-800">{dilemma.sender}</strong></span>
            <span>{day}. munkanap</span>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 p-3.5">
            {dilemma.body}
          </p>

          <div className="text-[11px] font-bold text-amber-900 bg-amber-50 border border-amber-300 px-3 py-2 flex items-start gap-2">
            <i className="fa-solid fa-clock-rotate-left mt-0.5 shrink-0 text-amber-700"></i>
            <span>Minden vezetői döntésnek azonnali hatása mellett 1–3 nap múlva késleltetett következménye is lehet!</span>
          </div>

          <div className="space-y-2.5">
            {dilemma.options.map((opt, idx) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChoose(opt.id)}
                className="w-full text-left p-3 sm:p-3.5 border-2 border-slate-300 hover:border-mo-blue hover:bg-blue-50/70 bg-white transition-colors cursor-pointer group"
              >
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 shrink-0 bg-mo-blue text-white text-xs font-black flex items-center justify-center mt-0.5 group-hover:bg-blue-800">
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-black text-slate-900 group-hover:text-mo-blue">
                      {opt.label}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold">
                      <span className="text-emerald-800">
                        <i className="fa-solid fa-bolt mr-1"></i>{opt.immediateSummary}
                      </span>
                      {opt.delayHint && (
                        <span className="text-slate-500 italic">
                          <i className="fa-solid fa-hourglass-half mr-1"></i>{opt.delayHint}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
