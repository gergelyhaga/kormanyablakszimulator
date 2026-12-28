import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import App from './App';
import { MobileLongPressTooltip } from './components/MobileLongPressTooltip';

// Mobil böngészők (főleg iOS Safari) lehúzásos frissítésének (pull-to-refresh) blokkolása
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  let ptrStartX = 0;
  let ptrStartY = 0;
  let ptrSkip = false;

  const isFormOrInteractiveCanvas = (el) =>
    Boolean(el && el.closest && el.closest('input, textarea, select, [contenteditable="true"], canvas'));

  const hasScrolledUpAncestor = (el) => {
    let node = el;
    while (node && node !== document.body && node !== document.documentElement) {
      if (node.scrollTop > 0 && node.scrollHeight > node.clientHeight) {
        const oy = window.getComputedStyle(node).overflowY;
        if (oy === 'auto' || oy === 'scroll' || oy === 'overlay') {
          return true;
        }
      }
      node = node.parentElement;
    }
    return false;
  };

  const getRootScrollTop = () => {
    const root = document.getElementById('root');
    const docScroll = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
    const rootScroll = root ? root.scrollTop : 0;
    return Math.max(docScroll, rootScroll);
  };

  window.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) {
        ptrSkip = true;
        return;
      }
      ptrSkip = isFormOrInteractiveCanvas(e.target);
      ptrStartX = e.touches[0].clientX;
      ptrStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  window.addEventListener(
    'touchmove',
    (e) => {
      if (ptrSkip || !e.cancelable || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - ptrStartX;
      const dy = e.touches[0].clientY - ptrStartY;
      if (dy <= 8 || Math.abs(dy) <= Math.abs(dx)) return;
      if (getRootScrollTop() > 0) return;
      if (hasScrolledUpAncestor(e.target)) return;
      e.preventDefault();
    },
    { passive: false }
  );
}

createRoot(document.getElementById('root')).render(
  <>
    <App />
    <MobileLongPressTooltip />
  </>
);
