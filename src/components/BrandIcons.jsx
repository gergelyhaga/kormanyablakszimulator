import { memo, useId } from 'react';
import logoHorizontalImg from '../../assets/images/logo_horizontal.png';

export const AltCoatOfArmsIcon = memo(({ className = "w-4 h-7 inline-block shrink-0 transition-transform hover:scale-150", outlineOnly = false, outlineColor = '#94a3b8' } = {}) => {
  const clipId = useId();
  const strokeCol = outlineOnly ? outlineColor : '#000';
  const detailStroke = outlineOnly ? outlineColor : '#c81e1e';
  const f = (color) => (outlineOnly ? 'none' : color);
  return (
  <svg
    viewBox="0 0 120 230"
    className={className}
    aria-label={outlineOnly ? undefined : "Alternatív hivatali címer"}
    aria-hidden={outlineOnly ? "true" : undefined}
  >
    {!outlineOnly && <title>Közigazgatási Alternatív Címer</title>}
    {/* Ferde pecsétnyomó a korona tetején */}
    <g transform="translate(55, 16) rotate(-20)">
      <path d="M-4,-15 C-4,-19 4,-19 4,-15 L3,-5 L11,-2 L11,2 L-11,2 L-11,-2 L-3,-5 Z" fill={f('#c81e1e')} stroke={strokeCol} strokeWidth="2.5" strokeLinejoin="round"/>
      <rect x="-11" y="2" width="22" height="3.5" rx="1" fill={f('#1e293b')} stroke={strokeCol} strokeWidth="2"/>
    </g>
    {/* Dossziékból álló korona */}
    <path d="M18,52 A44,36 0 0,1 102,52 Z" fill={f('#facc15')} stroke={strokeCol} strokeWidth="3"/>
    <path d="M12,72 L12,48 L22,48 L26,44 L36,44 L36,72 Z" fill={f('#facc15')} stroke={strokeCol} strokeWidth="3" strokeLinejoin="round"/>
    <polygon points="36,72 44,44 52,72" fill={f('#facc15')} stroke={strokeCol} strokeWidth="3" strokeLinejoin="round"/>
    <path d="M51,72 L51,40 L57,40 L60,36 L67,36 L67,72 Z" fill={f('#facc15')} stroke={strokeCol} strokeWidth="3" strokeLinejoin="round"/>
    <polygon points="67,72 75,44 83,72" fill={f('#facc15')} stroke={strokeCol} strokeWidth="3" strokeLinejoin="round"/>
    <path d="M83,72 L83,48 L92,48 L96,44 L106,44 L106,72 Z" fill={f('#facc15')} stroke={strokeCol} strokeWidth="3" strokeLinejoin="round"/>
    <path d="M10,70 L18,70 L22,66 L42,66 L46,70 L110,70 L110,87 L10,87 Z" fill={f('#facc15')} stroke={strokeCol} strokeWidth="3" strokeLinejoin="round"/>

    {/* Pajzs körvonal és vágás */}
    <defs>
      <clipPath id={clipId}>
        <path d="M8,90 L112,90 L112,155 C112,195 60,224 60,224 C60,224 8,195 8,155 Z" />
      </clipPath>
    </defs>

    <g clipPath={`url(#${clipId})`}>
      {/* Bal oldal: vörös-ezüst dossziésávok */}
      {!outlineOnly && <rect x="8" y="90" width="52" height="136" fill="#c81e1e" />}
      <path d="M8,107 L32,107 L36,102 L54,102 L58,107 L60,107 L60,124 L8,124 Z" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="2.5"/>
      <line x1="12" y1="112" x2="56" y2="112" stroke={detailStroke} strokeWidth="1.5"/>
      <line x1="12" y1="117" x2="56" y2="117" stroke={detailStroke} strokeWidth="1.5"/>

      <path d="M8,141 L32,141 L36,136 L54,136 L58,141 L60,141 L60,158 L8,158 Z" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="2.5"/>
      <line x1="12" y1="146" x2="56" y2="146" stroke={detailStroke} strokeWidth="1.5"/>
      <line x1="12" y1="151" x2="56" y2="151" stroke={detailStroke} strokeWidth="1.5"/>

      <path d="M8,175 L32,175 L36,170 L54,170 L58,175 L60,175 L60,192 L8,192 Z" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="2.5"/>
      <line x1="12" y1="180" x2="56" y2="180" stroke={detailStroke} strokeWidth="1.5"/>
      <line x1="12" y1="185" x2="56" y2="185" stroke={detailStroke} strokeWidth="1.5"/>

      <path d="M16,208 L36,208 L40,203 L56,203 L60,208 L60,224 L16,224 Z" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="2.5"/>
      <line x1="22" y1="213" x2="56" y2="213" stroke={detailStroke} strokeWidth="1.5"/>

      {/* Jobb oldal: vörös mező, irathalmok, korona és csiga */}
      {!outlineOnly && <rect x="60" y="90" width="52" height="136" fill="#c81e1e" />}

      {/* Zöld iratkötegekből álló hármashalom */}
      <path d="M68,185 C68,162 104,162 104,185 L104,225 L68,225 Z" fill={f('#4d8b55')} stroke={strokeCol} strokeWidth="2.5"/>
      <line x1="72" y1="173" x2="100" y2="173" stroke={strokeCol} strokeWidth="1.5"/>
      <line x1="70" y1="178" x2="102" y2="178" stroke={strokeCol} strokeWidth="1.5"/>
      <line x1="69" y1="183" x2="103" y2="183" stroke={strokeCol} strokeWidth="1.5"/>

      <path d="M58,202 C58,182 88,182 88,202 L88,225 L58,225 Z" fill={f('#4d8b55')} stroke={strokeCol} strokeWidth="2.5"/>
      <line x1="61" y1="194" x2="85" y2="194" stroke={strokeCol} strokeWidth="1.5"/>
      <line x1="59" y1="200" x2="87" y2="200" stroke={strokeCol} strokeWidth="1.5"/>
      <line x1="59" y1="206" x2="87" y2="206" stroke={strokeCol} strokeWidth="1.5"/>
      <line x1="59" y1="212" x2="87" y2="212" stroke={strokeCol} strokeWidth="1.5"/>

      <path d="M84,205 C84,186 114,186 114,205 L114,225 L84,225 Z" fill={f('#4d8b55')} stroke={strokeCol} strokeWidth="2.5"/>
      <line x1="86" y1="197" x2="111" y2="197" stroke={strokeCol} strokeWidth="1.5"/>
      <line x1="85" y1="203" x2="112" y2="203" stroke={strokeCol} strokeWidth="1.5"/>
      <line x1="85" y1="209" x2="112" y2="209" stroke={strokeCol} strokeWidth="1.5"/>
      <line x1="85" y1="215" x2="112" y2="215" stroke={strokeCol} strokeWidth="1.5"/>

      {/* Arany korona a középső halmon */}
      <polygon points="76,166 74,154 81,159 86,151 91,159 98,154 96,166" fill={f('#facc15')} stroke={strokeCol} strokeWidth="2.2" strokeLinejoin="round"/>

      {/* Fehér csiga a koronán */}
      <path d="M66,147 C64,142 68,139 72,142 L76,145 C80,136 96,136 99,146 L108,151 C104,154 96,155 86,155 C74,155 68,152 66,147 Z" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="2.3" strokeLinejoin="round"/>
      <circle cx="88" cy="145" r="7.5" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="2"/>
      <path d="M88,145 C88,143 90,143 90,145 C90,147 86,147 86,144" fill="none" stroke={strokeCol} strokeWidth="1.6"/>
      {/* Csiga szarvai */}
      <line x1="68" y1="141" x2="65" y2="134" stroke={strokeCol} strokeWidth="2"/>
      <circle cx="65" cy="133" r="1.6" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="1.2"/>
      <line x1="71" y1="141" x2="70" y2="134" stroke={strokeCol} strokeWidth="2"/>
      <circle cx="70" cy="133" r="1.6" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="1.2"/>

      {/* Iratköteg a csiga házán */}
      <polygon points="75,135 102,135 105,131 78,131" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="1.8"/>
      <polygon points="74,130 101,130 104,126 77,126" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="1.8"/>
      <polygon points="76,125 103,125 106,121 79,121" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="1.8"/>
      <polygon points="74,120 101,120 104,116 77,116" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="1.8"/>
      <polygon points="76,115 103,115 106,111 79,111" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="1.8"/>
      <polygon points="74,107 95,101 106,109 85,115" fill={f('#ffffff')} stroke={strokeCol} strokeWidth="2" strokeLinejoin="round"/>
      <line x1="82" y1="107" x2="87" y2="111" stroke={strokeCol} strokeWidth="1.5"/>
      <line x1="86" y1="106" x2="91" y2="110" stroke={strokeCol} strokeWidth="1.5"/>
      <line x1="90" y1="105" x2="95" y2="109" stroke={strokeCol} strokeWidth="1.5"/>
    </g>

    {/* Pajzs külső keret és középső választóvonal */}
    <path d="M8,90 L112,90 L112,155 C112,195 60,224 60,224 C60,224 8,195 8,155 Z" fill="none" stroke={strokeCol} strokeWidth="3.5" strokeLinejoin="round"/>
    <line x1="60" y1="90" x2="60" y2="224" stroke={strokeCol} strokeWidth="3"/>
  </svg>
  );
});

