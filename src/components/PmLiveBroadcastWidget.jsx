import { memo, useEffect, useRef, useState } from 'react';
import { PM_LIVE_PORTRAIT_URL, PM_LIVE_REACTIONS, PM_LIVE_SCENE_URL } from '../data/pmLive';

function usePmLiveFloatingReactions(pmLive) {
  const [floatingReactions, setFloatingReactions] = useState([]);
  const seqRef = useRef(pmLive?.reactionPulse?.seq || 0);
  const nextIdRef = useRef(1);
  const satRef = useRef(pmLive?.satisfaction ?? 50);
  satRef.current = pmLive?.satisfaction ?? 50;
  const hasPmLive = Boolean(pmLive);

  const spawnReactionBurst = (kind, count = 2) => {
    const pool = kind === 'negative' ? PM_LIVE_REACTIONS.negativeEmojis : PM_LIVE_REACTIONS.positiveEmojis;
    const added = Array.from({ length: count }, (_, idx) => ({
      id: nextIdRef.current++,
      emoji: pool[Math.floor(Math.random() * pool.length)],
      rightOffset: 8 + Math.floor(Math.random() * 48),
      drift: Math.round((Math.random() - 0.5) * 28),
      delayMs: idx * 90
    }));
    setFloatingReactions((prev) => [...prev.slice(-(8 - Math.min(4, count))), ...added]);
  };

  useEffect(() => {
    if (!pmLive) return;
    const curSeq = pmLive.reactionPulse?.seq || 0;
    if (curSeq > seqRef.current) {
      seqRef.current = curSeq;
      spawnReactionBurst(pmLive.reactionPulse?.kind || 'positive', 4);
    }
  }, [pmLive?.reactionPulse?.seq, pmLive?.reactionPulse?.kind]);

  useEffect(() => {
    if (!hasPmLive) return;
    const timer = setInterval(() => {
      const satNow = satRef.current;
      const isPos = satNow >= 50 ? Math.random() < 0.85 : Math.random() < 0.3;
      spawnReactionBurst(isPos ? 'positive' : 'negative', 1);
    }, 1700);
    return () => clearInterval(timer);
  }, [hasPmLive]);

  useEffect(() => {
    if (floatingReactions.length === 0) return;
    const cleanup = setTimeout(() => {
      setFloatingReactions((prev) => prev.slice(1));
    }, 1800);
    return () => clearTimeout(cleanup);
  }, [floatingReactions.length]);

  return floatingReactions;
}

