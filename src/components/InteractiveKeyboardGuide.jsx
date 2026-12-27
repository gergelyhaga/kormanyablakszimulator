import { memo, useEffect, useState } from 'react';

const MODE_TABS = [
  { id: 'manager', label: 'Hivatalvezetői mód', shortLabel: 'Vezetői', icon: 'fa-briefcase' },
  { id: 'clerk', label: 'Ügyintézői Szolgálat', shortLabel: 'Ügyintéző', icon: 'fa-stamp' },
  { id: 'customer', label: 'Állampolgári mód', shortLabel: 'Állampolgár', icon: 'fa-ticket' }
];

const SHORTCUTS_BY_MODE = {
  manager: {
    ESC: {
      keyLabel: 'Esc',
      title: 'Hivatali Menü / Ablak bezárása',
      desc: 'Megnyitja vagy bezárja a Hivatali Menüt (mentés, hang, segédlet), illetve bezárja az aktív felugró ablakokat.',
      icon: 'fa-bars',
      tone: 'slate'
    },
    '1': {
      keyLabel: '1',
      title: 'Szünet (⏸)',
      desc: 'Azonnal megállítja az időt taktikai áttekintéshez.',
      icon: 'fa-pause',
      tone: 'red'
    },
    '2': {
      keyLabel: '2',
      title: 'Lassított tempó (15×)',
      desc: 'Lassított, jól követhető hivatali tempóra vált.',
      icon: 'fa-play',
      tone: 'blue'
    },
    '3': {
      keyLabel: '3',
      title: 'Normál fő tempó (60×)',
      desc: 'Visszakapcsol a 60×-os hivatali műszaktempóra.',
      icon: 'fa-forward',
      tone: 'blue'
    },
    SPACE: {
      keyLabel: 'Szóköz',
      title: 'Gyors Szünet / Folytatás',
      desc: 'A legkényelmesebb vészfék: egy ütéssel megállítja vagy a korábbi sebességgel folytatja a napot.',
      icon: 'fa-circle-pause',
      tone: 'red'
    },
    K: {
      keyLabel: 'K',
      title: 'Kávéfőzés az ügyintézőknek',
      desc: 'Friss presszókávét visz minden asztalhoz (+40% munkatempó 30 játékpercre).',
      icon: 'fa-mug-hot',
      tone: 'amber'
    },
    R: {
      keyLabel: 'R',
      title: 'KEK KH szerver újraindítása',
      desc: 'Ha leállt a központi szerver, azonnal újraindítja a rendszert.',
      icon: 'fa-server',
      tone: 'red'
    },
    J: {
      keyLabel: 'J',
      title: 'Elromlott ablakok javítása',
      desc: 'Megjavítja az elromlott / sérült munkaállomásokat, ha van rá fedezet.',
      icon: 'fa-screwdriver-wrench',
      tone: 'emerald'
    },
    M: {
      keyLabel: 'M',
      title: 'Hang / Zene némítása',
      desc: 'Egy mozdulattal elnémítja vagy visszakapcsolja a háttérzenét és a hangeffekteket.',
      icon: 'fa-volume-xmark',
      tone: 'slate'
    }
  },
  clerk: {
    ESC: {
      keyLabel: 'Esc',
      title: 'Okmánynagyító / Menü bezárása',
      desc: 'Bezárja a nagyított okmánynézetet vagy megnyitja a Hivatali Menüt.',
      icon: 'fa-xmark',
      tone: 'slate'
    },
    SPACE: {
      keyLabel: 'Szóköz',
      title: 'Következő ügyfél behívása',
      desc: 'Üres pultnál azonnal behívja a következő sorszámot a váróból.',
      icon: 'fa-bell',
      tone: 'blue'
    },
    ENTER: {
      keyLabel: 'Enter',
      title: 'Behívás / KEK KH / Véglegesítés',
      desc: 'Üres pultnál behívja az ügyfelet, az asztalnál elindítja a KEK KH lekérdezést, pecsételés után pedig iktat.',
      icon: 'fa-check-double',
      tone: 'blue'
    },
    I: {
      keyLabel: 'I',
      title: 'Iratok megnyitása (iratvizsgáló)',
      desc: 'Megnyitja és végiglapozza az ügyfél nagyított okmányait (igazolvány, lakcímkártya, kéremlap).',
      icon: 'fa-id-card',
      tone: 'blue'
    },
    A: {
      keyLabel: 'A',
      title: 'Elfogadás (bal oldali döntés)',
      desc: 'Jóváhagyja az adatokat és továbblép az E-Iktatóba (pecsételésnél az 1. űrlapkódot választja).',
      icon: 'fa-check',
      tone: 'emerald'
    },
    S: {
      keyLabel: 'S',
      title: 'Segítség / Hiánypótlás (középső)',
      desc: 'Hiánypótlási végzést ad ki (+1 500 Ft bónusz; pecsételésnél a 2. űrlapkódot választja).',
      icon: 'fa-pen-to-square',
      tone: 'blue'
    },
    D: {
      keyLabel: 'D',
      title: 'Elutasítás (jobb oldali döntés)',
      desc: 'Megnyitja az elutasítási jogcímeket (pecsételésnél a 3. űrlapkódot választja).',
      icon: 'fa-ban',
      tone: 'red'
    },
    Q: {
      keyLabel: 'Q',
      title: '1. pecsét / 1. jogcím',
      desc: 'Kiválasztja a bal szélső hatósági pecsétet (vagy elutasítási jogcímet).',
      icon: 'fa-stamp',
      tone: 'amber'
    },
    W: {
      keyLabel: 'W',
      title: '2. pecsét / 2. jogcím',
      desc: 'Kiválasztja a középső hatósági pecsétet (vagy elutasítási jogcímet).',
      icon: 'fa-stamp',
      tone: 'amber'
    },
    E: {
      keyLabel: 'E',
      title: '3. pecsét / 3. jogcím',
      desc: 'Kiválasztja a jobb szélső hatósági pecsétet (vagy elutasítási jogcímet).',
      icon: 'fa-stamp',
      tone: 'amber'
    },
    '1': {
      keyLabel: '1',
      title: 'Szünet / 1. pecsét / 1. okmány',
      desc: 'Alapesetben Szünet (⏸); nyitott pecsételőnél vagy nagyított iratablaknál az 1. lehetőséget választja.',
      icon: 'fa-1',
      tone: 'amber'
    },
    '2': {
      keyLabel: '2',
      title: '30× tempó / 2. pecsét / 2. okmány',
      desc: 'Alapesetben 30× tempó; nyitott pecsételőnél vagy nagyított iratablaknál a 2. lehetőséget választja.',
      icon: 'fa-2',
      tone: 'amber'
    },
    '3': {
      keyLabel: '3',
      title: '60× tempó / 3. pecsét / 3. okmány',
      desc: 'Alapesetben 60× tempó; nyitott pecsételőnél vagy nagyított iratablaknál a 3. lehetőséget választja.',
      icon: 'fa-3',
      tone: 'amber'
    },
    K: {
      keyLabel: 'K',
      title: 'Kávészünet (energia visszatöltése)',
      desc: 'Megissza a szolgálati termoszkávét (+50% energia, +5 perc pihenő).',
      icon: 'fa-mug-hot',
      tone: 'emerald'
    },
    M: {
      keyLabel: 'M',
      title: 'Hang / Zene némítása',
      desc: 'Elnémítja vagy visszakapcsolja a játék hangjait és zenéjét.',
      icon: 'fa-volume-xmark',
      tone: 'slate'
    }
  },
  customer: {
    ESC: {
      keyLabel: 'Esc',
      title: 'Kioszk / Terminál / Menü bezárása',
      desc: 'Bezárja a sorszámkiadó kioszkot vagy az értékelő terminált, illetve megnyitja a Hivatali Menüt.',
      icon: 'fa-xmark',
      tone: 'slate'
    },
    SPACE: {
      keyLabel: 'Szóköz',
      title: 'Sorszámhúzás / Továbblépés',
      desc: 'Megnyitja a sorszámkiadó kioszkot, kinyomtatott jegynél továbblép, vagy értékelés után újabb ügyet indít.',
      icon: 'fa-ticket',
      tone: 'blue'
    },
    ENTER: {
      keyLabel: 'Enter',
      title: 'Sorszámhúzás / Továbblépés',
      desc: 'Megnyitja a kioszkot, továbblépteti az ügyláncot, vagy az értékelő terminálon új ügyet indít.',
      icon: 'fa-arrow-right',
      tone: 'blue'
    },
    '1': {
      keyLabel: '1',
      title: 'Értékelés: 1 (Elégedetlen) / Szünet',
      desc: 'Az értékelő terminálon 1-es (Elégedetlen) osztályzatot ad; a váróban Szünetre vált.',
      icon: 'fa-face-frown',
      tone: 'red'
    },
    '2': {
      keyLabel: '2',
      title: 'Értékelés: 2 (Elégedetlen) / 15×',
      desc: 'Az értékelő terminálon 2-es (Elégedetlen) osztályzatot ad; a váróban 15× tempóra vált.',
      icon: 'fa-face-frown',
      tone: 'red'
    },
    '3': {
      keyLabel: '3',
      title: 'Értékelés: 3 (Semleges) / 60×',
      desc: 'Az értékelő terminálon 3-as (Semleges) osztályzatot ad; a váróban 60× tempóra vált.',
      icon: 'fa-face-meh',
      tone: 'amber'
    },
    '4': {
      keyLabel: '4',
      title: 'Értékelés: 4 (Elégedett)',
      desc: 'Az értékelő terminálon 4-es (Elégedett, +4% hírnév) értékelést küld be.',
      icon: 'fa-face-smile',
      tone: 'emerald'
    },
    '5': {
      keyLabel: '5',
      title: 'Értékelés: 5 (Elégedett)',
      desc: 'Az értékelő terminálon 5-ös (Elégedett, +4% hírnév) értékelést küld be.',
      icon: 'fa-face-smile-beam',
      tone: 'emerald'
    },
    M: {
      keyLabel: 'M',
      title: 'Hang / Zene némítása',
      desc: 'Elnémítja vagy visszakapcsolja a háttérzenét és a hanghatásokat.',
      icon: 'fa-volume-xmark',
      tone: 'slate'
    }
  }
};

