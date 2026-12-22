import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export const HelpTooltipButton = memo(({
  text,
  label = 'Rövid súgó',
  dark = false,
  className = ''
}) => {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState(null);
  const btnRef = useRef(null);
  const popRef = useRef(null);

  const updatePosition = useCallback(() => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const width = Math.min(248, window.innerWidth - 16);
    const left = Math.max(8, Math.min(rect.left + rect.width / 2 - width / 2, window.innerWidth - width - 8));
    const openAbove = rect.bottom + 116 > window.innerHeight && rect.top > 120;
    setCoords({
      left,
      width,
      top: openAbove ? undefined : rect.bottom + 6,
      bottom: openAbove ? window.innerHeight - rect.top + 6 : undefined,
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    updatePosition();

    const handlePointerDown = (e) => {
      if (btnRef.current?.contains(e.target) || popRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        e.preventDefault();
        setOpen(false);
      }
    };
    const handleScrollOrResize = () => setOpen(false);

    document.addEventListener('pointerdown', handlePointerDown, true);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('scroll', handleScrollOrResize, true);
    window.addEventListener('resize', handleScrollOrResize);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('scroll', handleScrollOrResize, true);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [open, updatePosition]);

  if (!text) return null;

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        data-help-trigger="true"
        aria-label={label}
        aria-expanded={open}
        title={label}
        onClick={(e) => {
          e.stopPropagation();
          setOpen(prev => {
            const next = !prev;
            if (next) updatePosition();
            return next;
          });
        }}
        className={`inline-flex items-center justify-center w-5 h-5 rounded-full border text-[10px] font-black shrink-0 transition-colors ${
          dark
            ? open
              ? 'bg-white text-mo-blue border-white'
              : 'bg-white/15 hover:bg-white/25 text-white border-white/40'
            : open
            ? 'bg-mo-blue text-white border-mo-blue-dark'
            : 'bg-slate-100 hover:bg-blue-50 text-mo-blue border-slate-300 hover:border-mo-blue'
        } ${className}`}
      >
        <i className="fa-solid fa-question text-[9px]"></i>
      </button>
      {open && coords && createPortal(
        <div
          ref={popRef}
          role="tooltip"
          data-help-popover="true"
          onClick={(e) => e.stopPropagation()}
          style={{
            left: `${coords.left}px`,
            width: `${coords.width}px`,
            ...(coords.top !== undefined ? { top: `${coords.top}px` } : {}),
            ...(coords.bottom !== undefined ? { bottom: `${coords.bottom}px` } : {}),
          }}
          className="fixed z-[90] bg-white border-2 border-mo-blue text-slate-800 shadow-lg rounded-[3px] p-2.5 text-[11px] font-medium leading-snug animate-fade-in"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="min-w-0">{text}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Súgó bezárása"
              className="text-slate-400 hover:text-slate-700 text-xs leading-none shrink-0 px-0.5"
            >
              ✕
            </button>
          </div>
        </div>,
        document.body
      )}
    </>
  );
});
