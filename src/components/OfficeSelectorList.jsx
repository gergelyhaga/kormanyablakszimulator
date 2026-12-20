import { memo } from 'react';
import { getOfficeCareerProfile } from '../engine/simulation';

export const OfficeSelectorList = memo(({ offices, selectedOfficeId, onSelectOffice }) => (
  <div className="border border-slate-300 rounded max-h-64 overflow-y-auto divide-y divide-slate-200 scrollbar-thin">
    {offices.length === 0 ? (
      <div className="p-6 text-center text-xs text-slate-500">Nem található a szűrésnek megfelelő Kormányablak.</div>
    ) : (
      offices.map(office => {
        const isSelected = selectedOfficeId === office.id;
        const tierProf = getOfficeCareerProfile(office);
        return (
          <button
            key={office.id}
            onClick={() => onSelectOffice(office)}
            className={`office-row w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 transition-colors ${
              isSelected ? 'bg-blue-50 border-l-4 border-l-mo-blue a11y-invert' : 'hover:bg-slate-50'
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-slate-800 truncate">{office.name}</div>
              <div className="text-[11px] text-slate-500 truncate">{office.address} • {office.region}</div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded border ${tierProf.badgeClass}`}>
                {tierProf.shortLabel}
              </span>
              {isSelected && <i className="fa-solid fa-circle-check text-mo-blue shrink-0"></i>}
            </div>
          </button>
        );
      })
    )}
  </div>
));