const KEYBOARD_ROWS = [
  [
    { id: 'ESC', label: 'Esc', width: 'w-10 sm:w-12' },
    { id: '1', label: '1' },
    { id: '2', label: '2' },
    { id: '3', label: '3' },
    { id: '4', label: '4' },
    { id: '5', label: '5' },
    { id: '6', label: '6' },
    { id: '7', label: '7' },
    { id: '8', label: '8' },
    { id: '9', label: '9' },
    { id: '0', label: '0' }
  ],
  [
    { id: 'Q', label: 'Q' },
    { id: 'W', label: 'W' },
    { id: 'E', label: 'E' },
    { id: 'R', label: 'R' },
    { id: 'T', label: 'T' },
    { id: 'Z', label: 'Z' },
    { id: 'U', label: 'U' },
    { id: 'I', label: 'I' },
    { id: 'O', label: 'O' },
    { id: 'P', label: 'P' }
  ],
  [
    { id: 'A', label: 'A' },
    { id: 'S', label: 'S' },
    { id: 'D', label: 'D' },
    { id: 'F', label: 'F' },
    { id: 'G', label: 'G' },
    { id: 'H', label: 'H' },
    { id: 'J', label: 'J' },
    { id: 'K', label: 'K' },
    { id: 'L', label: 'L' },
    { id: 'ENTER', label: 'Enter', width: 'w-14 sm:w-16' }
  ],
  [
    { id: 'Y', label: 'Y' },
    { id: 'X', label: 'X' },
    { id: 'C', label: 'C' },
    { id: 'V', label: 'V' },
    { id: 'B', label: 'B' },
    { id: 'N', label: 'N' },
    { id: 'M', label: 'M' }
  ],
  [
    { id: 'SPACE', label: 'Szóköz (Space)', width: 'w-44 sm:w-56' }
  ]
];

