import { memo, useEffect, useState } from 'react';
import logoVerticalSvg from '../../assets/images/logo_vertical.svg';
import { AltCoatOfArmsIcon } from './BrandIcons';
import { CAREER_FINALE_CONFIG } from '../data/offices';
import { calculateCampaignScore } from '../data/careerDepth';
import { CEREMONY_CONFETTI, GITHUB_REPO_URL } from '../data/portal';
import { getOfficeCareerProfile } from '../engine/simulation';

export const CareerFinaleModal = memo(({
  isOpen,
  initialAct = 'ceremony',
  isReplayOnly = false,
  office,
  simState,
  diploma,
  careerRecords = null,
  unlockedCount,
  totalAchievements,
  audioEnabled,
  onToggleAudio,
  onReplayFanfare,
  onChangeHolderName,
  onDownloadPng,
  onDownloadPdf,
  onFinishToMenu,
  onContinueEndless,
  onStartChallenges,
  onOpenProfile,
  storySessionActive = false,
  onStoryContinueToChallenges,
  onClose
}) => {
  const [act, setAct] = useState(initialAct);
  const [ceremonyStage, setCeremonyStage] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    setAct(initialAct || 'ceremony');
    setCeremonyStage(0);
  }, [isOpen, initialAct]);

  useEffect(() => {
    if (!isOpen || act !== 'ceremony') {
      setCeremonyStage(3);
      return;
    }
    setCeremonyStage(0);
    const t1 = setTimeout(() => setCeremonyStage(1), 850);
    const t2 = setTimeout(() => setCeremonyStage(2), 1950);
    const t3 = setTimeout(() => setCeremonyStage(3), 3050);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isOpen, act]);

  if (!isOpen) return null;

  const officeName = diploma?.officeName || office?.name || 'Mintakormányablak';
  const officeProf = getOfficeCareerProfile(office);
  const officeTierLabel = diploma?.officeTierLabel || officeProf.shortLabel;
  const daysCompleted = diploma?.daysCompleted || simState?.day || 12;
  const totalServed = diploma?.totalServed ?? simState?.stats?.totalServed ?? 0;
  const reputation = diploma?.reputation ?? simState?.reputation ?? 85;
  const reserveMoney = typeof diploma?.finalMoney === 'number' ? diploma.finalMoney : (simState?.money || 0);
  const desksCount = diploma?.desksCount || simState?.desks?.length || 6;
  const issuedAt = diploma?.issuedAt || new Date().toLocaleDateString('hu-HU');
  const serial = diploma?.serial || 'KA-MH-ARANY';
  const computedScore = calculateCampaignScore(simState || {});
  const displayScore = typeof diploma?.campaignScore === 'number' ? diploma.campaignScore : computedScore.score;
  const displayRank = diploma?.campaignRank || computedScore.rank;
  const displayRankTitle = diploma?.campaignRankTitle || computedScore.rankTitle;

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="career-finale-title" className="fixed inset-0 bg-slate-950/90 flex items-center justify-center p-0 sm:p-4 z-[65] animate-fade-in">
      <div className="modal-panel bg-white border-t-4 border-amber-500 rounded-none sm:rounded w-full max-w-3xl h-[100dvh] sm:h-auto sm:max-h-[95dvh] flex flex-col overflow-hidden shadow-2xl">
        {/* ÜNNEPÉLYES FELSŐ GÁLA-FEJLÉC */}
        <div className="px-3 py-2 sm:px-5 sm:py-3 bg-gradient-to-r from-[#002855] via-mo-blue to-[#003a75] text-white flex flex-nowrap items-center justify-between gap-2 shrink-0 border-b border-amber-400/40">
          <div className="flex items-center gap-2 sm:gap-2.5 flex-1 min-w-0">
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow shrink-0 a11y-invert">
              <i className="fa-solid fa-crown text-xs sm:text-base"></i>
            </div>
            <div className="min-w-0">
              <h3 id="career-finale-title" className="text-[11px] sm:text-sm font-black uppercase tracking-wider truncate">
                Kormányablak • Országos Díjátadó Gála
              </h3>
              <p className="text-[10px] sm:text-[11px] text-amber-200 font-semibold truncate">
                {officeName} ({officeTierLabel}) • Országos Mintahivatal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {onToggleAudio && (
              <button
                type="button"
                onClick={onToggleAudio}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-amber-200 transition-colors shrink-0"
                title={audioEnabled ? 'Díjátadó zene némítása' : 'Díjátadó zene bekapcsolása'}
                aria-label={audioEnabled ? 'Díjátadó zene némítása' : 'Díjátadó zene bekapcsolása'}
              >
                <i className={`fa-solid ${audioEnabled ? 'fa-volume-high' : 'fa-volume-xmark'} text-xs`}></i>
              </button>
            )}

            {onReplayFanfare && (
              <button
                type="button"
                onClick={onReplayFanfare}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-amber-400/20 hover:bg-amber-400/35 border border-amber-300/40 flex items-center justify-center text-amber-200 transition-colors shrink-0"
                title="Díszfanfár újrajátszása"
                aria-label="Díszfanfár újrajátszása"
              >
                <i className="fa-solid fa-music text-xs"></i>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded hover:bg-white/15 flex items-center justify-center text-white shrink-0"
              title="Bezárás"
              aria-label="Díjátadó bezárása"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>

        {/* 1. FELVONÁS: ANIMÁLT DÍJÁTADÓ CEREMÓNIA SZÍNPAD */}
        {act === 'ceremony' && (
          <>
            <div className="flex-1 overflow-y-auto bg-gradient-to-b from-[#07152e] via-[#0b234d] to-[#081734] text-white relative overflow-x-hidden scrollbar-thin">
              {/* Fénysugarak + Bársony függönyök + Konfetti (GPU-animált, CSS contain) */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
                <div className="ceremony-beam ceremony-beam-left"></div>
                <div className="ceremony-beam ceremony-beam-right"></div>

                {CEREMONY_CONFETTI.map((c, idx) => (
                  <span
                    key={idx}
                    className="ceremony-confetti-piece"
                    style={{
                      left: c.left,
                      width: `${c.w}px`,
                      height: `${c.h}px`,
                      backgroundColor: c.color,
                      animationDelay: c.delay,
                      animationDuration: c.duration,
                      '--confetti-drift': c.drift,
                      '--confetti-rot': c.rot
                    }}
                  />
                ))}

                <div className="ceremony-curtain ceremony-curtain-left"></div>
                <div className="ceremony-curtain ceremony-curtain-right"></div>
              </div>

              <div className="relative z-10 p-3 sm:p-7 flex flex-col items-center text-center space-y-3 sm:space-y-5 min-h-full justify-start sm:justify-center">
                <div className="space-y-1.5 animate-fade-in">
                  <span className="inline-flex items-center gap-1.5 bg-amber-400/20 border border-amber-300/60 text-amber-200 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-black uppercase tracking-wider sm:tracking-widest">
                    <i className="fa-solid fa-sparkles"></i>
                    <span>Magyarország Kormányablakai • Ünnepélyes Gála</span>
                  </span>
                  <h4 className="text-lg sm:text-3xl font-black uppercase tracking-wider text-white drop-shadow leading-tight">
                    Ünnepélyes Díjátadó Ceremónia
                  </h4>
                </div>

                <div className={`relative flex flex-col items-center justify-center my-1 ${ceremonyStage >= 1 ? 'opacity-100' : 'opacity-0'}`}>
                  {ceremonyStage >= 1 && (
                    <>
                      <div className="ceremony-ring-burst" aria-hidden="true"></div>
                      <div className="ceremony-medal-drop relative flex flex-col items-center">
                        <div className="w-20 h-20 sm:w-32 sm:h-32 rounded-full bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 p-1 sm:p-1.5 shadow-[0_0_32px_rgba(251,191,36,0.55)] flex items-center justify-center border-2 border-white/80">
                          <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center p-1.5 sm:p-2">
                            <AltCoatOfArmsIcon className="w-8 h-12 sm:w-12 sm:h-[72px] shrink-0" />
                          </div>
                        </div>
                        <div className="-mt-2.5 sm:-mt-3 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-950 font-black text-[9px] sm:text-[11px] uppercase tracking-widest px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full border-2 border-slate-900 shadow-lg flex items-center gap-1.5 a11y-invert">
                          <i className="fa-solid fa-crown"></i>
                          <span>Év Kormányablaka</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className={`space-y-2.5 sm:space-y-3 max-w-2xl w-full transition-opacity duration-500 ${ceremonyStage >= 2 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                  <div className="bg-slate-900/80 border-2 border-amber-400/70 rounded p-3 sm:p-5 space-y-1.5 sm:space-y-2 shadow-xl">
                    <div className="text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-amber-300">
                      Kormányablak Hivatalvezetői Testület • Főigazgatói Kinevezés
                    </div>
                    <div className="text-base sm:text-2xl font-black text-white tracking-tight">
                      {officeName}
                    </div>
                    <p className="text-[11px] sm:text-sm text-blue-100 leading-relaxed">
                      Gratulálunk, Főigazgató! Kiváltotta az összes állami ügykört, K-9xx szakrendszert és várótermi fejlesztést, legalább {CAREER_FINALE_CONFIG.minDesks} ablakos stabil hivatalt épített fel, és példamutató elégedettséggel, pozitív egyenleggel zárta a kihívást!
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2 text-center">
                    <div className="bg-white/10 border border-white/20 rounded p-2 sm:p-2.5">
                      <div className="text-[9px] uppercase font-bold text-blue-200">Munkanapok</div>
                      <div className="text-sm sm:text-lg font-black font-mono text-amber-300 break-words">{daysCompleted}. nap</div>
                    </div>
                    <div className="bg-white/10 border border-white/20 rounded p-2 sm:p-2.5">
                      <div className="text-[9px] uppercase font-bold text-blue-200">Lezárt ügyiratok</div>
                      <div className="text-sm sm:text-lg font-black font-mono text-emerald-300 break-words">{totalServed.toLocaleString('hu-HU')} db</div>
                    </div>
                    <div className="bg-white/10 border border-white/20 rounded p-2 sm:p-2.5">
                      <div className="text-[9px] uppercase font-bold text-blue-200">Elégedettség</div>
                      <div className="text-sm sm:text-lg font-black font-mono text-amber-300 break-words">{reputation}%</div>
                    </div>
                    <div className="bg-white/10 border border-white/20 rounded p-2 sm:p-2.5">
                      <div className="text-[9px] uppercase font-bold text-blue-200">Tartalék</div>
                      <div className="text-xs sm:text-base font-black font-mono text-white break-words">{reserveMoney.toLocaleString('hu-HU')} Ft</div>
                    </div>
                    <div className="bg-white/10 border border-white/20 rounded p-2 sm:p-2.5">
                      <div className="text-[9px] uppercase font-bold text-blue-200">Ablakok száma</div>
                      <div className="text-xs sm:text-base font-black font-mono text-white break-words">{desksCount} ablak</div>
                    </div>
                    <div className="bg-white/10 border border-white/20 rounded p-2 sm:p-2.5">
                      <div className="text-[9px] uppercase font-bold text-blue-200">Kitüntetések</div>
                      <div className="text-xs sm:text-base font-black font-mono text-amber-200 break-words">{Math.round((unlockedCount / Math.max(1, totalAchievements)) * 100)}%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 sm:p-4 bg-slate-900 border-t border-amber-500/40 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-2 shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                {!isReplayOnly && onContinueEndless && (
                  <button
                    type="button"
                    onClick={onContinueEndless}
                    className="w-full sm:w-auto h-9 justify-center px-3.5 rounded border border-blue-400/60 text-blue-100 hover:bg-white/10 font-bold text-xs inline-flex items-center gap-1.5 whitespace-nowrap leading-none transition-colors"
                  >
                    <i className="fa-solid fa-infinity text-xs leading-none shrink-0"></i>
                    <span>Végtelen mód</span>
                  </button>
                )}
              </div>
              <button
                type="button"
                disabled={ceremonyStage < 3}
                onClick={() => setAct('diploma')}
                className={`w-full sm:w-auto sm:ml-auto h-9 justify-center px-4 sm:px-5 rounded font-black text-xs uppercase tracking-wide shadow-lg inline-flex items-center gap-2 whitespace-nowrap leading-none transition-colors a11y-invert ${
                  ceremonyStage < 3
                    ? 'bg-amber-400/50 text-slate-900/70 cursor-not-allowed'
                    : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                }`}
              >
                <i className="fa-solid fa-scroll text-xs leading-none shrink-0"></i>
                <span>{ceremonyStage < 3 ? 'Díjátadó folyamatban...' : 'Kormányablak Oklevél átvétele →'}</span>
              </button>
            </div>
          </>
        )}

        {/* 2. FELVONÁS: KORMÁNYABLAK ARANY DÍSZOKLEVÉL (LETÖLTHETŐ PNG / PDF) */}
        {act === 'diploma' && (
          <>
            <div className="flex-1 overflow-y-auto p-2 sm:p-5 bg-slate-200 scrollbar-thin">
              <div className="relative overflow-hidden bg-[#fffdf6] border-2 sm:border-4 border-double border-mo-blue ring-2 ring-amber-400/70 rounded p-3 sm:p-6 shadow-inner text-slate-900">
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0" aria-hidden="true">
                  <AltCoatOfArmsIcon outlineOnly={true} className="w-44 h-[21rem] sm:w-64 sm:h-[31rem] opacity-[0.14] sm:opacity-[0.20] diploma-watermark" />
                </div>

                <div className="relative z-10 space-y-3 sm:space-y-4">
                  <div className="flex items-start sm:items-center justify-between gap-2 sm:gap-3 border-b-2 border-amber-500/40 pb-2.5 sm:pb-3">
                    <div className="hidden sm:block w-[72px] shrink-0" aria-hidden="true"></div>

                    <div className="text-left sm:text-center min-w-0 flex-1">
                      <div className="text-[9px] sm:text-[11px] font-black uppercase tracking-wider sm:tracking-widest text-amber-700">
                        Kormányablak • Országos Közigazgatási Díjátadó Bizottság
                      </div>
                      <h4 className="text-base sm:text-2xl font-black tracking-wide text-mo-blue uppercase mt-0.5 leading-tight">
                        Kormányablak Arany Díszoklevél
                      </h4>
                      <div className="text-[9px] sm:text-[11px] font-mono font-bold text-slate-600 mt-0.5">
                        „Az Év Országos Mintahivatala” • Okirat száma: {serial}
                      </div>
                    </div>

                    <img
                      src={logoVerticalSvg}
                      alt="Kormányablak Szimulátor"
                      className="w-12 h-11 sm:w-[72px] sm:h-16 object-contain shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="text-center space-y-2">
                    <div className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-slate-500">
                      Hivatalos elismerésül és kitüntetésül kiállítva:
                    </div>
                    <div className="max-w-md mx-auto">
                      <label htmlFor="career-diploma-holder-input" className="sr-only">Díszoklevél tulajdonosának neve</label>
                      <input
                        id="career-diploma-holder-input"
                        type="text"
                        value={diploma?.holderName || ''}
                        onChange={(e) => onChangeHolderName?.(e.target.value)}
                        placeholder="Írja be a nevét az arany oklevélre..."
                        maxLength={48}
                        className="w-full text-center text-base sm:text-xl font-extrabold text-mo-blue bg-white/90 border-b-2 border-amber-500 border-x-0 border-t-0 rounded-none px-2 py-1.5 sm:py-1 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                      />
                      <div className="text-[10px] text-slate-500 mt-1">
                        A fenti név tetszőlegesen átírható — a letöltött PNG és PDF oklevélre is ez kerül.
                      </div>
                    </div>
                    <p className="text-[11px] sm:text-sm text-slate-700 leading-relaxed max-w-xl mx-auto pt-1">
                      A <strong>Kormányablak Hivatalvezetői Testülete</strong> ünnepélyesen tanúsítja, hogy az okirat tulajdonosa az összes állami ügykört, K-9xx szakrendszert és várótermi fejlesztést kiépítve,{' '}
                      <strong className="text-amber-700">példamutató elégedettséggel és szilárd költségvetéssel kiérdemelte az Országos Mintahivatal címet</strong>.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 text-center text-[10px] sm:text-[11px]">
                    <div className="bg-blue-50/90 border border-mo-blue/30 rounded p-1.5 sm:p-2">
                      <div className="text-[9px] uppercase font-bold text-mo-blue">Kitüntetett hivatal</div>
                      <div className="font-extrabold text-slate-900 truncate mt-0.5" title={officeName}>{officeName}</div>
                    </div>
                    <div className="bg-blue-50/90 border border-mo-blue/30 rounded p-1.5 sm:p-2">
                      <div className="text-[9px] uppercase font-bold text-mo-blue">Teljesítés • Kiállítás</div>
                      <div className="font-mono font-extrabold text-slate-900 mt-0.5 break-words">{daysCompleted}. nap • {issuedAt}</div>
                    </div>
                    <div className="bg-blue-50/90 border border-mo-blue/30 rounded p-1.5 sm:p-2">
                      <div className="text-[9px] uppercase font-bold text-mo-blue">Lezárt ügyiratok</div>
                      <div className="font-mono font-extrabold text-slate-900 mt-0.5 break-words">{totalServed.toLocaleString('hu-HU')} db</div>
                    </div>
                    <div className="bg-blue-50/90 border border-mo-blue/30 rounded p-1.5 sm:p-2">
                      <div className="text-[9px] uppercase font-bold text-mo-blue">Elégedettség • Tartalék</div>
                      <div className="font-mono font-extrabold text-slate-900 mt-0.5 break-words">{reputation}% • {reserveMoney.toLocaleString('hu-HU')} Ft</div>
                    </div>
                  </div>

                  <div className="bg-amber-100/80 border-2 border-amber-400 rounded p-2 sm:p-2.5 flex flex-wrap items-center justify-center gap-2 text-[11px] sm:text-xs text-center leading-snug">
                    <i className="fa-solid fa-crown text-amber-600 text-sm"></i>
                    <span className="font-black text-amber-950 uppercase tracking-wide">
                      Elnyert Főkitüntetés: Országos Mintahivatal — Az Év Kormányablaka
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-mo-blue text-white px-2.5 py-0.5 rounded font-black text-[11px]">
                      <span>{displayScore}/100 pont</span>
                      <span className="bg-amber-400 text-slate-950 px-1.5 rounded text-[10px]">{displayRank}</span>
                    </span>
                    {careerRecords?.bestCampaignScore > 0 && (
                      <span className="text-[10px] font-bold text-amber-900">
                        ({displayRankTitle} • Rekord: {careerRecords.bestCampaignScore}/100)
                      </span>
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-200 grid grid-cols-2 sm:flex sm:flex-row items-center justify-between gap-2.5 sm:gap-4 text-center text-[10px] sm:text-[11px]">
                    <div className="min-w-0 sm:min-w-[160px]">
                      <div className="font-serif italic font-bold text-xs sm:text-sm text-slate-800 border-b border-slate-400 pb-0.5 px-1 sm:px-3 truncate">
                        Dr. Pecsétes Piroska
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Országos Kormányablak Főigazgató</div>
                    </div>

                    <div className="col-span-2 order-first sm:order-none mx-auto sm:mx-0 passport-stamp w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-mo-blue ring-2 ring-amber-400/70 bg-white/95 flex flex-col items-center justify-center p-1 shrink-0 select-none">
                      <span className="text-[6.5px] sm:text-[7.5px] font-black uppercase text-mo-blue leading-tight">Kormányablak</span>
                      <span className="text-[9px] sm:text-[10px] font-black uppercase text-[#cc1635] tracking-wider my-0.5">ARANY</span>
                      <span className="text-[6.5px] sm:text-[7.5px] font-black uppercase text-amber-700 leading-tight">Mintahivatal</span>
                    </div>

                    <div className="min-w-0 sm:min-w-[160px]">
                      <div className="font-serif italic font-bold text-xs sm:text-sm text-slate-800 border-b border-slate-400 pb-0.5 px-1 sm:px-3 truncate">
                        Haga Gergely
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Kormányablak Szimulátor Alkotója</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-2.5 sm:p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2 shrink-0">
              <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onDownloadPng}
                  className="h-9 bg-white hover:bg-blue-50 text-slate-800 border border-mo-blue font-bold text-xs px-3 rounded inline-flex items-center justify-center gap-1.5 whitespace-nowrap leading-none transition-colors"
                >
                  <i className="fa-solid fa-image text-mo-blue text-xs leading-none shrink-0"></i>
                  <span>PNG letöltése</span>
                </button>
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="h-9 bg-white hover:bg-red-50 text-slate-800 border border-red-400 font-bold text-xs px-3 rounded inline-flex items-center justify-center gap-1.5 whitespace-nowrap leading-none transition-colors"
                >
                  <i className="fa-solid fa-file-pdf text-[#cc1635] text-xs leading-none shrink-0"></i>
                  <span>PDF letöltése</span>
                </button>
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 sm:ml-auto">
                {!isReplayOnly && onContinueEndless && (
                  <button
                    type="button"
                    onClick={onContinueEndless}
                    className="h-9 px-3 rounded border-2 border-mo-blue text-mo-blue hover:bg-blue-50 font-extrabold text-xs inline-flex items-center justify-center gap-1.5 whitespace-nowrap leading-none transition-colors"
                  >
                    <i className="fa-solid fa-infinity text-xs leading-none shrink-0"></i>
                    <span>Végtelen mód</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setAct('credits')}
                  className="h-9 px-4 rounded bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-wide shadow-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap leading-none transition-colors a11y-invert"
                >
                  <i className="fa-solid fa-award text-xs leading-none shrink-0"></i>
                  <span>{isReplayOnly ? 'Fejlesztői üzenet →' : 'Díj átvétele →'}</span>
                </button>
              </div>
            </div>
          </>
        )}

        {/* 3. FELVONÁS: FEJLESZTŐI KÖSZÖNŐÜZENET (HAGA GERGELY) + GITHUB + FŐMENÜ */}
        {act === 'credits' && (
          <>
            <div className="flex-1 overflow-y-auto p-3 sm:p-7 bg-gradient-to-b from-slate-50 to-blue-50/60 scrollbar-thin flex flex-col">
              <div className="bg-white border-2 border-slate-200 border-t-4 border-t-mo-blue rounded p-4 sm:p-7 shadow-md space-y-3.5 sm:space-y-5 max-w-xl mx-auto my-auto w-full text-center">
                <div className="flex flex-col items-center space-y-2">
                  <AltCoatOfArmsIcon className="w-9 h-14 sm:w-12 sm:h-20 shrink-0" />
                  <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 border border-amber-300 px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">
                    <i className="fa-solid fa-feather-pointed text-amber-600"></i>
                    <span>Üzenet az alkotótól</span>
                  </span>
                  <h4 className="text-base sm:text-2xl font-black text-slate-900 tracking-tight leading-snug">
                    Köszönöm, hogy végigjátszottad a Kormányablak Szimulátort!
                  </h4>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded p-3 sm:p-4 text-[12px] sm:text-sm text-slate-700 leading-relaxed space-y-2.5 sm:space-y-3 text-left">
                  <p>
                    Tisztelt Főigazgató Úr! Kedves Játékos!
                  </p>
                  <p>
                    Hálásan köszönöm, hogy időt szántál a játékra, és ebben a hivatalban (<strong>{officeName}</strong>) végigvitted a teljes hivatali utat — az első két ablakos naptól egészen az <strong>Országos Mintahivatal</strong> rangig. Több mint {daysCompleted} napot dolgoztál és {totalServed.toLocaleString('hu-HU')} ügyirat kezeléséről gondoskodtál.
                  </p>
                  <p>
                    Remélem, legalább annyira élvezted a torlódási hullámok, a távolsági buszok, a KEK KH szerverhibák, a hiánypótlások és a napi költségvetés zsonglőrködését, mint amennyi örömöm nekem telt ennek a szimulátornak az elkészítésében 😊.
                  </p>
                  <p>
                    Ha kíváncsi vagy a projekt forráskódjára, az újdonságokra, vagy van egy jó ötleted a folytatáshoz, szeretettel várlak a GitHub-oldalon. <b>Köszönöm még egyszer, hogy végigjátszottad a karrier módot!</b>
                  </p>
                </div>

                <div className="pt-1 flex flex-col items-center">
                  <div className="font-serif italic font-black text-base sm:text-lg text-mo-blue border-b-2 border-amber-400 px-5 pb-0.5">
                    Haga Gergely
                  </div>
                  <div className="text-[11px] font-bold text-slate-500 mt-1">
                    A Kormányablak Szimulátor alkotója
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 sm:p-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-2 shrink-0">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setAct('diploma')}
                  className="h-9 px-3 rounded border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 hover:text-mo-blue inline-flex items-center justify-center gap-1.5 whitespace-nowrap leading-none transition-colors"
                >
                  <i className="fa-solid fa-arrow-left text-[11px] leading-none shrink-0"></i>
                  <span>Oklevél</span>
                </button>
                {onOpenProfile && (
                  <button
                    type="button"
                    onClick={onOpenProfile}
                    className="h-9 px-3 rounded border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800 inline-flex items-center justify-center gap-1.5 whitespace-nowrap leading-none transition-colors"
                  >
                    <i className="fa-solid fa-landmark text-slate-600 text-xs leading-none shrink-0"></i>
                    <span>Díszterem</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:flex sm:flex-row items-stretch sm:items-center gap-2 sm:ml-auto">
                {storySessionActive && !isReplayOnly && onStoryContinueToChallenges ? (
                  <button
                    type="button"
                    data-finale-story-next="true"
                    onClick={onStoryContinueToChallenges}
                    className="h-9 px-4 rounded bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-wide shadow-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap leading-none transition-colors a11y-invert"
                  >
                    <i className="fa-solid fa-crown text-xs leading-none shrink-0"></i>
                    <span>Történet mód zárása: Főigazgatói Zárójelenet →</span>
                  </button>
                ) : (
                  <>
                    {onStartChallenges && (
                      <button
                        type="button"
                        onClick={onStartChallenges}
                        className="h-9 px-3.5 rounded bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs uppercase tracking-wide shadow-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap leading-none transition-colors a11y-invert"
                      >
                        <i className="fa-solid fa-trophy text-xs leading-none shrink-0"></i>
                        <span>Küldetések →</span>
                      </button>
                    )}
                    <a
                      href={GITHUB_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 px-3.5 rounded bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs uppercase tracking-wide shadow-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap leading-none transition-colors a11y-invert"
                    >
                      <i className="fa-brands fa-github text-sm leading-none shrink-0"></i>
                      <span>GitHub projekt</span>
                    </a>
                    <button
                      type="button"
                      onClick={onFinishToMenu}
                      className="h-9 px-4 rounded bg-mo-blue hover:bg-mo-blue-dark text-white font-black text-xs uppercase tracking-wide shadow-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap leading-none transition-colors a11y-invert"
                    >
                      <i className="fa-solid fa-house text-xs leading-none shrink-0"></i>
                      <span>Főmenü</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
});
