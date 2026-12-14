import { CAREER_FINALE_CONFIG } from '../data/offices';
import { buildBrandLogoHorizontalSvgMarkup, buildBrandLogoSvgMarkup } from './storyCard';

export const buildAltCoatOfArmsOutlineMarkup = (clipId) => `
  <g transform="translate(55, 16) rotate(-20)">
    <path d="M-4,-15 C-4,-19 4,-19 4,-15 L3,-5 L11,-2 L11,2 L-11,2 L-11,-2 L-3,-5 Z" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="-11" y="2" width="22" height="3.5" rx="1" fill="none" stroke="#94a3b8" stroke-width="2"/>
  </g>
  <path d="M18,52 A44,36 0 0,1 102,52 Z" fill="none" stroke="#94a3b8" stroke-width="3"/>
  <path d="M12,72 L12,48 L22,48 L26,44 L36,44 L36,72 Z" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="36,72 44,44 52,72" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linejoin="round"/>
  <path d="M51,72 L51,40 L57,40 L60,36 L67,36 L67,72 Z" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="67,72 75,44 83,72" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linejoin="round"/>
  <path d="M83,72 L83,48 L92,48 L96,44 L106,44 L106,72 Z" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linejoin="round"/>
  <path d="M10,70 L18,70 L22,66 L42,66 L46,70 L110,70 L110,87 L10,87 Z" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linejoin="round"/>
  <defs>
    <clipPath id="${clipId}">
      <path d="M8,90 L112,90 L112,155 C112,195 60,224 60,224 C60,224 8,195 8,155 Z"/>
    </clipPath>
  </defs>
  <g clip-path="url(#${clipId})">
    <path d="M8,107 L32,107 L36,102 L54,102 L58,107 L60,107 L60,124 L8,124 Z" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="12" y1="112" x2="56" y2="112" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="12" y1="117" x2="56" y2="117" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M8,141 L32,141 L36,136 L54,136 L58,141 L60,141 L60,158 L8,158 Z" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="12" y1="146" x2="56" y2="146" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="12" y1="151" x2="56" y2="151" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M8,175 L32,175 L36,170 L54,170 L58,175 L60,175 L60,192 L8,192 Z" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="12" y1="180" x2="56" y2="180" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="12" y1="185" x2="56" y2="185" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M16,208 L36,208 L40,203 L56,203 L60,208 L60,224 L16,224 Z" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="22" y1="213" x2="56" y2="213" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M68,185 C68,162 104,162 104,185 L104,225 L68,225 Z" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="72" y1="173" x2="100" y2="173" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="70" y1="178" x2="102" y2="178" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="69" y1="183" x2="103" y2="183" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M58,202 C58,182 88,182 88,202 L88,225 L58,225 Z" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="61" y1="194" x2="85" y2="194" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="59" y1="200" x2="87" y2="200" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="59" y1="206" x2="87" y2="206" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="59" y1="212" x2="87" y2="212" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M84,205 C84,186 114,186 114,205 L114,225 L84,225 Z" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="86" y1="197" x2="111" y2="197" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="85" y1="203" x2="112" y2="203" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="85" y1="209" x2="112" y2="209" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="85" y1="215" x2="112" y2="215" stroke="#94a3b8" stroke-width="1.5"/>
    <polygon points="76,166 74,154 81,159 86,151 91,159 98,154 96,166" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M66,147 C64,142 68,139 72,142 L76,145 C80,136 96,136 99,146 L108,151 C104,154 96,155 86,155 C74,155 68,152 66,147 Z" fill="none" stroke="#94a3b8" stroke-width="2.3" stroke-linejoin="round"/>
    <circle cx="88" cy="145" r="7.5" fill="none" stroke="#94a3b8" stroke-width="2"/>
    <path d="M88,145 C88,143 90,143 90,145 C90,147 86,147 86,144" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
    <line x1="68" y1="141" x2="65" y2="134" stroke="#94a3b8" stroke-width="2"/>
    <circle cx="65" cy="133" r="1.6" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="71" y1="141" x2="70" y2="134" stroke="#94a3b8" stroke-width="2"/>
    <circle cx="70" cy="133" r="1.6" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
    <polygon points="75,135 102,135 105,131 78,131" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
    <polygon points="74,130 101,130 104,126 77,126" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
    <polygon points="76,125 103,125 106,121 79,121" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
    <polygon points="74,120 101,120 104,116 77,116" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
    <polygon points="76,115 103,115 106,111 79,111" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
    <polygon points="74,107 95,101 106,109 85,115" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linejoin="round"/>
    <line x1="82" y1="107" x2="87" y2="111" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="86" y1="106" x2="91" y2="110" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="90" y1="105" x2="95" y2="109" stroke="#94a3b8" stroke-width="1.5"/>
  </g>
  <path d="M8,90 L112,90 L112,155 C112,195 60,224 60,224 C60,224 8,195 8,155 Z" fill="none" stroke="#94a3b8" stroke-width="3.5" stroke-linejoin="round"/>
  <line x1="60" y1="90" x2="60" y2="224" stroke="#94a3b8" stroke-width="3"/>
`;

