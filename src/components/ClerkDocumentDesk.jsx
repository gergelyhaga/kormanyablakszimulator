import { memo, useEffect, useState } from 'react';
import { AltCoatOfArmsIcon } from './BrandIcons';

const EuFlagBadge = ({ code = 'HU', compact = false }) => (
  <div
    className={`bg-[#003399] text-white flex flex-col items-center justify-center relative shrink-0 select-none ${
      compact ? 'w-9 h-6 rounded-[2px]' : 'w-12 h-8 rounded-[3px]'
    }`}
  >
    <svg viewBox="0 0 36 24" className="w-full h-full">
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const cx = 18 + Math.cos(angle) * 8.2;
        const cy = 12 + Math.sin(angle) * 8.2;
        return <circle key={i} cx={cx} cy={cy} r="1" fill="#ffcc00" />;
      })}
    </svg>
    <span
      className={`absolute inset-0 flex items-center justify-center font-black tracking-tight text-white ${
        compact ? 'text-[9px]' : 'text-[11px]'
      }`}
    >
      {code}
    </span>
  </div>
);

const DocumentPortraitSvg = ({ seed = {}, sizeClass = 'w-16 h-20 sm:w-20 sm:h-24', ghost = false }) => {
  const {
    sex = 'F',
    hairStyle = 0,
    hairTone = '#334155',
    skinTone = '#d4d4d8',
    glasses = false,
    facialHair = false,
    shirtTone = '#475569'
  } = seed || {};

  return (
    <svg
      viewBox="0 0 80 100"
      className={`${sizeClass} rounded-[2px] border border-slate-400/70 bg-gradient-to-b from-slate-200 to-slate-300 shrink-0 select-none ${
        ghost ? 'opacity-70' : ''
      }`}
      aria-hidden="true"
    >
      <rect width="80" height="100" fill={ghost ? '#e2e8f0' : '#d8dee6'} />
      {/* Vállak / öltözék */}
      <path d="M8,100 C10,76 24,69 40,69 C56,69 70,76 72,100 Z" fill={shirtTone} />
      <path d="M31,69 L40,84 L49,69 Z" fill="#f1f5f9" opacity="0.85" />
      {/* Nyak */}
      <rect x="33" y="57" width="14" height="15" rx="5" fill={skinTone} />
      {/* Női hosszú haj hátsó réteg */}
      {sex === 'F' && (
        hairStyle % 2 === 0 ? (
          <path d="M16,42 C15,16 65,16 64,42 L68,78 C60,82 54,75 54,66 L26,66 C26,75 20,82 12,78 Z" fill={hairTone} />
        ) : (
          <path d="M17,40 C16,14 64,14 63,40 L63,66 C56,68 52,62 52,56 L28,56 C28,62 24,68 17,66 Z" fill={hairTone} />
        )
      )}
      {/* Arcforma */}
      <ellipse cx="40" cy="42" rx="16.5" ry="20.5" fill={skinTone} stroke="#64748b" strokeWidth="0.8" />
      {/* Fülek */}
      <ellipse cx="23" cy="44" rx="2.3" ry="4.5" fill={skinTone} />
      <ellipse cx="57" cy="44" rx="2.3" ry="4.5" fill={skinTone} />
      {/* Haj előtér */}
      {sex === 'F' ? (
        <path d="M23,37 C23,19 57,19 57,37 C51,28 33,27 23,37 Z" fill={hairTone} />
      ) : hairStyle % 3 === 0 ? (
        <path d="M22,36 C21,16 59,16 58,36 C53,27 27,27 22,36 Z" fill={hairTone} />
      ) : hairStyle % 3 === 1 ? (
        <path d="M23,35 C22,19 58,19 57,35 C52,24 38,22 23,35 Z" fill={hairTone} />
      ) : (
        <path d="M24,33 C25,22 55,22 56,33 C51,26 29,26 24,33 Z" fill={hairTone} opacity="0.55" />
      )}
      {/* Szemöldök + szemek */}
      <path d="M30,36 Q33.5,34 36.5,36" fill="none" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M43.5,36 Q46.5,34 50,36" fill="none" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="33.5" cy="40.5" r="1.8" fill="#1e293b" />
      <circle cx="46.5" cy="40.5" r="1.8" fill="#1e293b" />
      {/* Szemüveg */}
      {glasses && (
        <g fill="none" stroke="#1e293b" strokeWidth="1.3">
          <rect x="27.5" y="36.5" width="11" height="7.5" rx="2" />
          <rect x="41.5" y="36.5" width="11" height="7.5" rx="2" />
          <line x1="38.5" y1="39.5" x2="41.5" y2="39.5" />
        </g>
      )}
      {/* Orr + száj */}
      <path d="M40,40 L38.5,47.5 L41.5,48.5" fill="none" stroke="#64748b" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34.5,53.5 Q40,56 45.5,53.5" fill="none" stroke="#475569" strokeWidth="1.4" strokeLinecap="round" />
      {/* Borosta / szakáll */}
      {sex === 'M' && facialHair && (
        <path d="M25.5,48 C27,62 53,62 54.5,48 C52,58 46,61 40,61 C34,61 28,58 25.5,48 Z" fill={hairTone} opacity="0.45" />
      )}
    </svg>
  );
};

