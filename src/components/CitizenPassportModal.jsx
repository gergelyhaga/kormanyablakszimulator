import { memo, useEffect, useRef, useState } from 'react';
import { AltCoatOfArmsIcon } from './BrandIcons';
import { CITIZEN_STAMP_META, CITIZEN_TROPHIES, TOTAL_CITIZEN_STAMPS } from '../data/citizenMode';

export const CitizenPassportModal = memo(({ isOpen, passport, onClose, onChangeHolderName, onExportJson, onTriggerImport }) => {
  const [nameDraft, setNameDraft] = useState(passport?.holderName || '');
  const nameDraftRef = useRef(passport?.holderName || '');
  const dirtyNameRef = useRef(false);
  const nameTimerRef = useRef(null);
  const onChangeRef = useRef(onChangeHolderName);
  onChangeRef.current = onChangeHolderName;

  const flushNameSave = () => {
    if (nameTimerRef.current) {
      clearTimeout(nameTimerRef.current);
      nameTimerRef.current = null;
    }
    if (dirtyNameRef.current) {
      dirtyNameRef.current = false;
      onChangeRef.current?.(nameDraftRef.current);
    }
  };

  useEffect(() => {
    if (!isOpen) {
      flushNameSave();
    } else if (!dirtyNameRef.current) {
      const incoming = passport?.holderName || '';
      nameDraftRef.current = incoming;
      setNameDraft(incoming);
    }
  }, [isOpen, passport?.holderName]);

  useEffect(() => {
    return () => flushNameSave();
  }, []);

  if (!isOpen || !passport) return null;
  const stamps = passport.stamps || {};
  const trophies = passport.trophies || [];
  const stampEntries = Object.keys(stamps).length;

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/80 flex items-center justify-center p-2.5 sm:p-4 z-[60] animate-fade-in">
      <div className="modal-panel bg-white border-t-4 border-[#7f1d1d] rounded-lg w-full max-w-2xl max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl">
        <div className="p-3 sm:p-4 bg-gradient-to-r from-[#5c0f1d] via-[#7f1d1d] to-[#991b1b] text-amber-100 flex justify-between items-start gap-3 shrink-0 border-b-2 border-amber-400">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-amber-100 border-2 border-amber-400 flex items-center justify-center shrink-0 shadow">
              <AltCoatOfArmsIcon className="w-5 h-8" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-amber-300">
                Állampolgári Útlevél és Pecsétfüzet
              </h3>
              <div className="text-[11px] text-amber-100/90 flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5 font-mono">
                <span>Okmányszám: <strong className="text-white">{passport.passportId}</strong></span>
                <span>• Pecsétek: <strong className="text-white">{stampEntries}/{TOTAL_CITIZEN_STAMPS}</strong></span>
                <span>• Trófeák: <strong className="text-white">{trophies.length}/{CITIZEN_TROPHIES.length}</strong></span>
              </div>
            </div>
          </div>
          <button
            onClick={() => { flushNameSave(); onClose(); }}
            className="w-8 h-8 rounded hover:bg-white/15 flex items-center justify-center text-amber-100 shrink-0"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="bg-amber-50/70 border-b border-amber-200 px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto sm:flex-1 sm:min-w-[200px]">
            <span className="font-bold text-slate-600 whitespace-nowrap">Tulajdonos neve:</span>
            <input
              type="text"
              maxLength={40}
              value={nameDraft}
              onChange={(e) => {
                const val = e.target.value;
                nameDraftRef.current = val;
                dirtyNameRef.current = true;
                setNameDraft(val);
                if (nameTimerRef.current) clearTimeout(nameTimerRef.current);
                nameTimerRef.current = setTimeout(() => {
                  nameTimerRef.current = null;
                  if (dirtyNameRef.current) {
                    dirtyNameRef.current = false;
                    onChangeRef.current?.(nameDraftRef.current);
                  }
                }, 180);
              }}
              onBlur={flushNameSave}
              className="bg-white border border-slate-300 rounded px-2.5 py-1.5 sm:py-1 text-xs font-extrabold text-slate-800 w-full sm:flex-1 min-w-0 sm:max-w-[220px]"
            />
          </div>
          <div className="flex items-center gap-3 text-[11px] font-mono text-slate-600">
            <span>Lezárt ügy: <strong>{passport.totalVisits || 0}</strong></span>
            <span>Értékelés: <strong>{passport.ratingsGiven || 0}</strong></span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 sm:p-4 bg-[#fcfaf5] space-y-5 scrollbar-thin">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#7f1d1d] mb-2.5 flex items-center justify-between">
              <span><i className="fa-solid fa-stamp mr-1.5"></i>Gyűjthető Hatósági Pecsétek</span>
              <span className="font-mono">{stampEntries} / {TOTAL_CITIZEN_STAMPS}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
              {CITIZEN_STAMP_META.map(meta => {
                const rec = stamps[meta.key];
                const colorMap = {
                  blue: 'border-mo-blue text-mo-blue bg-blue-50/80',
                  emerald: 'border-emerald-700 text-emerald-800 bg-emerald-50/80',
                  indigo: 'border-indigo-700 text-indigo-800 bg-indigo-50/80'
                };
                return (
                  <div
                    key={meta.key}
                    className={`rounded-lg border p-2.5 flex flex-col items-center justify-center text-center min-h-[104px] transition-colors ${
                      rec
                        ? 'bg-white border-amber-400 shadow-sm'
                        : 'bg-slate-100/80 border-dashed border-slate-300 opacity-65'
                    }`}
                  >
                    {rec ? (
                      <div className={`passport-stamp w-14 h-14 rounded-full border-2 flex flex-col items-center justify-center p-1 mb-1 ${colorMap[meta.color] || colorMap.blue}`}>
                        <i className={`fa-solid ${meta.icon} text-xs`}></i>
                        <span className="text-[8px] font-black uppercase leading-none mt-0.5">{meta.shortCode}</span>
                        <span className="text-[7px] font-mono font-bold mt-0.5">{rec.count}×</span>
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 mb-1">
                        <i className="fa-solid fa-lock text-xs"></i>
                      </div>
                    )}
                    <div className="text-[10px] font-extrabold text-slate-800 leading-tight">{meta.title}</div>
                    {rec?.lastOffice && (
                      <div className="text-[8px] text-slate-500 truncate max-w-full mt-0.5">{rec.lastOffice}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-amber-200">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900 mb-2.5 flex items-center justify-between">
              <span><i className="fa-solid fa-medal mr-1.5 text-amber-600"></i>Ügyfélszolgálati Bravúr-Trófeák</span>
              <span className="font-mono">{trophies.length} / {CITIZEN_TROPHIES.length}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CITIZEN_TROPHIES.map(tr => {
                const hasIt = trophies.includes(tr.id);
                return (
                  <div
                    key={tr.id}
                    className={`p-2.5 rounded-lg border flex items-start gap-2.5 ${
                      hasIt
                        ? 'bg-gradient-to-br from-amber-50 to-emerald-50 border-amber-400 shadow-sm'
                        : 'bg-white border-slate-200 opacity-70'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                      hasIt ? 'bg-amber-400 text-slate-950 border-amber-500' : 'bg-slate-100 text-slate-400 border-slate-300'
                    }`}>
                      <i className={`fa-solid ${hasIt ? tr.icon : 'fa-lock'} text-sm`}></i>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-extrabold text-slate-900 truncate">{tr.title}</span>
                        <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded shrink-0 ${hasIt ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>
                          {hasIt ? '✓ Megvan' : 'Zárolt'}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-600 mt-0.5 leading-snug">{tr.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="p-3 bg-slate-100 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => { flushNameSave(); onExportJson(); }}
              className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold text-xs py-1.5 px-3 rounded flex items-center gap-1.5"
            >
              <i className="fa-solid fa-download"></i> Útlevél mentése (.json)
            </button>
            <button
              onClick={onTriggerImport}
              className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold text-xs py-1.5 px-3 rounded flex items-center gap-1.5"
            >
              <i className="fa-solid fa-upload"></i> Betöltés (.json)
            </button>
          </div>
          <button
            onClick={() => { flushNameSave(); onClose(); }}
            className="bg-slate-700 hover:bg-slate-800 text-white font-bold text-xs py-1.5 px-4 rounded"
          >
            Bezárás
          </button>
        </div>
      </div>
    </div>
  );
});
