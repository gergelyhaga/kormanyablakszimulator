import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AltCoatOfArmsIcon } from './BrandIcons';
import { evaluateLoadingProgress, EXIT_LOADING_STATUS_MESSAGES, LOADING_STATUS_MESSAGES } from '../data/loadingPosters';

function NewEraBlueBillboardPoster({ poster }) {
  return (
    <div
      className="absolute inset-0 w-full h-full overflow-hidden select-none text-white flex flex-col justify-between"
      style={{
        background: 'linear-gradient(135deg, #0038d4 0%, #0023ad 62%, #00188f 100%)'
      }}
    >
      {/* Digitális kijelző finom tükröződés */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 28% 18%, rgba(120,175,255,0.22) 0%, transparent 56%), linear-gradient(180deg, rgba(255,255,255,0.06) 0%, transparent 38%, rgba(0,10,55,0.26) 100%)'
        }}
        aria-hidden="true"
      />

      {/* Bal oldali ferde trikolór sáv */}
      <div
        className="absolute top-0 bottom-0 left-[2.8%] w-[3.2%] flex flex-col pointer-events-none z-10 shadow-md"
        style={{ transform: 'skewX(-8deg)', transformOrigin: 'bottom left' }}
        aria-hidden="true"
      >
        <div className="flex-1 bg-[#e11d2e]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#16a34a]" />
      </div>

      {/* Fő szövegblokk */}
      <div className="relative z-10 flex-1 flex flex-col justify-center pl-[11.5%] pr-[6%] pt-[5%] pb-[2%] min-h-0">
        <div
          className="font-black italic uppercase tracking-tight leading-[0.98] text-[#eaff96] text-[clamp(22px,5.6vw,58px)]"
          style={{ textShadow: '0 2px 10px rgba(0,15,75,0.45)' }}
        >
          {poster.headlineTop}
        </div>
        <div
          className="mt-[2.8%] font-extrabold italic uppercase tracking-[0.015em] leading-[1.08] text-white text-[clamp(11px,2.5vw,25px)]"
          style={{ textShadow: '0 2px 6px rgba(0,12,60,0.4)' }}
        >
          {poster.headlineMid}
        </div>
        <div
          className="font-extrabold italic uppercase tracking-[0.015em] leading-[1.08] text-white text-[clamp(11px,2.5vw,25px)]"
          style={{ textShadow: '0 2px 6px rgba(0,12,60,0.4)' }}
        >
          {poster.headlineBottom}
        </div>
      </div>

      {/* Alsó sor: fehér címervonal + részletek URL */}
      <div className="relative z-10 shrink-0 pl-[11.5%] pr-[6%] pb-[5%] pt-[2%] flex items-center justify-between gap-3">
        <div className="flex items-center gap-[clamp(6px,1.2vw,12px)] min-w-0">
          <AltCoatOfArmsIcon
            outlineOnly
            outlineColor="#ffffff"
            className="h-[clamp(24px,4.8vw,46px)] w-auto shrink-0"
          />
          <div className="min-w-0 leading-[1.08] font-extrabold uppercase tracking-[0.04em] text-white text-[clamp(6.8px,1.28vw,12px)]">
            <div className="truncate">{poster.crestLine1}</div>
            <div className="truncate">{poster.crestLine2}</div>
          </div>
        </div>
        <div className="font-extrabold uppercase tracking-[0.03em] text-[#fef08a] text-[clamp(6.8px,1.35vw,13px)] whitespace-nowrap shrink-0">
          {poster.detailsText}
        </div>
      </div>
    </div>
  );
}

