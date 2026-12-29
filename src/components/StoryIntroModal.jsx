import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { STORY_INTRO_SCRIPTS } from '../data/storyCampaign';
import { playStoryIntroCue } from '../engine/audio';

const formatSec = (ms) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

const SceneArtwork = memo(({ sceneId, playerName }) => {
  if (sceneId === 'waiting_room' || sceneId === 'board_notice') {
    return (
      <svg viewBox="0 0 640 360" className="w-full h-full block select-none" aria-hidden="true">
        <defs>
          <linearGradient id="introWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d3b66" />
            <stop offset="100%" stopColor="#1d5f9e" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#introWall)" />
        <rect x="0" y="268" width="640" height="92" fill="#e2e8f0" />
        <line x1="0" y1="268" x2="640" y2="268" stroke="#94a3b8" strokeWidth="3" />

        {/* Sorszámkijelző monitor */}
        <rect x="40" y="34" width="258" height="92" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="4" />
        <text x="58" y="64" fill="#94a3b8" fontSize="12" fontWeight="700" fontFamily="monospace">MOST HÍVOTT SORSZÁM</text>
        <text x="58" y="104" fill="#38bdf8" fontSize="34" fontWeight="900" fontFamily="monospace" className="animate-pulse">
          A-042 → 1
        </text>

        {/* Faliújság / Álláshirdetés */}
        <g transform="translate(360, 42)">
          <rect width="232" height="162" rx="4" fill="#b45309" stroke="#78350f" strokeWidth="4" />
          <rect x="10" y="10" width="212" height="142" fill="#d97706" />
          <rect x="22" y="22" width="110" height="72" fill="#f8fafc" transform="rotate(-3 77 58)" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="34" y="45" fill="#64748b" fontSize="9" fontWeight="700" transform="rotate(-3 77 58)">Hirdetmény #88</text>
          <line x1="34" y1="56" x2="112" y2="56" stroke="#cbd5e1" strokeWidth="3" transform="rotate(-3 77 58)" />
          <line x1="34" y1="66" x2="96" y2="66" stroke="#cbd5e1" strokeWidth="3" transform="rotate(-3 77 58)" />

          <g transform="rotate(4 156 96)">
            <rect x="92" y="42" width="122" height="100" rx="2" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.5" />
            <circle cx="153" cy="48" r="5" fill="#dc2626" />
            <text x="153" y="70" textAnchor="middle" fill="#991b1b" fontSize="11" fontWeight="900">SÜRGŐS!</text>
            <text x="153" y="90" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="900">ABLAKOS</text>
            <text x="153" y="107" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="900">ÁLLÁS</text>
            <text x="153" y="128" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="700">1-es pult • azonnal</text>
          </g>
        </g>

        {/* Várótermi székek */}
        {[65, 165, 265].map((x) => (
          <g key={x} transform={`translate(${x}, 212)`}>
            <rect x="0" y="0" width="66" height="46" rx="6" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2.5" />
            <rect x="-4" y="42" width="74" height="14" rx="4" fill="#0369a1" stroke="#0c4a6e" strokeWidth="2" />
            <line x1="12" y1="56" x2="12" y2="86" stroke="#334155" strokeWidth="5" />
            <line x1="54" y1="56" x2="54" y2="86" stroke="#334155" strokeWidth="5" />
          </g>
        ))}

        {/* Sorszámjegy előtérben */}
        <g transform="translate(462, 232) rotate(-8)">
          <rect x="-54" y="-34" width="108" height="72" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <line x1="-44" y1="-12" x2="44" y2="-12" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 3" />
          <text x="0" y="14" textAnchor="middle" fill="#00356b" fontSize="24" fontWeight="900" fontFamily="monospace">042</text>
          <text x="0" y="30" textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="700">VÁRAKOZÁS: 12 perc</text>
        </g>
      </svg>
    );
  }

  if (sceneId === 'desk_side' || sceneId === 'stamp_seal') {
    return (
      <svg viewBox="0 0 640 360" className="w-full h-full block select-none" aria-hidden="true">
        <defs>
          <linearGradient id="deskBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#deskBg)" />
        <rect x="0" y="232" width="640" height="128" fill="#f1f5f9" />
        <rect x="0" y="232" width="640" height="12" fill="#94a3b8" />

        {/* Hivatali iratlap */}
        <g transform="translate(120, 74) rotate(-4)">
          <rect width="205" height="225" rx="4" fill="#ffffff" stroke="#334155" strokeWidth="3" />
          <rect x="16" y="18" width="173" height="22" rx="2" fill="#00356b" />
          <text x="102" y="33" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">IGAZOLVÁNY-ÜGYLAP</text>
          {[62, 84, 106, 128, 150].map((y) => (
            <line key={y} x1="20" y1={y} x2={y % 44 === 0 ? 145 : 182} y2={y} stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
          ))}
          <g transform="translate(105, 178) rotate(-11)">
            <rect x="-60" y="-20" width="120" height="40" rx="4" fill="#dcfce7" fillOpacity="0.92" stroke="#15803d" strokeWidth="3.5" />
            <text x="0" y="5" textAnchor="middle" fill="#166534" fontSize="14" fontWeight="900">JÓVÁHAGYVA</text>
          </g>
        </g>

        {/* Pecsétnyomó */}
        <g transform="translate(410, 118) rotate(12)" className="animate-bounce">
          <path d="M-16,-62 C-16,-78 16,-78 16,-62 L12,-20 L40,-6 L40,12 L-40,12 L-40,-6 L-12,-20 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="-44" y="12" width="88" height="16" rx="3" fill="#1e293b" />
          <rect x="-36" y="28" width="72" height="8" rx="2" fill="#ef4444" />
        </g>

        {/* Gőzölgő kávéscsésze */}
        <g transform="translate(515, 224)">
          <path d="M-14,-36 Q-18,-52 -10,-62" fill="none" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          <path d="M4,-36 Q0,-56 10,-66" fill="none" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          <rect x="-26" y="-26" width="52" height="48" rx="6" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <path d="M26,-16 C40,-16 40,10 26,10" fill="none" stroke="#0f172a" strokeWidth="4" />
          <rect x="-20" y="-20" width="40" height="10" rx="2" fill="#78350f" />
          <text x="0" y="9" textAnchor="middle" fill="#00356b" fontSize="8" fontWeight="900">1-ES</text>
        </g>
      </svg>
    );
  }

  if (sceneId === 'manager_chair' || sceneId === 'behind_glass') {
    return (
      <svg viewBox="0 0 640 360" className="w-full h-full block select-none" aria-hidden="true">
        <defs>
          <linearGradient id="mgrBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f2942" />
            <stop offset="100%" stopColor="#00356b" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#mgrBg)" />
        {/* 4 ablak sziluett */}
        {[58, 198, 338, 478].map((x, idx) => (
          <g key={x} transform={`translate(${x}, 92)`}>
            <rect width="106" height="142" rx="5" fill="#f8fafc" stroke="#38bdf8" strokeWidth="3" />
            <rect x="0" y="0" width="106" height="28" rx="4" fill={idx === 2 ? '#d97706' : '#0284c7'} />
            <text x="53" y="19" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">
              {idx + 1}. ABLAK
            </text>
            <circle cx="53" cy="64" r="18" fill={idx === 2 ? '#fde68a' : '#bae6fd'} stroke="#0f172a" strokeWidth="2" />
            <rect x="26" y="88" width="54" height="36" rx="10" fill={idx === 2 ? '#f59e0b' : '#0369a1'} />
          </g>
        ))}

        {/* Növekvő statisztika oszlopok */}
        <g transform="translate(80, 260)">
          <rect x="0" y="24" width="480" height="62" rx="6" fill="#0b1d33" stroke="#38bdf8" strokeWidth="2" />
          <text x="24" y="48" fill="#7dd3fc" fontSize="12" fontWeight="800" fontFamily="monospace">
            ÜGYELÉGEDETTSÉG: 94%   •   HÉTVÉGE ELŐTTI HAJRÁ
          </text>
          <rect x="24" y="58" width="432" height="14" rx="7" fill="#1e293b" />
          <rect x="24" y="58" width="386" height="14" rx="7" fill="#22c55e" />
        </g>

        {/* Korona jelvény */}
        <g transform="translate(320, 44)">
          <rect x="-112" y="-22" width="224" height="36" rx="18" fill="#fbbf24" stroke="#78350f" strokeWidth="2.5" />
          <text x="0" y="1" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="900">
            HIVATALVEZETŐI KINEVEZÉS
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 360" className="w-full h-full block select-none" aria-hidden="true">
      <defs>
        <linearGradient id="finBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b2545" />
          <stop offset="55%" stopColor="#00356b" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#finBg)" />
      {/* Sugarak */}
      <circle cx="320" cy="175" r="145" fill="#fbbf24" fillOpacity="0.1" />
      <circle cx="320" cy="175" r="102" fill="#fbbf24" fillOpacity="0.15" />

      {/* Arany díszoklevél */}
      <g transform="translate(155, 58)">
        <rect width="330" height="232" rx="6" fill="#fffbeb" stroke="#f59e0b" strokeWidth="6" />
        <rect x="10" y="10" width="310" height="212" rx="3" fill="none" stroke="#00356b" strokeWidth="2" />
        <text x="165" y="48" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="900" letterSpacing="2">
          ORSZÁGOS MINTAHIVATAL
        </text>
        <text x="165" y="84" textAnchor="middle" fill="#00356b" fontSize="22" fontWeight="900">
          ARANY DÍSZOKLEVÉL
        </text>
        <rect x="52" y="102" width="226" height="36" rx="3" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="165" y="125" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">
          {playerName ? playerName.slice(0, 26) : 'Leendő Főigazgató'}
        </text>
        <line x1="65" y1="176" x2="145" y2="176" stroke="#64748b" strokeWidth="1.5" />
        <line x1="185" y1="176" x2="265" y2="176" stroke="#64748b" strokeWidth="1.5" />
        <circle cx="165" cy="182" r="24" fill="#dc2626" stroke="#991b1b" strokeWidth="3" />
        <text x="165" y="186" textAnchor="middle" fill="#fef08a" fontSize="9" fontWeight="900">6 / 6</text>
      </g>
      {/* Konfetti */}
      <circle cx="92" cy="84" r="9" fill="#fbbf24" />
      <circle cx="546" cy="100" r="8" fill="#38bdf8" />
      <rect x="76" y="218" width="14" height="14" rx="2" fill="#34d399" transform="rotate(24 83 225)" />
      <rect x="542" y="232" width="16" height="16" rx="2" fill="#f472b6" transform="rotate(-18 550 240)" />
    </svg>
  );
});

export const StoryIntroModal = memo(({
  isOpen,
  variant = 'opening',
  playerName = '',
  officeName = '',
  onClose,
  onFinish,
  onStartRecommended,
  recommendedChapterTitle = '',
  initAudio,
  audioCtxRef,
  sfxVolume = 80
}) => {
  const script = STORY_INTRO_SCRIPTS[variant] || STORY_INTRO_SCRIPTS.opening;
  const scenes = script.scenes;

  const totalDurationMs = useMemo(
    () => scenes.reduce((sum, s) => sum + s.durationMs, 0),
    [scenes]
  );

  const [elapsedMs, setElapsedMs] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [ended, setEnded] = useState(false);
  const lastCueSceneRef = useRef(-1);

  // Reset whenever opened or variant changes
  useEffect(() => {
    if (!isOpen) return;
    setElapsedMs(0);
    setPaused(false);
    setMuted(true);
    setEnded(false);
    lastCueSceneRef.current = -1;
  }, [isOpen, variant]);

  // Compute current scene index from elapsedMs
  const sceneMeta = useMemo(() => {
    let acc = 0;
    for (let i = 0; i < scenes.length; i++) {
      const s = scenes[i];
      if (elapsedMs < acc + s.durationMs || i === scenes.length - 1) {
        return { index: i, scene: s, startMs: acc };
      }
      acc += s.durationMs;
    }
    return { index: 0, scene: scenes[0], startMs: 0 };
  }, [elapsedMs, scenes]);

  // Playback ticker
  useEffect(() => {
    if (!isOpen || paused || ended) return;
    const timer = setInterval(() => {
      setElapsedMs((prev) => {
        const next = prev + 100;
        if (next >= totalDurationMs) {
          setEnded(true);
          return totalDurationMs;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [isOpen, paused, ended, totalDurationMs]);

  // Audio cue on scene change when unmuted
  useEffect(() => {
    if (!isOpen || muted) return;
    if (lastCueSceneRef.current === sceneMeta.index) return;
    lastCueSceneRef.current = sceneMeta.index;
    const ctx = audioCtxRef?.current;
    if (ctx) {
      playStoryIntroCue(ctx, sceneMeta.index, Math.max(0.2, (Number(sfxVolume) || 80) / 100));
    }
  }, [isOpen, muted, sceneMeta.index, audioCtxRef, sfxVolume]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (!next) {
        initAudio?.();
        const ctx = audioCtxRef?.current;
        if (ctx) {
          playStoryIntroCue(ctx, sceneMeta.index, Math.max(0.2, (Number(sfxVolume) || 80) / 100));
          lastCueSceneRef.current = sceneMeta.index;
        }
      }
      return next;
    });
  }, [initAudio, audioCtxRef, sceneMeta.index, sfxVolume]);

  const handleJumpToScene = useCallback((idx) => {
    let start = 0;
    for (let i = 0; i < idx; i++) start += scenes[i].durationMs;
    setElapsedMs(start);
    setEnded(false);
    lastCueSceneRef.current = -1;
  }, [scenes]);

  const handleReplay = useCallback(() => {
    setElapsedMs(0);
    setEnded(false);
    setPaused(false);
    lastCueSceneRef.current = -1;
  }, []);

  const handlePrimaryAction = useCallback(() => {
    if (onStartRecommended) onStartRecommended();
    else if (onFinish) onFinish();
    else onClose?.();
  }, [onStartRecommended, onFinish, onClose]);

  if (!isOpen) return null;

  const progressPct = totalDurationMs > 0 ? Math.min(100, (elapsedMs / totalDurationMs) * 100) : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-story-intro-modal="true"
      data-story-intro-variant={variant}
      className="fixed inset-0 z-[75] bg-slate-950/90 flex items-center justify-center p-2 sm:p-4 animate-fade-in"
    >
      <div className="modal-panel w-full max-w-3xl max-h-[94dvh] flex flex-col bg-slate-900 border-2 border-slate-600 border-t-4 border-t-amber-400 rounded-[3px] shadow-2xl overflow-hidden text-white">
        {/* Felső sáv */}
        <div className="px-3 sm:px-4 py-2 bg-slate-950 border-b border-slate-700 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" aria-hidden="true"></span>
            <div className="min-w-0">
              <div className="text-[9.5px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300 truncate">
                {script.badge}
              </div>
              <h3 className="text-xs sm:text-sm font-extrabold text-white truncate">
                {script.title}
                {officeName ? <span className="hidden sm:inline font-normal text-slate-400"> • {officeName}</span> : null}
              </h3>
            </div>
          </div>
          <button
            type="button"
            data-story-intro-skip="true"
            onClick={onClose}
            className="h-8 px-3 rounded-[2px] bg-white/10 hover:bg-white/20 border border-white/25 text-white font-extrabold text-xs inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Átugrás</span>
            <i className="fa-solid fa-forward-step text-[10px]"></i>
          </button>
        </div>

        {/* 16:9 animált kisfilm nézőablak */}
        <div className="relative w-full min-h-[215px] sm:min-h-0 aspect-video bg-slate-950 overflow-hidden shrink-0">
          <SceneArtwork key={sceneMeta.scene.id} sceneId={sceneMeta.scene.id} playerName={playerName} />

          {/* Felirat sáv */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/85 to-transparent px-3 sm:px-6 pt-8 pb-3 sm:pb-5">
            <span className="inline-block text-[9px] sm:text-[10px] font-mono font-extrabold uppercase tracking-widest bg-amber-400 text-slate-950 px-2 py-0.5 rounded-[2px] mb-1.5">
              {sceneMeta.scene.tag}
            </span>
            <div className="text-sm sm:text-xl font-black text-white leading-tight drop-shadow">
              {sceneMeta.scene.headline}
            </div>
            <p className="text-[11px] sm:text-xs text-slate-200 mt-1 leading-snug max-w-2xl">
              {sceneMeta.scene.caption}
            </p>
          </div>
        </div>

        {/* Jelenetválasztó pontok + idővonal */}
        <div className="px-3 sm:px-4 pt-2.5 pb-2 bg-slate-900 space-y-2 shrink-0">
          <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400 transition-[width] duration-100 ease-linear"
              style={{ width: `${progressPct}%` }}
            ></div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => (ended ? handleReplay() : setPaused((p) => !p))}
                className="h-8 px-2.5 rounded-[2px] bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
                title={ended ? 'Újranézés' : paused ? 'Lejátszás' : 'Szünet'}
              >
                <i className={`fa-solid ${ended ? 'fa-rotate-left' : paused ? 'fa-play' : 'fa-pause'} text-[10px]`}></i>
                <span className="hidden sm:inline">{ended ? 'Újranézés' : paused ? 'Folytatás' : 'Szünet'}</span>
              </button>

              <button
                type="button"
                data-story-intro-mute="true"
                onClick={handleToggleMute}
                aria-pressed={!muted}
                className={`h-8 px-2.5 rounded-[2px] border font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  muted
                    ? 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-slate-200'
                    : 'bg-emerald-700 hover:bg-emerald-600 border-emerald-500 text-white'
                }`}
              >
                <i className={`fa-solid ${muted ? 'fa-volume-xmark' : 'fa-volume-high'} text-[10px]`}></i>
                <span>{muted ? 'Hang be' : 'Hang aktív'}</span>
              </button>

              <span className="font-mono text-[10.5px] text-slate-400 tabular-nums px-1">
                {formatSec(elapsedMs)} / {formatSec(totalDurationMs)}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {scenes.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleJumpToScene(idx)}
                  aria-label={`${idx + 1}. jelenet`}
                  className={`h-6 px-2 rounded-[2px] text-[10px] font-mono font-bold border transition-colors ${
                    sceneMeta.index === idx
                      ? 'bg-amber-400 text-slate-950 border-amber-300'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Alsó műveleti sáv */}
        <div className="px-3 sm:px-4 py-2.5 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
          <div className="text-[10.5px] text-slate-400 truncate">
            {ended
              ? 'Kisfilm vége — bármikor újranézhető a Karrierút sávból vagy a Díszteremből.'
              : 'Némítva indul mobilbarát lejátszással • bármikor átugorható (Esc).'}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {ended && (
              <button
                type="button"
                onClick={handleReplay}
                className="h-9 px-3 rounded-[2px] bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <i className="fa-solid fa-rotate-left text-[10px]"></i>
                <span>Újranézés</span>
              </button>
            )}
            <button
              type="button"
              data-story-intro-continue="true"
              onClick={ended ? handlePrimaryAction : onClose}
              className={`h-9 px-4 rounded-[2px] font-extrabold text-xs inline-flex items-center justify-center gap-1.5 whitespace-nowrap flex-1 sm:flex-none transition-colors ${
                ended
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                  : 'bg-mo-blue hover:bg-mo-blue-dark text-white border border-blue-400/40'
              }`}
            >
              <span>
                {ended
                  ? (recommendedChapterTitle ? `Indítás: ${recommendedChapterTitle} →` : script.ctaLabel)
                  : 'Átugrás és tovább →'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});