const HungarianIdCard = ({ doc, large = false }) => (
  <div className="w-full sm:aspect-[856/540] relative overflow-hidden rounded-xl border-2 border-sky-400/80 bg-gradient-to-br from-[#d9eef8] via-[#edf7ec] to-[#f9f4df] text-slate-900 shadow-sm select-none flex flex-col justify-between">
    {/* Guilloché biztonsági hullámok */}
    <svg viewBox="0 0 400 250" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none opacity-35" aria-hidden="true">
      <path d="M-15,90 C85,35 190,155 310,75 C355,45 385,75 415,65" fill="none" stroke="#0ea5e9" strokeWidth="1.2" />
      <path d="M-15,155 C110,100 215,215 335,135 C375,110 395,125 415,120" fill="none" stroke="#10b981" strokeWidth="1" />
      <path d="M-15,205 C105,155 210,235 325,180 C365,160 390,180 415,175" fill="none" stroke="#eab308" strokeWidth="0.9" opacity="0.7" />
    </svg>

    {/* Felső nemzeti trikolór csík */}
    <div className="relative z-10 flex items-start justify-between gap-2 px-2.5 pt-1.5 pb-1 bg-gradient-to-r from-[#cfe8f6] via-[#ebf6f3] to-[#f4f1de] border-b border-sky-300/70">
      <div className="flex items-start gap-2 min-w-0 flex-1">
        <EuFlagBadge code="HU" compact={!large} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`${large ? 'text-xs sm:text-sm' : 'text-[10px] sm:text-[11px]'} font-extrabold tracking-wide text-[#0f3478]`}>
              MAGYARORSZÁG / HUNGARY
            </span>
            {/* Stilizált e-személyi aranyszínű érintkező chip */}
            <svg viewBox="0 0 28 18" className="w-5 h-3 shrink-0 rounded-[2px] border border-amber-900/50 shadow-2xs" aria-hidden="true">
              <rect width="28" height="18" fill="#d97706" rx="2" />
              <line x1="9" y1="0" x2="9" y2="18" stroke="#fef3c7" strokeWidth="0.9" />
              <line x1="19" y1="0" x2="19" y2="18" stroke="#fef3c7" strokeWidth="0.9" />
              <circle cx="14" cy="9" r="4" fill="none" stroke="#fef3c7" strokeWidth="1" />
            </svg>
          </div>
          <div className="h-[3px] w-full max-w-[210px] rounded-full my-0.5 bg-gradient-to-b from-red-600 via-white to-emerald-600 opacity-85"></div>
          <div className={`${large ? 'text-[10px] sm:text-xs' : 'text-[8.5px] sm:text-[9.5px]'} font-black tracking-tight text-[#123c84] leading-tight`}>
            SZEMÉLYAZONOSÍTÓ IGAZOLVÁNY / IDENTITY CARD
          </div>
        </div>
      </div>
      <AltCoatOfArmsIcon className={`${large ? 'w-7 h-11' : 'w-5 h-8'} inline-block shrink-0`} />
    </div>

    {/* Törzstartalom */}
    <div className={`relative z-10 flex-1 ${large ? 'p-3.5 sm:p-4 gap-3.5' : 'p-2 gap-2'} flex items-stretch`}>
      {/* Bal fotó + függőleges okmányazonosító + kis ovális szellemkép */}
      <div className="flex flex-col items-center justify-between shrink-0 relative">
        <div className="flex items-center gap-0.5">
          <DocumentPortraitSvg
            seed={doc.portraitSeed}
            sizeClass={large ? 'w-20 h-24 sm:w-24 sm:h-28' : 'w-14 h-[70px] sm:w-16 sm:h-[76px]'}
          />
          <span
            className={`${large ? 'text-[10px]' : 'text-[8px]'} font-mono font-bold text-slate-700 tracking-wider leading-none`}
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {doc.docNumber}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-1 bg-white/70 border border-slate-300/80 rounded-full px-1.5 py-0.5 shadow-2xs">
          <svg viewBox="0 0 18 22" className="w-3.5 h-4 rounded-full bg-slate-200 border border-slate-400 shrink-0" aria-hidden="true">
            <circle cx="9" cy="8" r="3.6" fill="#64748b" />
            <path d="M3,20 C4,14 14,14 15,20 Z" fill="#64748b" />
          </svg>
          <span className="font-mono text-[6.5px] text-slate-700 font-bold">{doc.expiryDisplay}</span>
        </div>
      </div>

      {/* Adatmezők */}
      <div className="min-w-0 flex-1 flex flex-col justify-between space-y-0.5 z-10">
        <div>
          <div className={`${large ? 'text-[9.5px]' : 'text-[7px]'} text-slate-600 leading-none`}>
            Családi és utónév / Family name and Given name:
          </div>
          <div className={`${large ? 'text-sm sm:text-base' : 'text-[10.5px] sm:text-xs'} font-black text-slate-900 tracking-tight uppercase leading-tight mt-0.5 break-words`}>
            {doc.holderName}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5">
          <div>
            <span className={`${large ? 'text-[9px]' : 'text-[7px]'} text-slate-600`}>Nem / Sex: </span>
            <strong className={`${large ? 'text-xs' : 'text-[9.5px]'} font-extrabold text-slate-900`}>{doc.sexLabel}</strong>
          </div>
          <div>
            <span className={`${large ? 'text-[9px]' : 'text-[7px]'} text-slate-600`}>Állampolgárság: </span>
            <strong className={`${large ? 'text-xs' : 'text-[9.5px]'} font-extrabold text-slate-900`}>HUN</strong>
          </div>
          <div className="col-span-2 flex justify-between gap-2 items-baseline">
            <span className={`${large ? 'text-[9.5px]' : 'text-[7px]'} text-slate-600`}>Születési idő / Date of birth:</span>
            <strong className={`${large ? 'text-xs' : 'text-[9.5px]'} font-mono font-extrabold text-slate-900`}>{doc.dobDisplay}</strong>
          </div>
          <div className="col-span-2 flex justify-between gap-2 items-baseline">
            <span className={`${large ? 'text-[9.5px]' : 'text-[7px]'} text-slate-600`}>Érvényességi idő / Date of expiry:</span>
            <strong className={`${large ? 'text-xs' : 'text-[9.5px]'} font-mono font-extrabold text-slate-900`}>{doc.expiryDisplay}</strong>
          </div>
          <div className="col-span-2 flex justify-between gap-2 items-baseline">
            <span className={`${large ? 'text-[9.5px]' : 'text-[7px]'} text-slate-600`}>Okmányazonosító / Doc. No.:</span>
            <strong className={`${large ? 'text-xs' : 'text-[9.5px]'} font-mono font-extrabold text-slate-900`}>{doc.docNumber}</strong>
          </div>
        </div>

        <div className="flex items-end justify-between gap-2 pt-0.5">
          <div className="min-w-0">
            <div className="flex items-baseline gap-1.5">
              <span className={`${large ? 'text-[9.5px]' : 'text-[7px]'} text-slate-600`}>CAN:</span>
              <span className={`${large ? 'text-xs' : 'text-[9.5px]'} font-mono font-bold text-slate-900`}>{doc.can}</span>
              <span className="text-[6px] font-mono text-slate-500/80 uppercase tracking-wider">SZIMULÁTOR JÁTÉKOKMÁNY</span>
            </div>
            <div className={`${large ? 'text-[9px]' : 'text-[7px]'} text-slate-600`}>Aláírás / Signature:</div>
            <div className={`${large ? 'text-sm' : 'text-[10px]'} font-serif italic text-slate-800 leading-none truncate max-w-[140px]`}>
              {doc.signatureName}
            </div>
          </div>
          {/* Stilizált Magyarország-sziluett jobb alul */}
          <svg viewBox="0 0 80 45" className={`${large ? 'w-14 h-8' : 'w-10 h-6'} shrink-0 opacity-75`} aria-hidden="true">
            <path
              d="M6,23 L14,14 L26,15 L36,9 L48,10 L62,5 L75,11 L70,22 L61,28 L49,38 L32,39 L19,35 L9,31 Z"
              fill="#0f172a"
            />
          </svg>
        </div>
      </div>
    </div>
  </div>
);