const TONE_CLASSES = {
  blue: 'bg-mo-blue text-white border-mo-blue-dark hover:bg-mo-blue-dark shadow-sm',
  emerald: 'bg-emerald-600 text-white border-emerald-800 hover:bg-emerald-700 shadow-sm',
  amber: 'bg-amber-400 text-slate-950 border-amber-600 hover:bg-amber-500 shadow-sm',
  red: 'bg-red-600 text-white border-red-800 hover:bg-red-700 shadow-sm',
  slate: 'bg-slate-700 text-white border-slate-900 hover:bg-slate-800 shadow-sm'
};

const TONE_BADGE_CLASSES = {
  blue: 'bg-blue-50 text-mo-blue border-blue-300',
  emerald: 'bg-emerald-50 text-emerald-800 border-emerald-300',
  amber: 'bg-amber-50 text-amber-900 border-amber-300',
  red: 'bg-red-50 text-red-800 border-red-300',
  slate: 'bg-slate-100 text-slate-800 border-slate-300'
};

const normalizeMode = (m) => (m === 'clerk' || m === 'customer') ? m : 'manager';

export const InteractiveKeyboardGuide = memo(({ defaultMode = 'manager', compact = false }) => {
  const [selectedMode, setSelectedMode] = useState(() => normalizeMode(defaultMode));
  const modeMap = SHORTCUTS_BY_MODE[selectedMode] || SHORTCUTS_BY_MODE.manager;
  const boundKeys = Object.keys(modeMap);
  const [selectedKey, setSelectedKey] = useState(() => boundKeys[0] || 'SPACE');
  const [pressedKey, setPressedKey] = useState(null);
  const [showShortcutHints, setShowShortcutHints] = useState(() => {
    try { return localStorage.getItem('ka_szim_shortcut_hints_v1') === '1'; } catch { return false; }
  });

  useEffect(() => {
    const syncHints = () => {
      try { setShowShortcutHints(localStorage.getItem('ka_szim_shortcut_hints_v1') === '1'); } catch {}
    };
    window.addEventListener('kormanyablak-shortcuts-toggle', syncHints);
    return () => window.removeEventListener('kormanyablak-shortcuts-toggle', syncHints);
  }, []);

  const toggleShortcutHints = () => {
    const next = !showShortcutHints;
    setShowShortcutHints(next);
    try { localStorage.setItem('ka_szim_shortcut_hints_v1', next ? '1' : '0'); } catch {}
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('show-desktop-shortcuts', next);
    }
    window.dispatchEvent(new Event('kormanyablak-shortcuts-toggle'));
  };

  useEffect(() => {
    const nextMap = SHORTCUTS_BY_MODE[selectedMode] || SHORTCUTS_BY_MODE.manager;
    const keys = Object.keys(nextMap);
    if (!nextMap[selectedKey]) {
      setSelectedKey(keys[0] || 'SPACE');
    }
  }, [selectedMode, selectedKey]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const k = e.key === 'Escape'
        ? 'ESC'
        : (e.key === ' ' || e.code === 'Space')
        ? 'SPACE'
        : e.key === 'Enter'
        ? 'ENTER'
        : (e.key || '').toUpperCase();
      if (!k) return;
      setPressedKey(k);
      if (SHORTCUTS_BY_MODE[selectedMode]?.[k]) {
        setSelectedKey(k);
      }
    };
    const onKeyUp = () => setPressedKey(null);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [selectedMode]);

  const activeInfo = modeMap[selectedKey] || modeMap[boundKeys[0]];

  return (
    <div
      data-interactive-keyboard-guide="true"
      className="hidden md:block bg-white border border-slate-300 rounded-[2px] p-2.5 sm:p-3 space-y-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
          <i className="fa-solid fa-keyboard text-mo-blue"></i>
          <span>Interaktív Billentyűzet-útmutató</span>
        </div>
        <button
          type="button"
          data-toggle-shortcut-hints="guide"
          onClick={toggleShortcutHints}
          className={`px-2 py-1 rounded-[2px] border text-[10.5px] font-bold flex items-center gap-1.5 transition-colors ${
            showShortcutHints
              ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
              : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
          }`}
          title="Billentyűparancs-jelvények megjelenítése vagy elrejtése a játék felületén (csak gépen)"
        >
          <i className={`fa-solid ${showShortcutHints ? 'fa-eye' : 'fa-eye-slash'} text-[10px]`}></i>
          <span>Gombok a felületen: <strong>{showShortcutHints ? 'AKTÍV' : 'KI'}</strong></span>
        </button>
      </div>

      {/* Mód választó fülek */}
      <div className="flex flex-wrap gap-1.5">
        {MODE_TABS.map((tab) => {
          const active = selectedMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedMode(tab.id)}
              className={`px-2.5 py-1 rounded-[2px] border text-[11px] font-bold flex items-center gap-1.5 transition-colors ${
                active
                  ? 'bg-mo-blue text-white border-mo-blue-dark a11y-invert'
                  : 'bg-[#f4f6f8] text-slate-700 border-slate-300 hover:bg-slate-200'
              }`}
            >
              <i className={`fa-solid ${tab.icon} text-[10px]`}></i>
              <span className={compact ? 'hidden sm:inline' : ''}>{tab.label}</span>
              {compact && <span className="sm:hidden">{tab.shortLabel}</span>}
            </button>
          );
        })}
      </div>

      {/* Felrajzolt interaktív billentyűzet */}
      <div className="bg-slate-800 border-2 border-slate-900 rounded p-2 sm:p-3 overflow-x-auto scrollbar-thin">
        <div className="min-w-[330px] flex flex-col items-center gap-1.5 select-none">
          {KEYBOARD_ROWS.map((row, rIdx) => (
            <div key={rIdx} className="flex items-center justify-center gap-1">
              {row.map((kObj) => {
                const info = modeMap[kObj.id];
                const isSelected = selectedKey === kObj.id;
                const isPressed = pressedKey === kObj.id;
                const baseWidth = kObj.width || 'w-7 sm:w-9';
                const toneCls = info
                  ? TONE_CLASSES[info.tone || 'blue']
                  : 'bg-slate-700/70 text-slate-400 border-slate-900 cursor-default';
                return (
                  <button
                    key={kObj.id}
                    type="button"
                    disabled={!info}
                    onClick={() => info && setSelectedKey(kObj.id)}
                    onMouseEnter={() => info && setSelectedKey(kObj.id)}
                    title={info ? `${info.keyLabel}: ${info.title}` : `${kObj.label} (nincs hozzárendelve)`}
                    className={`${baseWidth} h-7 sm:h-8 rounded-[3px] border-b-[3px] border font-mono text-[10px] sm:text-[11px] font-extrabold flex items-center justify-center transition-transform ${toneCls} ${
                      isSelected && info ? 'ring-2 ring-yellow-300 ring-offset-1 ring-offset-slate-800 -translate-y-0.5' : ''
                    } ${isPressed ? 'translate-y-0.5 border-b' : ''}`}
                  >
                    {kObj.label}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Kiválasztott billentyű részletes leírása */}
      {activeInfo && (
        <div
          data-keyboard-active-detail="true"
          className={`rounded-[2px] border p-2.5 flex items-start gap-2.5 ${TONE_BADGE_CLASSES[activeInfo.tone || 'blue']}`}
        >
          <kbd className="px-2 py-1 rounded bg-white border-2 border-current font-mono text-xs font-black shrink-0 shadow-2xs">
            {activeInfo.keyLabel}
          </kbd>
          <div className="min-w-0">
            <div className="text-xs font-extrabold flex items-center gap-1.5">
              <i className={`fa-solid ${activeInfo.icon}`}></i>
              <span>{activeInfo.title}</span>
            </div>
            <p className="text-[11px] mt-0.5 leading-snug opacity-95">{activeInfo.desc}</p>
          </div>
        </div>
      )}

      {/* Gyorslista (kattintható) */}
      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-1.5 pt-0.5`}>
        {boundKeys.map((kId) => {
          const item = modeMap[kId];
          const isSel = selectedKey === kId;
          return (
            <button
              key={kId}
              type="button"
              onClick={() => setSelectedKey(kId)}
              className={`text-left px-2 py-1.5 rounded-[2px] border text-[11px] flex items-center gap-2 transition-colors ${
                isSel
                  ? 'bg-blue-50 border-mo-blue text-slate-900'
                  : 'bg-[#f8fafc] border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded font-mono text-[10px] font-extrabold text-slate-800 shrink-0 min-w-[2.1rem] text-center">
                {item.keyLabel}
              </kbd>
              <span className="font-bold truncate">{item.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
});
