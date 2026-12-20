import { memo } from 'react';
import { getOfficeCareerProfile } from '../engine/simulation';

export const OfficeSelectorList = memo(({ offices, selectedOfficeId, onSelectOffice }) => (
  <div className="border-[1.5px] border-ink bg-[#fffdf8] overflow-hidden shadow-[2px_2px_0_rgba(30,27,22,0.14)]">
    <div className="bg-[#1e221d] text-[#f3ebd8] font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 flex items-center justify-between gap-2 select-none border-b border-mo-red">
      <span>Hivataljegyzék (Kormányablak)</span>
      <span className="shrink-0">Besorolás</span>
    </div>
    <div className="max-h-64 overflow-y-auto divide-y divide-mo-border scrollbar-thin">
      {offices.length === 0 ? (
        <div className="p-6 text-center font-mono text-xs text-[#5c5343]">Nem található a szűrésnek megfelelő Kormányablak.</div>
      ) : (
        offices.map((office, idx) => {
          const isSelected = selectedOfficeId === office.id;
          const tierProf = getOfficeCareerProfile(office);
          const rowBg = isSelected
            ? 'bg-[#f5e3bc] border-l-4 border-l-mo-red a11y-invert'
            : idx % 2 === 1
            ? 'bg-[#f1e8d4] hover:bg-[#efe1c2]'
            : 'bg-paper hover:bg-[#efe1c2]';
          return (
            <button
              key={office.id}
              type="button"
              onClick={() => onSelectOffice(office)}
              className={`office-row w-full px-3 py-2 text-left flex items-center justify-between gap-2.5 ${rowBg}`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <i
                  className={`mt-0.5 text-[13px] shrink-0 ${
                    isSelected
                      ? 'fa-solid fa-stamp text-mo-red'
                      : 'fa-regular fa-circle text-[#6c604c]'
                  }`}
                  aria-hidden="true"
                ></i>
                <div className="min-w-0">
                  <div className="font-display text-[12.5px] font-bold text-ink truncate leading-snug">{office.name}</div>
                  <div className="font-mono text-[10px] text-[#5c5343] truncate leading-snug">{office.address} • {office.region}</div>
                </div>
              </div>
              <span className={`rubber-stamp text-[8.5px] px-1.5 py-0.5 leading-none shrink-0 ${tierProf.badgeClass}`}>
                {tierProf.shortLabel}
              </span>
            </button>
          );
        })
      )}
    </div>
  </div>
));