function BlueBillboardPoster({ poster }) {
  if (poster.variant === 'new_era_blue') {
    return <NewEraBlueBillboardPoster poster={poster} />;
  }
  return (
    <div className="absolute inset-0 w-full h-full flex flex-col justify-between overflow-hidden select-none bg-[#0057b8] text-white">
      {/* Plakátragasztás finom csíkjai és külső fényes árnyékolás */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 50% 25%, rgba(255,255,255,0.14) 0%, rgba(0,40,100,0.28) 100%), repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 25%)'
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 flex-1 flex items-center justify-center px-[5%] pt-[4%] pb-[2%] min-h-0">
        {poster.variant === 'command' && (
          <div className="w-full text-center flex flex-col items-center justify-center gap-[0.45em]">
            <div className="px-[3.5%] py-[1%] bg-[#003d87] border border-white/25 text-white font-black uppercase tracking-[0.04em] leading-tight text-[clamp(10px,2.25vw,21px)] shadow-sm">
              {poster.headlineTop}
            </div>
            <div className="font-black uppercase tracking-tight leading-[1.06] text-[clamp(15px,3.6vw,34px)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
              {poster.headlineBottom}
            </div>
            <div className="mt-[1.5%] flex items-center gap-2 text-[clamp(8px,1.35vw,12px)] font-bold uppercase tracking-[0.14em] text-[#ffd43b]">
              <span className="h-[2px] w-6 bg-[#ffd43b]" aria-hidden="true" />
              <span>Húzzon sorszámot időben</span>
              <span className="h-[2px] w-6 bg-[#ffd43b]" aria-hidden="true" />
            </div>
          </div>
        )}

        {poster.variant === 'stop' && (
          <div className="w-full h-full flex items-center justify-between gap-[4%] px-[2%]">
            <div className="shrink-0 w-[30%] aspect-square flex items-center justify-center">
              <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]" aria-hidden="true">
                <polygon
                  points="36,4 84,4 116,36 116,84 84,116 36,116 4,84 4,36"
                  fill="#d62828"
                  stroke="#ffffff"
                  strokeWidth="6"
                />
                {/* Egyszerűsített megállító kéz */}
                <path
                  d="M44 86 V48 C44 43 51 43 51 48 V60 V36 C51 31 58 31 58 36 V58 V33 C58 28 65 28 65 33 V58 V38 C65 33 72 33 72 38 V66 L78 58 C82 53 88 57 84 63 L73 84 C70 89 65 92 58 92 H52 C47 92 44 89 44 86 Z"
                  fill="#ffffff"
                />
              </svg>
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div className="inline-block bg-[#d62828] text-white font-black uppercase tracking-[0.12em] px-2 py-0.5 text-[clamp(8px,1.5vw,13px)] mb-[1.5%]">
                ÁLLJ!
              </div>
              <div className="font-black uppercase leading-[1.03] tracking-tight text-[clamp(14px,3.6vw,34px)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
                {poster.headlineTop}
              </div>
              <div className="font-black uppercase leading-[1.03] tracking-tight text-[clamp(15px,3.85vw,36px)] text-[#ffe066] drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
                {poster.headlineBottom}
              </div>
            </div>
          </div>
        )}

        {poster.variant === 'angry' && (
          <div className="w-full h-full flex items-center justify-between gap-[3.5%] px-[1%]">
            <div className="shrink-0 w-[26%] aspect-square flex items-center justify-center">
              <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]" aria-hidden="true">
                <defs>
                  <linearGradient id="angryGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e53935" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                </defs>
                <circle cx="60" cy="60" r="52" fill="url(#angryGrad)" stroke="#7c2d12" strokeWidth="4" />
                <path d="M30 40 L52 50 M90 40 L68 50" stroke="#1e1b18" strokeWidth="6" strokeLinecap="round" />
                <circle cx="43" cy="54" r="6" fill="#1e1b18" />
                <circle cx="77" cy="54" r="6" fill="#1e1b18" />
                <rect x="24" y="68" width="72" height="24" rx="4" fill="#111827" stroke="#ffffff" strokeWidth="2.5" />
                <text x="60" y="85" textAnchor="middle" fill="#fef08a" fontSize="16" fontWeight="900" fontFamily="monospace">
                  @?%#!
                </text>
              </svg>
            </div>
            <div className="flex-1 min-w-0 text-center flex flex-col items-center justify-center">
              <div className="font-black uppercase leading-[1.02] tracking-tight text-[clamp(15px,3.8vw,36px)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
                {poster.headlineTop}
              </div>
              <div className="font-black uppercase leading-[1.04] tracking-tight text-[clamp(15px,3.8vw,36px)] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
                {poster.headlineBottom}
              </div>
              <div className="mt-[2.5%] bg-[#ffe066] text-[#003170] font-black uppercase tracking-tight px-3 py-1 border-2 border-white text-[clamp(8px,1.5vw,14px)] shadow">
                {poster.callout}
              </div>
            </div>
          </div>
        )}

        {poster.variant === 'percent' && (
          <div className="w-full h-full flex items-center justify-between gap-[4%] px-[2%]">
            <div className="flex-1 min-w-0 flex flex-col items-start justify-center">
              <div className="font-black leading-none text-[#ffe066] tracking-tighter text-[clamp(36px,9vw,84px)] drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]">
                {poster.percentText}
              </div>
              <div className="font-black uppercase leading-[1.05] tracking-tight text-[clamp(12px,2.9vw,28px)] mt-1">
                {poster.headlineTop}
              </div>
              <div className="font-black uppercase leading-[1.05] tracking-tight text-[clamp(12px,2.9vw,28px)]">
                {poster.headlineBottom}
              </div>
            </div>
            <div className="shrink-0 w-[34%] flex flex-col items-center justify-center gap-4 sm:gap-5">
              <div
                className="w-full border-[3px] border-[#ef4444] bg-white text-[#b91c1c] font-black uppercase text-center py-[6%] px-1 tracking-tight text-[clamp(8px,1.6vw,15px)] shadow-lg"
                style={{ transform: 'rotate(-8deg)' }}
              >
                {poster.stampText}
              </div>
              <div className="bg-[#003d87] border border-white/30 px-2.5 py-1 text-center font-extrabold uppercase tracking-wide text-[clamp(7px,1.35vw,12px)] text-white">
                {poster.subTag}
              </div>
            </div>
          </div>
        )}

        {poster.variant === 'message' && (
          <div className="w-full flex flex-col items-center justify-center text-center gap-2 sm:gap-3 px-[3%]">
            <div className="font-black uppercase leading-[1.12] tracking-tight text-[clamp(14px,3.35vw,31px)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
              {poster.headlineTop}
            </div>
            <div className="w-full bg-white text-[#004494] font-black uppercase tracking-tight leading-[1.12] px-3 py-[1.8%] text-[clamp(13px,3.15vw,29px)] shadow-md">
              {poster.headlineBottom}
            </div>
            <div className="mt-0.5 text-[clamp(8px,1.45vw,13px)] font-bold uppercase tracking-[0.06em] text-[#e0f2fe]">
              {poster.stripText}
            </div>
          </div>
        )}
      </div>

      {/* Alsó kék plakát sáv */}
      <div className="relative z-10 shrink-0 h-[15%] min-h-[26px] bg-white border-t-[3px] border-[#d62828] px-[4%] flex items-center justify-between text-[#003d87]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-[60%] min-h-[14px] w-1.5 bg-[#0057b8] shrink-0" aria-hidden="true" />
          <div className="min-w-0 leading-none">
            <div className="font-black uppercase tracking-tight text-[clamp(8px,1.5vw,13px)] truncate">
              {poster.footerBrand}
            </div>
            <div className="font-semibold text-[clamp(7px,1.05vw,10px)] text-slate-600 truncate mt-0.5">
              {poster.footerSub}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
          <span className="w-2.5 sm:w-4 h-2 bg-[#cd2a3e]" />
          <span className="w-2.5 sm:w-4 h-2 bg-white border border-slate-300" />
          <span className="w-2.5 sm:w-4 h-2 bg-[#436f4d]" />
        </div>
      </div>
    </div>
  );
}

