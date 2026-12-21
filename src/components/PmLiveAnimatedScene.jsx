import { memo, useId } from 'react';

/**
 * Animated SVG live broadcast scene featuring Miniszterelnök úr and his crew
 * inside a modern Kormányablak interior. Reacts to broadcast mood and speaking state.
 */
export const PmLiveAnimatedScene = memo(({
  mood = 'speaking',
  isSpeaking = true,
  className = ''
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const id = (name) => `${uid}-${name}`;

  const isGameOver = mood === 'gameover';
  const talkActive = isSpeaking && !isGameOver;

  // Mood-driven brow configuration: low-set, straight, medium ash-brown brows (matching reference)
  const brows = {
    speaking: {
      lPath: 'M-21 -12.8 L-10.5 -14.2 Q-7.2 -14.2 -4.8 -12.6',
      rPath: 'M4.8 -12.6 Q7.2 -14.2 10.5 -14.2 L21 -12.8',
      lRot: -1.5,
      rRot: 1.5
    },
    proud: {
      lPath: 'M-21 -15.5 L-10.5 -17.4 Q-7.2 -17.2 -4.8 -15.2',
      rPath: 'M4.8 -15.2 Q7.2 -17.2 10.5 -17.4 L21 -15.5',
      lRot: -4,
      rRot: 4
    },
    intense: {
      lPath: 'M-21 -13 L-10.5 -13.2 Q-7 -12.8 -4.4 -10',
      rPath: 'M4.4 -10 Q7 -12.8 10.5 -13.2 L21 -13',
      lRot: 8,
      rRot: -8
    },
    gameover: {
      lPath: 'M-21 -12.6 L-10.5 -12.2 Q-6.8 -11.4 -4.2 -9.4',
      rPath: 'M4.2 -9.4 Q6.8 -11.4 10.5 -12.2 L21 -12.6',
      lRot: 10,
      rRot: -10
    }
  }[mood] || {
    lPath: 'M-21 -12.8 L-10.5 -14.2 Q-7.2 -14.2 -4.8 -12.6',
    rPath: 'M4.8 -12.6 Q7.2 -14.2 10.5 -14.2 L21 -12.8',
    lRot: -1.5,
    rRot: 1.5
  };

  const renderMouth = () => {
    if (talkActive) {
      return (
        <g className="pm-mouth-talk">
          {mood === 'intense' ? (
            <>
              <path d="M-10.5 21.8 Q-4.5 19.3 0 20 Q4.5 19.3 10.5 21.8 Q5 26 0 26.2 Q-5 26 -10.5 21.8 Z" fill="#6d302a" stroke="#4c231f" strokeWidth="1" />
              <path d="M-7.2 21.2 Q0 20.1 7.2 21.2 L6.2 22.6 Q0 21.8 -6.2 22.6 Z" fill="#f3f4f6" />
              <path d="M-9.5 20.6 Q-3.5 18.6 0 19.3 Q3.5 18.6 9.5 20.6" fill="none" stroke="#c27a6b" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M-7.5 25.8 Q0 27.6 7.5 25.8" fill="none" stroke="#cf8c7d" strokeWidth="1.3" strokeLinecap="round" opacity="0.88" />
            </>
          ) : mood === 'proud' ? (
            <>
              <path d="M-10.8 20.6 Q-4 19.2 0 19.8 Q4 19.2 10.8 20.6 Q4.8 26.4 0 26.7 Q-4.8 26.4 -10.8 20.6 Z" fill="#6f332c" stroke="#4e2520" strokeWidth="1" />
              <path d="M-7.8 21.1 Q0 21.8 7.8 21.1 L6.6 22.9 Q0 23.6 -6.6 22.9 Z" fill="#f5f5f4" />
              <path d="M-10 19.8 Q-3.6 18.4 0 19.1 Q3.6 18.4 10 19.8" fill="none" stroke="#c47c6d" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M-7.5 26.1 Q0 27.9 7.5 26.1" fill="none" stroke="#d18e7f" strokeWidth="1.3" strokeLinecap="round" opacity="0.88" />
            </>
          ) : (
            <>
              {/* Proportionate natural speaking mouth with sculpted upper/lower lips */}
              <path d="M-10 21.2 Q-3.8 19.2 0 19.8 Q3.8 19.2 10 21.2 Q4.5 25.6 0 25.9 Q-4.5 25.6 -10 21.2 Z" fill="#6c312b" stroke="#4c231e" strokeWidth="0.95" />
              <path d="M-6.8 21.1 Q0 20.2 6.8 21.1 L5.8 22.4 Q0 21.9 -5.8 22.4 Z" fill="#f1f5f9" />
              <path d="M-9.4 20.3 Q-3.2 18.4 0 19.2 Q3.2 18.4 9.4 20.3" fill="none" stroke="#c27a6b" strokeWidth="1.25" strokeLinecap="round" />
              <path d="M-7 25.4 Q0 27.2 7 25.4" fill="none" stroke="#d18e7f" strokeWidth="1.45" strokeLinecap="round" opacity="0.9" />
            </>
          )}
        </g>
      );
    }

    if (isGameOver) {
      return (
        <g>
          <path d="M-10.2 22.8 Q-3.5 19.4 0 20 Q3.5 19.4 10.2 22.8 Q4.5 21.5 0 21.5 Q-4.5 21.5 -10.2 22.8 Z" fill="#bd7869" opacity="0.88" />
          <path d="M-10.8 23.2 Q0 20.2 10.8 23.2" fill="none" stroke="#4b2420" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M-7.2 24.4 Q0 23.8 7.2 24.4" fill="none" stroke="#d18e7f" strokeWidth="1.4" strokeLinecap="round" opacity="0.72" />
        </g>
      );
    }
    if (mood === 'proud') {
      return (
        <g>
          <path d="M-10.5 20.6 Q-3.5 18.8 0 19.5 Q3.5 18.8 10.5 20.6 Q4.8 23.8 0 24 Q-4.8 23.8 -10.5 20.6 Z" fill="#c77f70" opacity="0.75" />
          <path d="M-10.8 20.8 Q0 25.2 10.8 20.4" fill="none" stroke="#532823" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M-7 21.5 Q0 23.2 7 21.2" fill="none" stroke="#f8fafc" strokeWidth="1.3" strokeLinecap="round" opacity="0.75" />
        </g>
      );
    }
    if (mood === 'intense') {
      return (
        <g>
          <path d="M-10 21.5 Q-3.2 19.5 0 20.1 Q3.2 19.5 10 21.5 Z" fill="#be7768" opacity="0.85" />
          <path d="M-7.4 22.6 Q0 24.2 7.4 22.6 Z" fill="#cf8c7d" opacity="0.82" />
          <path d="M-10.5 22 Q0 20.4 10.5 22" fill="none" stroke="#4d2420" strokeWidth="1.9" strokeLinecap="round" />
        </g>
      );
    }
    // Rest expression matching reference photos: firm horizontal rosy-neutral lips
    return (
      <g>
        <path d="M-10.2 21.4 Q-3.4 19 0 19.8 Q3.4 19 10.2 21.4 L0 21.7 Z" fill="#c27a6b" opacity="0.88" />
        <path d="M-7.8 22.1 Q0 24.8 7.8 22.1 Q0 22.4 -7.8 22.1 Z" fill="#d18e7f" opacity="0.88" />
        <path d="M-10.5 21.5 Q0 21.1 10.5 21.4" fill="none" stroke="#542b25" strokeWidth="1.7" strokeLinecap="round" />
      </g>
    );
  };

  return (
    <div
      data-pm-live-scene="animated"
      data-pm-live-mood={mood}
      className={`relative z-0 overflow-hidden bg-slate-900 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-full block"
        role="presentation"
      >
        <defs>
          {/* Interior gradients */}
          <linearGradient id={id('wall')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d7e1ea" />
            <stop offset="65%" stopColor="#ebf1f5" />
            <stop offset="100%" stopColor="#d3dde6" />
          </linearGradient>
          <linearGradient id={id('ceiling')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c7d2dc" />
            <stop offset="100%" stopColor="#e2e9ef" />
          </linearGradient>
          <linearGradient id={id('floor')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e6ecf1" />
            <stop offset="100%" stopColor="#f5f8fa" />
          </linearGradient>
          <linearGradient id={id('windowSky')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cfe5f5" />
            <stop offset="55%" stopColor="#edf6fc" />
            <stop offset="100%" stopColor="#e2ecd6" />
          </linearGradient>
          <linearGradient id={id('sunBeam')} x1="1" y1="0" x2="0.2" y2="0.9">
            <stop offset="0%" stopColor="#fffbe8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#fffbe8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={id('glass')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d6e7f2" stopOpacity="0.72" />
            <stop offset="50%" stopColor="#eef6fb" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#bdd3e3" stopOpacity="0.68" />
          </linearGradient>
          <linearGradient id={id('tvScreen')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#264366" />
            <stop offset="100%" stopColor="#436e98" />
          </linearGradient>
          {/* Main character gradients (matched to reference photos) */}
          <linearGradient id={id('suitMain')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#233349" />
            <stop offset="52%" stopColor="#192638" />
            <stop offset="100%" stopColor="#101926" />
          </linearGradient>
          <linearGradient id={id('suitLapel')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#283a53" />
            <stop offset="100%" stopColor="#152133" />
          </linearGradient>
          <linearGradient id={id('tie')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#233857" />
            <stop offset="100%" stopColor="#122036" />
          </linearGradient>
          <linearGradient id={id('skin')} x1="0.18" y1="0" x2="0.82" y2="1">
            <stop offset="0%" stopColor="#f4d2ba" />
            <stop offset="58%" stopColor="#e8be9e" />
            <stop offset="100%" stopColor="#d4a07e" />
          </linearGradient>
          <linearGradient id={id('hairCrown')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6e6256" />
            <stop offset="55%" stopColor="#564d44" />
            <stop offset="100%" stopColor="#3f3831" />
          </linearGradient>
          <linearGradient id={id('hairFade')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9a9791" />
            <stop offset="58%" stopColor="#c9c7c3" />
            <stop offset="100%" stopColor="#e4c3a8" />
          </linearGradient>
          <linearGradient id={id('denim')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#465e79" />
            <stop offset="100%" stopColor="#2b3d52" />
          </linearGradient>
          <linearGradient id={id('blazer')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9e8e7c" />
            <stop offset="100%" stopColor="#7c6e5e" />
          </linearGradient>
          <radialGradient id={id('goVignette')} cx="50%" cy="45%" r="65%">
            <stop offset="40%" stopColor="#1a060a" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#2a060c" stopOpacity="0.68" />
          </radialGradient>
        </defs>

        {/* ==================== 1. KORMÁNYABLAK INTERIOR BACKGROUND ==================== */}
        <rect x="0" y="0" width="640" height="360" fill={`url(#${id('wall')})`} />

        {/* Ceiling with perspective grid */}
        <polygon points="0,0 640,0 640,126 0,108" fill={`url(#${id('ceiling')})`} />
        <g stroke="#b8c4cf" strokeWidth="1" opacity="0.7">
          <line x1="0" y1="34" x2="640" y2="42" />
          <line x1="0" y1="68" x2="640" y2="82" />
          <line x1="90" y1="0" x2="40" y2="110" />
          <line x1="210" y1="0" x2="195" y2="112" />
          <line x1="330" y1="0" x2="340" y2="116" />
          <line x1="450" y1="0" x2="480" y2="121" />
          <line x1="570" y1="0" x2="615" y2="125" />
        </g>
        {/* Recessed LED panels */}
        <polygon points="108,16 178,19 172,44 98,40" fill="#f8fcff" stroke="#cbd5e1" strokeWidth="1.2" />
        <polygon points="274,10 342,12 339,35 269,32" fill="#f8fcff" stroke="#cbd5e1" strokeWidth="1.2" />
        <polygon points="434,26 492,29 496,50 436,47" fill="#f8fcff" stroke="#cbd5e1" strokeWidth="1.2" />
        <polygon points="562,16 616,19 624,42 568,38" fill="#f8fcff" stroke="#cbd5e1" strokeWidth="1.2" />

        {/* Floor tiles */}
        <polygon points="0,248 640,248 640,360 0,360" fill={`url(#${id('floor')})`} />
        <g stroke="#d5dfe7" strokeWidth="1" opacity="0.8">
          <line x1="0" y1="274" x2="640" y2="274" />
          <line x1="0" y1="306" x2="640" y2="306" />
          <line x1="0" y1="342" x2="640" y2="342" />
          <line x1="120" y1="248" x2="45" y2="360" />
          <line x1="250" y1="248" x2="215" y2="360" />
          <line x1="380" y1="248" x2="395" y2="360" />
          <line x1="510" y1="248" x2="575" y2="360" />
        </g>

        {/* Sunlit windows (center-right + far right) */}
        <g>
          <rect x="356" y="106" width="128" height="128" fill={`url(#${id('windowSky')})`} stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="400" y1="106" x2="400" y2="234" stroke="#cbd5e1" strokeWidth="4" />
          <line x1="444" y1="106" x2="444" y2="234" stroke="#cbd5e1" strokeWidth="4" />
          <line x1="356" y1="168" x2="484" y2="168" stroke="#cbd5e1" strokeWidth="4" />
          {/* Distant soft city silhouettes */}
          <rect x="360" y="182" width="22" height="50" fill="#cadce8" opacity="0.7" />
          <rect x="406" y="192" width="30" height="40" fill="#d1e0e8" opacity="0.6" />
          {/* Rightmost window */}
          <rect x="576" y="96" width="64" height="132" fill={`url(#${id('windowSky')})`} stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="608" y1="96" x2="608" y2="228" stroke="#cbd5e1" strokeWidth="4" />
          <line x1="576" y1="158" x2="640" y2="158" stroke="#cbd5e1" strokeWidth="4" />
          {/* Foliage outside right window */}
          <ellipse cx="620" cy="206" rx="28" ry="20" fill="#b7d2a8" opacity="0.65" />
          <ellipse cx="590" cy="212" rx="22" ry="15" fill="#c7dfb6" opacity="0.6" />
        </g>

        {/* Soft sunlight stream */}
        <polygon points="484,106 360,260 440,360 640,260 640,106" fill={`url(#${id('sunBeam')})`} />

        {/* Back center curved counter */}
        <g>
          <path d="M180 120 Q290 126 355 110 L355 138 Q290 152 180 144 Z" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.4" />
          <rect x="190" y="160" width="160" height="52" fill={`url(#${id('glass')})`} stroke="#8ca2b5" strokeWidth="1.2" />
          <line x1="258" y1="160" x2="258" y2="212" stroke="#8ca2b5" strokeWidth="1.2" />
          <path d="M184 212 Q285 218 355 208 L355 268 Q285 276 184 270 Z" fill="#eef3f7" stroke="#94a3b8" strokeWidth="1.4" />
          <path d="M184 226 Q285 232 355 222 L355 238 Q285 248 184 242 Z" fill="#2a4a6e" opacity="0.88" />
          {/* Background potted plant */}
          <g transform="translate(335, 198)">
            <polygon points="-7,22 7,22 5,36 -5,36" fill="#d9e2ea" stroke="#8ca0b2" strokeWidth="1" />
            <path d="M0 22 Q-12 6 -16 14 M0 22 Q-8 0 -4 -4 M0 22 Q8 2 14 -2 M0 22 Q12 10 17 15" fill="none" stroke="#4f8357" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        </g>

        {/* White structural pillar + ceiling-mounted queue/analytics TV */}
        <g>
          <polygon points="462,88 538,76 566,92 566,260 462,260" fill="#e8eef3" stroke="#9aaaba" strokeWidth="1.5" />
          <polygon points="462,88 538,76 538,260 462,260" fill="#f3f7fa" stroke="#a6b4c3" strokeWidth="1" />
          {/* Mounting pole */}
          <rect x="490" y="24" width="6" height="24" fill="#334155" />
          <rect x="482" y="22" width="22" height="4" fill="#1e293b" />
          {/* Dark-bezel TV */}
          <g transform="translate(446, 42) skewY(-8)">
            <rect x="0" y="0" width="84" height="58" rx="3" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            <rect x="4" y="4" width="76" height="50" rx="1.5" fill={`url(#${id('tvScreen')})`} />
            {/* Donut chart + live bars (no quote chars) */}
            <g className="pm-screen-pulse">
              <circle cx="22" cy="24" r="11" fill="none" stroke="#6495c4" strokeWidth="4.5" />
              <path d="M22 13 A11 11 0 0 1 33 24" fill="none" stroke="#9fe0c4" strokeWidth="4.5" />
              <path d="M33 24 A11 11 0 0 1 20 34.8" fill="none" stroke="#85c4f8" strokeWidth="4.5" />
              <rect x="42" y="13" width="30" height="3.5" rx="1" fill="#9bd0ff" opacity="0.85" />
              <rect x="42" y="20" width="22" height="3.5" rx="1" fill="#9bd0ff" opacity="0.65" />
              <rect x="42" y="27" width="28" height="3.5" rx="1" fill="#9fe0c4" opacity="0.75" />
              <rect x="12" y="42" width="60" height="2.2" rx="1" fill="#cbd5e1" opacity="0.55" />
              <rect x="12" y="47" width="38" height="2.2" rx="1" fill="#cbd5e1" opacity="0.4" />
            </g>
            {/* Subtle glossy reflection */}
            <polygon points="4,4 38,4 16,54 4,54" fill="#ffffff" opacity="0.08" />
          </g>
        </g>

        {/* Right potted indoor palm */}
        <g transform="translate(592, 232)">
          <polygon points="-11,22 11,22 8,44 -8,44" fill="#dfe6ec" stroke="#8fa1b2" strokeWidth="1.2" />
          <path d="M0 22 Q-18 -8 -28 2 M0 22 Q-10 -22 -18 -26 M0 22 Q-2 -26 4 -30 M0 22 Q12 -18 22 -22 M0 22 Q20 -6 30 0 M0 22 Q-22 8 -26 20" fill="none" stroke="#4f8357" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M-24 -2 Q-14 -4 -8 4 M-14 -24 Q-8 -16 -4 -8 M16 -18 Q10 -12 6 -4 M24 -2 Q16 -2 10 6" fill="none" stroke="#6aa06f" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Blue & gray waiting-room chairs (far right) */}
        <g transform="translate(552, 224)">
          <rect x="6" y="34" width="76" height="5" fill="#64748b" />
          <path d="M4 18 Q6 10 18 10 L36 10 Q42 10 42 18 L40 42 L2 42 Z" fill="#5b84ab" stroke="#365370" strokeWidth="1.3" />
          <path d="M0 40 L42 40 L40 50 L4 50 Z" fill="#466b8f" stroke="#2c445c" strokeWidth="1.2" />
          <path d="M46 18 Q48 10 60 10 L78 10 Q84 10 84 18 L82 42 L44 42 Z" fill="#bcc6d0" stroke="#7c8b99" strokeWidth="1.3" />
          <path d="M42 40 L84 40 L82 50 L46 50 Z" fill="#9eaab6" stroke="#6a7987" strokeWidth="1.2" />
          <line x1="12" y1="50" x2="8" y2="74" stroke="#475569" strokeWidth="3" />
          <line x1="34" y1="50" x2="36" y2="74" stroke="#475569" strokeWidth="3" />
          <line x1="54" y1="50" x2="50" y2="74" stroke="#475569" strokeWidth="3" />
          <line x1="76" y1="50" x2="80" y2="74" stroke="#475569" strokeWidth="3" />
        </g>

        {/* Left curved foreground Kormányablak counter desk */}
        <g>
          {/* Curved soffit above counter */}
          <path d="M0 64 Q146 66 170 46 L170 100 Q146 116 0 112 Z" fill="#f1f5f9" stroke="#93a3b5" strokeWidth="1.6" />
          <path d="M0 102 Q146 105 170 88 L170 100 Q146 116 0 112 Z" fill="#dde5ed" />
          {/* Dark recessed niche */}
          <rect x="0" y="106" width="126" height="92" fill="#46607d" />
          {/* Frosted glass divider panels */}
          <rect x="0" y="140" width="58" height="72" fill={`url(#${id('glass')})`} stroke="#8ca1b5" strokeWidth="1.3" />
          <rect x="60" y="140" width="90" height="72" fill={`url(#${id('glass')})`} stroke="#8ca1b5" strokeWidth="1.3" />
          {/* Dark monitor backs on counter */}
          <rect x="86" y="190" width="38" height="24" rx="2" fill="#3b4958" stroke="#1e293b" strokeWidth="1.2" />
          <rect x="102" y="214" width="6" height="5" fill="#1e293b" />
          {/* Curved white counter body + navy stripe */}
          <path d="M0 206 Q116 208 176 232 L176 242 Q116 218 0 216 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
          <path d="M0 216 Q116 218 176 242 L176 312 Q116 290 0 288 Z" fill="#e5edf4" stroke="#94a3b8" strokeWidth="1.4" />
          <path d="M0 236 Q116 238 176 262 L176 286 Q116 264 0 262 Z" fill="#2b4e73" />
          {/* Left potted plant */}
          <g transform="translate(18, 178)">
            <polygon points="-10,20 10,20 7,34 -7,34" fill="#d9e2ea" stroke="#8ca0b2" strokeWidth="1" />
            <path d="M0 20 Q-14 0 -22 8 M0 20 Q-10 -12 -14 -16 M0 20 Q0 -18 4 -22 M0 20 Q12 -10 18 -14 M0 20 Q16 4 22 10" fill="none" stroke="#4f8357" strokeWidth="3.2" strokeLinecap="round" />
          </g>
          {/* Silver freestanding info sign pedestal */}
          <g transform="translate(58, 224)">
            <line x1="0" y1="36" x2="0" y2="112" stroke="#8b99a8" strokeWidth="3.5" />
            <polygon points="-24,114 24,114 28,120 -28,120" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.2" />
            <g transform="rotate(-3)">
              <rect x="-24" y="-12" width="48" height="52" rx="2" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" />
              <rect x="-19" y="-7" width="38" height="42" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
              <rect x="-15" y="-3" width="30" height="5" fill="#2b4e73" />
              <rect x="-15" y="6" width="12" height="10" fill="#cbd5e1" />
              <line x1="0" y1="8" x2="15" y2="8" stroke="#94a3b8" strokeWidth="2" />
              <line x1="0" y1="13" x2="13" y2="13" stroke="#94a3b8" strokeWidth="2" />
              <line x1="-15" y1="22" x2="15" y2="22" stroke="#94a3b8" strokeWidth="2" />
              <line x1="-15" y1="27" x2="10" y2="27" stroke="#94a3b8" strokeWidth="2" />
            </g>
          </g>
        </g>

        {/* ==================== 2. BROADCAST CREW (RIGHT) ==================== */}
        {/* 2a. Cameraman with smartphone gimbal */}
        <g transform="translate(426, 200)">
          <g className="pm-crew-breathe">
          {/* Legs (dark jeans) */}
          <path d="M-24 88 L26 88 L29 162 L4 162 L1 112 L-3 162 L-27 162 Z" fill="#32465c" stroke="#1b2633" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Gray hoodie torso */}
          <path d="M-30 16 Q-26 2 0 0 Q26 2 30 16 L33 94 L-32 94 Z" fill="#b8c0c8" stroke="#334155" strokeWidth="1.8" />
          {/* Hoodie drawstring & front pocket shadow */}
          <line x1="-6" y1="14" x2="-6" y2="34" stroke="#64748b" strokeWidth="1.4" />
          <line x1="6" y1="14" x2="6" y2="34" stroke="#64748b" strokeWidth="1.4" />
          {/* Dark denim vest panels */}
          <path d="M-28 12 Q-20 4 -10 2 L-8 92 L-30 92 Z" fill={`url(#${id('denim')})`} stroke="#1e293b" strokeWidth="1.6" />
          <path d="M28 12 Q20 4 10 2 L8 92 L30 92 Z" fill={`url(#${id('denim')})`} stroke="#1e293b" strokeWidth="1.6" />
          {/* Backpack strap hint */}
          <path d="M-24 6 Q-28 32 -28 54" fill="none" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M24 6 Q28 32 28 54" fill="none" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
          {/* Left sleeve resting down */}
          <path d="M26 14 Q44 36 42 78 L27 80 Q24 52 18 32 Z" fill="#b0b9c2" stroke="#334155" strokeWidth="1.6" />
          {/* Right arm reaching up holding gimbal */}
          <path d="M-24 18 Q-44 46 -40 62 L-22 60 Q-16 40 -14 26 Z" fill="#aeb7c0" stroke="#334155" strokeWidth="1.6" />
          {/* Neck */}
          <rect x="-8" y="-14" width="16" height="17" rx="3" fill="#e5b898" stroke="#855a3e" strokeWidth="1.4" />
          {/* Head */}
          <g transform="translate(0, -34)">
            <ellipse cx="-17" cy="2" rx="3.8" ry="5.5" fill="#e5b898" stroke="#855a3e" strokeWidth="1.2" />
            <ellipse cx="17" cy="2" rx="3.8" ry="5.5" fill="#e5b898" stroke="#855a3e" strokeWidth="1.2" />
            <path d="M-16 -8 C-16 -22 -9 -26 0 -26 C9 -26 16 -22 16 -8 L15 7 C14 17 8 23 0 23 C-8 23 -14 17 -15 7 Z" fill="#eec4a6" stroke="#855a3e" strokeWidth="1.5" />
            {/* Tousled brown hair */}
            <path d="M-17 -5 C-19 -20 -11 -31 0 -30 C11 -31 19 -20 17 -5 C15 -14 8 -18 0 -17 C-8 -18 -15 -14 -17 -5 Z" fill="#634532" stroke="#332016" strokeWidth="1.5" />
            <path d="M-10 -27 L-4 -33 L4 -27 L11 -31 L14 -21" fill="#6e4d37" stroke="#332016" strokeWidth="1.2" strokeLinejoin="round" />
            {/* Brows & eyes */}
            <path d="M-11 -6 Q-7 -8 -3 -6" fill="none" stroke="#4a3324" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M3 -6 Q7 -8 11 -6" fill="none" stroke="#4a3324" strokeWidth="2.1" strokeLinecap="round" />
            <g className="pm-blink" style={{ transformOrigin: '0px -1px' }}>
              <ellipse cx="-6.8" cy="-1" rx="3" ry="2.4" fill="#ffffff" stroke="#5b3b29" strokeWidth="0.8" />
              <ellipse cx="6.8" cy="-1" rx="3" ry="2.4" fill="#ffffff" stroke="#5b3b29" strokeWidth="0.8" />
              <circle cx="-7.5" cy="-1" r="1.6" fill="#2c3e50" />
              <circle cx="6.1" cy="-1" r="1.6" fill="#2c3e50" />
            </g>
            {/* Nose & calm slight smile */}
            <path d="M-1 0 L-2 6 Q0 7.5 2 6" fill="none" stroke="#99684b" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M-5 12.5 Q0 15 5 12.2" fill="none" stroke="#7c4a38" strokeWidth="1.5" strokeLinecap="round" />
          </g>
          {/* Handheld Smartphone Gimbal aimed left toward Miniszterelnök úr */}
          <g transform="translate(-38, 12)">
            <g className="pm-gimbal-sway">
            {/* Handle */}
            <rect x="-4" y="14" width="8" height="36" rx="2.5" fill="#1e293b" stroke="#0f172a" strokeWidth="1.4" />
            {/* Hand gripping handle */}
            <path d="M-6 26 Q-8 22 0 22 Q8 22 7 30 L5 40 Q0 42 -6 38 Z" fill="#eec4a6" stroke="#855a3e" strokeWidth="1.3" />
            {/* Gimbal arm & motor */}
            <path d="M0 14 L-12 6 L-12 -18 L2 -22" fill="none" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="-12" cy="6" r="4" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />
            {/* Smartphone body */}
            <rect x="-18" y="-32" width="38" height="22" rx="3" fill="#27323f" stroke="#0f172a" strokeWidth="1.6" />
            <rect x="-13" y="-29" width="24" height="16" rx="1" fill="#3a4c61" />
            {/* Live recording tally dot */}
            <circle cx="14.5" cy="-21" r="3" fill="#ef4444" className="pm-rec-blink" />
            </g>
          </g>
          </g>
        </g>

        {/* 2b. Assistant with tablet & stylus */}
        <g transform="translate(520, 212)">
          <g className="pm-assistant-nod">
          {/* Dark trousers */}
          <path d="M-21 82 L21 82 L26 150 L4 150 L0 108 L-4 150 L-26 150 Z" fill="#253242" stroke="#111827" strokeWidth="1.8" strokeLinejoin="round" />
          {/* White blouse */}
          <polygon points="-13,-4 13,-4 4,76 -6,76" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          {/* Taupe-beige blazer */}
          <path d="M-24 6 Q-18 -2 -10 -4 L-6 84 L-26 84 Z" fill={`url(#${id('blazer')})`} stroke="#453c33" strokeWidth="1.6" />
          <path d="M24 6 Q18 -2 10 -4 L6 84 L26 84 Z" fill={`url(#${id('blazer')})`} stroke="#453c33" strokeWidth="1.6" />
          {/* Left sleeve bent holding tablet */}
          <path d="M22 6 Q40 28 32 62 L18 58 Q22 36 14 20 Z" fill="#8b7c6c" stroke="#453c33" strokeWidth="1.5" />
          {/* Right sleeve holding stylus */}
          <path d="M-22 6 Q-36 30 -24 52 L-10 46 Q-16 32 -12 18 Z" fill="#8b7c6c" stroke="#453c33" strokeWidth="1.5" />
          {/* Neck */}
          <rect x="-7" y="-16" width="14" height="17" rx="3" fill="#efd0b8" stroke="#8c6247" strokeWidth="1.3" />
          {/* Head */}
          <g transform="translate(0, -34)">
            {/* Back of chin-length dark bob */}
            <path d="M-19 -8 C-21 -24 -12 -31 0 -31 C12 -31 21 -24 19 -8 L21 15 Q16 20 12 16 L-12 16 Q-16 20 -21 15 Z" fill="#4f392c" stroke="#2c1d15" strokeWidth="1.5" />
            <path d="M-14 -7 C-14 -19 -8 -23 0 -23 C8 -23 14 -19 14 -7 L13 6 C12 15 6 20 0 20 C-6 20 -12 15 -13 6 Z" fill="#f5d7bf" stroke="#8c6247" strokeWidth="1.4" />
            {/* Front bob side sweep */}
            <path d="M-16 -7 C-14 -18 -5 -24 4 -24 C10 -24 16 -18 16 -8 C11 -14 2 -18 -7 -13 C-12 -10 -14 -5 -16 6 Z" fill="#594032" stroke="#2c1d15" strokeWidth="1.1" />
            {/* Subtle brows & eyes */}
            <path d="M-10 -5 Q-6.5 -7 -3 -5" fill="none" stroke="#3f2c21" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M3 -5 Q6.5 -7 10 -5" fill="none" stroke="#3f2c21" strokeWidth="1.8" strokeLinecap="round" />
            <g className="pm-blink" style={{ transformOrigin: '0px -0.5px' }}>
              <ellipse cx="-6.2" cy="-0.5" rx="2.8" ry="2.2" fill="#ffffff" stroke="#5b3b29" strokeWidth="0.7" />
              <ellipse cx="6.2" cy="-0.5" rx="2.8" ry="2.2" fill="#ffffff" stroke="#5b3b29" strokeWidth="0.7" />
              <circle cx="-6.8" cy="-0.5" r="1.5" fill="#2c2018" />
              <circle cx="5.6" cy="-0.5" r="1.5" fill="#2c2018" />
            </g>
            {/* Nose & composed slight smile */}
            <path d="M-1 0.5 L-2 6 Q0 7.2 1.8 6" fill="none" stroke="#a67456" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M-4.5 12 Q0 14.5 4.5 11.8" fill="none" stroke="#9e5b52" strokeWidth="1.4" strokeLinecap="round" />
          </g>
          {/* Tablet & stylus pen */}
          <g transform="translate(-8, 48)">
            <polygon points="-32,-4 18,4 28,28 -22,22" fill="#64748b" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
            <polygon points="-28,-1 15,5 23,24 -20,19" fill="#94a3b8" opacity="0.55" />
            {/* Hand holding stylus */}
            <ellipse cx="-16" cy="4" rx="6" ry="4.5" fill="#f5d7bf" stroke="#8c6247" strokeWidth="1.1" />
            <line x1="-18" y1="-10" x2="-12" y2="8" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          </g>
        </g>

        {/* ==================== 3. MAIN CHARACTER: MINISZTERELNÖK ÚR ==================== */}
        <g transform="translate(226, 200)">
          <g className="pm-breathe">
          {/* Lean sculpted neck painted behind jacket & shirt collar so collar wraps naturally */}
          <g>
            <path d="M-16 -46 L16 -46 L19 -14 L-19 -14 Z" fill={`url(#${id('skin')})`} stroke="#8c5e42" strokeWidth="1.5" />
            {/* Jaw shadow on neck */}
            <path d="M-16 -44 Q0 -28 16 -44 L15.5 -34 Q0 -18 -15.5 -34 Z" fill="#b88464" opacity="0.46" />
            {/* Subtle neck tendon shading */}
            <path d="M-10 -34 Q-5.5 -27 -2 -20" fill="none" stroke="#c39172" strokeWidth="1.3" strokeLinecap="round" opacity="0.38" />
            <path d="M10 -34 Q5.5 -27 2 -20" fill="none" stroke="#c39172" strokeWidth="1.3" strokeLinecap="round" opacity="0.38" />
          </g>

          {/* Torso & tailored athletic midnight-navy suit jacket (crisper squared shoulders) */}
          <path
            d="M-47 162 L-45 102 L-53 40 Q-54 -4 -44 -16 L-18 -29 L18 -29 L44 -16 Q54 -4 53 40 L46 102 L48 162 Z"
            fill={`url(#${id('suitMain')})`}
            stroke="#0b121c"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Subtle shoulder structure seams */}
          <path d="M-46 -13 Q-36 -21 -21 -28" fill="none" stroke="#314663" strokeWidth="1.2" opacity="0.55" />
          <path d="M46 -13 Q36 -21 21 -28" fill="none" stroke="#314663" strokeWidth="1.2" opacity="0.55" />

          {/* Crisp white spread-collar shirt V-front */}
          <polygon points="-17,-31 19,-31 2,74 -6,74" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          {/* Tight spread collar wings wrapping cleanly around the neck */}
          <polygon points="-17,-36 -1,-13 -16,0 -21,-22" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.1" strokeLinejoin="round" />
          <polygon points="19,-36 3,-13 18,0 23,-22" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.1" strokeLinejoin="round" />

          {/* Compact dark navy knit tie with subtle knot dimple */}
          <polygon points="-5,-18 7,-18 8.5,-9 1,-2 -6.5,-9" fill={`url(#${id('tie')})`} stroke="#0a121d" strokeWidth="1.1" />
          <path d="M-1 -7.5 L1 -2 L3 -7.5" fill="none" stroke="#0b1524" strokeWidth="1.4" opacity="0.85" />
          <polygon points="-5.5,-8 7.5,-8 10.5,80 1,92 -8.5,80" fill={`url(#${id('tie')})`} stroke="#0a121d" strokeWidth="1.2" />
          <line x1="-0.5" y1="-2" x2="-2.5" y2="78" stroke="#3e5e87" strokeWidth="1.2" opacity="0.32" />

          {/* Narrow crisp notched suit lapels */}
          <path d="M-20 -31 L-5 74 L-26 36 L-19 20 L-32 6 L-24 -18 Z" fill={`url(#${id('suitLapel')})`} stroke="#0b121c" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M22 -31 L7 74 L28 36 L21 20 L34 6 L26 -18 Z" fill={`url(#${id('suitLapel')})`} stroke="#0b121c" strokeWidth="1.8" strokeLinejoin="round" />

          {/* Subtle front seam, fastened top button, lower button & tailored pockets */}
          <line x1="1" y1="78" x2="1" y2="162" stroke="#0a121d" strokeWidth="1.6" />
          <circle cx="-4" cy="98" r="3.4" fill="#172334" stroke="#070d16" strokeWidth="1" />
          <circle cx="-3.5" cy="124" r="3" fill="#172334" stroke="#070d16" strokeWidth="0.9" opacity="0.85" />
          {/* Viewer-right breast welt pocket */}
          <rect x="20" y="54" width="21" height="3.2" rx="1" fill="#0d1521" stroke="#324763" strokeWidth="0.6" />
          {/* Viewer-left double/ticket + flap pocket detail (matching reference) */}
          <rect x="-40" y="108" width="21" height="3" rx="0.8" fill="#0d1521" stroke="#2c4059" strokeWidth="0.6" opacity="0.85" />
          <rect x="-40" y="121" width="23" height="4.5" rx="0.8" fill="#0d1521" stroke="#2c4059" strokeWidth="0.6" opacity="0.85" />

          {/* Sleek black clip-on lavalier mic clipped to inner edge of viewer-right lapel */}
          <g transform="translate(16, 22)">
            <path d="M0 0 Q4 12 1.5 28 Q0 38 3 46" fill="none" stroke="#0a1019" strokeWidth="1.3" />
            <rect x="-3.4" y="-6.5" width="7.2" height="10" rx="2.4" fill="#18212e" stroke="#020617" strokeWidth="1.1" />
            <ellipse cx="0.2" cy="-5.8" rx="3.4" ry="2.4" fill="#2f3d4f" stroke="#020617" strokeWidth="0.9" />
            <rect x="-1.6" y="3.5" width="4" height="4.2" fill="#475569" />
          </g>

          {/* Viewer-right arm raised in rhetorical open-palm gesture */}
          <g className={isGameOver ? '' : 'pm-gesture-hand'} style={{ transformOrigin: '45px 6px' }}>
            {/* Upper/forearm navy sleeve */}
            <path
              d="M42 -10 Q62 14 66 50 Q78 54 102 38 L110 55 Q84 76 56 70 Q42 66 41 46 Z"
              fill={`url(#${id('suitMain')})`}
              stroke="#0b121c"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            {/* Crisp white shirt cuff */}
            <polygon points="100,36 111,53 117,49 106,33" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.1" />
            {/* Open gesturing hand */}
            <g transform="translate(115, 40) rotate(-20)">
              <path
                d="M-6 2 Q2 -8 14 -6 L24 -12 Q29 -13 28 -8 L19 0 L31 -3 Q35 -2 33 2 L20 6 L30 7 Q33 9 30 12 L17 11 L24 15 Q26 18 22 19 L10 15 Q0 16 -6 10 Z"
                fill={`url(#${id('skin')})`}
                stroke="#8e5e43"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              {/* Thumb up-pointing */}
              <path d="M-2 -1 Q-4 -14 3 -19 Q8 -20 8 -14 L6 -4" fill={`url(#${id('skin')})`} stroke="#8e5e43" strokeWidth="1.35" strokeLinecap="round" />
            </g>
          </g>

          {/* Viewer-left arm bent across waist */}
          <g>
            <path
              d="M-47 -8 Q-68 30 -64 72 Q-60 96 -32 96 L-11 94 L-11 76 L-36 74 Q-44 70 -42 52 L-37 14 Z"
              fill={`url(#${id('suitMain')})`}
              stroke="#0b121c"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            {/* White shirt cuff peeking */}
            <polygon points="-17,76 -9,77 -9,94 -17,94" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.1" />
            {/* Resting hand with articulated fingers */}
            <path
              d="M-11 78 Q5 76 15 82 L22 86 Q23 90 18 90 L8 87 L17 93 Q18 97 13 97 L-2 92 L-11 95 Z"
              fill={`url(#${id('skin')})`}
              stroke="#8e5e43"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </g>

          {/* ==================== HEAD (High-likeness portrait matching reference photos) ==================== */}
          <g transform="translate(1, -76) rotate(-0.6)">
            {/* Sleeker prominent ears with warm reddish-peach contour */}
            <path d="M-28.5 -9 C-36.5 -11.5 -38 2 -32.8 10.5 C-30.5 14 -27.5 13.2 -26.2 9" fill="#e5af93" stroke="#8a5a3f" strokeWidth="1.5" />
            <path d="M-32.8 -5.5 C-35 -2 -34.2 5.5 -31 9.2" fill="none" stroke="#b9785d" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M-30.5 -2 Q-28.6 1.5 -30.2 5.5" fill="none" stroke="#a6684f" strokeWidth="1" strokeLinecap="round" />

            <path d="M28.5 -9 C36.5 -11.5 38 2 32.8 10.5 C30.5 14 27.5 13.2 26.2 9" fill="#e5af93" stroke="#8a5a3f" strokeWidth="1.5" />
            <path d="M32.8 -5.5 C35 -2 34.2 5.5 31 9.2" fill="none" stroke="#b9785d" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M30.5 -2 Q28.6 1.5 30.2 5.5" fill="none" stroke="#a6684f" strokeWidth="1" strokeLinecap="round" />

            {/* Lean rectangular / square-oval face with strong jaw & slightly squared chin */}
            <path
              d="M-29 -24 C-29 -41 -18 -48 0 -48 C18 -48 29 -41 29 -24 L29.5 1 C29 10 26.5 17 24 22 C20 30 15.2 36 10.4 38.5 C6.5 40.3 3.4 40.8 0 40.8 C-3.4 40.8 -6.5 40.3 -10.4 38.5 C-15.2 36 -20 30 -24 22 C-26.5 17 -29 10 -29.5 1 Z"
              fill={`url(#${id('skin')})`}
              stroke="#84563b"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* Soft cheekbone hollows & jaw contour shading */}
            <path d="M-24.2 2 Q-19 12.5 -13 18" fill="none" stroke="#c79272" strokeWidth="1.9" strokeLinecap="round" opacity="0.26" />
            <path d="M24.2 2 Q19 12.5 13 18" fill="none" stroke="#c79272" strokeWidth="1.9" strokeLinecap="round" opacity="0.26" />
            <path d="M-25.5 8 Q-23.5 20 -13.5 32.5" fill="none" stroke="#d09e7e" strokeWidth="1.4" strokeLinecap="round" opacity="0.25" />
            <path d="M25.5 8 Q23.5 20 13.5 32.5" fill="none" stroke="#d09e7e" strokeWidth="1.4" strokeLinecap="round" opacity="0.25" />

            {/* Light salt-and-pepper 2-day stubble wash (upper lip, cheeks, jaw, chin edge) */}
            <path
              d="M-23.8 14 C-22.2 26.8 -13.8 38 0 39.2 C13.8 38 22.2 26.8 23.8 14 L18.5 16 C16.5 27 10 34.2 0 35.2 C-10 34.2 -16.5 27 -18.5 16 Z"
              fill="#72685f"
              opacity="0.16"
            />
            <path d="M-10.5 13 Q0 10.8 10.5 13 Q9.2 17.8 0 18.2 Q-9.2 17.8 -10.5 13 Z" fill="#786d64" opacity="0.1" />
            {/* Signature dark soul-patch tuft under lower lip */}
            <path d="M-4.3 25.8 Q0 24.8 4.3 25.8 Q3.4 30.8 0 31.3 Q-3.4 30.8 -4.3 25.8 Z" fill="#5c4d42" opacity="0.56" />
            {/* Subtle chin stipple ticks (taupe & silver-gray) */}
            <g strokeWidth="0.85" strokeLinecap="round">
              <path d="M-8.8 33.8 L-8.4 35.2 M-4.8 35.5 L-4.6 37 M-0.8 36.2 L-0.8 37.8 M3 36 L3.2 37.6 M7 35 L7.4 36.5 M10.2 33.4 L10.6 34.8" stroke="#6d6258" opacity="0.4" />
              <path d="M-15 28 L-14.2 29.3 M-17.8 23 L-16.8 24.3 M15 28 L14.2 29.3 M17.8 23 L16.8 24.3" stroke="#6d6258" opacity="0.3" />
              <path d="M-6.8 36.8 L-6.4 38 M1 34 L1.2 35.2 M5 37.2 L5.4 38.2 M-3 33.6 L-2.8 34.8" stroke="#c8c3bd" opacity="0.42" />
            </g>

            {/* Subtle horizontal forehead lines */}
            <path
              d="M-15 -28.5 Q0 -30.5 15 -28.5"
              fill="none"
              stroke="#be8c6e"
              strokeWidth="0.95"
              strokeLinecap="round"
              opacity={mood === 'intense' || isGameOver ? 0.52 : 0.24}
            />
            <path
              d="M-11 -23.5 Q0 -25 11 -23.5"
              fill="none"
              stroke="#be8c6e"
              strokeWidth="0.9"
              strokeLinecap="round"
              opacity={mood === 'intense' || isGameOver ? 0.45 : 0.18}
            />

            {/* Hair: tight high silver-gray temple fade (smooth skin transition) */}
            <path
              d="M-29.8 -9 L-29.8 -25.5 C-29.8 -36 -27.2 -43 -22.5 -47 L-23.2 -34.5 L-26.2 -19.5 L-27.6 -9 Z"
              fill={`url(#${id('hairFade')})`}
            />
            <path
              d="M29.8 -9 L29.8 -25.5 C29.8 -36 27.2 -43 22.5 -47 L23.2 -34.5 L26.2 -19.5 L27.6 -9 Z"
              fill={`url(#${id('hairFade')})`}
            />
            <path d="M-29.8 -11 L-29.8 -25.5 C-29.8 -36 -27.2 -43 -22.5 -47" fill="none" stroke="#64615c" strokeWidth="1.1" opacity="0.65" />
            <path d="M29.8 -11 L29.8 -25.5 C29.8 -36 27.2 -43 22.5 -47" fill="none" stroke="#64615c" strokeWidth="1.1" opacity="0.65" />

            {/* Hair: naturally rounded/tapered short textured ash-brown crown matching reference */}
            <path
              d="M-28.5 -27.5 C-29.2 -39 -23.5 -50.5 -13.5 -54.5 C-6.5 -58 2 -59 9 -56.5 C17.5 -53.8 24.5 -47 27.5 -38.5 C28.6 -34.5 28.8 -30.5 28.5 -27.5 C24.5 -33.5 19.5 -37.2 12.5 -37.5 C6.5 -37.8 2.8 -37.4 0 -37.4 C-2.8 -37.4 -6.5 -37.8 -12.5 -37.5 C-19.5 -37.2 -24.5 -33.5 -28.5 -27.5 Z"
              fill={`url(#${id('hairCrown')})`}
              stroke="#3a332d"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            {/* Textured swept-up-right ash-blonde / silver highlight strands */}
            <path d="M-20.5 -38 C-14.5 -45 -6 -51.5 2.5 -53.5" fill="none" stroke="#b0a79d" strokeWidth="1.6" strokeLinecap="round" opacity="0.72" />
            <path d="M-12.5 -41 C-5.5 -49 4 -54.2 13.5 -50.5" fill="none" stroke="#ccc6be" strokeWidth="1.35" strokeLinecap="round" opacity="0.66" />
            <path d="M-3 -39.8 C4.5 -47.5 14 -51 21 -43.5" fill="none" stroke="#a69d92" strokeWidth="1.5" strokeLinecap="round" opacity="0.68" />
            <path d="M-16.5 -49.5 C-12 -54 -6 -56.8 -1 -57.2 C4 -58 9 -56 14 -52.5" fill="none" stroke="#857b70" strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
            <path d="M-13.5 -54 L-9.5 -57 L-4.5 -55.2 L0.5 -58.2 L5.8 -55.6 L10.8 -56.2 L15 -52.5" fill="none" stroke="#4f463e" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.82" />
            {/* Short temple silver-gray feather strokes */}
            <line x1="-28.6" y1="-18.5" x2="-27.2" y2="-27" stroke="#dbd8d3" strokeWidth="1.5" strokeLinecap="round" opacity="0.82" />
            <line x1="28.6" y1="-18.5" x2="27.2" y2="-27" stroke="#dbd8d3" strokeWidth="1.5" strokeLinecap="round" opacity="0.82" />
            <line x1="-26.2" y1="-24.5" x2="-25.2" y2="-32.5" stroke="#9e9a94" strokeWidth="1.2" strokeLinecap="round" opacity="0.58" />
            <line x1="26.2" y1="-24.5" x2="25.2" y2="-32.5" stroke="#9e9a94" strokeWidth="1.2" strokeLinecap="round" opacity="0.58" />

            {/* Subtle vertical glabella furrow lines between brows */}
            <path d="M-2.6 -14.2 L-2.3 -9.4" fill="none" stroke="#b68061" strokeWidth="0.9" strokeLinecap="round" opacity={mood === 'intense' || isGameOver ? 0.62 : 0.3} />
            <path d="M2.6 -14.2 L2.3 -9.4" fill="none" stroke="#b68061" strokeWidth="0.9" strokeLinecap="round" opacity={mood === 'intense' || isGameOver ? 0.62 : 0.3} />

            {/* Low-set, straight, medium ash-brown eyebrows (thicker inner brow) */}
            <path
              d={brows.lPath}
              fill="none"
              stroke="#675648"
              strokeWidth="2.6"
              strokeLinecap="round"
              transform={`rotate(${brows.lRot} -12.8 -13.4)`}
            />
            <path
              d={brows.rPath}
              fill="none"
              stroke="#675648"
              strokeWidth="2.6"
              strokeLinecap="round"
              transform={`rotate(${brows.rRot} 12.8 -13.4)`}
            />

            {/* Narrow, deep-set, hooded horizontal eyes with cool slate-gray-blue irises */}
            <g className="pm-blink" style={{ transformOrigin: '0px -7.2px' }}>
              <ellipse cx="-12.5" cy="-7.2" rx="5.8" ry={mood === 'intense' ? 2.0 : 2.3} fill="#f4f6f8" stroke="#5b3d2c" strokeWidth="0.95" />
              <ellipse cx="12.5" cy="-7.2" rx="5.8" ry={mood === 'intense' ? 2.0 : 2.3} fill="#f4f6f8" stroke="#5b3d2c" strokeWidth="0.95" />
              {/* Slate-gray-blue irises */}
              <circle cx="-11.7" cy="-7.2" r="2.2" fill="#5a727c" />
              <circle cx="13.3" cy="-7.2" r="2.2" fill="#5a727c" />
              <circle cx="-11.7" cy="-7.2" r="1.05" fill="#18222a" />
              <circle cx="13.3" cy="-7.2" r="1.05" fill="#18222a" />
              {/* Subtle specular highlights */}
              <circle cx="-10.9" cy="-8" r="0.65" fill="#ffffff" />
              <circle cx="14.1" cy="-8" r="0.65" fill="#ffffff" />
              {/* Pronounced hooded upper eyelid fold */}
              <path d="M-18.8 -9 Q-12.5 -11.6 -6.2 -8.8" fill="none" stroke="#6f4833" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M6.2 -8.8 Q12.5 -11.6 18.8 -9" fill="none" stroke="#6f4833" strokeWidth="1.4" strokeLinecap="round" />
              {/* Subtle overhanging lid shading */}
              <path d="M-18 -10.2 Q-12.5 -12.2 -7 -10" fill="none" stroke="#ba8768" strokeWidth="1.25" strokeLinecap="round" opacity="0.4" />
              <path d="M7 -10 Q12.5 -12.2 18 -10.2" fill="none" stroke="#ba8768" strokeWidth="1.25" strokeLinecap="round" opacity="0.4" />
              {/* Light under-eye crease lines */}
              <path d="M-17 -3.8 Q-12.5 -2.6 -8.2 -4" fill="none" stroke="#bd896b" strokeWidth="0.85" strokeLinecap="round" opacity="0.45" />
              <path d="M8.2 -4 Q12.5 -2.6 17 -3.8" fill="none" stroke="#bd896b" strokeWidth="0.85" strokeLinecap="round" opacity="0.45" />
            </g>

            {/* Straight sculpted nose with soft bridge shading & clear subtle nostrils */}
            <path d="M-2.8 -6 L-3.6 4.8" fill="none" stroke="#c59272" strokeWidth="1.3" strokeLinecap="round" opacity="0.42" />
            <path d="M2.8 -6 L3.6 4.8" fill="none" stroke="#c59272" strokeWidth="1.3" strokeLinecap="round" opacity="0.42" />
            {/* Soft nasal wing contour & tip shadow (no boxy side borders) */}
            <path
              d="M-5.2 6.8 C-5.8 8.8 -4.2 10.6 -1.8 10.8 Q0 11.4 1.8 10.8 C4.2 10.6 5.8 8.8 5.2 6.8"
              fill="#e4b392"
              stroke="#9b6a4d"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path d="M0.3 -5.2 L0.6 6.2" fill="none" stroke="#f7e0cb" strokeWidth="1.7" strokeLinecap="round" opacity="0.72" />
            {/* Clearly visible soft dark oval nostrils */}
            <ellipse cx="-2.6" cy="8.7" rx="1.55" ry="0.9" transform="rotate(-14 -2.6 8.7)" fill="#4d2b1f" opacity="0.72" />
            <ellipse cx="2.7" cy="8.7" rx="1.55" ry="0.9" transform="rotate(14 2.7 8.7)" fill="#4d2b1f" opacity="0.72" />

            {/* Subtle nasolabial folds */}
            <path d="M-9.6 10.4 Q-13.8 17 -13.2 23.8" fill="none" stroke="#b98364" strokeWidth="1.05" strokeLinecap="round" opacity="0.42" />
            <path d="M9.6 10.4 Q13.8 17 13.2 23.8" fill="none" stroke="#b98364" strokeWidth="1.05" strokeLinecap="round" opacity="0.42" />

            {/* Mood- & speaking-reactive mouth */}
            {renderMouth()}
          </g>
          </g>
        </g>

        {/* ==================== 4. LIVE BROADCAST OVERLAY ACCENTS ==================== */}
        {/* Subtle camera viewfinder brackets below top HUD chrome */}
        <g stroke="#ffffff" strokeWidth="1.6" strokeLinecap="square" opacity={isGameOver ? 0.25 : 0.42} fill="none">
          <path d="M16 56 L16 44 L28 44" />
          <path d="M624 56 L624 44 L612 44" />
          <path d="M16 334 L16 346 L28 346" />
          <path d="M624 334 L624 346 L612 346" />
        </g>

        {/* Bottom-left live mic audio EQ meter */}
        {talkActive && (
          <g transform="translate(22, 326)" opacity="0.88">
            <rect x="-4" y="-6" width="22" height="22" rx="2" fill="#0f172a" fillOpacity="0.58" />
            <rect x="0" y="2" width="3.5" height="10" rx="1" fill="#34d399" className="pm-eq-bar-1" />
            <rect x="5.5" y="0" width="3.5" height="12" rx="1" fill="#fbbf24" className="pm-eq-bar-2" />
            <rect x="11" y="3" width="3.5" height="9" rx="1" fill="#34d399" className="pm-eq-bar-3" />
          </g>
        )}

        {/* Game Over darkened crimson cut-feed overlay */}
        {isGameOver && (
          <g>
            <rect x="0" y="0" width="640" height="360" fill={`url(#${id('goVignette')})`} />
            <g opacity="0.16" stroke="#fda4af" strokeWidth="1">
              <line x1="0" y1="60" x2="640" y2="60" />
              <line x1="0" y1="120" x2="640" y2="120" />
              <line x1="0" y1="180" x2="640" y2="180" />
              <line x1="0" y1="240" x2="640" y2="240" />
              <line x1="0" y1="300" x2="640" y2="300" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
});