export const buildAltCoatOfArmsMiniColorMarkup = (clipId) => `
  <g transform="translate(55, 16) rotate(-20)">
    <path d="M-4,-15 C-4,-19 4,-19 4,-15 L3,-5 L11,-2 L11,2 L-11,2 L-11,-2 L-3,-5 Z" fill="#c81e1e" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="-11" y="2" width="22" height="3.5" rx="1" fill="#1e293b" stroke="#000" stroke-width="2"/>
  </g>
  <path d="M18,52 A44,36 0 0,1 102,52 Z" fill="#facc15" stroke="#000" stroke-width="3"/>
  <path d="M12,72 L12,48 L22,48 L26,44 L36,44 L36,72 Z" fill="#facc15" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="36,72 44,44 52,72" fill="#facc15" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
  <path d="M51,72 L51,40 L57,40 L60,36 L67,36 L67,72 Z" fill="#facc15" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="67,72 75,44 83,72" fill="#facc15" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
  <path d="M83,72 L83,48 L92,48 L96,44 L106,44 L106,72 Z" fill="#facc15" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
  <path d="M10,70 L18,70 L22,66 L42,66 L46,70 L110,70 L110,87 L10,87 Z" fill="#facc15" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
  <defs>
    <clipPath id="${clipId}">
      <path d="M8,90 L112,90 L112,155 C112,195 60,224 60,224 C60,224 8,195 8,155 Z"/>
    </clipPath>
  </defs>
  <g clip-path="url(#${clipId})">
    <rect x="8" y="90" width="52" height="136" fill="#c81e1e"/>
    <path d="M8,107 L32,107 L36,102 L54,102 L58,107 L60,107 L60,124 L8,124 Z" fill="#ffffff" stroke="#000" stroke-width="2.5"/>
    <path d="M8,141 L32,141 L36,136 L54,136 L58,141 L60,141 L60,158 L8,158 Z" fill="#ffffff" stroke="#000" stroke-width="2.5"/>
    <path d="M8,175 L32,175 L36,170 L54,170 L58,175 L60,175 L60,192 L8,192 Z" fill="#ffffff" stroke="#000" stroke-width="2.5"/>
    <path d="M16,208 L36,208 L40,203 L56,203 L60,208 L60,224 L16,224 Z" fill="#ffffff" stroke="#000" stroke-width="2.5"/>
    <rect x="60" y="90" width="52" height="136" fill="#c81e1e"/>
    <path d="M68,185 C68,162 104,162 104,185 L104,225 L68,225 Z" fill="#4d8b55" stroke="#000" stroke-width="2.5"/>
    <path d="M58,202 C58,182 88,182 88,202 L88,225 L58,225 Z" fill="#4d8b55" stroke="#000" stroke-width="2.5"/>
    <path d="M84,205 C84,186 114,186 114,205 L114,225 L84,225 Z" fill="#4d8b55" stroke="#000" stroke-width="2.5"/>
    <polygon points="76,166 74,154 81,159 86,151 91,159 98,154 96,166" fill="#facc15" stroke="#000" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M66,147 C64,142 68,139 72,142 L76,145 C80,136 96,136 99,146 L108,151 C104,154 96,155 86,155 C74,155 68,152 66,147 Z" fill="#ffffff" stroke="#000" stroke-width="2.3" stroke-linejoin="round"/>
    <circle cx="88" cy="145" r="7.5" fill="#ffffff" stroke="#000" stroke-width="2"/>
  </g>
  <path d="M8,90 L112,90 L112,155 C112,195 60,224 60,224 C60,224 8,195 8,155 Z" fill="none" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/>
  <line x1="60" y1="90" x2="60" y2="224" stroke="#000" stroke-width="3"/>
`;

