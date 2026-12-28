import React, { useEffect, useRef, useState, useCallback } from 'react';

const TEAMBUILDING_CONFIG = {
  type: 'teambuilding',
  title: 'Csapatépítő — Sajtos Pogácsa Protokoll',
  subtitle: '20 000 Ft • Konferenciatermi összekovácsolás',
  winMorale: 12,
  failMorale: -5,
  durationSec: 18,
  targetScore: 10,
  maxLives: 3,
  icon: 'fa-cookie-bite'
};

const PARTY_CONFIG = {
  type: 'party',
  title: 'Céges buli — Papírpohár-Rodeó',
  subtitle: '200 000 Ft • Diszkógömbös hivatali évzáró',
  winMorale: 30,
  failMorale: -5,
  durationSec: 22,
  targetScore: 16,
  maxLives: 3,
  icon: 'fa-champagne-glasses'
};

const POGACSA_GOOD = [
  { kind: 'good', label: 'Friss sajtos', emoji: '🥐', points: 1, cls: 'bg-amber-50 border-amber-400 hover:bg-amber-100 text-amber-950' },
  { kind: 'good', label: 'Duplasajtos VIP', emoji: '🧀', points: 2, cls: 'bg-yellow-100 border-amber-500 hover:bg-yellow-200 text-amber-950' }
];

const POGACSA_BAD = [
  { kind: 'bad', label: 'Tavalyi kő', emoji: '🪨', reason: 'Jaj! Ez a tavalyi évzáróról maradt — megfájdult a főtanácsos foga!' },
  { kind: 'bad', label: 'Gémkapcsos', emoji: '📎', reason: 'Hoppá! Egy gémkapocs keveredett a tálcába — irodaszer-vészhelyzet!' },
  { kind: 'bad', label: 'Excel-riport', emoji: '📋', reason: 'Ez nem pogácsa, hanem egy „kötetlen” délutáni Excel-tábla!' }
];

const DRINKS = [
  { id: 'champagne', label: 'Pezsgő', emoji: '🥂', key: '1', cls: 'bg-amber-50 hover:bg-amber-100 border-amber-400 text-amber-950' },
  { id: 'spritzer', label: 'Fröccs', emoji: '🍷', key: '2', cls: 'bg-rose-50 hover:bg-rose-100 border-rose-400 text-rose-950' },
  { id: 'cola', label: 'Kóla', emoji: '🥤', key: '3', cls: 'bg-sky-50 hover:bg-sky-100 border-sky-400 text-sky-950' },
  { id: 'trash', label: 'Kidobás', emoji: '🗑️', key: '4', cls: 'bg-slate-100 hover:bg-slate-200 border-slate-400 text-slate-900' }
];

const PARTY_QUOTES = [
  '„Holnap úgyis jön a nagy főnök!”',
  '„Csak egy kis frissítőt a tánc előtt!”',
  '„Éljen a negyedéves KPI!”',
  '„Ki dugta el a hosszabbítót?”',
  '„Bárcsak a KEK KH is ilyen gyors lenne!”',
  '„Még egy kört a büféasztaltól!”'
];