function VarkapuBillboardPoster({ poster }) {
  return (
    <div className="absolute inset-0 w-full h-full bg-[#f8fafc] text-slate-900 flex flex-col justify-between overflow-hidden select-none">
      {/* Nemzeti színű sarokkeretek */}
      <div className="pointer-events-none absolute top-[5%] left-[3.5%] w-[11%] h-[3.5%] bg-[#cd2a3e]" aria-hidden="true" />
      <div className="pointer-events-none absolute top-[5%] left-[3.5%] w-[2%] h-[20%] bg-[#cd2a3e]" aria-hidden="true" />
      <div className="pointer-events-none absolute top-[5%] right-[3.5%] w-[11%] h-[3.5%] bg-[#436f4d]" aria-hidden="true" />
      <div className="pointer-events-none absolute top-[5%] right-[3.5%] w-[2%] h-[20%] bg-[#436f4d]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-[15%] left-[3.5%] w-[11%] h-[3.5%] bg-[#cd2a3e]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-[15%] left-[3.5%] w-[2%] h-[20%] bg-[#cd2a3e]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-[15%] right-[3.5%] w-[11%] h-[3.5%] bg-[#436f4d]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-[15%] right-[3.5%] w-[2%] h-[20%] bg-[#436f4d]" aria-hidden="true" />

      <div className="relative z-10 flex-1 flex items-center justify-center gap-[5%] px-[10%] pt-[4%] min-h-0">
        <div className="shrink-0 w-[22%] h-[78%] flex items-center justify-center">
          <AltCoatOfArmsIcon className="h-full w-auto drop-shadow" />
        </div>
        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <div className="font-black uppercase tracking-[0.04em] leading-none text-[#1e293b] text-[clamp(22px,6.2vw,58px)]">
            {poster.title}
          </div>
          <div className="my-[3%] h-[3px] w-full flex" aria-hidden="true">
            <span className="flex-1 bg-[#cd2a3e]" />
            <span className="flex-1 bg-slate-200" />
            <span className="flex-1 bg-[#436f4d]" />
          </div>
          <div className="font-extrabold uppercase tracking-[0.08em] leading-snug text-[#334155] text-[clamp(9px,2vw,18px)]">
            {poster.subtitle}
          </div>
        </div>
      </div>

      <div className="relative z-10 shrink-0 h-[12%] min-h-[22px] bg-[#1f2937] text-slate-200 px-[4%] flex items-center justify-between text-[clamp(7px,1.15vw,11px)] font-bold uppercase tracking-[0.12em]">
        <span>{poster.footerLeft}</span>
        <span>{poster.footerRight}</span>
      </div>
    </div>
  );
}

function NewsMemePoster({ poster }) {
  return (
    <div className="absolute inset-0 w-full h-full bg-white text-slate-900 flex flex-col overflow-hidden select-none">
      {/* Hírportál fejléc */}
      <div className="shrink-0 bg-[#1e293b] text-white px-[4%] py-[1.8%] border-b-[3px] border-[#c81e1e] flex items-center justify-between">
        <span className="font-black tracking-[0.16em] uppercase text-[clamp(8px,1.45vw,13px)] font-serif">
          {poster.outlet}
        </span>
        <span className="bg-[#c81e1e] text-white font-bold uppercase tracking-wider px-2 py-0.5 text-[clamp(6px,1.05vw,10px)]">
          {poster.kicker}
        </span>
      </div>
      {/* Fő tartalom: bal oldalt cikk-szöveg, jobb oldalt 16:9-ből vágott illusztráció */}
      <div className="flex-1 min-h-0 flex">
        <div className="w-[46%] h-full px-[4%] py-[4%] flex flex-col justify-center bg-[#f8fafc] border-r border-slate-200">
          <h3 className="font-black text-slate-900 leading-[1.14] tracking-tight text-[clamp(10px,2.1vw,19px)]">
            {poster.headline}
          </h3>
          <div className="w-10 h-[3px] bg-[#c81e1e] my-[6%]" aria-hidden="true" />
          <p className="text-slate-600 leading-snug text-[clamp(7px,1.15vw,11px)]">
            {poster.subline}
          </p>
        </div>
        <div className="w-[54%] h-full relative bg-slate-900 overflow-hidden">
          <img
            src={poster.image}
            alt={poster.imageAlt}
            className="w-full h-full object-cover object-center pointer-events-none"
            draggable="false"
          />
        </div>
      </div>
    </div>
  );
}

function CaptionMemePoster({ poster }) {
  const outlineStyle = {
    textShadow:
      '-2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000, 0 3px 6px rgba(0,0,0,0.85)'
  };
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none bg-slate-900">
      <img
        src={poster.image}
        alt={poster.imageAlt}
        className="w-full h-full object-cover object-center pointer-events-none"
        draggable="false"
      />
      <div className="absolute top-[3.5%] right-[3%] bg-[#0f172a] border border-white/60 text-[#facc15] font-mono font-bold tracking-[0.14em] px-2 py-0.5 text-[clamp(7px,1.25vw,11px)] shadow">
        {poster.badgeText}
      </div>
      <div
        className="absolute inset-x-0 top-[4%] px-[4%] text-center font-black uppercase tracking-tight leading-none text-white text-[clamp(14px,3.2vw,30px)]"
        style={outlineStyle}
      >
        {poster.topText}
      </div>
      <div
        className="absolute inset-x-0 bottom-[5%] px-[4%] text-center font-black uppercase tracking-tight leading-none text-white text-[clamp(14px,3.2vw,30px)]"
        style={outlineStyle}
      >
        {poster.bottomText}
      </div>
    </div>
  );
}