export           const buildDiplomaSvgString = (d) => {
            const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
            const rawHolder = (d.holderName || 'Tisztelt Hivatalvezető').trim() || 'Tisztelt Hivatalvezető';
            const holder = esc(rawHolder);
            const holderFontSize = rawHolder.length > 32 ? 28 : rawHolder.length > 22 ? 33 : 38;
            const serial = esc(d.serial);
            const rawOffice = String(d.officeName || 'Kormányablak Gyakorló Hivatal');
            const officeShort = esc(rawOffice.length > 26 ? `${rawOffice.slice(0, 25)}…` : rawOffice);
            const issued = esc(d.issuedAt);
            const served = esc(d.totalServed || 0);
            const rep = esc(d.reputation || 85);
            const outlineWatermark = buildAltCoatOfArmsOutlineMarkup('diploma-wm-clip');
            const miniCornerArms = buildAltCoatOfArmsMiniColorMarkup('diploma-mini-clip');

            return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 840" width="1200" height="840">
  <rect width="1200" height="840" fill="#fffdf7"/>
  <rect x="20" y="20" width="1160" height="800" fill="none" stroke="#00995d" stroke-width="7"/>
  <rect x="33" y="33" width="1134" height="774" fill="none" stroke="#b5cbbd" stroke-width="2.5"/>

  <g transform="translate(465, 165) scale(2.25)" opacity="0.24">
    ${outlineWatermark}
  </g>

  <rect x="33" y="33" width="1134" height="106" fill="#ffffff" fill-opacity="0.9"/>
  <line x1="64" y1="142" x2="1136" y2="142" stroke="#00995d" stroke-opacity="0.35" stroke-width="2"/>

  <g transform="translate(82, 50) scale(1.15)">
    <circle cx="32" cy="32" r="28" fill="#ffffff" stroke="#cc1635" stroke-width="4.2"/>
    <path d="M21 20 C24 14 29 13 32 16 C35 13 40 14 43 20 L42 23 C46 27 48 34 46 42 C44 49 38 53 32 54 C26 53 20 49 18 42 C16 34 18 27 22 23 Z" fill="#ffffff" stroke="#00995d" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M19.5 23 C25 19.5 29.5 21 32 25.5 C34.5 21 39 19.5 44.5 23" fill="none" stroke="#00995d" stroke-width="2.9" stroke-linecap="round"/>
    <polygon points="29.5,27 34.5,27 32,33.5" fill="#00995d"/>
    <circle cx="26" cy="25.2" r="2.2" fill="#00995d"/>
    <circle cx="38" cy="25.2" r="2.2" fill="#00995d"/>
    <path d="M24 34 C21.5 39 22 46 27.5 50.5" fill="none" stroke="#00995d" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M40 34 C42.5 39 42 46 36.5 50.5" fill="none" stroke="#00995d" stroke-width="2.4" stroke-linecap="round"/>
  </g>

  <text x="600" y="70" text-anchor="middle" fill="#007c4b" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" letter-spacing="2.5">OKTATÁSI KÖZPONT • KÖZIGAZGATÁSI VIZSGABIZOTTSÁG</text>
  <text x="600" y="106" text-anchor="middle" fill="#0f172a" font-family="Georgia, serif" font-size="38" font-weight="bold" letter-spacing="2">HIVATALVEZETŐI OKLEVÉL</text>
  <text x="600" y="130" text-anchor="middle" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">Oklevél száma: ${serial}</text>

  ${buildBrandLogoSvgMarkup('diploma-top', 1044, 46, 86, 75)}

  <text x="600" y="192" text-anchor="middle" fill="#64748b" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" letter-spacing="1.5">KIÁLLÍTVA ELISMERÉSÜL ÉS FELHATALMAZÁSUL:</text>
  <rect x="290" y="210" width="620" height="58" rx="6" fill="#ffffff" fill-opacity="0.88"/>
  <text x="600" y="251" text-anchor="middle" fill="#007c4b" font-family="Georgia, serif" font-size="${holderFontSize}" font-weight="bold">${holder}</text>
  <line x1="290" y1="268" x2="910" y2="268" stroke="#00995d" stroke-width="2.5"/>

  <text x="600" y="314" text-anchor="middle" fill="#334155" font-family="Arial, Helvetica, sans-serif" font-size="18">Igazoljuk, hogy a fenti oklevél tulajdonosa az Oktatási Központ Hivatalvezetői Betanulás</text>
  <text x="600" y="340" text-anchor="middle" fill="#334155" font-family="Arial, Helvetica, sans-serif" font-size="18">mindkét gyakorló műszakját, a kötelező vezérlőgyakorlatokat és a nap végi beruházásokat</text>
  <text x="600" y="366" text-anchor="middle" fill="#007c4b" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="bold">Kitűnő (5/5), pecsétbiztos eredménnyel teljesítette.</text>

  <g transform="translate(96, 404)">
    <rect x="0" y="0" width="240" height="72" rx="8" fill="#edf5f0" fill-opacity="0.9" stroke="#00995d" stroke-opacity="0.4" stroke-width="1.5"/>
    <text x="120" y="24" text-anchor="middle" fill="#006d42" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold">GYAKORLÓ HIVATAL</text>
    <text x="120" y="50" text-anchor="middle" fill="#0f172a" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold">${officeShort}</text>

    <rect x="256" y="0" width="240" height="72" rx="8" fill="#edf5f0" fill-opacity="0.9" stroke="#00995d" stroke-opacity="0.4" stroke-width="1.5"/>
    <text x="376" y="24" text-anchor="middle" fill="#006d42" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold">KIÁLLÍTÁS DÁTUMA</text>
    <text x="376" y="50" text-anchor="middle" fill="#0f172a" font-family="monospace" font-size="16" font-weight="bold">${issued}</text>

    <rect x="512" y="0" width="240" height="72" rx="8" fill="#edf5f0" fill-opacity="0.9" stroke="#00995d" stroke-opacity="0.4" stroke-width="1.5"/>
    <text x="632" y="24" text-anchor="middle" fill="#006d42" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold">LEZÁRT ÜGYIRATOK</text>
    <text x="632" y="50" text-anchor="middle" fill="#0f172a" font-family="monospace" font-size="16" font-weight="bold">${served} db</text>

    <rect x="768" y="0" width="240" height="72" rx="8" fill="#edf5f0" fill-opacity="0.9" stroke="#00995d" stroke-opacity="0.4" stroke-width="1.5"/>
    <text x="888" y="24" text-anchor="middle" fill="#006d42" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold">ZÁRÓ ELÉGEDETTSÉG</text>
    <text x="888" y="50" text-anchor="middle" fill="#0f172a" font-family="monospace" font-size="16" font-weight="bold">${rep}%</text>
  </g>

  <rect x="96" y="496" width="1008" height="46" rx="8" fill="#fffbeb" fill-opacity="0.92" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="600" y="525" text-anchor="middle" fill="#78350f" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold">★ Feloldott Hivatali Kitüntetés: Okleveles Hivatalvezető</text>

  <line x1="96" y1="566" x2="1104" y2="566" stroke="#cbd5e1" stroke-width="1.5"/>

  <line x1="150" y1="646" x2="410" y2="646" stroke="#64748b" stroke-width="1.5"/>
  <text x="280" y="636" text-anchor="middle" fill="#0f172a" font-family="Georgia, serif" font-size="22" font-style="italic" font-weight="bold">Dr. Bélyegző Béla</text>
  <text x="280" y="668" text-anchor="middle" fill="#475569" font-family="Arial, Helvetica, sans-serif" font-size="13">Vizsgabizottsági Elnök</text>

  <g transform="translate(600, 636) rotate(-7)">
    <circle cx="0" cy="0" r="56" fill="#ffffff" fill-opacity="0.92" stroke="#cc1635" stroke-width="3.5"/>
    <circle cx="0" cy="0" r="47" fill="none" stroke="#00995d" stroke-width="2" stroke-dasharray="4 2"/>
    <text x="0" y="-12" text-anchor="middle" fill="#007c4b" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold">OKTATÁSI KÖZPONT</text>
    <text x="0" y="8" text-anchor="middle" fill="#cc1635" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" letter-spacing="1.5">HITELES</text>
    <text x="0" y="25" text-anchor="middle" fill="#007c4b" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold">PECSÉT</text>
  </g>

  <line x1="790" y1="646" x2="1050" y2="646" stroke="#64748b" stroke-width="1.5"/>
  <text x="920" y="636" text-anchor="middle" fill="#0f172a" font-family="Georgia, serif" font-size="22" font-style="italic" font-weight="bold">Ügyirat Aláíró Zoltán</text>
  <text x="920" y="668" text-anchor="middle" fill="#475569" font-family="Arial, Helvetica, sans-serif" font-size="13">Képzési Főosztályvezető</text>

  <line x1="200" y1="726" x2="1000" y2="726" stroke="#00995d" stroke-opacity="0.25" stroke-width="1.5"/>
  ${buildBrandLogoHorizontalSvgMarkup('diploma-bot', 514, 738, 172, 48)}
</svg>`;
          };

export const renderDiplomaToCanvas = (d, scale = 2) => {
  const svgString = buildDiplomaSvgString(d);
  const dataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1200 * scale;
      canvas.height = 840 * scale;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context unavailable'));
        return;
      }
      ctx.fillStyle = '#fffdf7';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas);
    };
    img.onerror = () => reject(new Error('Diploma SVG rasterization failed'));
    img.src = dataUrl;
  });
};

export const buildSinglePageJpegPdfBytes = (jpegBytes, imgWidth, imgHeight) => {
  const encoder = new TextEncoder();
  const chunks = [];
  let byteOffset = 0;
  const pushBytes = (bytes) => {
    chunks.push(bytes);
    byteOffset += bytes.length;
  };
  const pushStr = (str) => pushBytes(encoder.encode(str));

  pushBytes(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2D, 0x31, 0x2E, 0x34, 0x0A, 0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

  const pageW = 841.89;
  const pageH = 595.28;
  const margin = 18;
  const scale = Math.min((pageW - margin * 2) / imgWidth, (pageH - margin * 2) / imgHeight);
  const drawW = (imgWidth * scale).toFixed(2);
  const drawH = (imgHeight * scale).toFixed(2);
  const drawX = ((pageW - imgWidth * scale) / 2).toFixed(2);
  const drawY = ((pageH - imgHeight * scale) / 2).toFixed(2);
  const contentStream = `q\n${drawW} 0 0 ${drawH} ${drawX} ${drawY} cm\n/Im0 Do\nQ\n`;
  const contentBytes = encoder.encode(contentStream);

  const offsets = [];
  offsets[1] = byteOffset;
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets[2] = byteOffset;
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  offsets[3] = byteOffset;
  pushStr(`3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`);

  offsets[4] = byteOffset;
  pushStr(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`);
  pushBytes(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  offsets[5] = byteOffset;
  pushStr(`5 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
  pushBytes(contentBytes);
  pushStr('\nendstream\nendobj\n');

  const xrefStart = byteOffset;
  let xref = 'xref\n0 6\n0000000000 65535 f \n';
  for (let i = 1; i <= 5; i++) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pushStr(xref);
  pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`);

  const result = new Uint8Array(byteOffset);
  let pos = 0;
  for (const c of chunks) {
    result.set(c, pos);
    pos += c.length;
  }
  return result;
};

