import React, { useEffect, useMemo, useRef, useState } from 'react';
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
            className="w-full h-full object-cover object-center"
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
        className="w-full h-full object-cover object-center"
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
        className="w-full h-full object-cover object-center"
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
        className="w-full h-full object-cover object-center"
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
        className="w-full h-full object-cover object-center"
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
        className="w-full h-full object-cover object-center"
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

export function ModeLoadingScreen({ session, onComplete }) {
  const [progressPct, setProgressPct] = useState(0);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const statusSequence = useMemo(() => {
    const source = session?.isExit ? EXIT_LOADING_STATUS_MESSAGES : LOADING_STATUS_MESSAGES;
    const shuffled = [...source];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 6);
  }, [session?.id, session?.isExit]);

  useEffect(() => {
    if (!session) return;
    completedRef.current = false;
    setProgressPct(0);

    const startMs = performance.now();
    const durationMs = Math.max(8000, Math.min(15000, Number(session.durationMs) || 10000));
    const profile = session.pacingProfile || 'steady';
    let rafId = null;
    let finishTimer = null;
    let maxSeen = 0;

    const tick = (now) => {
      const elapsed = now - startMs;
      const t = Math.min(1, elapsed / durationMs);
      const rawProgress = evaluateLoadingProgress(t, profile);
      const pct = Math.min(100, Math.max(maxSeen, Math.floor(rawProgress * 100)));
      if (pct !== maxSeen) {
        maxSeen = pct;
        setProgressPct(pct);
      }

      if (t >= 1) {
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
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (finishTimer !== null) clearTimeout(finishTimer);
    };
  }, [session]);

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
          <span>Kapcsolódás</span>
        </div>
      </header>

      {/* Középső plakátkeret — minden plakátnál azonos 16:9 méret */}
      <main className="relative z-10 flex-1 min-h-0 w-full flex flex-col items-center justify-center py-3 sm:py-5">
        <div
          className="mx-auto"
          style={{ width: 'min(100%, 760px, calc(54vh * 16 / 9))' }}
        >
          <div
            data-loading-poster="true"
            className="relative w-full aspect-[16/9] overflow-hidden border-2 border-[#325b88] bg-slate-950 shadow-[0_14px_38px_rgba(0,0,0,0.55)] rounded-[2px]"
          >
            {renderPosterContent(session.poster)}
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
    </div>
  );
}

export default ModeLoadingScreen;