function MunkaugyekPoster({ poster }) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none bg-slate-900">
      <img
        src={poster.image}
        alt={poster.imageAlt}
        className="w-full h-full object-cover object-center pointer-events-none"
        draggable="false"
      />
      {/* Csak cím és sorozatfelirat — semmilyen csatorna-, időpont- vagy korhatár-jelölés nincs */}
      <div
        className="absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-[5%] px-[5%] flex flex-col items-center text-center pointer-events-none">
        <div
          className="font-black uppercase tracking-[0.06em] leading-none text-white text-[clamp(20px,5.2vw,48px)]"
          style={{ textShadow: '0 3px 10px rgba(0,0,0,0.85)' }}
        >
          {poster.title}
        </div>
        {poster.subtitle && (
          <div className="mt-[1.2%] bg-[#c81e1e] text-white font-black uppercase tracking-[0.2em] px-2.5 py-0.5 text-[clamp(7px,1.25vw,12px)] shadow">
            {poster.subtitle}
          </div>
        )}
      </div>
    </div>
  );
}

function MunkaugyekOfficePoster({ poster }) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none bg-slate-900">
      <img
        src={poster.image}
        alt={poster.imageAlt}
        className="w-full h-full object-cover object-center pointer-events-none"
        draggable="false"
      />
      <div
        className="absolute top-[3.5%] left-[3%] bg-[#0f172a]/90 border-l-[3px] border-[#c81e1e] text-white font-black uppercase tracking-[0.12em] px-2.5 py-1 text-[clamp(8px,1.5vw,13px)] shadow"
      >
        {poster.title}
      </div>
    </div>
  );
}

function Comic2PanelPoster({ poster }) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none bg-white text-slate-900">
      <img
        src={poster.image}
        alt={poster.imageAlt}
        className="w-full h-full object-cover object-center pointer-events-none"
        draggable="false"
      />
      {/* Bal panel buborékok — a felső 42% tiszta fehér sávban */}
      <div className="absolute top-[3.5%] left-[2.5%] w-[45%] flex flex-col gap-[8px] sm:gap-[10px]">
        <div className="relative bg-white border-[2px] border-slate-900 rounded-[10px] px-[4%] py-[2.5%] shadow-[2px_2px_0_rgba(15,23,42,0.18)] text-[clamp(6.8px,1.25vw,11.5px)] font-bold leading-[1.2] text-slate-900">
          <span className="relative z-10">{poster.panel1Left}</span>
          <span
            className="absolute -bottom-[5px] sm:-bottom-[7px] left-[22%] w-2 h-2 sm:w-3 sm:h-3 bg-white border-r-[2px] border-b-[2px] border-slate-900 z-0"
            style={{ transform: 'rotate(45deg)' }}
            aria-hidden="true"
          />
        </div>
        <div className="relative z-10 self-end mr-[6%] bg-white border-[2px] border-slate-900 rounded-[10px] px-[4%] py-[2.2%] sm:py-[1.8%] shadow-[2px_2px_0_rgba(15,23,42,0.18)] text-[clamp(6.8px,1.25vw,11.5px)] font-extrabold leading-[1.15] text-slate-900">
          <span className="relative z-10">{poster.panel1Right}</span>
          <span
            className="absolute -bottom-[5px] sm:-bottom-[7px] right-[26%] w-2 h-2 sm:w-3 sm:h-3 bg-white border-r-[2px] border-b-[2px] border-slate-900 z-0"
            style={{ transform: 'rotate(45deg)' }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Jobb panel buborék — a felső 42% tiszta fehér sávban */}
      <div className="absolute top-[3.5%] left-[52.5%] w-[45%]">
        <div className="relative bg-white border-[2px] border-slate-900 rounded-[10px] px-[4%] py-[2.8%] shadow-[2px_2px_0_rgba(15,23,42,0.18)] text-[clamp(6.5px,1.18vw,11px)] font-bold leading-[1.22] text-slate-900">
          <span className="relative z-10">{poster.panel2Main}</span>
          <span
            className="absolute -bottom-[5px] sm:-bottom-[7px] left-[28%] w-2 h-2 sm:w-3 sm:h-3 bg-white border-r-[2px] border-b-[2px] border-slate-900 z-0"
            style={{ transform: 'rotate(45deg)' }}
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}

function ArtFullPoster({ poster }) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none bg-[#f5f0e6]">
      <img
        src={poster.image}
        alt={poster.imageAlt}
        className="w-full h-full object-cover object-center pointer-events-none"
        draggable="false"
      />
      {poster.captionTag && (
        <div className="absolute bottom-[3.5%] right-[3%] bg-[#1e293b]/90 border border-[#cbd5e1]/50 text-[#f8fafc] font-bold uppercase tracking-[0.14em] px-2.5 py-0.5 text-[clamp(7px,1.2vw,10.5px)] shadow">
          {poster.captionTag}
        </div>
      )}
    </div>
  );
}

function renderPosterContent(poster) {
  switch (poster.type) {
    case 'blue_billboard':
      return <BlueBillboardPoster poster={poster} />;
    case 'varkapu_billboard':
      return <VarkapuBillboardPoster poster={poster} />;
    case 'news_meme':
      return <NewsMemePoster poster={poster} />;
    case 'caption_meme':
      return <CaptionMemePoster poster={poster} />;
    case 'munkaugyek_poster':
      return <MunkaugyekPoster poster={poster} />;
    case 'munkaugyek_office':
      return <MunkaugyekOfficePoster poster={poster} />;
    case 'comic_2panel':
      return <Comic2PanelPoster poster={poster} />;
    case 'art_full':
    default:
      return <ArtFullPoster poster={poster} />;
  }
}

const MINIGAME_TARGET_SCORE = 6;
const MINIGAME_MAX_MISTAKES = 3;
const MINIGAME_DURATION_SEC = 20;
const MINIGAME_SLOTS = 9;