const HungarianDriverLicenseCard = ({ doc, large = false }) => (
  <div className="w-full sm:aspect-[856/540] relative overflow-hidden rounded-xl border-2 border-pink-300 bg-gradient-to-br from-[#fdf2f7] via-[#fbe4ef] to-[#f8d7e6] text-slate-900 shadow-sm select-none flex flex-col justify-between">
    {/* Rózsaszín guilloché rozetta háttér */}
    <svg viewBox="0 0 400 250" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none opacity-30" aria-hidden="true">
      <circle cx="290" cy="145" r="72" fill="none" stroke="#db2777" strokeWidth="1" />
      <circle cx="290" cy="145" r="54" fill="none" stroke="#ec4899" strokeWidth="0.9" strokeDasharray="3 3" />
      <circle cx="290" cy="145" r="36" fill="none" stroke="#be185d" strokeWidth="0.9" />
      <path d="M0,190 Q120,130 220,195 T400,160" fill="none" stroke="#f472b6" strokeWidth="1" />
    </svg>

    {/* Felső fejléc */}
    <div className="relative z-10 flex items-center justify-between gap-2 px-2.5 pt-2 pb-1">
      <EuFlagBadge code="H" compact={!large} />
      <div className="flex-1 text-center min-w-0">
        <div className={`${large ? 'text-xs sm:text-sm' : 'text-[10px] sm:text-[11px]'} font-serif font-black tracking-wider text-[#1e3a8a] leading-none`}>
          MAGYARORSZÁG
        </div>
        <div className={`${large ? 'text-sm sm:text-base' : 'text-[11px] sm:text-xs'} font-serif font-black tracking-wide text-[#1d4ed8] leading-tight`}>
          VEZETŐI ENGEDÉLY
        </div>
      </div>
      <span className="text-[6px] font-mono uppercase tracking-wider text-pink-900/60 shrink-0 hidden sm:inline">
        SZIMULÁTOR
      </span>
    </div>
    <div className="relative z-10 bg-pink-300/45 border-y border-pink-400/40 px-2 py-0.5 text-[6px] font-bold tracking-widest text-pink-900/75 uppercase truncate text-center">
      EURÓPAI UNIÓ VEZETŐI ENGEDÉLY • EURÓPAI UNIÓ VEZETŐI ENGEDÉLY
    </div>

    {/* Törzstartalom */}
    <div className={`relative z-10 flex-1 ${large ? 'p-3 sm:p-4 gap-3' : 'p-2.5 gap-2'} flex items-stretch`}>
      {/* Bal fotó + H hologram ovál */}
      <div className="flex flex-col items-center justify-between shrink-0 gap-1.5">
        <div className="relative">
          <DocumentPortraitSvg
            seed={doc.portraitSeed}
            sizeClass={large ? 'w-20 h-24 sm:w-24 sm:h-28' : 'w-14 h-[72px] sm:w-16 sm:h-20'}
          />
          <span className="absolute -bottom-1 -right-1 px-1 py-0.5 rounded bg-cyan-200/80 border border-cyan-500/80 text-[8px] font-black text-cyan-950 leading-none shadow-xs">
            H
          </span>
        </div>
        <div className={`${large ? 'w-14 h-7 text-xs' : 'w-11 h-5 text-[10px]'} rounded-full bg-gradient-to-br from-amber-600 via-yellow-500 to-amber-800 text-pink-100 font-black flex items-center justify-center border border-amber-900/40 shadow-inner tracking-wider`}>
          H
        </div>
      </div>

      {/* Számozott adatmezők */}
      <div className="min-w-0 flex-1 flex flex-col justify-between space-y-0.5 z-10">
        <div className={`${large ? 'text-xs sm:text-sm' : 'text-[10.5px] sm:text-[11px]'} font-extrabold text-slate-900 uppercase leading-tight`}>
          <span className="text-[#1d4ed8] font-black mr-1">1.</span>{doc.surname}
        </div>
        <div className={`${large ? 'text-xs sm:text-sm' : 'text-[10.5px] sm:text-[11px]'} font-extrabold text-slate-900 uppercase leading-tight`}>
          <span className="text-[#1d4ed8] font-black mr-1">2.</span>{doc.givenName}
        </div>
        <div className={`${large ? 'text-[11px]' : 'text-[9px] sm:text-[9.5px]'} font-bold text-slate-900 leading-tight`}>
          <span className="text-[#1d4ed8] font-black mr-1">3.</span>
          <span className="font-mono">{doc.dobDisplay}</span>{' '}
          <span className="uppercase">{doc.birthPlace}</span>
        </div>
        <div className={`grid grid-cols-2 gap-x-2 ${large ? 'text-[11px]' : 'text-[9px] sm:text-[9.5px]'} font-bold text-slate-900 leading-tight`}>
          <div>
            <span className="text-[#1d4ed8] font-black mr-0.5">4(a).</span>
            <span className="font-mono">{doc.issueDisplay}</span>
          </div>
          <div className="truncate">
            <span className="text-[#1d4ed8] font-black mr-0.5">4(c).</span>
            <span>{doc.authority}</span>
          </div>
          <div className="col-span-2">
            <span className="text-[#1d4ed8] font-black mr-0.5">4(b).</span>
            <span className="font-mono">{doc.expiryDisplay}</span>
          </div>
        </div>
        <div className={`${large ? 'text-xs' : 'text-[10px]'} font-mono font-extrabold text-slate-900`}>
          <span className="text-[#1d4ed8] font-sans font-black mr-1">5.</span>{doc.docNumber}
        </div>
        <div className="flex items-baseline gap-1 pt-0.5">
          <span className="text-[#1d4ed8] text-[9px] font-black">7.</span>
          <span className={`${large ? 'text-sm' : 'text-[11px]'} font-serif italic text-slate-800 truncate`}>
            {doc.signatureName}
          </span>
        </div>
        <div className="flex items-center justify-between gap-1 pt-1">
          <div className="flex items-center gap-1 flex-wrap">
            <span className="text-[#1d4ed8] text-[9px] font-black mr-0.5">9.</span>
            {(doc.categories || ['AM', 'B']).map(cat => (
              <span
                key={cat}
                className="px-1 py-0.5 border border-slate-700/70 bg-white/50 text-[8.5px] font-extrabold font-mono text-slate-900 leading-none"
              >
                {cat}
              </span>
            ))}
          </div>
          <span className="px-2 py-0.5 rounded-full bg-white/95 border border-pink-300 shadow-[0_0_6px_rgba(255,255,255,0.9)] text-[8px] font-black text-slate-800">
            HUN
          </span>
        </div>
      </div>
    </div>
  </div>
);