const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function MoraleEventModal({ eventType, playedCount = 0, onComplete, onCancel }) {
  const isParty = eventType === 'party';
  const cfg = isParty ? PARTY_CONFIG : TEAMBUILDING_CONFIG;
  const canSkip = playedCount >= 3;

  const [phase, setPhase] = useState('intro'); // 'intro' | 'playing' | 'result'
  const [timeLeft, setTimeLeft] = useState(cfg.durationSec);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(cfg.maxLives);
  const [feedback, setFeedback] = useState('');
  const [feedbackTone, setFeedbackTone] = useState('info');
  const [won, setWon] = useState(false);

  // Teambuilding state: 9 slots
  const [gridSlots, setGridSlots] = useState(() => Array(9).fill(null));
  // Party state: up to 3 cup slots
  const [cups, setCups] = useState([]);
  const [selectedCupId, setSelectedCupId] = useState(null);

  const nextIdRef = useRef(1);
  const scoreRef = useRef(0);
  const livesRef = useRef(cfg.maxLives);
  const phaseRef = useRef('intro');
  const timeLeftRef = useRef(cfg.durationSec);

  scoreRef.current = score;
  livesRef.current = lives;
  phaseRef.current = phase;
  timeLeftRef.current = timeLeft;

  const finishGame = useCallback((didWin) => {
    if (phaseRef.current === 'result') return;
    setWon(didWin);
    setPhase('result');
    phaseRef.current = 'result';
  }, []);

  const flashFeedback = useCallback((msg, tone = 'info') => {
    setFeedback(msg);
    setFeedbackTone(tone);
  }, []);

  const startMinigame = () => {
    nextIdRef.current = 1;
    setScore(0);
    setLives(cfg.maxLives);
    setTimeLeft(cfg.durationSec);
    setGridSlots(Array(9).fill(null));
    setCups([]);
    setSelectedCupId(null);
    setWon(false);
    flashFeedback(
      isParty
        ? 'Indul a papírpohár-roham! Szolgáld ki a kért italt, a lyukas poharat dobd ki!'
        : 'Kattints a friss és duplasajtos pogácsákra — a többit hagyd békén!',
      'info'
    );
    setPhase('playing');
  };

  // Shared game countdown timer
  useEffect(() => {
    if (phase !== 'playing') return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        const next = Math.max(0, +(prev - 0.1).toFixed(1));
        if (next <= 0) {
          finishGame(scoreRef.current >= cfg.targetScore);
        }
        return next;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [phase, cfg.targetScore, finishGame]);

  // Teambuilding spawner (3x3 grid)
  useEffect(() => {
    if (phase !== 'playing' || isParty) return;
    const spawn = () => {
      const now = Date.now();
      setGridSlots(prev => {
        const next = prev.map(slot => (slot && slot.expiresAt <= now ? null : slot));
        const emptyIndices = [];
        for (let i = 0; i < next.length; i++) {
          if (!next[i]) emptyIndices.push(i);
        }
        if (emptyIndices.length > 0) {
          const idx = pickRandom(emptyIndices);
          const isGood = Math.random() < 0.64;
          const base = isGood
            ? (Math.random() < 0.30 ? POGACSA_GOOD[1] : POGACSA_GOOD[0])
            : pickRandom(POGACSA_BAD);
          next[idx] = {
            ...base,
            id: nextIdRef.current++,
            expiresAt: now + (isGood ? 1700 : 1900)
          };
        }
        return next;
      });
    };
    spawn();
    const timer = setInterval(spawn, 720);
    const cleanup = setInterval(() => {
      const now = Date.now();
      setGridSlots(prev => prev.map(slot => (slot && slot.expiresAt <= now ? null : slot)));
    }, 200);
    return () => {
      clearInterval(timer);
      clearInterval(cleanup);
    };
  }, [phase, isParty]);

  // Party spawner & cup patience drain
  useEffect(() => {
    if (phase !== 'playing' || !isParty) return;

    const spawnCup = () => {
      setCups(prev => {
        if (prev.length >= 3) return prev;
        const speedFactor = Math.max(0.76, 1 - scoreRef.current * 0.015);
        const maxMs = Math.round((3700 + Math.random() * 900) * speedFactor);
        const isLeaky = Math.random() < 0.25;
        const drinkOpt = isLeaky
          ? { id: 'trash', label: 'Lyukas pohár!', emoji: '🕳️' }
          : pickRandom(DRINKS.slice(0, 3));
        const newCup = {
          id: nextIdRef.current++,
          want: drinkOpt.id,
          label: drinkOpt.label,
          emoji: drinkOpt.emoji,
          isLeaky,
          quote: isLeaky ? '„Csöpög a cipőmre!”' : pickRandom(PARTY_QUOTES),
          remainingMs: maxMs,
          maxMs
        };
        return [...prev, newCup];
      });
    };

    spawnCup();
    const spawnTimer = setInterval(spawnCup, 960);
    const tickTimer = setInterval(() => {
      let expiredCount = 0;
      setCups(prev => {
        const kept = [];
        for (const c of prev) {
          const rem = c.remainingMs - 100;
          if (rem <= 0) {
            expiredCount++;
          } else {
            kept.push({ ...c, remainingMs: rem });
          }
        }
        return kept;
      });
      if (expiredCount > 0) {
        const nextLives = Math.max(0, livesRef.current - expiredCount);
        setLives(nextLives);
        flashFeedback('Lejárt egy papírpohár — szétázott a büféasztal!', 'error');
        if (nextLives <= 0) {
          finishGame(false);
        }
      }
    }, 100);

    return () => {
      clearInterval(spawnTimer);
      clearInterval(tickTimer);
    };
  }, [phase, isParty, finishGame, flashFeedback]);

  // Auto-select most urgent cup
  useEffect(() => {
    if (!isParty || phase !== 'playing') return;
    if (cups.length === 0) {
      if (selectedCupId !== null) setSelectedCupId(null);
      return;
    }
    if (!cups.some(c => c.id === selectedCupId)) {
      const mostUrgent = [...cups].sort((a, b) => a.remainingMs - b.remainingMs)[0];
      setSelectedCupId(mostUrgent.id);
    }
  }, [cups, isParty, phase, selectedCupId]);

  const handleSlotClick = (slotIdx) => {
    if (phase !== 'playing') return;
    const item = gridSlots[slotIdx];
    if (!item) return;

    setGridSlots(prev => prev.map((s, i) => (i === slotIdx ? null : s)));

    if (item.kind === 'good') {
      const nextScore = scoreRef.current + item.points;
      setScore(nextScore);
      flashFeedback(item.points === 2 ? '+2 pont! Duplasajtos jackpot!' : '+1 pont! Friss pogácsa kiosztva!', 'success');
      if (nextScore >= cfg.targetScore) {
        finishGame(true);
      }
    } else {
      const nextLives = Math.max(0, livesRef.current - 1);
      setLives(nextLives);
      flashFeedback(item.reason || 'Hiba! Ez nem volt sajtos pogácsa!', 'error');
      if (nextLives <= 0) {
        finishGame(false);
      }
    }
  };

  const handlePartyAction = useCallback((actionId) => {
    if (phaseRef.current !== 'playing' || !isParty) return;
    setCups(prev => {
      if (prev.length === 0) return prev;
      const target = prev.find(c => c.id === selectedCupId)
        || [...prev].sort((a, b) => a.remainingMs - b.remainingMs)[0];
      if (!target) return prev;
      const rest = prev.filter(c => c.id !== target.id);

      if (target.want === actionId) {
        const nextScore = scoreRef.current + 1;
        setScore(nextScore);
        flashFeedback(
          target.isLeaky
            ? 'Szuper! Lyukas papírpohár időben kidobva!'
            : `Kiszolgálva! (${nextScore}/${cfg.targetScore})`,
          'success'
        );
        if (nextScore >= cfg.targetScore) {
          finishGame(true);
        }
      } else {
        const nextLives = Math.max(0, livesRef.current - 1);
        setLives(nextLives);
        flashFeedback(
          target.isLeaky
            ? 'Ajjaj! A lyukas pohárba öntötted — tócsa a parkettán!'
            : `Téves ital! ${target.label} kellett volna.`,
          'error'
        );
        if (nextLives <= 0) {
          finishGame(false);
        }
      }
      return rest;
    });
  }, [isParty, selectedCupId, cfg.targetScore, finishGame, flashFeedback]);

  // Keyboard shortcuts 1/2/3/4 for Party minigame
  useEffect(() => {
    if (!isParty || phase !== 'playing') return;
    const onKey = (e) => {
      if (e.key === '1') handlePartyAction('champagne');
      else if (e.key === '2') handlePartyAction('spritzer');
      else if (e.key === '3') handlePartyAction('cola');
      else if (e.key === '4') handlePartyAction('trash');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isParty, phase, handlePartyAction]);

  const moraleDelta = won ? cfg.winMorale : cfg.failMorale;

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-morale-event-modal={eventType}
      className="fixed inset-0 z-[122] bg-slate-950/75 flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto"
    >
      <div className={`w-full max-w-xl bg-white border-2 ${isParty ? 'border-fuchsia-600' : 'border-amber-500'} rounded shadow-2xl overflow-hidden my-auto`}>
        {/* Header */}
        <div
          className={`px-4 py-3 text-white flex items-center justify-between gap-2 border-b-4 ${
            isParty
              ? 'bg-gradient-to-r from-indigo-900 via-fuchsia-800 to-purple-900 border-amber-400'
              : 'bg-gradient-to-r from-amber-700 via-amber-600 to-yellow-600 border-mo-blue'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
              <i className={`fa-solid ${cfg.icon} text-base text-amber-200`}></i>
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/85 truncate">
                {cfg.subtitle}
              </div>
              <h2 className="text-sm sm:text-base font-black leading-tight truncate">
                {cfg.title}
              </h2>
            </div>
          </div>
          {phase === 'intro' && (
            <button
              type="button"
              onClick={onCancel}
              aria-label="Bezárás"
              className="w-8 h-8 rounded bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 cursor-pointer"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-3.5 sm:p-5 space-y-3.5 max-h-[78vh] overflow-y-auto">
          {phase === 'intro' && (
            <div className="space-y-3">
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed bg-slate-50 border border-slate-200 rounded p-3">
                {isParty ? (
                  <>
                    Mindenki a büféasztalnál tolong, szól a diszkógömbös retró — ideje túlélni a hivatali évzárót! Töltsd ki a kért italt (<strong>Pezsgő, Fröccs, Kóla</strong>) a soron következő papírpohárba, mielőtt elfogy a türelem. Ha <strong>🕳️ Lyukas papírpohár</strong> érkezik, dobd ki azonnal (<strong>Kidobás</strong>)!
                  </>
                ) : (
                  <>
                    Kötelező „kötetlen” délutáni csapatépítés a konferenciateremben! Oszd ki a <strong>🥐 friss sajtos pogácsákat (+1)</strong> és a <strong>🧀 duplasajtos VIP darabokat (+2)</strong> — de <strong>NE kattints</strong> a tavalyi kőkemény pogácsára, a gémkapcsos kekszre vagy az Excel-riportra!
                  </>
                )}
              </p>

              <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                <div className="bg-slate-50 border border-slate-200 rounded p-2">
                  <div className="text-slate-500 font-bold uppercase text-[9.5px]">Cél</div>
                  <div className="font-black text-slate-900">{cfg.targetScore} {isParty ? 'pohár' : 'pont'}</div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded p-2">
                  <div className="text-slate-500 font-bold uppercase text-[9.5px]">Idő / Hiba</div>
                  <div className="font-black text-slate-900">{cfg.durationSec} mp / {cfg.maxLives} ♥</div>
                </div>
                <div className="bg-emerald-50 border border-emerald-300 rounded p-2">
                  <div className="text-emerald-800 font-bold uppercase text-[9.5px]">Hatás</div>
                  <div className="font-black text-emerald-900">+{cfg.winMorale}% / {cfg.failMorale}%</div>
                </div>
              </div>

              {isParty && (
                <div className="text-[10.5px] text-purple-900 bg-purple-50 border border-purple-200 rounded px-3 py-1.5 flex items-center gap-2">
                  <i className="fa-solid fa-music shrink-0 text-fuchsia-700"></i>
                  <span>Tipp: PC-n a <strong>1 / 2 / 3 / 4</strong> billentyűkkel még gyorsabban töltheted a papírpoharakat!</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <button
                  type="button"
                  data-morale-start="true"
                  onClick={startMinigame}
                  className={`flex-1 text-white font-black text-sm py-2.5 px-4 rounded shadow-sm cursor-pointer ${
                    isParty ? 'bg-fuchsia-700 hover:bg-fuchsia-800' : 'bg-amber-600 hover:bg-amber-700'
                  }`}
                >
                  <i className="fa-solid fa-play mr-1.5"></i>Indítás!
                </button>
                {canSkip && (
                  <button
                    type="button"
                    data-morale-skip="true"
                    onClick={() => onComplete({ success: true, skipped: true, moraleDelta: cfg.winMorale })}
                    className="sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2.5 px-3.5 rounded shadow-sm cursor-pointer"
                  >
                    <i className="fa-solid fa-forward mr-1.5"></i>Kihagyás (automatikus lebonyolítás)
                  </button>
                )}
              </div>

              {!canSkip && (
                <div className="text-center text-[10.5px] text-slate-500">
                  Kihagyás feloldása: <strong>{playedCount}/3</strong> lejátszott minijáték után
                </div>
              )}
            </div>
          )}

          {phase === 'playing' && (
            <div className="space-y-3">
              {/* Live HUD */}
              <div className="grid grid-cols-3 gap-2 text-xs font-extrabold text-center">
                <div className={`rounded border px-2 py-1.5 ${timeLeft <= 5 ? 'bg-red-50 border-red-400 text-red-800' : 'bg-slate-50 border-slate-300 text-slate-800'}`}>
                  <i className="fa-regular fa-clock mr-1"></i>
                  <span className="font-mono tabular-nums">{timeLeft.toFixed(1)} mp</span>
                </div>
                <div className="rounded border bg-emerald-50 border-emerald-300 text-emerald-900 px-2 py-1.5">
                  <i className="fa-solid fa-star mr-1 text-amber-500"></i>
                  <span className="font-mono tabular-nums">{score}/{cfg.targetScore}</span>
                </div>
                <div className="rounded border bg-rose-50 border-rose-300 text-rose-800 px-2 py-1.5">
                  {Array.from({ length: cfg.maxLives }).map((_, i) => (
                    <i key={i} className={`fa-solid fa-heart mx-0.5 ${i < lives ? 'text-rose-600' : 'text-slate-300'}`}></i>
                  ))}
                </div>
              </div>

              {/* Feedback bar */}
              <div className={`min-h-[30px] text-[11px] font-bold px-2.5 py-1.5 rounded border text-center leading-snug ${
                feedbackTone === 'error'
                  ? 'bg-rose-50 border-rose-300 text-rose-900'
                  : feedbackTone === 'success'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}>
                {feedback}
              </div>

              {!isParty ? (
                /* 3x3 Sajtos Pogácsa Grid */
                <div className="grid grid-cols-3 gap-2">
                  {gridSlots.map((slot, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSlotClick(idx)}
                      className={`h-24 sm:h-28 rounded border-2 flex flex-col items-center justify-center p-1.5 text-center select-none cursor-pointer transition-colors ${
                        slot
                          ? slot.cls
                          : 'bg-slate-50 border-dashed border-slate-300 text-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {slot ? (
                        <>
                          <span className="text-3xl leading-none">{slot.emoji}</span>
                          <span className="text-[10.5px] font-extrabold mt-1 leading-tight">{slot.label}</span>
                          {slot.kind === 'good' && (
                            <span className="text-[9px] font-black text-emerald-800 mt-0.5">+{slot.points} pont</span>
                          )}
                        </>
                      ) : (
                        <span className="text-xs font-bold">—</span>
                      )}
                    </button>
                  ))}
                </div>
              ) : (
                /* Party Cup-Serving Counter */
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2 min-h-[140px]">
                    {[0, 1, 2].map(slotIdx => {
                      const cup = cups[slotIdx];
                      if (!cup) {
                        return (
                          <div key={`empty-${slotIdx}`} className="rounded border-2 border-dashed border-slate-200 bg-slate-50/70 flex items-center justify-center text-[11px] text-slate-400 font-semibold p-2 text-center">
                            Szabad hely
                          </div>
                        );
                      }
                      const pct = Math.max(0, Math.min(100, (cup.remainingMs / cup.maxMs) * 100));
                      const isSelected = cup.id === selectedCupId;
                      return (
                        <button
                          key={cup.id}
                          type="button"
                          onClick={() => setSelectedCupId(cup.id)}
                          className={`rounded border-2 p-2 text-center flex flex-col justify-between gap-1.5 cursor-pointer transition-colors ${
                            cup.isLeaky
                              ? (isSelected ? 'bg-rose-100 border-rose-600 ring-2 ring-rose-300' : 'bg-rose-50 border-rose-300')
                              : (isSelected ? 'bg-fuchsia-50 border-fuchsia-600 ring-2 ring-fuchsia-300' : 'bg-white border-slate-300')
                          }`}
                        >
                          <div className="text-3xl leading-none mt-1">{cup.emoji}</div>
                          <div className="space-y-0.5">
                            <div className={`text-[11px] font-black leading-tight ${cup.isLeaky ? 'text-rose-900' : 'text-slate-900'}`}>
                              {cup.label}
                            </div>
                            <div className="text-[9.5px] text-slate-600 leading-tight italic line-clamp-2">
                              {cup.quote}
                            </div>
                          </div>
                          <div className="h-2 w-full bg-slate-200 rounded overflow-hidden">
                            <div
                              className={`h-full ${pct < 35 ? 'bg-rose-600' : pct < 65 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                              style={{ width: `${pct}%` }}
                            ></div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {DRINKS.map(btn => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => handlePartyAction(btn.id)}
                        className={`rounded border-2 py-2.5 px-2 font-black text-xs flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${btn.cls}`}
                      >
                        <span className="text-xl leading-none">{btn.emoji}</span>
                        <span>{btn.label}</span>
                        <span className="hidden sm:inline text-[9px] font-mono opacity-70">[{btn.key}]</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {phase === 'result' && (
            <div className="text-center space-y-3 py-2">
              <div className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center text-white text-2xl ${won ? 'bg-emerald-600' : 'bg-rose-600'}`}>
                <i className={`fa-solid ${won ? 'fa-trophy' : 'fa-face-dizzy'}`}></i>
              </div>
              <h3 className="text-lg font-black text-slate-900">
                {won
                  ? (isParty ? 'Legendás hivatali évzáró!' : 'Zseniális pogácsa-szétosztás!')
                  : (isParty ? 'Szétázott a parketta és a hangulat…' : 'Botrány a konferenciateremben…')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-md mx-auto">
                {won
                  ? (isParty
                    ? 'Egyetlen papírpohár sem landolt a könyvelésen, a diszkógömb még most is forog — a csapat teljes lelkesedéssel várja a holnapot!'
                    : 'Mindenki friss sajtos pogácsához jutott, az Excel-riport pedig gyanúsan eltűnt. A kollégák kifejezetten jól érezték magukat!')
                  : (isParty
                    ? 'Elfogyott a türelem a büféasztalnál, a lyukas poharak pedig nyomot hagytak a hangulaton. Másnap kicsit morgósabb a társaság.'
                    : 'A tavalyi pogácsák és a „kötetlen” riportok elvették a csapat kedvét. Legközelebb csak a frisset!')}
              </p>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded border-2 font-black text-base ${
                won
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                  : 'bg-rose-50 border-rose-400 text-rose-900'
              }`}>
                <i className={`fa-solid ${won ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down'}`}></i>
                <span>Ügyintézők morálja: {moraleDelta > 0 ? `+${moraleDelta}%` : `${moraleDelta}%`}</span>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  data-morale-finish="true"
                  onClick={() => onComplete({ success: won, skipped: false, moraleDelta })}
                  className="bg-mo-blue hover:bg-blue-900 text-white font-black text-sm py-2.5 px-6 rounded shadow-sm cursor-pointer"
                >
                  Rendben
                </button>
              </div>
            </div>
          )}

          {/* CC BY 4.0 Music Attribution for Party Event */}
          {isParty && (
            <div className="pt-2 border-t border-slate-200 text-[10px] text-slate-500 text-center leading-snug">
              <i className="fa-solid fa-music mr-1 text-fuchsia-600"></i>
              Zene:{' '}
              <a
                href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1200091"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-mo-blue hover:text-mo-blue-dark font-semibold"
              >
                „Disco con Tutti”
              </a>{' '}
              — Kevin MacLeod (incompetech.com) •{' '}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-mo-blue hover:text-mo-blue-dark font-semibold"
              >
                CC BY 4.0
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