function getMinigameTheme(poster) {
  if (poster?.type === 'blue_billboard') {
    return {
      title: 'Plakát-átvilágítási Osztály',
      flavor: 'Pecsételd le a 6 valódi aktát, de kerüld el a kamu kék plakátokat!',
      validLabel: 'Valódi akta',
      validIcon: 'fa-file-circle-check',
      trapLabel: 'Kamu plakát',
      trapIcon: 'fa-rectangle-xmark',
      accentClass: 'border-t-mo-blue'
    };
  }
  if (poster?.type === 'munkaugyek_poster' || poster?.type === 'munkaugyek_office') {
    return {
      title: 'Munkaügyi Belső Ellenőrzés',
      flavor: 'Hitelesítsd a 6 aláírt határozatot, de ne kattints a kávészüneti kifogásokra!',
      validLabel: 'Aláírt határozat',
      validIcon: 'fa-stamp',
      trapLabel: 'Kifogás',
      trapIcon: 'fa-mug-hot',
      accentClass: 'border-t-[#c81e1e]'
    };
  }
  if (poster?.id === 'meme_sloth_counter') {
    return {
      title: 'Villámgyors Pecsétpróba',
      flavor: 'Pecsételj le 6 sürgős okmányt, mielőtt az alvó lajhárok lelassítanak!',
      validLabel: 'Sürgős okmány',
      validIcon: 'fa-bolt',
      trapLabel: 'Alvó lajhár',
      trapIcon: 'fa-bed',
      accentClass: 'border-t-emerald-700'
    };
  }
  if (poster?.id === 'meme_eu_flag') {
    return {
      title: 'EU-szabvány Hitelesítő',
      flavor: 'Iktasd a 6 égésgátló jegyzőkönyvet, de kerüld az öngyújtós ügyfeleket!',
      validLabel: 'Jegyzőkönyv',
      validIcon: 'fa-shield-halved',
      trapLabel: 'Öngyújtó',
      trapIcon: 'fa-fire',
      accentClass: 'border-t-[#003399]'
    };
  }
  return {
    title: 'Titkos Iktatói Gyorsteszt',
    flavor: 'Hitelesítsd a 6 valódi űrlapot, de kerüld a papírelakadást!',
    validLabel: 'Hiteles űrlap',
    validIcon: 'fa-file-signature',
    trapLabel: 'Papírelakadás',
    trapIcon: 'fa-triangle-exclamation',
    accentClass: 'border-t-amber-600'
  };
}