const HungarianPassportCard = ({ doc, large = false }) => (
  <div className="w-full sm:aspect-[125/88] relative overflow-hidden rounded-xl border-2 border-teal-500/60 bg-gradient-to-br from-[#e0eff0] via-[#efeae4] to-[#dcebe8] text-slate-900 shadow-sm select-none flex flex-col justify-between">
    {/* Pasztell biztonsági guilloché hullámok */}
    <svg viewBox="0 0 400 280" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none opacity-35" aria-hidden="true">
      <path d="M-20,65 Q120,15 240,90 T420,55" fill="none" stroke="#0d9488" strokeWidth="1.2" />
      <path d="M-20,150 Q140,85 260,175 T420,130" fill="none" stroke="#ea580c" strokeWidth="0.9" opacity="0.55" />
      <path d="M-20,210 Q110,165 250,230 T420,195" fill="none" stroke="#0284c7" strokeWidth="1" opacity="0.65" />
      <circle cx="88" cy="145" r="52" fill="none" stroke="#14b8a6" strokeWidth="0.8" strokeDasharray="2 3" />
    </svg>

    {/* Jobb felső bronz OVI biztonsági ovál */}
    <div className="absolute top-1.5 right-2.5 z-20 pointer-events-none flex items-center gap-1" aria-hidden="true">
      <span className="text-[6px] font-mono uppercase tracking-wider text-slate-500/80 hidden sm:inline">SZIMULÁTOR JÁTÉKOKMÁNY</span>
      <svg viewBox="0 0 36 22" className="w-6 h-3.5 opacity-85">
        <ellipse cx="18" cy="11" rx="16" ry="9" fill="#b45309" stroke="#fef3c7" strokeWidth="1.2" />
        <path d="M6,11 Q12,6 18,11 T30,11" fill="none" stroke="#fde68a" strokeWidth="1.3" />
      </svg>
    </div>

    {/* Felső fejléc */}
    <div className="relative z-10 px-2.5 pt-1.5 pb-1 border-b border-teal-600/30 text-center">
      <div className={`${large ? 'text-xs sm:text-sm' : 'text-[10px]'} font-serif font-black tracking-[0.28em] text-slate-700 uppercase`}>
        MAGYARORSZÁG
      </div>
    </div>

    <div className={`relative z-10 flex-1 ${large ? 'p-3 sm:p-3.5 gap-3' : 'p-2 gap-2'} flex items-start`}>
      {/* Bal oszlop: ÚTLEVÉL / PASSPORT + fotó függőleges H hologram sávval */}
      <div className="flex flex-col items-center shrink-0 gap-1">
        <div className="text-center leading-none">
          <div className={`${large ? 'text-[10px]' : 'text-[8.5px]'} font-serif font-black text-slate-800`}>ÚTLEVÉL</div>
          <div className={`${large ? 'text-[8.5px]' : 'text-[7px]'} font-serif italic text-slate-600`}>PASSPORT</div>
        </div>
        <div className="relative">
          <DocumentPortraitSvg
            seed={doc.portraitSeed}
            sizeClass={large ? 'w-20 h-24 sm:w-22 sm:h-28' : 'w-14 h-[70px] sm:w-16 sm:h-20'}
          />
          <div
            className="absolute top-0 bottom-0 right-0 w-3 bg-cyan-400/20 border-l border-cyan-600/40 flex flex-col items-center justify-center text-[7px] font-black text-teal-900/75 pointer-events-none"
            aria-hidden="true"
          >
            <span>H</span>
          </div>
        </div>
      </div>

      {/* Jobb adatok */}
      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="flex items-start justify-between gap-2 border-b border-teal-700/20 pb-0.5">
          <div className="flex gap-3">
            <div>
              <div className="text-[7px] text-slate-500">Típus / Type</div>
              <div className={`${large ? 'text-xs' : 'text-[10px]'} font-black`}>P</div>
            </div>
            <div>
              <div className="text-[7px] text-slate-500">Kód / Code</div>
              <div className={`${large ? 'text-xs' : 'text-[10px]'} font-black`}>HUN</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[7px] text-slate-500">Útlevélszám / Passport No.</div>
            <div className={`${large ? 'text-xs' : 'text-[10px]'} font-mono font-black text-slate-900`}>{doc.docNumber}</div>
          </div>
        </div>

        <div>
          <div className="text-[7px] text-slate-500 leading-none">Családi név / Surname (1)</div>
          <div className={`${large ? 'text-xs sm:text-sm' : 'text-[10px] sm:text-[11px]'} font-black uppercase leading-tight`}>{doc.surname}</div>
        </div>
        <div>
          <div className="text-[7px] text-slate-500 leading-none">Utónév(ek) / Given names (2)</div>
          <div className={`${large ? 'text-xs sm:text-sm' : 'text-[10px] sm:text-[11px]'} font-black uppercase leading-tight`}>{doc.givenName}</div>
        </div>
        <div>
          <div className="text-[7px] text-slate-500 leading-none">Születési név / Birth name (11)</div>
          <div className={`${large ? 'text-[11px]' : 'text-[9px]'} font-extrabold uppercase leading-tight truncate`}>{doc.birthName}</div>
        </div>

        <div className="grid grid-cols-2 gap-x-2 pt-0.5">
          <div>
            <div className="text-[6.5px] text-slate-500 leading-none">Állampolgárság (3)</div>
            <div className={`${large ? 'text-[10px]' : 'text-[8.5px]'} font-black`}>MAGYAR/HUNGARIAN</div>
          </div>
          <div>
            <div className="text-[6.5px] text-slate-500 leading-none">Születési idő (4)</div>
            <div className={`${large ? 'text-[10px]' : 'text-[8.5px]'} font-mono font-black`}>{doc.dobDisplay}</div>
          </div>
          <div>
            <div className="text-[6.5px] text-slate-500 leading-none">Nem / Sex (5) • Hely (6)</div>
            <div className={`${large ? 'text-[10px]' : 'text-[8.5px]'} font-bold truncate`}>{doc.sexLabel} • {doc.birthPlace}</div>
          </div>
          <div>
            <div className="text-[6.5px] text-slate-500 leading-none">Hatóság (8)</div>
            <div className={`${large ? 'text-[10px]' : 'text-[8.5px]'} font-bold`}>{doc.authority}</div>
          </div>
          <div>
            <div className="text-[6.5px] text-slate-500 leading-none">Kiállítás (7)</div>
            <div className={`${large ? 'text-[10px]' : 'text-[8.5px]'} font-mono font-bold`}>{doc.issueDisplay}</div>
          </div>
          <div>
            <div className="text-[6.5px] text-slate-500 leading-none">Érvényességi idő (9)</div>
            <div className={`${large ? 'text-[10px]' : 'text-[8.5px]'} font-mono font-black text-slate-900`}>{doc.expiryDisplay}</div>
          </div>
        </div>

        <div className="flex items-baseline justify-end gap-1.5 pt-0.5">
          <span className="text-[7px] text-slate-500">Aláírás (10):</span>
          <span className={`${large ? 'text-xs' : 'text-[9.5px]'} font-serif italic text-slate-800 truncate max-w-[145px]`}>
            {doc.signatureName}
          </span>
        </div>
      </div>
    </div>

    {/* Fehér MRZ zóna alul */}
    <div className="relative z-10 bg-white/95 border-t border-slate-300 px-2 py-1 font-mono text-[7px] sm:text-[7.5px] leading-tight tracking-tight text-slate-800 overflow-hidden">
      <div className="truncate">{doc.mrzLine1}</div>
      <div className="truncate">{doc.mrzLine2}</div>
    </div>
  </div>
);