export const PmLiveMobileBottomSlot = memo(({ pmLive, forceClose = false }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const floatingReactions = usePmLiveFloatingReactions(pmLive);

  useEffect(() => {
    if (forceClose) setMobileOpen(false);
  }, [forceClose]);

  if (!pmLive) return null;

  const sat = Math.max(0, Math.min(100, Math.round(pmLive.satisfaction ?? 50)));
  const viewers = Math.max(100, Math.round(pmLive.viewers ?? 14800));
  const barColor = sat >= 55 ? 'bg-emerald-500' : sat >= 25 ? 'bg-amber-400' : 'bg-rose-500';
  const satTextColor = sat >= 55 ? 'text-emerald-300' : sat >= 25 ? 'text-amber-300' : 'text-rose-300';

  return (
    <>
      {mobileOpen && (
        <div
          data-pm-live-mobile-panel="true"
          className="md:hidden fixed bottom-[calc(3.55rem+env(safe-area-inset-bottom))] right-2 left-2 z-[48] max-w-[360px] ml-auto rounded-xl overflow-hidden bg-slate-950 text-white border border-rose-500/80 shadow-2xl animate-fade-in select-none"
        >
          <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
            <img
              src={PM_LIVE_SCENE_URL}
              alt="Miniszterelnök úr és a közvetítő stáb élő adásban a kormányablak pultja előtt"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-x-0 top-0 p-2 bg-gradient-to-b from-slate-950/85 via-slate-950/35 to-transparent flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="inline-flex items-center gap-1 bg-rose-600 text-white px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider shrink-0 shadow">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                  ÉLŐ
                </span>
                <span className="text-[11px] font-extrabold text-white truncate drop-shadow">
                  Miniszterelnök úr
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <span className="bg-slate-950/85 border border-slate-700 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
                  <i className="fa-solid fa-eye text-rose-400 text-[9px]"></i>
                  {viewers.toLocaleString()}
                </span>
                <button
                  type="button"
                  data-pm-live-mobile-close="true"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Élő adás ablak bezárása"
                  className="w-6 h-6 rounded bg-slate-950/85 hover:bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 text-xs font-bold"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {floatingReactions.map((rx) => (
                <span
                  key={rx.id}
                  className="pm-live-reaction-float text-base drop-shadow"
                  style={{
                    right: `${rx.rightOffset}px`,
                    bottom: '10px',
                    '--rx-drift': `${rx.drift}px`,
                    animationDelay: `${rx.delayMs}ms`
                  }}
                >
                  {rx.emoji}
                </span>
              ))}
            </div>
          </div>

          <div className="p-2.5 space-y-2 bg-slate-950">
            <div>
              <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wide mb-1">
                <span className="text-slate-300">Live elégedettség</span>
                <span className={`font-mono ${satTextColor}`}>{sat}%</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700 a11y-progress-track">
                <div
                  className={`w-full h-full origin-left transition-transform duration-300 ${barColor} a11y-progress-fill`}
                  style={{ transform: `scaleX(${sat / 100})` }}
                ></div>
              </div>
            </div>
            <div className="max-h-24 overflow-y-auto text-[11px] text-slate-200 leading-snug bg-slate-900/90 border border-slate-800 rounded px-2.5 py-1.5">
              {pmLive.lastQuote}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        data-pm-live-widget="mobile"
        onClick={() => setMobileOpen((prev) => !prev)}
        className={`shrink-0 min-w-[116px] max-w-[136px] px-2 py-1.5 bg-slate-950 hover:bg-slate-900 text-white border-l border-rose-500/70 flex items-center gap-1.5 select-none ${
          mobileOpen ? 'border-t-2 border-t-rose-500' : ''
        }`}
        title="Miniszterelnök úr élő adás megnyitása"
      >
        <div className="relative shrink-0">
          <img
            src={PM_LIVE_PORTRAIT_URL}
            alt="Miniszterelnök úr portréja"
            className="w-7 h-7 rounded-full ring-2 ring-rose-500 object-cover bg-slate-800"
          />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-rose-600 ring-1 ring-slate-950 animate-pulse"></span>
        </div>
        <div className="min-w-0 flex-1 text-left">
          <div className="flex items-center justify-between gap-1 leading-none">
            <span className="text-[9px] font-black text-rose-400 uppercase tracking-wider">ÉLŐ</span>
            <span className={`text-[10px] font-mono font-extrabold ${satTextColor}`}>{sat}%</span>
            <i className={`fa-solid ${mobileOpen ? 'fa-chevron-down' : 'fa-chevron-up'} text-[8px] text-slate-400`}></i>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1 a11y-progress-track">
            <div
              data-pm-live-sat-bar="true"
              className={`w-full h-full origin-left transition-transform duration-300 ${barColor} a11y-progress-fill`}
              style={{ transform: `scaleX(${sat / 100})` }}
            ></div>
          </div>
        </div>
      </button>
    </>
  );
});

export const PmLiveBroadcastWidget = memo(({ pmLive }) => {
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const floatingReactions = usePmLiveFloatingReactions(pmLive);

  if (!pmLive) return null;

  const sat = Math.max(0, Math.min(100, Math.round(pmLive.satisfaction ?? 50)));
  const viewers = Math.max(100, Math.round(pmLive.viewers ?? 14800));
  const barColor = sat >= 55 ? 'bg-emerald-500' : sat >= 25 ? 'bg-amber-400' : 'bg-rose-500';
  const satTextColor = sat >= 55 ? 'text-emerald-300' : sat >= 25 ? 'text-amber-300' : 'text-rose-300';

  return (
    <div className="hidden md:block fixed bottom-3 right-3 z-40 select-none">
      {desktopCollapsed ? (
        <button
          type="button"
          onClick={() => setDesktopCollapsed(false)}
          data-pm-live-widget="desktop-collapsed"
          className="bg-slate-950 hover:bg-slate-900 text-white border border-rose-500/80 rounded-full px-3 py-1.5 shadow-xl flex items-center gap-2 text-xs font-extrabold"
        >
          <span className="inline-flex items-center gap-1 bg-rose-600 text-white px-1.5 py-0.5 rounded-full text-[9px] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            ÉLŐ
          </span>
          <span>Miniszterelnök úr</span>
          <span className="font-mono text-slate-300">
            <i className="fa-solid fa-eye text-rose-400 mr-1"></i>
            {viewers.toLocaleString()}
          </span>
          <span className={`font-mono ${satTextColor}`}>{sat}%</span>
        </button>
      ) : (
        <div
          data-pm-live-widget="desktop"
          className="w-[304px] lg:w-[324px] rounded-xl overflow-hidden bg-slate-950 text-white border border-rose-500/70 shadow-2xl"
        >
          <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
            <img
              src={PM_LIVE_SCENE_URL}
              alt="Miniszterelnök úr és a közvetítő stáb élő adásban a kormányablak pultja előtt"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-x-0 top-0 p-2 bg-gradient-to-b from-slate-950/85 via-slate-950/35 to-transparent flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="inline-flex items-center gap-1 bg-rose-600 text-white px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider shrink-0 shadow">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                  ÉLŐ
                </span>
                <span className="text-[11px] font-extrabold text-white truncate drop-shadow">
                  Miniszterelnök úr
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <span className="bg-slate-950/85 border border-slate-700 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
                  <i className="fa-solid fa-eye text-rose-400 text-[9px]"></i>
                  {viewers.toLocaleString()}
                </span>
                <button
                  type="button"
                  onClick={() => setDesktopCollapsed(true)}
                  className="w-6 h-6 rounded bg-slate-950/85 hover:bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 text-[10px]"
                  title="Élő adás kis méretre csukása"
                >
                  <i className="fa-solid fa-chevron-down"></i>
                </button>
              </div>
            </div>

            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {floatingReactions.map((rx) => (
                <span
                  key={rx.id}
                  className="pm-live-reaction-float text-base drop-shadow"
                  style={{
                    right: `${rx.rightOffset}px`,
                    bottom: '10px',
                    '--rx-drift': `${rx.drift}px`,
                    animationDelay: `${rx.delayMs}ms`
                  }}
                >
                  {rx.emoji}
                </span>
              ))}
            </div>
          </div>

          <div className="p-2.5 space-y-2 bg-slate-950">
            <div>
              <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wide mb-1">
                <span className="text-slate-300">Live elégedettség</span>
                <span className={`font-mono ${satTextColor}`}>{sat}%</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700 a11y-progress-track">
                <div
                  data-pm-live-sat-bar="true"
                  className={`w-full h-full origin-left transition-transform duration-300 ${barColor} a11y-progress-fill`}
                  style={{ transform: `scaleX(${sat / 100})` }}
                ></div>
              </div>
            </div>
            <div className="text-[10.5px] text-slate-200 leading-snug line-clamp-2 bg-slate-900/90 border border-slate-800 rounded px-2 py-1.5">
              {pmLive.lastQuote}
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