export function ModeLoadingScreen({
  session,
  onComplete,
  loadingSecretUnlocked = false,
  loadingScreensDisabled = false,
  onUnlockLoadingSecret,
  onToggleLoadingScreensDisabled,
  onPlayMinigameSfx
}) {
  const [progressPct, setProgressPct] = useState(0);
  const [isHoldingPoster, setIsHoldingPoster] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [secretPhase, setSecretPhase] = useState('none'); // 'none' | 'minigame' | 'revealed'

  // Minigame state
  const [mgSlots, setMgSlots] = useState(() => Array(MINIGAME_SLOTS).fill(null));
  const [mgScore, setMgScore] = useState(0);
  const [mgMistakes, setMgMistakes] = useState(0);
  const [mgTimeLeft, setMgTimeLeft] = useState(MINIGAME_DURATION_SEC);
  const [mgLostReason, setMgLostReason] = useState(null); // null | 'time' | 'mistakes'
  const [mgRoundId, setMgRoundId] = useState(0);

  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const effectiveStartMsRef = useRef(0);
  const pauseStartedAtRef = useRef(null);
  const maxSeenRef = useRef(0);
  const isPaused = isHoldingPoster || secretPhase !== 'none';
  const pausedRef = useRef(false);
  pausedRef.current = isPaused;

  useEffect(() => {
    const now = performance.now();
    if (isPaused) {
      if (pauseStartedAtRef.current === null) {
        pauseStartedAtRef.current = now;
      }
    } else if (pauseStartedAtRef.current !== null) {
      effectiveStartMsRef.current += (now - pauseStartedAtRef.current);
      pauseStartedAtRef.current = null;
    }
  }, [isPaused]);

  const holdRafRef = useRef(null);
  const holdStartMsRef = useRef(0);
  const holdingRef = useRef(false);
  const secretUnlockedRef = useRef(loadingSecretUnlocked);
  secretUnlockedRef.current = loadingSecretUnlocked;
  const onUnlockSecretRef = useRef(onUnlockLoadingSecret);
  onUnlockSecretRef.current = onUnlockLoadingSecret;
  const onPlaySfxRef = useRef(onPlayMinigameSfx);
  onPlaySfxRef.current = onPlayMinigameSfx;

  const statusSequence = useMemo(() => {
    const source = session?.isExit ? EXIT_LOADING_STATUS_MESSAGES : LOADING_STATUS_MESSAGES;
    const shuffled = [...source];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 6);
  }, [session?.id, session?.isExit]);

  const minigameTheme = useMemo(() => getMinigameTheme(session?.poster), [session?.poster]);

  const cancelHold = useCallback(() => {
    holdingRef.current = false;
    setIsHoldingPoster(false);
    setHoldProgress(0);
    if (holdRafRef.current !== null) {
      cancelAnimationFrame(holdRafRef.current);
      holdRafRef.current = null;
    }
  }, []);

  const startMinigameRound = useCallback(() => {
    setMgSlots(Array(MINIGAME_SLOTS).fill(null));
    setMgScore(0);
    setMgMistakes(0);
    setMgTimeLeft(MINIGAME_DURATION_SEC);
    setMgLostReason(null);
    setMgRoundId((prev) => prev + 1);
    setSecretPhase('minigame');
  }, []);

  // Reset state whenever a new loading session begins
  useEffect(() => {
    if (!session) return;
    cancelHold();
    completedRef.current = false;
    effectiveStartMsRef.current = performance.now();
    pauseStartedAtRef.current = null;
    maxSeenRef.current = 0;
    setProgressPct(0);
    setSecretPhase('none');
    setMgLostReason(null);

    const durationMs = Math.max(8000, Math.min(15000, Number(session.durationMs) || 10000));
    const profile = session.pacingProfile || 'steady';
    let rafId = null;
    let finishTimer = null;

    const tick = (now) => {
      const elapsed = Math.max(
        0,
        pauseStartedAtRef.current !== null
          ? (pauseStartedAtRef.current - effectiveStartMsRef.current)
          : (now - effectiveStartMsRef.current)
      );

      const t = Math.min(1, elapsed / durationMs);
      const rawProgress = evaluateLoadingProgress(t, profile);
      const pct = Math.min(100, Math.max(maxSeenRef.current, Math.floor(rawProgress * 100)));
      if (pct !== maxSeenRef.current) {
        maxSeenRef.current = pct;
        setProgressPct(pct);
      }

      if (t >= 1 && !pausedRef.current) {
        if (!completedRef.current) {
          completedRef.current = true;
          setProgressPct(100);
          finishTimer = setTimeout(() => {
            onCompleteRef.current?.();
          }, 220);
        }
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelHold();
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (finishTimer !== null) clearTimeout(finishTimer);
    };
  }, [session, cancelHold]);

  // Minigame spawn & countdown loop
  useEffect(() => {
    if (secretPhase !== 'minigame' || mgLostReason) return;

    const spawnBatch = () => {
      const now = Date.now();
      setMgSlots((prev) => {
        const next = prev.map((item) => (item && item.expiresAt <= now ? null : item));
        const emptyIndices = [];
        for (let i = 0; i < next.length; i++) {
          if (!next[i]) emptyIndices.push(i);
        }
        if (emptyIndices.length === 0) return next;
        const activeCount = next.filter((it) => it && !it.hit).length;
        const toSpawn = activeCount < 2 && emptyIndices.length >= 2 ? 2 : 1;
        for (let k = 0; k < toSpawn && emptyIndices.length > 0; k++) {
          const pickIdx = Math.floor(Math.random() * emptyIndices.length);
          const slotIdx = emptyIndices.splice(pickIdx, 1)[0];
          const isValid = Math.random() < 0.7;
          next[slotIdx] = {
            id: `${now}_${slotIdx}_${Math.random().toString(36).slice(2, 6)}`,
            kind: isValid ? 'valid' : 'trap',
            expiresAt: now + 2200,
            hit: null
          };
        }
        return next;
      });
    };

    spawnBatch();
    const spawnTimer = setInterval(spawnBatch, 850);
    const clockTimer = setInterval(() => {
      setMgTimeLeft((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          setMgLostReason('time');
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => {
      clearInterval(spawnTimer);
      clearInterval(clockTimer);
    };
  }, [secretPhase, mgLostReason, mgRoundId]);

  const handlePosterPointerDown = (e) => {
    if (secretPhase !== 'none') return;
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    cancelHold();
    holdingRef.current = true;
    setIsHoldingPoster(true);
    holdStartMsRef.current = performance.now();
    const holdThreshold =
      typeof window !== 'undefined' && Number(window.__LOADING_HOLD_MS__) > 0
        ? Number(window.__LOADING_HOLD_MS__)
        : 1200;

    const step = (now) => {
      if (!holdingRef.current) return;
      const elapsed = now - holdStartMsRef.current;
      const pct = Math.min(100, (elapsed / holdThreshold) * 100);
      setHoldProgress(pct);
      if (elapsed >= holdThreshold) {
        cancelHold();
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
          try { navigator.vibrate(25); } catch (_) {}
        }
        onPlaySfxRef.current?.('click');
        if (secretUnlockedRef.current) {
          setSecretPhase('revealed');
        } else {
          startMinigameRound();
        }
        return;
      }
      holdRafRef.current = requestAnimationFrame(step);
    };
    holdRafRef.current = requestAnimationFrame(step);
  };

  const handleTileClick = (slotIndex) => {
    if (secretPhase !== 'minigame' || mgLostReason) return;
    const item = mgSlots[slotIndex];
    if (!item || item.hit) return;

    if (item.kind === 'valid') {
      onPlaySfxRef.current?.('stamp');
      setMgSlots((prev) =>
        prev.map((it, idx) =>
          idx === slotIndex && it && it.id === item.id
            ? { ...it, hit: 'stamped', expiresAt: Date.now() + 320 }
            : it
        )
      );
      setMgScore((prev) => {
        const next = prev + 1;
        if (next >= MINIGAME_TARGET_SCORE) {
          setTimeout(() => {
            onPlaySfxRef.current?.('win');
            onUnlockSecretRef.current?.();
            setSecretPhase('revealed');
          }, 120);
        }
        return next;
      });
    } else {
      onPlaySfxRef.current?.('error');
      setMgSlots((prev) =>
        prev.map((it, idx) =>
          idx === slotIndex && it && it.id === item.id
            ? { ...it, hit: 'trap', expiresAt: Date.now() + 380 }
            : it
        )
      );
      setMgMistakes((prev) => {
        const next = prev + 1;
        if (next >= MINIGAME_MAX_MISTAKES) {
          setMgLostReason('mistakes');
        }
        return next;
      });
    }
  };

  const handleCloseSecret = () => {
    setSecretPhase('none');
    setMgLostReason(null);
  };

  const handleContinueImmediately = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current?.();
  };

  if (!session || !session.poster) return null;

  const statusIdx = Math.min(
    statusSequence.length - 1,
    Math.floor((progressPct / 100) * statusSequence.length)
  );
  const currentStatus = progressPct >= 100
    ? (session.isExit
        ? 'Munkamenet lezárva. Visszatérés a főmenübe...'
        : 'Rendszer készen áll. Munkaterület megnyitása...')
    : statusSequence[statusIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rendszerbetöltés"
      data-loading-screen="true"
      data-loading-poster-id={session.poster.id}
      data-loading-profile={session.pacingProfile}
      className="fixed inset-0 z-[90] bg-[#0b1f36] text-white flex flex-col justify-between p-3 sm:p-6 overflow-hidden select-none"
    >
      {/* Háttér finom intézményi rács */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.12) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
        aria-hidden="true"
      />

      {/* Felső hivatalos sáv */}
      <header className="relative z-10 w-full max-w-[960px] mx-auto flex items-center justify-between gap-3 border-b border-[#254970] pb-2.5 sm:pb-3 shrink-0">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <AltCoatOfArmsIcon className="w-6 h-10 sm:w-7 sm:h-12 shrink-0" />
          <div className="min-w-0">
            <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.14em] text-[#93c5fd] truncate">
              {session.isExit ? 'Kormányablak • Munkamenet lezárása' : 'Kormányablak • Rendszerbetöltés'}
            </div>
            <div className="text-sm sm:text-base font-bold text-white truncate">
              {session.modeLabel}
            </div>
            <div className="text-[11px] text-slate-300 truncate">
              {session.officeName}
            </div>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 shrink-0 px-2.5 py-1 border border-[#2c5282] bg-[#102a49] rounded-[2px] text-[10px] font-mono font-bold uppercase tracking-wider text-sky-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
          <span>{secretPhase !== 'none' ? 'Ellenőrzés' : 'Kapcsolódás'}</span>
        </div>
      </header>

      {/* Középső plakátkeret — minden plakátnál azonos 16:9 méret, hosszan nyomható */}
      <main className="relative z-10 flex-1 min-h-0 w-full flex flex-col items-center justify-center py-3 sm:py-5">
        <div
          className="mx-auto"
          style={{ width: 'min(100%, 760px, calc(54vh * 16 / 9))' }}
        >
          <div
            data-loading-poster="true"
            onPointerDown={handlePosterPointerDown}
            onPointerUp={cancelHold}
            onPointerLeave={cancelHold}
            onPointerCancel={cancelHold}
            onContextMenu={(e) => e.preventDefault()}
            className={`relative w-full aspect-[16/9] overflow-hidden border-2 bg-slate-950 shadow-[0_14px_38px_rgba(0,0,0,0.55)] rounded-[2px] touch-none select-none cursor-pointer ${
              holdProgress > 18 ? 'border-amber-400' : 'border-[#325b88]'
            }`}
          >
            {renderPosterContent(session.poster)}
            {isHoldingPoster && holdProgress > 18 && (
              <div
                data-poster-hold-indicator="true"
                className="absolute bottom-2.5 right-2.5 z-20 bg-[#0f172a]/90 border border-amber-400 text-amber-200 rounded-[2px] px-2.5 py-1.5 shadow-lg pointer-events-none min-w-[148px]"
              >
                <div className="text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <i className="fa-solid fa-magnifying-glass text-amber-400"></i>
                  <span>Akták vizsgálata...</span>
                </div>
                <div className="w-full h-1.5 bg-slate-700 rounded-[1px] overflow-hidden">
                  <div
                    className="h-full bg-amber-400"
                    style={{ width: `${Math.round(holdProgress)}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Alsó betöltési csík */}
      <footer className="relative z-10 w-full max-w-[760px] mx-auto shrink-0 pt-2 sm:pt-3 space-y-1.5">
        <div className="flex items-end justify-between gap-3 text-[11px] sm:text-xs">
          <span className="text-slate-200 font-medium truncate" data-loading-status="true">
            {currentStatus}
          </span>
          <span className="font-mono font-bold text-[#93c5fd] shrink-0" data-loading-percent="true">
            {progressPct}%
          </span>
        </div>
        <div
          className="a11y-progress-track w-full h-3 sm:h-3.5 bg-[#132c4a] border border-[#325b88] rounded-[2px] overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="a11y-progress-fill h-full loading-bar-stripes"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
          <span className="truncate">Központi Ügyintézési Kapu • Egységes Munkaállomás</span>
          <span className="font-mono shrink-0 ml-2">KEK KH</span>
        </div>
      </footer>

      {/* TITKOS MINIJÁTÉK ÉS LELEPLEZŐ MODAL */}
      {secretPhase === 'minigame' && (
        <div className="fixed inset-0 z-[95] bg-slate-950/85 flex items-center justify-center p-2.5 sm:p-4">
          <div
            data-loading-minigame="true"
            className={`w-full max-w-md bg-white text-slate-800 border-2 border-slate-500 border-t-4 ${minigameTheme.accentClass} rounded-[2px] shadow-2xl overflow-hidden flex flex-col max-h-[94dvh]`}
          >
            <div className="px-3.5 py-2.5 bg-[#eef2f6] border-b border-slate-300 flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <div className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  Titkos Rendkívüli Ellenőrzés
                </div>
                <h3 className="text-xs sm:text-sm font-black text-slate-900 truncate">
                  {minigameTheme.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseSecret}
                aria-label="Minijáték bezárása"
                className="w-7 h-7 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <div className="p-3 sm:p-4 space-y-3 overflow-y-auto">
              <p className="text-[11px] sm:text-xs font-semibold text-slate-700 leading-snug">
                {minigameTheme.flavor}
              </p>

              {/* Állapotsor */}
              <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[11px]">
                <div className="bg-emerald-50 border border-emerald-300 rounded-[2px] py-1.5 px-1">
                  <div className="text-[9px] font-bold uppercase text-emerald-700">Hitelesítve</div>
                  <div className="font-black text-emerald-900">{mgScore} / {MINIGAME_TARGET_SCORE}</div>
                </div>
                <div className="bg-rose-50 border border-rose-300 rounded-[2px] py-1.5 px-1">
                  <div className="text-[9px] font-bold uppercase text-rose-700">Hiba</div>
                  <div className="font-black text-rose-900">{mgMistakes} / {MINIGAME_MAX_MISTAKES}</div>
                </div>
                <div className="bg-slate-100 border border-slate-300 rounded-[2px] py-1.5 px-1">
                  <div className="text-[9px] font-bold uppercase text-slate-600">Idő</div>
                  <div className="font-black text-slate-900">{mgTimeLeft} mp</div>
                </div>
              </div>

              {mgLostReason ? (
                <div className="bg-rose-50 border border-rose-300 rounded-[2px] p-4 text-center space-y-2.5">
                  <i className="fa-solid fa-circle-xmark text-2xl text-rose-600"></i>
                  <div className="text-sm font-black text-rose-950">
                    {mgLostReason === 'time' ? 'Lejárt az idő!' : 'Túl sok hiba csúszott be!'}
                  </div>
                  <p className="text-[11px] text-rose-800">
                    A belső ellenőrzés még egy esélyt ad — próbáld újra!
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2 justify-center pt-1">
                    <button
                      type="button"
                      onClick={startMinigameRound}
                      className="bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-extrabold text-xs py-2 px-4 rounded-[2px]"
                    >
                      Újrapróbálom
                    </button>
                    <button
                      type="button"
                      onClick={handleCloseSecret}
                      className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs py-2 px-3 rounded-[2px]"
                    >
                      Vissza a betöltéshez
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  {mgSlots.map((item, idx) => {
                    if (!item) {
                      return (
                        <div
                          key={idx}
                          className="h-[74px] sm:h-[82px] rounded-[2px] border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-slate-300 text-[10px] font-mono"
                        >
                          {idx + 1}. pult
                        </div>
                      );
                    }
                    const isValid = item.kind === 'valid';
                    const cls = item.hit === 'stamped'
                      ? 'bg-emerald-600 text-white border-emerald-800 scale-95'
                      : item.hit === 'trap'
                      ? 'bg-red-700 text-white border-red-900 scale-95'
                      : isValid
                      ? 'bg-sky-50 hover:bg-emerald-50 text-mo-blue-dark border-mo-blue active:scale-95'
                      : 'bg-rose-50 hover:bg-rose-100 text-rose-900 border-rose-500 active:scale-95';
                    return (
                      <button
                        key={idx}
                        type="button"
                        data-minigame-tile={item.kind}
                        onClick={() => handleTileClick(idx)}
                        className={`h-[74px] sm:h-[82px] rounded-[2px] border-2 px-1.5 py-2 flex flex-col items-center justify-center gap-1 text-center cursor-pointer transition-transform ${cls}`}
                      >
                        <i className={`fa-solid ${item.hit === 'stamped' ? 'fa-check' : item.hit === 'trap' ? 'fa-xmark' : (isValid ? minigameTheme.validIcon : minigameTheme.trapIcon)} text-base sm:text-lg`}></i>
                        <span className="text-[9.5px] sm:text-[10.5px] font-extrabold leading-tight">
                          {item.hit === 'stamped'
                            ? 'HITELESÍTVE!'
                            : item.hit === 'trap'
                            ? 'HIBA!'
                            : (isValid ? minigameTheme.validLabel : minigameTheme.trapLabel)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {secretPhase === 'revealed' && (
        <div className="fixed inset-0 z-[95] bg-slate-950/85 flex items-center justify-center p-2.5 sm:p-4">
          <div
            data-loading-secret-reveal="true"
            className="w-full max-w-md bg-white text-slate-800 border-2 border-amber-500 border-t-4 border-t-emerald-700 rounded-[2px] shadow-2xl overflow-hidden flex flex-col max-h-[94dvh]"
          >
            <div className="px-4 py-3 bg-emerald-700 text-white border-b border-emerald-800 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <i className="fa-solid fa-trophy text-amber-300 shrink-0"></i>
                <div className="min-w-0">
                  <div className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-emerald-100">
                    Titkos kitüntetés feloldva
                  </div>
                  <h3 className="text-xs sm:text-sm font-black uppercase truncate">
                    Plakát-leleplező
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseSecret}
                aria-label="Ablak bezárása"
                className="w-7 h-7 rounded-[2px] border border-white/30 hover:bg-emerald-800 text-white flex items-center justify-center shrink-0"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <div className="p-4 space-y-3 overflow-y-auto">
              <div className="bg-amber-50 border border-amber-300 border-l-4 border-l-amber-500 rounded-[2px] p-3 text-xs text-slate-800 leading-relaxed space-y-1.5">
                <div className="font-black text-amber-950 flex items-center gap-1.5">
                  <i className="fa-solid fa-user-secret text-amber-700"></i>
                  <span>Lebuktunk!</span>
                </div>
                <p>
                  Ezek a betöltőképernyők <strong>valójában semmit sem töltenek</strong> — kizárólag a játék humorát és a magyar bürokrácia életérzését növelő extrák!
                </p>
                <p className="text-[11px] text-slate-600">
                  Szép találat: ezzel feloldottad a titkos <strong>Plakát-leleplező</strong> kitüntetést is!
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-300 rounded-[2px] p-3 space-y-1.5">
                <button
                  type="button"
                  data-toggle-loading-screens="reveal"
                  onClick={() => onToggleLoadingScreensDisabled?.()}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[2px] border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800"
                >
                  <span className="flex items-center gap-2 text-left">
                    <i className="fa-solid fa-image text-mo-blue w-4 text-center shrink-0"></i>
                    <span>Humoros betöltőképernyők (plakátok)</span>
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-[2px] font-mono text-[10px] font-bold border shrink-0 whitespace-nowrap ${
                      loadingScreensDisabled
                        ? 'bg-slate-100 text-slate-600 border-slate-300'
                        : 'bg-emerald-700 text-white border-emerald-800 a11y-invert'
                    }`}
                  >
                    {loadingScreensDisabled ? 'KI (Azonnali)' : 'BE (Aktív)'}
                  </span>
                </button>
                <p className="text-[10.5px] text-slate-500 leading-snug px-0.5">
                  Később a Hivatali Menüben és a Portál Menüben is bármikor visszakapcsolhatod.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-0.5">
                <button
                  type="button"
                  data-loading-secret-continue="true"
                  onClick={handleContinueImmediately}
                  className="flex-1 bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-blue-dark font-extrabold text-xs py-2.5 px-4 rounded-[2px]"
                >
                  Tovább a játékba →
                </button>
                <button
                  type="button"
                  onClick={startMinigameRound}
                  className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs py-2.5 px-3 rounded-[2px] whitespace-nowrap"
                >
                  Minijáték újrajátszása
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ModeLoadingScreen;
