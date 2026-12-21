import { memo } from 'react';
import { PM_LIVE_PORTRAIT_URL, PM_LIVE_REACTIONS } from '../data/pmLive';
import { PmLiveAnimatedScene } from './PmLiveAnimatedScene';

export const PmLiveInterruptionModal = memo(({
  promptData,
  pmLive,
  gameOverData,
  onSelectOption,
  onContinueAfterReply,
  onRetryChallenge,
  onBackToChallenges
}) => {
  if (gameOverData) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        data-pm-live-gameover="true"
        className="fixed inset-0 bg-slate-950/85 flex items-center justify-center p-3 sm:p-4 z-[70] animate-fade-in"
      >
        <div className="modal-panel bg-white border-t-4 border-rose-600 rounded-xl w-full max-w-lg max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl">
          <div className="bg-rose-950 text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0 border-b border-rose-700">
            <div className="flex items-center gap-2 min-w-0">
              <span className="inline-flex items-center gap-1 bg-rose-600 text-white px-2 py-0.5 rounded text-[10px] font-black uppercase shrink-0">
                ADÁS VÉGE
              </span>
              <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wide truncate">
                Élő Adás Megszakítva — Game Over
              </h3>
            </div>
            <span className="font-mono text-xs font-extrabold text-rose-300 shrink-0">Live: 0%</span>
          </div>

          <div className="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-3.5">
            <div className="relative rounded-lg overflow-hidden border border-slate-300 bg-slate-900">
              <PmLiveAnimatedScene
                mood="gameover"
                isSpeaking={false}
                className="w-full h-36 sm:h-44"
              />
              <div className="relative z-10 p-3 bg-rose-50 border-t border-rose-200 flex items-center gap-3">
                <img
                  src={PM_LIVE_PORTRAIT_URL}
                  alt="Miniszterelnök úr"
                  className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover object-top ring-2 ring-rose-600 shrink-0 bg-slate-800"
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-extrabold uppercase text-rose-900 tracking-wide">
                    Miniszterelnök úr
                  </div>
                  <p className="text-base sm:text-lg font-black text-rose-700 mt-0.5 leading-snug">
                    {PM_LIVE_REACTIONS.zero}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              A Live elégedettség elérte a <strong>0%-ot</strong>, ezért a közvetítés és a küldetés azonnal véget ért.
            </p>

            <div className="grid grid-cols-3 gap-2 text-center bg-slate-100 border border-slate-200 rounded-lg p-2.5">
              <div>
                <div className="text-[10px] text-slate-500 font-bold uppercase">Csúcs nézőszám</div>
                <div className="text-xs sm:text-sm font-mono font-extrabold text-slate-900">
                  {(gameOverData.peakViewers || 14800).toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-bold uppercase">Lezárt ügy</div>
                <div className="text-xs sm:text-sm font-mono font-extrabold text-mo-blue">
                  {gameOverData.served || 0} db
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-bold uppercase">Kérdések</div>
                <div className="text-xs sm:text-sm font-mono font-extrabold text-slate-900">
                  {gameOverData.interruptionsAnswered || 0} db
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 sm:p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row gap-2 justify-end shrink-0">
            <button
              type="button"
              onClick={onBackToChallenges}
              className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold text-xs py-2.5 sm:py-2 px-4 rounded"
            >
              Vissza a küldetésekhez
            </button>
            <button
              type="button"
              onClick={onRetryChallenge}
              className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs py-2.5 sm:py-2 px-5 rounded shadow-sm a11y-invert"
            >
              Újrapróbálás
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!promptData || !promptData.scenario) return null;

  const { scenario, selectedOption, resultingSatisfaction } = promptData;
  const sat = Math.max(0, Math.min(100, Math.round(
    typeof resultingSatisfaction === 'number' ? resultingSatisfaction : (pmLive?.satisfaction ?? 50)
  )));
  const viewers = Math.max(100, Math.round(pmLive?.viewers ?? 14800));
  const barColor = sat >= 55 ? 'bg-emerald-500' : sat >= 25 ? 'bg-amber-400' : 'bg-rose-500';
  const modalMood = selectedOption
    ? (selectedOption.delta >= 0 ? 'proud' : 'intense')
    : (sat <= 35 ? 'intense' : 'speaking');

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-pm-live-modal="true"
      className="fixed inset-0 bg-slate-950/80 flex items-center justify-center p-2.5 sm:p-4 z-[65] animate-fade-in"
    >
      <div className="modal-panel bg-white border-t-4 border-rose-600 rounded-xl w-full max-w-xl max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl">
        <div className="bg-slate-950 text-white px-3.5 sm:px-4 py-2.5 flex items-center justify-between gap-2 shrink-0 border-b border-rose-500/60">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 bg-rose-600 text-white px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
              ÉLŐ KÖZVETÍTÉS
            </span>
            <span className="text-xs font-extrabold text-slate-100 truncate">
              Kérdés a pultnál
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-mono shrink-0">
            <span className="text-slate-300">
              <i className="fa-solid fa-eye text-rose-400 mr-1"></i>
              {viewers.toLocaleString()}
            </span>
            <span className={`font-extrabold px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 ${
              sat >= 55 ? 'text-emerald-300' : sat >= 25 ? 'text-amber-300' : 'text-rose-300'
            }`}>
              Live: {sat}%
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2.5 sm:p-4 space-y-2.5 sm:space-y-3">
          <div className="relative rounded-lg overflow-hidden border border-slate-300 bg-slate-900">
            <PmLiveAnimatedScene mood={modalMood} isSpeaking={true} className="w-full h-32 sm:h-44" />
            <div className="relative z-10 bg-slate-900 px-3 py-2 flex items-center gap-2.5 border-t border-slate-700">
              <img
                src={PM_LIVE_PORTRAIT_URL}
                alt="Miniszterelnök úr"
                className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover object-top ring-2 ring-rose-500 shrink-0 bg-slate-800 -mt-5 shadow-md"
              />
              <div className="min-w-0 flex-1 flex flex-wrap items-center justify-between gap-1.5">
                <span className="text-xs font-extrabold text-white">Miniszterelnök úr</span>
                <span className="text-[10px] font-bold bg-rose-600/20 text-rose-200 border border-rose-500/40 px-2 py-0.5 rounded">
                  {scenario.topicBadge}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border-l-4 border-rose-600 rounded-r-lg p-3 shadow-2xs">
            <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
              {scenario.question}
            </p>
          </div>

          {!selectedOption ? (
            <div className="space-y-2">
              <div className="text-[10.5px] font-extrabold uppercase tracking-wide text-slate-500">
                Válassza ki a válaszát az élő adásban:
              </div>
              {scenario.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  data-pm-live-option={opt.id}
                  onClick={() => onSelectOption(opt)}
                  className={`w-full text-left p-2.5 sm:p-3 rounded-lg border-2 transition-colors shadow-2xs ${opt.toneClass}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase ${opt.badgeClass}`}>
                      {opt.toneLabel}
                    </span>
                    <i className="fa-solid fa-microphone text-xs opacity-50"></i>
                  </div>
                  <div className="text-xs font-bold leading-snug">{opt.text}</div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-3 animate-fade-in">
              <div className={`p-3 rounded-lg border-2 ${
                selectedOption.delta >= 0
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                  : 'bg-rose-50 border-rose-400 text-rose-950'
              }`}>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-extrabold uppercase flex items-center gap-1.5">
                    <span>{selectedOption.delta >= 0 ? '❤️🔥' : '😡💢'}</span>
                    <span>Miniszterelnök úr reakciója</span>
                  </span>
                  <span className={`font-mono text-xs font-black px-2 py-0.5 rounded ${
                    selectedOption.delta >= 0 ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                  }`}>
                    {selectedOption.delta >= 0 ? `+${selectedOption.delta}%` : `${selectedOption.delta}%`} Live elégedettség
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-bold leading-snug">{selectedOption.reply}</p>
              </div>

              <div className="bg-slate-900 text-white rounded-lg p-2.5 border border-slate-700">
                <div className="flex items-center justify-between text-[10px] font-extrabold uppercase mb-1">
                  <span className="text-slate-300">Live elégedettség az adásban</span>
                  <span className="font-mono text-xs">{sat}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden a11y-progress-track">
                  <div
                    className={`w-full h-full origin-left transition-transform duration-300 ${barColor} a11y-progress-fill`}
                    style={{ transform: `scaleX(${sat / 100})` }}
                  ></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {selectedOption && (
          <div className="p-3 sm:p-3.5 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0">
            <button
              type="button"
              data-pm-live-continue="true"
              onClick={onContinueAfterReply}
              className="w-full sm:w-auto bg-mo-blue hover:bg-mo-blue-dark text-white font-extrabold text-xs py-2.5 px-5 rounded shadow-sm a11y-invert"
            >
              {sat <= 0 ? 'Élő adás vége →' : 'Munka folytatása →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
});