export const OktatasiBagolyIcon = memo(({ className = "w-10 h-10 shrink-0" } = {}) => (
  <svg
    viewBox="0 0 64 64"
    className={className}
    aria-label="Oktatási Központ bagoly jelkép"
  >
    <title>Oktatási Központ — Hivatalvezetői Képző</title>
    <circle cx="32" cy="32" r="28" fill="#ffffff" stroke="#cc1635" strokeWidth="4.2" className="oh-owl-ring" />
    <path
      d="M21 20 C24 14 29 13 32 16 C35 13 40 14 43 20 L42 23 C46 27 48 34 46 42 C44 49 38 53 32 54 C26 53 20 49 18 42 C16 34 18 27 22 23 Z"
      fill="#ffffff"
      stroke="#00995d"
      strokeWidth="2.8"
      strokeLinejoin="round"
      className="oh-owl-ring"
    />
    <path
      d="M19.5 23 C25 19.5 29.5 21 32 25.5 C34.5 21 39 19.5 44.5 23"
      fill="none"
      stroke="#00995d"
      strokeWidth="2.9"
      strokeLinecap="round"
      className="oh-owl-stroke"
    />
    <polygon points="29.5,27 34.5,27 32,33.5" fill="#00995d" className="oh-owl-fill" />
    <circle cx="26" cy="25.2" r="2.2" fill="#00995d" className="oh-owl-fill" />
    <circle cx="38" cy="25.2" r="2.2" fill="#00995d" className="oh-owl-fill" />
    <path
      d="M24 34 C21.5 39 22 46 27.5 50.5"
      fill="none"
      stroke="#00995d"
      strokeWidth="2.4"
      strokeLinecap="round"
      className="oh-owl-stroke"
    />
    <path
      d="M40 34 C42.5 39 42 46 36.5 50.5"
      fill="none"
      stroke="#00995d"
      strokeWidth="2.4"
      strokeLinecap="round"
      className="oh-owl-stroke"
    />
    <path
      d="M28.5 39 Q32 42 35.5 39 M29.5 44 Q32 46.5 34.5 44"
      fill="none"
      stroke="#00995d"
      strokeWidth="2"
      strokeLinecap="round"
      className="oh-owl-stroke"
    />
  </svg>
));

export const KormanyablakSimLogo = memo(({ className = "" } = {}) => (
  <div className={`inline-flex items-center justify-center select-none ${className}`}>
    <img
      src={logoHorizontalImg}
      alt="Kormányablak Szimulátor"
      className="h-9 sm:h-11 w-auto max-w-[200px] object-contain shrink-0"
    />
  </div>
));
