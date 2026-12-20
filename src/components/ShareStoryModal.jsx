import { memo, useMemo, useState } from 'react';
import { buildStoryCardSvgString, renderStoryCardToCanvas } from '../engine/storyCard';

export const ShareStoryModal = memo(({ data, onClose, onDownloadPng, onNotify }) => {
  const [sharing, setSharing] = useState(false);
  const svgString = useMemo(() => (data ? buildStoryCardSvgString(data) : ''), [data]);
  const previewUrl = useMemo(
    () => (svgString ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString) : ''),
    [svgString]
  );
  if (!data) return null;

  const canWebShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function' && typeof navigator.canShare === 'function';
  const isCitizen = data.kind === 'citizen';
  const headerTitle = isCitizen
    ? 'Állampolgári Eredmény Megosztása'
    : `${data.day}. Nap — Eredmények Megosztása`;

  const handleWebShare = async () => {
    if (!svgString || sharing) return;
    setSharing(true);
    try {
      const canvas = await renderStoryCardToCanvas(svgString);
      const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
      if (!blob) throw new Error('PNG blob unavailable');
      const fname = isCitizen
        ? (Array.isArray(data.chainSteps) && data.chainSteps.length >= 2
            ? 'kormanyablak-allampolgar-ugylanc-megosztas.png'
            : 'kormanyablak-allampolgar-megosztas.png')
        : `kormanyablak-${data.mode === 'sandbox' ? 'sandbox' : 'karrier'}-${data.day || 1}-nap-megosztas.png`;
      const file = new File([blob], fname, { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: ' Eredmény',
          text: 'kormanyablakszimulator.hu'
        });
      } else {
        await onDownloadPng?.(data);
      }
    } catch (err) {
      if (err?.name !== 'AbortError') {
        await onDownloadPng?.(data);
        onNotify?.('A közvetlen megosztás helyett a 9:16 PNG letöltésre került!', 'info');
      }
    } finally {
      setSharing(false);
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="story-modal-title" className="fixed inset-0 bg-slate-950/85 flex items-center justify-center p-2.5 sm:p-4 z-[75] animate-fade-in">
      <div className="modal-panel bg-slate-900 border-2 border-amber-400/70 rounded-2xl w-full max-w-md max-h-[94dvh] flex flex-col overflow-hidden shadow-2xl text-white">
        <div className="px-4 py-3 bg-gradient-to-r from-mo-blue via-sky-800 to-indigo-900 border-b border-white/15 flex items-center justify-between gap-2 shrink-0">
          <div className="min-w-0">
            <h3 id="story-modal-title" className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-white truncate flex items-center gap-1.5">
              <i className="fa-solid fa-camera-retro text-amber-300"></i>
              <span className="truncate">{headerTitle}</span>
            </h3>
            <p className="text-[10px] sm:text-[11px] text-sky-200 truncate">
              Full HD 1080×1920 PNG • kormanyablakszimulator.hu
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Megosztás ablak bezárása"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white shrink-0"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 sm:p-4 flex flex-col items-center justify-center bg-slate-950/80">
          {previewUrl && (
            <img
              src={previewUrl}
              alt="9:16 Full HD megosztási kép előnézet"
              className="h-[52dvh] sm:h-[58dvh] max-h-[540px] w-auto max-w-full rounded-xl shadow-2xl border border-white/20 object-contain"
            />
          )}
        </div>

        <div className="p-3 sm:p-4 bg-slate-900 border-t border-white/15 shrink-0">
          <div className={`grid gap-2 ${canWebShare ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
            <button
              type="button"
              onClick={() => onDownloadPng?.(data)}
              className="w-full bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-500 hover:to-yellow-500 text-slate-950 font-extrabold text-xs py-2.5 px-4 rounded-xl shadow flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-download"></i>
              <span>PNG letöltése (1080×1920)</span>
            </button>
            {canWebShare && (
              <button
                type="button"
                onClick={handleWebShare}
                disabled={sharing}
                className="w-full bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-700 hover:to-indigo-700 disabled:opacity-60 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl shadow flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-share-from-square"></i>
                <span>{sharing ? 'Előkészítés...' : 'Megosztás'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});
