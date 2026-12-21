import React, { memo } from 'react';

/**
 * Animated SVG portrait of Dr. Pecséthy Béla (Oktatási Központ, Főtanácsos).
 * Supports 6 moods and a live speaking mouth animation for the visual-novel tutorial.
 */
export const BureaucratAvatar = memo(({
  mood = 'explaining',
  isSpeaking = false,
  size = 'lg',
  className = '',
}) => {
  const isLg = size === 'lg';
  const isMobileStage = size === 'mobileStage';
  const isFullStage = isLg || isMobileStage;
  const isMd = size === 'md';
  const isSm = size === 'sm';

  const sizeClass = isSm
    ? 'w-10 h-10 sm:w-11 sm:h-11 rounded-[2px] border border-[#00995d]'
    : isMd
    ? 'w-16 h-16 rounded-[2px] border-2 border-[#00995d]'
    : isMobileStage
    ? 'w-36 h-44 rounded-[2px] border border-[#006d42]'
    : 'w-40 h-52 sm:w-44 sm:h-60 rounded-[2px] border border-[#006d42]';

  const viewBox = isFullStage ? '0 0 200 245' : '40 16 120 120';

  // Mood-driven brow offsets & rotations
  const browConfig = {
    explaining: { leftY: 69, rightY: 69, leftRot: -4, rightRot: 4 },
    proud: { leftY: 65, rightY: 65, leftRot: -7, rightRot: 7 },
    coffee: { leftY: 70, rightY: 70, leftRot: -2, rightRot: 2 },
    shocked: { leftY: 61, rightY: 61, leftRot: -12, rightRot: 12 },
    smug: { leftY: 70, rightY: 66, leftRot: 4, rightRot: -10 },
    celebrate: { leftY: 64, rightY: 64, leftRot: -9, rightRot: 9 },
  }[mood] || { leftY: 69, rightY: 69, leftRot: -4, rightRot: 4 };

  const glassesTilt = mood === 'smug' ? 'rotate(-2.5 100 84)' : mood === 'shocked' ? 'translate(0 -2.5)' : '';
  const pupilRadius = mood === 'shocked' ? 2.4 : 3.2;
  const mouthOpen = isSpeaking && mood !== 'coffee';

  const renderMouth = () => {
    if (mouthOpen) {
      return (
        <g className="vn-mouth-talk">
          <ellipse cx="100" cy="117" rx="7.5" ry="4.8" fill="#5b221e" stroke="#3b1513" strokeWidth="1.2" />
          <path d="M94 115.5 Q100 118.2 106 115.5" fill="#f8fafc" />
        </g>
      );
    }
    switch (mood) {
      case 'shocked':
        return <ellipse cx="100" cy="118" rx="6" ry="5.5" fill="#5b221e" stroke="#3b1513" strokeWidth="1.3" />;
      case 'proud':
      case 'celebrate':
        return <path d="M90 114 Q100 123 110 114" fill="none" stroke="#4a261f" strokeWidth="2.4" strokeLinecap="round" />;
      case 'smug':
        return <path d="M91 116 Q101 119 111 112" fill="none" stroke="#4a261f" strokeWidth="2.3" strokeLinecap="round" />;
      case 'coffee':
        return <path d="M93 116 Q100 119 107 116" fill="none" stroke="#4a261f" strokeWidth="2.1" strokeLinecap="round" />;
      default:
        return <path d="M92 115.5 Q100 120 108 115.5" fill="none" stroke="#4a261f" strokeWidth="2.1" strokeLinecap="round" />;
    }
  };

  return (
    <div
      className={`relative overflow-hidden shrink-0 bg-[#dce9e2] select-none ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox={viewBox}
        className={`w-full h-full block ${isFullStage ? 'vn-char-enter' : ''}`}
        role="presentation"
      >
        <defs>
          <linearGradient id="vn-bg-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e5f0ea" />
            <stop offset="68%" stopColor="#cfe0d6" />
            <stop offset="100%" stopColor="#b2cbbd" />
          </linearGradient>
          <linearGradient id="vn-suit-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#32413d" />
            <stop offset="100%" stopColor="#1e2926" />
          </linearGradient>
        </defs>

        {/* Office background for full portrait stage */}
        <rect x="0" y="0" width="200" height="245" fill="url(#vn-bg-grad)" />
        {isFullStage && (
          <g className="vn-office-bg">
            {/* Filing cabinet silhouettes */}
            <rect x="8" y="28" width="44" height="190" fill="#b7ccbf" stroke="#93b09f" strokeWidth="1.5" />
            <rect x="14" y="38" width="32" height="36" fill="#cde0d4" stroke="#93b09f" strokeWidth="1" />
            <rect x="24" y="49" width="12" height="3" rx="1" fill="#7c9888" />
            <rect x="14" y="82" width="32" height="36" fill="#cde0d4" stroke="#93b09f" strokeWidth="1" />
            <rect x="24" y="93" width="12" height="3" rx="1" fill="#7c9888" />
            {/* Small framed stamp certificate on right wall */}
            <rect x="147" y="22" width="42" height="52" rx="1" fill="#f7faf8" stroke="#648372" strokeWidth="2" />
            <rect x="152" y="28" width="32" height="4" fill="#00995d" />
            <line x1="153" y1="39" x2="181" y2="39" stroke="#94a3b8" strokeWidth="2" />
            <line x1="153" y1="45" x2="176" y2="45" stroke="#94a3b8" strokeWidth="2" />
            <line x1="153" y1="51" x2="179" y2="51" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="174" cy="62" r="5" fill="#cc1635" opacity="0.8" />
          </g>
        )}

        {/* Mood FX behind/above head */}
        {mood === 'shocked' && (
          <g transform="translate(152, 26)">
            <rect x="-4" y="0" width="8" height="22" rx="3" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
            <circle cx="0" cy="30" r="4.3" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
          </g>
        )}
        {mood === 'celebrate' && (
          <g fill="#facc15" stroke="#b45309" strokeWidth="1">
            <polygon points="34,34 37,42 45,42 39,47 41,55 34,50 27,55 29,47 23,42 31,42" />
            <polygon points="164,28 166.5,34 173,34 168,38 170,44 164,40 158,44 160,38 155,34 161.5,34" />
            <circle cx="48" cy="24" r="3" fill="#cc1635" stroke="none" />
            <circle cx="152" cy="56" r="3" fill="#00995d" stroke="none" />
          </g>
        )}

        {/* Character rig with idle breathing */}
        <g className="vn-breathe">
          {/* Shoulders & olive-slate bureaucratic suit */}
          <path
            d="M28 245 L32 184 Q38 152 72 146 L128 146 Q162 152 168 184 L172 245 Z"
            fill="url(#vn-suit-grad)"
            stroke="#111816"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* White shirt V-front */}
          <polygon points="79,144 121,144 100,214" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          {/* Shirt collar flaps */}
          <polygon points="78,139 99,153 84,162" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.3" />
          <polygon points="122,139 101,153 116,162" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.3" />
          {/* Emerald Oktatási Központ tie */}
          <polygon points="94,151 106,151 109,158 100,164 91,158" fill="#007c4b" stroke="#004d2e" strokeWidth="1.2" />
          <polygon points="93,162 107,162 111,226 100,240 89,226" fill="#00995d" stroke="#004d2e" strokeWidth="1.3" />
          {/* Diagonal stripes on tie */}
          <line x1="92" y1="176" x2="108" y2="169" stroke="#facc15" strokeWidth="1.6" opacity="0.8" />
          <line x1="91" y1="194" x2="109" y2="187" stroke="#facc15" strokeWidth="1.6" opacity="0.8" />
          <line x1="90" y1="212" x2="110" y2="205" stroke="#facc15" strokeWidth="1.6" opacity="0.8" />
          {/* Suit lapels */}
          <path d="M77 146 L94 214 L68 188 L76 176 L64 166 Z" fill="#25312e" stroke="#111816" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M123 146 L106 214 L132 188 L124 176 L136 166 Z" fill="#25312e" stroke="#111816" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Golden owl lapel pin */}
          <circle cx="129" cy="175" r="4.6" fill="#facc15" stroke="#854d0e" strokeWidth="1.2" />
          <circle cx="127.5" cy="174.2" r="0.9" fill="#004d2e" />
          <circle cx="130.5" cy="174.2" r="0.9" fill="#004d2e" />
          <polygon points="129,175.4 128,177.2 130,177.2" fill="#cc1635" />
          {/* Breast pocket & nameplate */}
          <rect x="48" y="191" width="26" height="4" fill="#111816" />
          <rect x="43" y="197" width="38" height="12" rx="1" fill="#facc15" stroke="#78350f" strokeWidth="1.2" />
          <text x="62" y="205.5" textAnchor="middle" fontSize="6.4" fontWeight="800" fontFamily="monospace" fill="#1e293b">
            PECSÉTHY
          </text>
          {/* Fountain pen peeking from pocket */}
          <rect x="65" y="178" width="4" height="13" rx="1" fill="#cc1635" stroke="#111816" strokeWidth="0.9" />
          <polygon points="65,178 69,178 67,172" fill="#facc15" stroke="#78350f" strokeWidth="0.8" />

          {/* Neck */}
          <rect x="85" y="124" width="30" height="24" rx="4" fill="#ebc29f" stroke="#8a5a3d" strokeWidth="1.6" />
          <path d="M85 130 Q100 139 115 130 L115 124 L85 124 Z" fill="#d4a37a" opacity="0.7" />

          {/* Ears */}
          <ellipse cx="56" cy="88" rx="7.5" ry="11" fill="#ebc29f" stroke="#8a5a3d" strokeWidth="1.8" />
          <path d="M55 83 Q58 88 55 93" fill="none" stroke="#a67252" strokeWidth="1.4" />
          <ellipse cx="144" cy="88" rx="7.5" ry="11" fill="#ebc29f" stroke="#8a5a3d" strokeWidth="1.8" />
          <path d="M145 83 Q142 88 145 93" fill="none" stroke="#a67252" strokeWidth="1.4" />

          {/* Head */}
          <path
            d="M59 74 C59 42 74 30 100 30 C126 30 141 42 141 74 L140 99 C139 120 123 133 100 133 C77 133 61 120 60 99 Z"
            fill="#f1cca9"
            stroke="#8a5a3d"
            strokeWidth="2.1"
          />
          {/* Subtle rosy cheeks */}
          <ellipse cx="74" cy="100" rx="7" ry="4" fill="#e5988b" opacity="0.35" />
          <ellipse cx="126" cy="100" rx="7" ry="4" fill="#e5988b" opacity="0.35" />

          {/* Forehead creases (classic bureaucrat!) */}
          <path d="M84 53 Q100 50.5 116 53" fill="none" stroke="#c79572" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
          {mood === 'shocked' && (
            <path d="M87 47.5 Q100 45.5 113 47.5" fill="none" stroke="#c79572" strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
          )}

          {/* Salt-and-pepper combed-back hair */}
          <path
            d="M56 76 C53 45 70 24 100 24 C130 24 147 45 144 76 L138 74 C136 52 126 42 100 43 C74 42 64 52 62 74 Z"
            fill="#475569"
            stroke="#1e293b"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Silver temple streaks */}
          <path d="M58 63 Q64 55 72 52" fill="none" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M142 63 Q136 55 128 52" fill="none" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M86 30 Q102 28 118 33" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />

          {/* Expressive eyebrows */}
          <path
            d={`M70 ${browConfig.leftY} Q80 ${browConfig.leftY - 4} 91 ${browConfig.leftY}`}
            fill="none"
            stroke="#334155"
            strokeWidth="4.2"
            strokeLinecap="round"
            transform={`rotate(${browConfig.leftRot} 80 ${browConfig.leftY})`}
          />
          <path
            d={`M109 ${browConfig.rightY} Q120 ${browConfig.rightY - 4} 130 ${browConfig.rightY}`}
            fill="none"
            stroke="#334155"
            strokeWidth="4.2"
            strokeLinecap="round"
            transform={`rotate(${browConfig.rightRot} 120 ${browConfig.rightY})`}
          />

          {/* Eyes with periodic blink */}
          <g className="vn-blink" style={{ transformOrigin: '100px 84px' }}>
            <ellipse cx="81" cy="84" rx="7" ry={mood === 'shocked' ? 8 : 5.5} fill="#ffffff" stroke="#5b3b29" strokeWidth="1.2" />
            <ellipse cx="119" cy="84" rx="7" ry={mood === 'shocked' ? 8 : 5.5} fill="#ffffff" stroke="#5b3b29" strokeWidth="1.2" />
            <circle cx={mood === 'smug' ? 83 : 81} cy="84.5" r={pupilRadius} fill="#1e293b" />
            <circle cx={mood === 'smug' ? 121 : 119} cy="84.5" r={pupilRadius} fill="#1e293b" />
            <circle cx="82.2" cy="83.2" r="1.1" fill="#ffffff" />
            <circle cx="120.2" cy="83.2" r="1.1" fill="#ffffff" />
          </g>

          {/* Horn-rimmed tortoiseshell glasses */}
          <g transform={glassesTilt}>
            <rect x="67" y="75" width="27" height="19" rx="4" fill="#e0f2fe" fillOpacity="0.22" stroke="#3b2214" strokeWidth="3.2" />
            <rect x="106" y="75" width="27" height="19" rx="4" fill="#e0f2fe" fillOpacity="0.22" stroke="#3b2214" strokeWidth="3.2" />
            <line x1="94" y1="82" x2="106" y2="82" stroke="#3b2214" strokeWidth="3" />
            <line x1="67" y1="80" x2="58" y2="83" stroke="#3b2214" strokeWidth="2.6" />
            <line x1="133" y1="80" x2="142" y2="83" stroke="#3b2214" strokeWidth="2.6" />
            {/* Animated subtle lens glint */}
            <path className="vn-glint" d="M72 78 L80 78 L75 91 L69 91 Z" fill="#ffffff" opacity="0.4" />
            <path className="vn-glint" d="M111 78 L119 78 L114 91 L108 91 Z" fill="#ffffff" opacity="0.4" />
          </g>

          {/* Nose */}
          <path d="M98 84 L95 99 Q100 103 105 99" fill="#e4b38b" stroke="#8a5a3d" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

          {/* Mouth (animated when typing/speaking) */}
          {renderMouth()}

          {/* Signature bushy salt-and-pepper mustache */}
          <path
            d="M80 112 C84 103 95 103 100 106 C105 103 116 103 120 112 C114 111 106 113 100 110 C94 113 86 111 80 112 Z"
            fill="#475569"
            stroke="#1e293b"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M88 107 Q94 106 98 108" fill="none" stroke="#cbd5e1" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M112 107 Q106 106 102 108" fill="none" stroke="#cbd5e1" strokeWidth="1.3" strokeLinecap="round" />

          {/* Sweat drop when shocked */}
          {mood === 'shocked' && (
            <path
              className="vn-sweat"
              d="M133 56 C133 56 140 66 140 70 A7 7 0 0 1 126 70 C126 66 133 56 133 56 Z"
              fill="#38bdf8"
              stroke="#0369a1"
              strokeWidth="1.4"
            />
          )}

          {/* Props for full-stage portrait */}
          {isFullStage && mood === 'coffee' && (
            <g transform="translate(118, 174)">
              {/* Steam wisps */}
              <path className="vn-steam" d="M14 -4 Q10 -14 16 -22" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
              <path className="vn-steam" d="M24 -2 Q28 -12 22 -22" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" style={{ animationDelay: '0.55s' }} />
              {/* Mug */}
              <path d="M36 10 C45 10 45 26 36 26" fill="none" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
              <rect x="4" y="4" width="33" height="30" rx="3" fill="#fef3c7" stroke="#78350f" strokeWidth="2.2" />
              <rect x="4" y="13" width="33" height="10" fill="#00995d" />
              <text x="20.5" y="20.5" textAnchor="middle" fontSize="6" fontWeight="900" fill="#ffffff">KÁVÉ</text>
              {/* Hand holding mug */}
              <ellipse cx="38" cy="24" rx="9" ry="7" fill="#f1cca9" stroke="#8a5a3d" strokeWidth="1.6" />
            </g>
          )}

          {isFullStage && mood === 'celebrate' && (
            <g transform="translate(114, 172) rotate(-14)">
              <rect x="0" y="0" width="54" height="36" rx="2" fill="#fef9c3" stroke="#92400e" strokeWidth="2.2" />
              <line x1="8" y1="9" x2="46" y2="9" stroke="#00995d" strokeWidth="3" />
              <line x1="8" y1="17" x2="36" y2="17" stroke="#78350f" strokeWidth="1.6" />
              <line x1="8" y1="23" x2="32" y2="23" stroke="#78350f" strokeWidth="1.6" />
              <circle cx="42" cy="24" r="6" fill="#cc1635" stroke="#7f1d1d" strokeWidth="1.2" />
            </g>
          )}

          {isFullStage && mood !== 'coffee' && mood !== 'celebrate' && (
            <g transform="translate(122, 180) rotate(-6)">
              {/* Official clipboard */}
              <rect x="0" y="0" width="46" height="58" rx="2" fill="#7c4a21" stroke="#3b1f09" strokeWidth="2" />
              <rect x="4" y="6" width="38" height="48" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
              <rect x="14" y="-3" width="18" height="7" rx="1" fill="#94a3b8" stroke="#334155" strokeWidth="1.3" />
              <line x1="9" y1="15" x2="37" y2="15" stroke="#00995d" strokeWidth="2.2" />
              <line x1="9" y1="23" x2="33" y2="23" stroke="#94a3b8" strokeWidth="1.6" />
              <line x1="9" y1="29" x2="35" y2="29" stroke="#94a3b8" strokeWidth="1.6" />
              <line x1="9" y1="35" x2="29" y2="35" stroke="#94a3b8" strokeWidth="1.6" />
              {/* Red rubber stamp mark */}
              <rect x="19" y="40" width="19" height="9" rx="1" fill="none" stroke="#cc1635" strokeWidth="1.6" transform="rotate(-8 28 44)" />
              {/* Hand edge */}
              <ellipse cx="44" cy="30" rx="7" ry="8" fill="#f1cca9" stroke="#8a5a3d" strokeWidth="1.5" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
});
