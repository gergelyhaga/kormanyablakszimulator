import { memo, useEffect, useRef, useState } from 'react';
import { PM_LIVE_PORTRAIT_URL, PM_LIVE_REACTIONS, PM_LIVE_SCENE_URL } from '../data/pmLive';

export const PmLiveBroadcastWidget = memo(({ pmLive }) => {
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);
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

  if (!pmLive) return null;

  const sat = Math.max(0, Math.min(100, Math.round(pmLive.satisfaction ?? 50)));
  const viewers = Math.max(100, Math.round(pmLive.viewers ?? 14800));
  const barColor = sat >= 55 ? 'bg-emerald-500' : sat >= 25 ? 'bg-amber-400' : 'bg-rose-500';
  const satTextColor = sat >= 55 ? 'text-emerald-300' : sat >= 25 ? 'text-amber-300' : 'text-rose-300';

  return (
    <>
      {/* MOBIL ÉLŐ KÖZVETÍTÉS SÁV */}
      <div
        data-pm-live-widget="mobile"
        className="md:hidden w-full min-w-0 bg-slate-950 text-white border-b border-rose-500/70 px-3 py-1.5 shrink-0 select-none"
      >
        <div className="flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <img
              src={PM_LIVE_PORTRAIT_URL}
              alt="Miniszterelnök úr portréja"
              className="w-9 h-9 rounded-full ring-2 ring-rose-500 object-cover shrink-0 bg-slate-800"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[10px] font-extrabold leading-tight">
                <span className="inline-flex items-center gap-1 bg-rose-600 text-white px-1.5 py-0.5 rounded text-[9px] uppercase tracking-wider shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                  ÉLŐ
                </span>
                <span className="truncate text-slate-100">Miniszterelnök úr</span>
                <span className="text-slate-300 font-mono shrink-0">
                  <i className="fa-solid fa-eye text-[9px] mr-0.5 text-rose-400"></i>
                  {viewers.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-[9px] text-slate-300 font-bold shrink-0">Live elégedettség</span>
                <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden min-w-[40px] a11y-progress-track">
                  <div
                    data-pm-live-sat-bar="true"
                    className={`w-full h-full origin-left transition-transform duration-300 ${barColor} a11y-progress-fill`}
                    style={{ transform: `scaleX(${sat / 100})` }}
                  ></div>
                </div>
                <span className={`text-[10px] font-mono font-extrabold shrink-0 ${satTextColor}`}>{sat}%</span>
                <span className="text-[11px] shrink-0" aria-hidden="true">
                  {sat >= 50 ? '❤️🔥' : '😡💢'}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileExpanded((prev) => !prev)}
            className="shrink-0 bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1"
          >
            <span>{mobileExpanded ? 'Bezár' : 'Adás'}</span>
            <i className={`fa-solid ${mobileExpanded ? 'fa-chevron-up' : 'fa-chevron-down'} text-[9px]`}></i>
          </button>
        </div>

        {mobileExpanded && (
          <div className="mt-2 rounded-lg overflow-hidden border border-slate-700 bg-slate-900">
            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src={PM_LIVE_SCENE_URL}
                alt="Miniszterelnök úr és a közvetítő stáb élő adásban a kormányablak pultja előtt"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-950/90 to-transparent pointer-events-none"></div>
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {floatingReactions.map((rx) => (
                  <span
                    key={rx.id}
                    className="pm-live-reaction-float text-sm"
                    style={{
                      right: `${rx.rightOffset}px`,
                      bottom: '12px',
                      '--rx-drift': `${rx.drift}px`,
                      animationDelay: `${rx.delayMs}ms`
                    }}
                  >
                    {rx.emoji}
                  </span>
                ))}
              </div>
            </div>
            <div className="px-2.5 py-2 text-[10.5px] text-slate-200 leading-snug border-t border-slate-800">
              {pmLive.lastQuote}
            </div>
          </div>
        )}
      </div>

      {/* ASZTALI LEBEGŐ ÉLŐ KÖZVETÍTÉS SAROKFELÜLET */}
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
    </>
  );
});