const HungarianAddressCard = ({ card, large = false }) => (
  <div className="w-full sm:aspect-[856/540] relative overflow-hidden rounded-xl border-2 border-emerald-500/70 bg-gradient-to-br from-[#e7f5ee] via-[#f1faf6] to-[#e4f0f5] text-slate-900 shadow-sm select-none flex flex-col justify-between">
    {/* Guilloché biztonsági háttérminta */}
    <svg viewBox="0 0 400 250" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none opacity-25" aria-hidden="true">
      <path d="M0,180 C90,110 180,230 280,145 C340,95 375,130 400,115" fill="none" stroke="#10b981" strokeWidth="1.2" />
      <path d="M0,200 C110,125 200,245 310,160 C355,125 380,150 400,140" fill="none" stroke="#0d9488" strokeWidth="1" />
      <circle cx="330" cy="185" r="46" fill="none" stroke="#059669" strokeWidth="0.9" strokeDasharray="3 3" />
    </svg>

    <div className="relative z-10 px-2.5 pt-2 pb-1.5 bg-gradient-to-r from-emerald-700 to-teal-700 text-white flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <AltCoatOfArmsIcon className="w-4 h-6 inline-block shrink-0" />
        <div className="min-w-0">
          <div className={`${large ? 'text-xs' : 'text-[9.5px] sm:text-[10px]'} font-extrabold tracking-wide leading-tight truncate`}>
            MAGYARORSZÁG • LAKCÍMKÁRTYA
          </div>
          <div className="text-[7.5px] text-emerald-100 truncate">
            LAKCÍMET IGAZOLÓ HATÓSÁGI IGAZOLVÁNY
          </div>
        </div>
      </div>
      <span className="font-mono text-[8.5px] bg-white/15 px-1.5 py-0.5 rounded shrink-0">
        {card.docNo}
      </span>
    </div>

    <div className={`relative z-10 ${large ? 'p-3.5 sm:p-4 space-y-2' : 'p-2.5 space-y-1'} text-xs flex-1 flex flex-col justify-between`}>
      <div>
        <div className="text-[7.5px] uppercase font-bold text-emerald-800 leading-none">Név</div>
        <div className={`${large ? 'text-sm' : 'text-[11px] sm:text-xs'} font-black text-slate-900 uppercase leading-tight truncate`}>
          {card.holderName}
        </div>
      </div>
      <div>
        <div className="text-[7.5px] uppercase font-bold text-emerald-800 leading-none">Bejelentett lakóhely</div>
        <div className={`${large ? 'text-xs' : 'text-[10px] sm:text-[10.5px]'} font-bold text-slate-800 leading-snug`}>
          {card.address}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-2 gap-y-1 pt-1 border-t border-emerald-200/80 text-[9.5px]">
        <div>
          <div className="text-[7px] uppercase font-bold text-slate-500 leading-none">Személyi azonosító</div>
          <div className="font-mono font-extrabold text-emerald-950">{card.personalId || '—'}</div>
        </div>
        <div>
          <div className="text-[7px] uppercase font-bold text-slate-500 leading-none">Bejelentés dátuma</div>
          <div className="font-mono font-bold text-slate-800">{card.issueDate}</div>
        </div>
        <div className="col-span-2 flex items-center justify-between gap-2">
          <div className="min-w-0 truncate">
            <span className="text-[7px] uppercase font-bold text-slate-500 mr-1">Állapot:</span>
            <span className="font-bold text-slate-800">{card.statusText}</span>
          </div>
          <span className="text-[6.5px] font-mono text-emerald-800/70 tracking-wider uppercase shrink-0">
            SZIMULÁTOR JÁTÉKOKMÁNY
          </span>
        </div>
      </div>
    </div>
  </div>
);

