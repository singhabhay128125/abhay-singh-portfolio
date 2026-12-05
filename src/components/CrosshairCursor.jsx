import { useEffect, useRef, useState } from 'react';

export default function CrosshairCursor({ enabled }) {
  const [finePointer, setFinePointer] = useState(false);
  const vLineRef = useRef(null);
  const hLineRef = useRef(null);
  const ringRef = useRef(null);
  const badgeRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled || !finePointer) return;

    let targetX = -200;
    let targetY = -200;
    let ringX = -200;
    let ringY = -200;
    let ringScale = 1;
    let targetScale = 1;
    let visible = false;
    let rafId = 0;

    const interactiveSelector = 'a, button, input, textarea, [role="button"]';

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        visible = true;
        ringX = targetX;
        ringY = targetY;
        if (containerRef.current) containerRef.current.style.opacity = '1';
      }

      const overInteractive = e.target instanceof Element && Boolean(e.target.closest(interactiveSelector));
      targetScale = overInteractive ? 1.45 : 1;

      if (vLineRef.current) {
        vLineRef.current.style.transform = `translate3d(${Math.round(targetX)}px, 0, 0)`;
      }
      if (hLineRef.current) {
        hLineRef.current.style.transform = `translate3d(0, ${Math.round(targetY)}px, 0)`;
      }
      if (badgeRef.current) {
        const bx = Math.min(Math.round(targetX) + 14, window.innerWidth - 96);
        const by = Math.min(Math.round(targetY) + 14, window.innerHeight - 28);
        badgeRef.current.style.transform = `translate3d(${bx}px, ${by}px, 0)`;
        badgeRef.current.textContent = `${Math.round(targetX)}, ${Math.round(targetY)}`;
      }
    };

    const handleLeave = () => {
      visible = false;
      if (containerRef.current) containerRef.current.style.opacity = '0';
    };

    const tick = () => {
      if (visible) {
        ringX += (targetX - ringX) * 0.22;
        ringY += (targetY - ringY) * 0.22;
        ringScale += (targetScale - ringScale) * 0.2;

        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringX - 12}px, ${ringY - 12}px, 0) scale(${ringScale.toFixed(3)})`;
          ringRef.current.style.borderColor =
            targetScale > 1 ? 'rgba(227, 43, 60, 0.95)' : 'rgba(227, 43, 60, 0.72)';
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, finePointer]);

  if (!enabled || !finePointer) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[190] pointer-events-none transition-opacity duration-200"
      style={{ opacity: 0 }}
    >
      {/* Subtle dashed coordinate crosshair lines */}
      <div
        ref={vLineRef}
        className="fixed top-0 bottom-0 left-0 w-px border-l border-dashed border-[#f2efeb]/10 will-change-transform"
      />
      <div
        ref={hLineRef}
        className="fixed left-0 right-0 top-0 h-px border-t border-dashed border-[#f2efeb]/10 will-change-transform"
      />

      {/* Smooth crimson follower ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-6 h-6 rounded-full border border-[#e32b3c]/75 will-change-transform"
      />

      {/* Live coordinate readout */}
      <div
        ref={badgeRef}
        className="fixed top-0 left-0 px-1.5 py-0.5 rounded bg-[#0a0a0b]/90 border border-[#f2efeb]/15 text-[10px] font-mono text-[#8e8a88] tabular-nums will-change-transform"
      />
    </div>
  );
}
