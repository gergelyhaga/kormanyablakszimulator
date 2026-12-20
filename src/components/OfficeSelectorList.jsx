import { memo } from 'react';
import { getOfficeCareerProfile } from '../engine/simulation';

export const OfficeSelectorList = memo(({ offices, selectedOfficeId, onSelectOffice }) => (
  <div className="border border-mo-border-strong rounded-[2px] bg-white overflow-hidden">
    <div className="bg-[#2c3e66] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 flex items-center justify-between gap-2 select-none">
      <span>Kormányablak</span>
      <span className="shrink-0">Besorolás</span>
    </div>
    <div className="max-h-64 overflow-y-auto divide-y divide-mo-border scrollbar-thin">
      {offices.length === 0 ? (
        <div className="p-6 text-center text-xs text-slate-600">Nem található a szűrésnek megfelelő Kormányablak.</div>
      ) : (
        offices.map((office, idx) => {
          const isSelected = selectedOfficeId === office.id;
          const tierProf = getOfficeCareerProfile(office);
          const rowBg = isSelected
            ? 'bg-[#e8f2fc] border-l-4 border-l-mo-blue a11y-invert'
            : idx % 2 === 1
            ? 'bg-[#f6f7f9] hover:bg-[#eef4fb]'
            : 'bg-white hover:bg-[#eef4fb]';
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
                      ? 'fa-solid fa-circle-check text-mo-ribbon-green'
                      : 'fa-regular fa-circle text-mo-blue'
                  }`}
                  aria-hidden="true"
                ></i>
                <div className="min-w-0">
                  <div className="text-[12px] font-bold text-mo-blue truncate leading-snug">{office.name}</div>
                  <div className="text-[10.5px] italic text-slate-600 truncate leading-snug">{office.address} • {office.region}</div>
                </div>
              </div>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-[2px] border shrink-0 ${tierProf.badgeClass}`}>
                {tierProf.shortLabel}
              </span>
            </button>
          );
        })
      )}
    </div>
  </div>
));