const CasePaperCard = ({ paper, large = false }) => (
  <div className="relative overflow-hidden rounded-xl border-2 border-slate-300 bg-white text-slate-900 shadow-sm flex flex-col justify-between pl-3.5">
    {/* Bal oldali iktatólyukasztás-sáv */}
    <div className="absolute left-0 top-0 bottom-0 w-3.5 bg-slate-50 border-r border-slate-200 flex flex-col justify-evenly items-center pointer-events-none" aria-hidden="true">
      <span className="w-2 h-2 rounded-full bg-slate-200 border border-slate-300 shadow-inner"></span>
      <span className="w-2 h-2 rounded-full bg-slate-200 border border-slate-300 shadow-inner"></span>
    </div>

    <div className="px-3 pt-2.5 pb-1.5 bg-slate-50 border-b border-slate-200 flex items-start justify-between gap-2">
      <div className="min-w-0">
        <div className="text-[8px] uppercase font-extrabold text-slate-500 tracking-wider truncate">
          {paper.issuerLine}
        </div>
        <div className={`${large ? 'text-sm' : 'text-[11px] sm:text-xs'} font-black text-mo-blue leading-snug`}>
          {paper.paperTitle}
        </div>
      </div>
      <div className="shrink-0 flex flex-col items-end gap-0.5">
        <span className="font-mono text-[9.5px] font-black bg-blue-100 text-mo-blue border border-blue-300 px-1.5 py-0.5 rounded shadow-2xs">
          {paper.formCode}
        </span>
        <svg viewBox="0 0 60 12" className="w-12 h-2.5 opacity-75" aria-hidden="true">
          <path d="M1,0 h2 v12 h-2 z M5,0 h1 v12 h-1 z M8,0 h3 v12 h-3 z M13,0 h1 v12 h-1 z M16,0 h2 v12 h-2 z M20,0 h1 v12 h-1 z M23,0 h3 v12 h-3 z M28,0 h2 v12 h-2 z M32,0 h1 v12 h-1 z M35,0 h2 v12 h-2 z M39,0 h3 v12 h-3 z M44,0 h1 v12 h-1 z M47,0 h2 v12 h-2 z M51,0 h1 v12 h-1 z M54,0 h3 v12 h-3 z" fill="#334155" />
        </svg>
      </div>
    </div>

    <div className={`${large ? 'p-3.5 sm:p-4 space-y-2 text-xs' : 'p-2.5 space-y-1 text-[10.5px]'} flex-1`}>
      <div className="flex justify-between gap-2 border-b border-slate-100 pb-1">
        <span className="text-slate-500 font-semibold shrink-0">Kérelmező:</span>
        <span className="font-extrabold text-slate-900 text-right uppercase truncate">{paper.applicantName}</span>
      </div>
      {(paper.fields || []).map((f, idx) => (
        <div key={idx} className="flex justify-between gap-2 border-b border-slate-100 pb-1 last:border-b-0">
          <span className="text-slate-500 font-semibold shrink-0">{f.label}:</span>
          <span className="font-bold text-slate-800 text-right font-mono break-all">{f.value}</span>
        </div>
      ))}
    </div>

    <div className="px-3 py-1.5 bg-slate-50/90 border-t border-slate-200 flex items-center justify-between gap-2 text-[9.5px]">
      <span className="text-slate-500 font-bold shrink-0">{paper.stampRow?.label}:</span>
      <span className="font-bold text-slate-900 text-right truncate border border-dashed border-slate-300 bg-white px-1.5 py-0.5 rounded">
        {paper.stampRow?.value}
      </span>
    </div>
  </div>
);