export           const buildCareerDiplomaSvgString = (d) => {
            const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
            const rawHolder = (d.holderName || 'Tisztelt Főigazgató').trim() || 'Tisztelt Főigazgató';
            const holder = esc(rawHolder);
            const holderFontSize = rawHolder.length > 32 ? 28 : rawHolder.length > 22 ? 33 : 38;
            const serial = esc(d.serial);
            const rawOffice = String(d.officeName || 'Kormányablak Mintahivatal');
            const officeShort = esc(rawOffice.length > 26 ? `${rawOffice.slice(0, 25)}…` : rawOffice);
            const issued = esc(d.issuedAt);
            const daysCompleted = esc(d.daysCompleted || 12);
            const served = esc((d.totalServed || 0).toLocaleString('hu-HU'));
            const rep = esc(d.reputation || 85);
            const reserve = esc((d.finalMoney || 0).toLocaleString('hu-HU'));
            const outlineWatermark = buildAltCoatOfArmsOutlineMarkup('career-diploma-wm-clip');

            return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 840" width="1200" height="840">
  <rect width="1200" height="840" fill="#fffdf6"/>
  <rect x="18" y="18" width="1164" height="804" fill="none" stroke="#004b93" stroke-width="8"/>
  <rect x="30" y="30" width="1140" height="780" fill="none" stroke="#d97706" stroke-width="3.5"/>
  <rect x="38" y="38" width="1124" height="764" fill="none" stroke="#bfdbfe" stroke-width="1.5"/>

  <g transform="translate(465, 165) scale(2.25)" opacity="0.20">
    ${outlineWatermark}
  </g>

  <rect x="38" y="38" width="1124" height="108" fill="#ffffff" fill-opacity="0.92"/>
  <line x1="64" y1="146" x2="1136" y2="146" stroke="#d97706" stroke-opacity="0.55" stroke-width="2"/>

  <text x="600" y="69" text-anchor="middle" fill="#b45309" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" letter-spacing="2.3">KORMÁNYABLAK • ORSZÁGOS KÖZIGAZGATÁSI DÍJÁTADÓ BIZOTTSÁG</text>
  <text x="600" y="106" text-anchor="middle" fill="#004b93" font-family="Georgia, serif" font-size="35" font-weight="bold" letter-spacing="1.8">KORMÁNYABLAK ARANY DÍSZOKLEVÉL</text>
  <text x="600" y="131" text-anchor="middle" fill="#475569" font-family="monospace" font-size="14" font-weight="bold">„Az Év Országos Mintahivatala” • Okirat száma: ${serial}</text>

  ${buildBrandLogoSvgMarkup('career-top', 1044, 48, 86, 75)}

  <text x="600" y="191" text-anchor="middle" fill="#64748b" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" letter-spacing="1.5">HIVATALOS ELISMERÉSÜL ÉS KITÜNTETÉSÜL KIÁLLÍTVA:</text>
  <rect x="275" y="209" width="650" height="58" rx="6" fill="#ffffff" fill-opacity="0.9"/>
  <text x="600" y="250" text-anchor="middle" fill="#004b93" font-family="Georgia, serif" font-size="${holderFontSize}" font-weight="bold">${holder}</text>
  <line x1="275" y1="267" x2="925" y2="267" stroke="#d97706" stroke-width="3"/>

  <text x="600" y="311" text-anchor="middle" fill="#334155" font-family="Arial, Helvetica, sans-serif" font-size="17">A Kormányablak Hivatalvezetői Testülete ünnepélyesen tanúsítja, hogy az okirat tulajdonosa</text>
  <text x="600" y="337" text-anchor="middle" fill="#334155" font-family="Arial, Helvetica, sans-serif" font-size="17">mind a 7 állami ügykört, a 3 K-9xx szakrendszert és legalább ${CAREER_FINALE_CONFIG.minDesks} működő ablakot kiépítve,</text>
  <text x="600" y="364" text-anchor="middle" fill="#b45309" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="bold">példamutató elégedettséggel és szilárd költségvetéssel kiérdemelte az Országos Mintahivatal címet.</text>

  <g transform="translate(96, 400)">
    <rect x="0" y="0" width="240" height="74" rx="8" fill="#eff6ff" fill-opacity="0.94" stroke="#004b93" stroke-opacity="0.35" stroke-width="1.5"/>
    <text x="120" y="24" text-anchor="middle" fill="#004b93" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold">KITÜNTETETT KORMÁNYABLAK</text>
    <text x="120" y="51" text-anchor="middle" fill="#0f172a" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold">${officeShort}</text>

    <rect x="256" y="0" width="240" height="74" rx="8" fill="#eff6ff" fill-opacity="0.94" stroke="#004b93" stroke-opacity="0.35" stroke-width="1.5"/>
    <text x="376" y="24" text-anchor="middle" fill="#004b93" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold">TELJESÍTÉS • KIÁLLÍTÁS</text>
    <text x="376" y="51" text-anchor="middle" fill="#0f172a" font-family="monospace" font-size="15" font-weight="bold">${daysCompleted}. nap • ${issued}</text>

    <rect x="512" y="0" width="240" height="74" rx="8" fill="#eff6ff" fill-opacity="0.94" stroke="#004b93" stroke-opacity="0.35" stroke-width="1.5"/>
    <text x="632" y="24" text-anchor="middle" fill="#004b93" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold">LEZÁRT ÜGYIRATOK</text>
    <text x="632" y="51" text-anchor="middle" fill="#0f172a" font-family="monospace" font-size="16" font-weight="bold">${served} db</text>

    <rect x="768" y="0" width="240" height="74" rx="8" fill="#eff6ff" fill-opacity="0.94" stroke="#004b93" stroke-opacity="0.35" stroke-width="1.5"/>
    <text x="888" y="24" text-anchor="middle" fill="#004b93" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold">ELÉGEDETTSÉG • TARTALÉK</text>
    <text x="888" y="51" text-anchor="middle" fill="#0f172a" font-family="monospace" font-size="14" font-weight="bold">${rep}% • ${reserve} Ft</text>
  </g>

  <rect x="96" y="494" width="1008" height="46" rx="8" fill="#fef3c7" fill-opacity="0.95" stroke="#d97706" stroke-width="2"/>
  <text x="600" y="523" text-anchor="middle" fill="#92400e" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold">★ ELNYERT FŐKITÜNTETÉS: ORSZÁGOS MINTAHIVATAL — AZ ÉV KORMÁNYABLAKA ★</text>

  <line x1="96" y1="566" x2="1104" y2="566" stroke="#cbd5e1" stroke-width="1.5"/>

  <line x1="150" y1="646" x2="410" y2="646" stroke="#64748b" stroke-width="1.5"/>
  <text x="280" y="636" text-anchor="middle" fill="#0f172a" font-family="Georgia, serif" font-size="22" font-style="italic" font-weight="bold">Dr. Pecsétes Piroska</text>
  <text x="280" y="668" text-anchor="middle" fill="#475569" font-family="Arial, Helvetica, sans-serif" font-size="13">Országos Kormányablak Főigazgató</text>

  <g transform="translate(600, 636) rotate(-7)">
    <circle cx="0" cy="0" r="57" fill="#ffffff" fill-opacity="0.95" stroke="#004b93" stroke-width="3.5"/>
    <circle cx="0" cy="0" r="48" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4 2"/>
    <text x="0" y="-13" text-anchor="middle" fill="#004b93" font-family="Arial, Helvetica, sans-serif" font-size="10.5" font-weight="bold">KORMÁNYABLAK</text>
    <text x="0" y="7" text-anchor="middle" fill="#cc1635" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" letter-spacing="1.5">ARANY</text>
    <text x="0" y="24" text-anchor="middle" fill="#b45309" font-family="Arial, Helvetica, sans-serif" font-size="10.5" font-weight="bold">MINTAHIVATAL</text>
  </g>

  <line x1="790" y1="646" x2="1050" y2="646" stroke="#64748b" stroke-width="1.5"/>
  <text x="920" y="636" text-anchor="middle" fill="#0f172a" font-family="Georgia, serif" font-size="22" font-style="italic" font-weight="bold">Haga Gergely</text>
  <text x="920" y="668" text-anchor="middle" fill="#475569" font-family="Arial, Helvetica, sans-serif" font-size="13">Kormányablak Szimulátor Alkotója</text>
</svg>`;
          };

export const renderCareerDiplomaToCanvas = (d, scale = 2) => {
  const svgString = buildCareerDiplomaSvgString(d);
  const dataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1200 * scale;
      canvas.height = 840 * scale;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context unavailable'));
        return;
      }
      ctx.fillStyle = '#fffdf6';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas);
    };
    img.onerror = () => reject(new Error('Career diploma SVG rasterization failed'));
    img.src = dataUrl;
  });
};
