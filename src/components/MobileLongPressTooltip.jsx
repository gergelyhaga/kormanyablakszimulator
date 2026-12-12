import { memo, useEffect, useRef, useState } from 'react';

export const MobileLongPressTooltip = memo(() => {
  const [tip, setTip] = useState(null);
  const tipRef = useRef(null);
  tipRef.current = tip;
  const timerRef = useRef(null);
  const autoHideRef = useRef(null);
  const startPosRef = useRef({ x: 0, y: 0 });
  const suppressClickUntilRef = useRef(0);
  const pendingElRef = useRef(null);

  useEffect(() => {
    const parseTooltip = (raw, explicitTitle) => {
      if (explicitTitle) return { title: explicitTitle, body: raw };
      const sepIdx = raw.indexOf(': ');
      if (sepIdx > 0 && sepIdx <= 44) {
        return { title: raw.slice(0, sepIdx), body: raw.slice(sepIdx + 2) };
      }
      return { title: 'Részletes információ', body: raw };
    };

    const dismissTip = () => {
      if (autoHideRef.current) {
        clearTimeout(autoHideRef.current);
        autoHideRef.current = null;
      }
      setTip(null);
    };

    const clearTimer = () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      pendingElRef.current = null;
    };

    const onTouchStart = (e) => {
      if (e.target && e.target.closest && e.target.closest('[data-mobile-tooltip-popover="1"]')) {
        return;
      }
      if (tipRef.current) {
        dismissTip();
      }
      if (!e.touches || e.touches.length !== 1) {
        clearTimer();
        return;
      }
      const el = e.target && e.target.closest ? e.target.closest('[data-tooltip], [title]') : null;
      if (!el || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') {
        return;
      }
      const raw = (el.getAttribute('data-tooltip') || el.getAttribute('title') || '').trim();
      if (!raw) return;

      clearTimer();
      startPosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      pendingElRef.current = el;

      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        pendingElRef.current = null;
        if (!el.isConnected) return;
        const rect = el.getBoundingClientRect();
        const vw = window.innerWidth || 360;
        const vh = window.innerHeight || 640;
        const cardWidth = Math.min(280, Math.max(200, vw - 24));
        const left = Math.max(12, Math.min(vw - cardWidth - 12, rect.left + rect.width / 2 - cardWidth / 2));
        const showAbove = rect.top > 135;
        const y = showAbove
          ? Math.max(12, rect.top - 10)
          : Math.min(vh - 90, rect.bottom + 10);

        suppressClickUntilRef.current = Date.now() + 750;
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
          try { navigator.vibrate(15); } catch (_) {}
        }
        const parsed = parseTooltip(raw, (el.getAttribute('data-tooltip-title') || '').trim());
        if (autoHideRef.current) {
          clearTimeout(autoHideRef.current);
          autoHideRef.current = null;
        }
        setTip({
          title: parsed.title,
          body: parsed.body,
          left,
          y,
          placement: showAbove ? 'above' : 'below',
          cardWidth
        });
        autoHideRef.current = setTimeout(() => {
          autoHideRef.current = null;
          setTip(null);
        }, 8000);
      }, 420);
    };

    const onTouchMove = (e) => {
      if (!e.touches || e.touches.length === 0) return;
      const dist = Math.hypot(
        e.touches[0].clientX - startPosRef.current.x,
        e.touches[0].clientY - startPosRef.current.y
      );
      if (timerRef.current && dist > 10) {
        clearTimer();
      }
      if (tipRef.current && dist > 16) {
        dismissTip();
      }
    };

    const onTouchEnd = () => {
      clearTimer();
    };

    const onContextMenu = (e) => {
      if (pendingElRef.current || Date.now() < suppressClickUntilRef.current) {
        e.preventDefault();
      }
    };

    const onClickCapture = (e) => {
      if (Date.now() < suppressClickUntilRef.current) {
        e.preventDefault();
        e.stopPropagation();
        suppressClickUntilRef.current = 0;
      }
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape' && tipRef.current) {
        dismissTip();
      }
    };

    const onScroll = () => {
      if (tipRef.current) {
        dismissTip();
      }
    };

    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('touchend', onTouchEnd, { passive: true });
    document.addEventListener('touchcancel', onTouchEnd, { passive: true });
    document.addEventListener('contextmenu', onContextMenu, { passive: false });
    document.addEventListener('click', onClickCapture, true);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });

    return () => {
      clearTimer();
      if (autoHideRef.current) clearTimeout(autoHideRef.current);
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchend', onTouchEnd);
      document.removeEventListener('touchcancel', onTouchEnd);
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('click', onClickCapture, true);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, []);

  if (!tip) return null;
  return (
    <div
      data-mobile-tooltip-popover="1"
      role="tooltip"
      style={{
        left: `${tip.left}px`,
        top: `${tip.y}px`,
        width: `${tip.cardWidth}px`,
        transform: tip.placement === 'above' ? 'translateY(-100%)' : 'none'
      }}
      className="fixed z-[95] bg-slate-900 text-white border-2 border-mo-cyan rounded-xl shadow-2xl px-3 py-2.5 text-left animate-fade-in"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-300 leading-tight">
          <i className="fa-solid fa-circle-info text-mo-cyan shrink-0"></i>
          <span>{tip.title}</span>
        </div>
        <button
          type="button"
          onClick={() => setTip(null)}
          aria-label="Magyarázat bezárása"
          className="w-5 h-5 rounded bg-white/10 hover:bg-white/20 text-slate-200 flex items-center justify-center text-[10px] shrink-0"
        >
          ✕
        </button>
      </div>
      <p className="text-[11px] text-slate-100 leading-snug mt-1.5">{tip.body}</p>
      <div className="text-[9px] text-slate-400 mt-1.5">Koppintson bárhová a bezáráshoz</div>
    </div>
  );
});
