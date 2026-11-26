import { useEffect, useRef } from 'react';

/**
 * Ambient HTML5 Canvas liquid-mercury & smoke-gray wave mesh rendered behind Liquid Glass layers.
 * Uses throttled compositor-friendly rendering and respects prefers-reduced-motion.
 */
export function LiquidCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const pointer = {
      x: 0.5,
      y: 0.25,
      targetX: 0.5,
      targetY: 0.25,
    };

    const resize = () => {
      // Soft atmospheric liquid-mercury waves render cleanly in a bounded offscreen-sized buffer
      // so backdrop-filter glass layers composite swiftly on all devices
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(0.45, 600 / Math.max(width, 1));
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (width > 0 && height > 0) {
        pointer.targetX = event.clientX / width;
        pointer.targetY = event.clientY / height;
      }
    };

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.00028;

      pointer.x += (pointer.targetX - pointer.x) * 0.1;
      pointer.y += (pointer.targetY - pointer.y) * 0.1;

      ctx.clearRect(0, 0, width, height);

      // Base architectural slate gradient
      const bgGrad = ctx.createLinearGradient(0, 0, width * 0.6, height);
      bgGrad.addColorStop(0, '#09090B');
      bgGrad.addColorStop(0.55, '#111116');
      bgGrad.addColorStop(1, '#09090B');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Soft monochrome ambient light pools (liquid mercury glow without color noise)
      const orbs = [
        {
          cx: width * (0.24 + Math.sin(t * 0.9) * 0.08 + (pointer.x - 0.5) * 0.08),
          cy: height * (0.22 + Math.cos(t * 0.7) * 0.06 + (pointer.y - 0.5) * 0.08),
          r: Math.max(width, height) * 0.44,
          alpha: 0.13,
        },
        {
          cx: width * (0.78 + Math.cos(t * 0.8) * 0.09 - (pointer.x - 0.5) * 0.06),
          cy: height * (0.48 + Math.sin(t * 0.65) * 0.08),
          r: Math.max(width, height) * 0.38,
          alpha: 0.095,
        },
        {
          cx: width * (0.5 + (pointer.x - 0.5) * 0.35),
          cy: height * (0.35 + (pointer.y - 0.35) * 0.35),
          r: Math.max(width, height) * 0.32,
          alpha: 0.08,
        },
      ];

      for (const orb of orbs) {
        const radial = ctx.createRadialGradient(orb.cx, orb.cy, 0, orb.cx, orb.cy, orb.r);
        radial.addColorStop(0, `rgba(228, 228, 231, ${orb.alpha})`);
        radial.addColorStop(0.45, `rgba(113, 113, 122, ${orb.alpha * 0.45})`);
        radial.addColorStop(1, 'rgba(9, 9, 11, 0)');
        ctx.fillStyle = radial;
        ctx.fillRect(0, 0, width, height);
      }

      // Layered liquid-mercury topographic wave ribbons
      const ribbonCount = 5;
      for (let i = 0; i < ribbonCount; i++) {
        const progress = i / (ribbonCount - 1);
        const baseY = height * (0.18 + progress * 0.64);
        const amplitude = 26 + i * 11;
        const frequency = 0.0022 + i * 0.00035;
        const phase = t * (1.1 + i * 0.22) + i * 1.4;

        ctx.beginPath();
        const step = Math.max(44, Math.floor(width / 26));
        for (let x = -step; x <= width + step; x += step) {
          const pointerDist = Math.abs(x / Math.max(width, 1) - pointer.x);
          const pointerLift = Math.exp(-pointerDist * 5) * (pointer.y - 0.5) * 34;
          const y =
            baseY +
            Math.sin(x * frequency + phase) * amplitude +
            Math.cos(x * frequency * 1.7 - phase * 0.7) * (amplitude * 0.42) +
            pointerLift;
          if (x === -step) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        // Specular silver hairline crest
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.045 + (1 - progress) * 0.055})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Subtle smoke-gray fill beneath each crest
        ctx.lineTo(width + step, height);
        ctx.lineTo(-step, height);
        ctx.closePath();

        const fillGrad = ctx.createLinearGradient(0, baseY - amplitude, 0, baseY + 180);
        fillGrad.addColorStop(0, `rgba(161, 161, 170, ${0.03 + (1 - progress) * 0.022})`);
        fillGrad.addColorStop(1, 'rgba(9, 9, 11, 0)');
        ctx.fillStyle = fillGrad;
        ctx.fill();
      }
    };

    let timerId = 0;

    const scheduleNext = () => {
      timerId = window.setTimeout(() => {
        rafId = window.requestAnimationFrame((now) => {
          if (!document.hidden) {
            drawFrame(now);
          }
          scheduleNext();
        });
      }, 85);
    };

    resize();
    drawFrame(1200);

    window.addEventListener('resize', resize, { passive: true });
    if (!reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      scheduleNext();
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      if (timerId) window.clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <canvas
        ref={canvasRef}
        data-testid="liquid-mercury-canvas"
        className="block h-full w-full opacity-95"
      />
      <div className="arch-grid-overlay absolute inset-0" />
    </div>
  );
}
