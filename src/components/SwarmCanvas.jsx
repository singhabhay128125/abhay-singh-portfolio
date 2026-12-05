import { useEffect, useRef } from 'react';

const TAGS = [
  { text: 'ui', bg: '#e32b3c', color: '#ffffff' },
  { text: 'dev', bg: '#22c55e', color: '#052e16' },
  { text: 'jsx', bg: '#a855f7', color: '#ffffff' },
  { text: 'fx', bg: '#f2efeb', color: '#040405' },
];

const CURSOR_COLORS = [
  '#e32b3c',
  '#3b82f6',
  '#22c55e',
  '#f59e0b',
  '#a855f7',
  '#38bdf8',
  '#f2efeb',
];

function createCursors(width, height) {
  const count = width < 768 ? 8 : 15;
  return Array.from({ length: count }, (_, i) => {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
    const baseSpeed = 0.45 + Math.random() * 0.55;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * baseSpeed,
      vy: Math.sin(angle) * baseSpeed,
      targetAngle: angle,
      baseSpeed,
      orbitRadius: 95 + (i % 5) * 26,
      orbitDir: i % 2 === 0 ? 1 : -1,
      color: CURSOR_COLORS[i % CURSOR_COLORS.length],
      tag: i < TAGS.length ? TAGS[i] : null,
      turnTimer: 40 + Math.floor(Math.random() * 120),
    };
  });
}

function drawPointer(ctx, cursor) {
  ctx.save();
  ctx.translate(cursor.x, cursor.y);

  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 5;

  // Sharp Figma-style pointer arrow
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(11.5, 5.2);
  ctx.lineTo(6.4, 7.1);
  ctx.lineTo(4.6, 12.2);
  ctx.closePath();

  ctx.fillStyle = cursor.color;
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.stroke();

  if (cursor.tag) {
    ctx.shadowBlur = 0;
    ctx.font = '700 10px Manrope, sans-serif';
    const textWidth = ctx.measureText(cursor.tag.text).width;
    const pillW = textWidth + 11;
    const pillH = 16;
    const px = 11;
    const py = 10;

    ctx.beginPath();
    ctx.roundRect(px, py, pillW, pillH, 5);
    ctx.fillStyle = cursor.tag.bg;
    ctx.fill();

    ctx.fillStyle = cursor.tag.color;
    ctx.textBaseline = 'middle';
    ctx.fillText(cursor.tag.text, px + 5.5, py + pillH / 2 + 0.5);
  }

  ctx.restore();
}

export default function SwarmCanvas({ enabled }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;
    let cursors = createCursors(width, height);
    let rafId = 0;

    const pointer = {
      x: width * 0.5,
      y: height * 0.45,
      active: false,
      lastMoveAt: 0,
      burstUntil: 0,
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      pointer.lastMoveAt = performance.now();
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    const handleDown = () => {
      pointer.burstUntil = performance.now() + 450;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    const tick = (now) => {
      ctx.clearRect(0, 0, width, height);
      const mouseRecent = pointer.active && now - pointer.lastMoveAt < 3500;
      const bursting = now < pointer.burstUntil;

      for (let i = 0; i < cursors.length; i += 1) {
        const c = cursors[i];

        // Organic wander steering
        c.turnTimer -= 1;
        if (c.turnTimer <= 0) {
          c.targetAngle += (Math.random() - 0.5) * 1.4;
          c.turnTimer = 50 + Math.floor(Math.random() * 110);
        }

        let desiredVx = Math.cos(c.targetAngle) * c.baseSpeed;
        let desiredVy = Math.sin(c.targetAngle) * c.baseSpeed;

        // Gentle multiplayer attraction/orbit around active pointer
        if (mouseRecent) {
          const dx = pointer.x - c.x;
          const dy = pointer.y - c.y;
          const dist = Math.hypot(dx, dy) || 1;

          if (bursting && dist < 240) {
            const push = ((240 - dist) / 240) * 2.4;
            desiredVx -= (dx / dist) * push;
            desiredVy -= (dy / dist) * push;
          } else if (dist < 320) {
            const nx = dx / dist;
            const ny = dy / dist;
            const radialDelta = dist - c.orbitRadius;
            const radialForce = Math.max(-0.8, Math.min(0.8, radialDelta * 0.008));
            const tangentForce = 0.55 * c.orbitDir;
            desiredVx += nx * radialForce - ny * tangentForce;
            desiredVy += ny * radialForce + nx * tangentForce;
          }
        }

        // Smooth velocity interpolation
        c.vx += (desiredVx - c.vx) * 0.045;
        c.vy += (desiredVy - c.vy) * 0.045;

        c.x += c.vx;
        c.y += c.vy;

        // Soft viewport wrap
        if (c.x < -36) c.x = width + 24;
        if (c.x > width + 36) c.x = -24;
        if (c.y < -36) c.y = height + 24;
        if (c.y > height + 36) c.y = -24;

        drawPointer(ctx, c);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      document.removeEventListener('mouseleave', handleLeave);
      ctx.clearRect(0, 0, width, height);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[200] pointer-events-none opacity-90"
    />
  );
}