export const ClerkDocumentDesk = memo(({ task, refDateLabel }) => {
  const [inspectedDoc, setInspectedDoc] = useState(null);

  useEffect(() => {
    setInspectedDoc(null);
  }, [task?.citizenName, task?.idDoc?.docNumber]);

  useEffect(() => {
    const docOrder = ['id', ...(task?.addressCard ? ['address'] : []), 'paper'];
    const onShortcut = (e) => {
      const k = e.detail?.key;
      if (!task || !task.idDoc || !task.casePaper) return;
      if (k === 'i') {
        setInspectedDoc(prev => {
          if (!prev) return docOrder[0];
          const idx = docOrder.indexOf(prev);
          if (idx === -1 || idx + 1 >= docOrder.length) return null;
          return docOrder[idx + 1];
        });
      } else if (inspectedDoc && (k === '1' || k === '2' || k === '3')) {
        const target = docOrder[Number(k) - 1];
        if (target) setInspectedDoc(target);
      }
    };
    window.addEventListener('kormanyablak-clerk-shortcut', onShortcut);
    return () => window.removeEventListener('kormanyablak-clerk-shortcut', onShortcut);
  }, [task, inspectedDoc]);

  useEffect(() => {
    if (!inspectedDoc) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
        setInspectedDoc(null);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [inspectedDoc]);

  if (!task || !task.idDoc || !task.casePaper) return null;

  const renderIdentityCard = (large = false) => {
    if (task.idDoc.kind === 'driver_license') {
      return <HungarianDriverLicenseCard doc={task.idDoc} large={large} />;
    }
    if (task.idDoc.kind === 'passport') {
      return <HungarianPassportCard doc={task.idDoc} large={large} />;
    }
    return <HungarianIdCard doc={task.idDoc} large={large} />;
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs font-bold text-slate-700">
        <span className="leading-snug">
          <i className="fa-solid fa-magnifying-glass text-mo-blue mr-1.5"></i>
          Ellenőrizze az adatokat, a nevet és a lejáratot — kattintson bármely iratra a nagyításhoz:
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="desktop-shortcut-hint hidden md:inline-flex items-center gap-1 text-[10px] font-bold bg-slate-100 border border-slate-300 text-slate-700 px-1.5 py-0.5 rounded">
            <span>Iratok:</span>
            <kbd className="px-1 py-0 bg-white border border-slate-300 rounded font-mono text-[9px]">I</kbd>
          </span>
          {!task.addressCard && (
            <span className="text-[10px] font-semibold bg-blue-50 border border-blue-200 text-mo-blue px-2 py-0.5 rounded">
              Ehhez az ügyhöz nem kell lakcímkártya
            </span>
          )}
          <span className="text-[10px] font-mono bg-slate-100 border border-slate-300 px-2 py-0.5 rounded text-slate-700">
            Hivatali dátum: {refDateLabel}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-start justify-center lg:justify-start gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() => setInspectedDoc('id')}
          className="w-full max-w-[355px] shrink-0 text-left group relative focus:outline-none focus:ring-2 focus:ring-mo-blue rounded-xl"
          title="Kattintson az igazolvány nagyításához"
        >
          {renderIdentityCard(false)}
          <span className="pointer-events-none absolute bottom-1.5 right-2 bg-slate-900/75 text-white text-[9px] font-bold px-1.5 py-0.5 rounded opacity-85 group-hover:opacity-100">
            <i className="fa-solid fa-magnifying-glass-plus mr-0.5"></i> Nagyítás
          </span>
        </button>

        {task.addressCard && (
          <button
            type="button"
            onClick={() => setInspectedDoc('address')}
            className="w-full max-w-[340px] shrink-0 text-left group relative focus:outline-none focus:ring-2 focus:ring-emerald-600 rounded-xl flex"
            title="Kattintson a lakcímkártya nagyításához"
          >
            <div className="w-full flex flex-col">
              <HungarianAddressCard card={task.addressCard} large={false} />
            </div>
            <span className="pointer-events-none absolute bottom-1.5 right-2 bg-slate-900/75 text-white text-[9px] font-bold px-1.5 py-0.5 rounded opacity-85 group-hover:opacity-100">
              <i className="fa-solid fa-magnifying-glass-plus mr-0.5"></i> Nagyítás
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setInspectedDoc('paper')}
          className="w-full sm:max-w-[380px] lg:flex-1 lg:min-w-[270px] lg:max-w-[420px] text-left group relative focus:outline-none focus:ring-2 focus:ring-mo-blue rounded-xl flex"
          title="Kattintson az ügyirat nagyításához"
        >
          <div className="w-full flex flex-col">
            <CasePaperCard paper={task.casePaper} large={false} />
          </div>
          <span className="pointer-events-none absolute bottom-1.5 right-2 bg-slate-900/75 text-white text-[9px] font-bold px-1.5 py-0.5 rounded opacity-85 group-hover:opacity-100">
            <i className="fa-solid fa-magnifying-glass-plus mr-0.5"></i> Nagyítás
          </span>
        </button>
      </div>

      {/* NAGYÍTOTT OKMÁNYVIZSGÁLÓ MODAL */}
      {inspectedDoc && (
        <div
          role="dialog"
          aria-modal="true"
          data-clerk-doc-modal="true"
          onClick={() => setInspectedDoc(null)}
          className="fixed inset-0 bg-slate-950/75 z-[68] flex items-center justify-center p-2.5 sm:p-6 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-panel w-full max-w-lg max-h-[92dvh] flex flex-col bg-white rounded border-2 border-mo-blue shadow-2xl overflow-hidden"
          >
            <div className="bg-mo-blue text-white px-3.5 sm:px-4 py-2.5 flex items-center justify-between gap-2 text-xs shrink-0">
              <span className="font-extrabold uppercase tracking-wide flex items-center gap-1.5 min-w-0 truncate">
                <i className="fa-solid fa-id-card shrink-0"></i>
                <span className="truncate">
                  {inspectedDoc === 'id'
                    ? `${task.idDoc.kindLabel} — Nagyított nézet`
                    : inspectedDoc === 'address'
                    ? 'Lakcímkártya — Nagyított nézet'
                    : `${task.casePaper.paperTitle} — Nagyított nézet`}
                </span>
              </span>
              <span className="font-mono text-[10.5px] sm:text-[11px] text-blue-100 shrink-0">Ma: {refDateLabel}</span>
            </div>
            <div className="p-3 sm:p-4 bg-mo-bg flex-1 overflow-y-auto scrollbar-thin">
              <div className="w-full max-w-[460px] mx-auto">
                {inspectedDoc === 'id' && renderIdentityCard(true)}
                {inspectedDoc === 'address' && task.addressCard && <HungarianAddressCard card={task.addressCard} large={true} />}
                {inspectedDoc === 'paper' && <CasePaperCard paper={task.casePaper} large={true} />}
              </div>
            </div>
            <div className="px-3.5 sm:px-4 py-2.5 bg-white border-t border-slate-200 flex justify-end shrink-0">
              <button
                type="button"
                onClick={() => setInspectedDoc(null)}
                className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold text-xs px-4 py-2 sm:py-1.5 rounded"
              >
                Bezárás (Esc)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
