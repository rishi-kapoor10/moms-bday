import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function AmbientParticles({ theme, burstKey = 0 }) {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const burstRef = useRef([]);

  useEffect(() => {
    if (!burstKey || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cx = canvas.width / (window.devicePixelRatio || 1) / 2;
    const cy = canvas.height / (window.devicePixelRatio || 1) / 2;
    const colors = ['#E7C7C3', '#C98F8C', '#C6A66B', '#FFF8EC'];

    for (let i = 0; i < 34; i += 1) {
      const angle = (Math.PI * 2 * i) / 34 + Math.random() * 0.25;
      const speed = 1.6 + Math.random() * 3.4;
      burstRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: 3 + Math.random() * 4.5,
        alpha: 0.95,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
      });
    }
  }, [burstKey, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const isNight = theme === 'night';
    const count = isNight
      ? Math.min(90, Math.max(42, Math.floor(width / 16)))
      : Math.min(34, Math.max(16, Math.floor(width / 42)));

    const particles = Array.from({ length: count }, (_, idx) => {
      if (isNight) {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.7 + Math.random() * 1.7,
          phase: Math.random() * Math.PI * 2,
          speed: 0.008 + Math.random() * 0.02,
          drift: (Math.random() - 0.5) * 0.05,
        };
      }
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 2.2 + Math.random() * 4.4,
        vy: -0.14 - Math.random() * 0.28,
        vx: (Math.random() - 0.5) * 0.25,
        swayPhase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.015,
        kind: idx % 3 === 0 ? 'petal' : 'dust',
        alpha: 0.25 + Math.random() * 0.42,
      };
    });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (isNight) {
        particles.forEach((star) => {
          star.phase += star.speed;
          star.x += star.drift;
          if (star.x < 0) star.x = width;
          if (star.x > width) star.x = 0;

          const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(star.phase));
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(246, 238, 223, ${twinkle.toFixed(3)})`;
          ctx.fill();
        });
      } else {
        particles.forEach((p) => {
          if (!reducedMotion) {
            p.swayPhase += 0.015;
            p.x += p.vx + Math.sin(p.swayPhase) * 0.22;
            p.y += p.vy;
            p.rot += p.vRot;

            if (p.y < -16) {
              p.y = height + 14;
              p.x = Math.random() * width;
            }
            if (p.x < -16) p.x = width + 12;
            if (p.x > width + 16) p.x = -12;
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          if (p.kind === 'petal') {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.r * 1.1, p.r * 0.62, 0, 0, Math.PI * 2);
            ctx.fillStyle =
              theme === 'letter'
                ? `rgba(231, 199, 195, ${(p.alpha * 0.72).toFixed(3)})`
                : `rgba(201, 143, 140, ${(p.alpha * 0.55).toFixed(3)})`;
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.r * 0.45, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(198, 166, 107, ${(p.alpha * 0.65).toFixed(3)})`;
            ctx.fill();
          }
          ctx.restore();
        });
      }

      if (burstRef.current.length > 0) {
        burstRef.current = burstRef.current.filter((b) => b.alpha > 0.02);
        burstRef.current.forEach((b) => {
          b.x += b.vx;
          b.y += b.vy;
          b.vy += 0.03;
          b.vx *= 0.985;
          b.rot += b.vRot;
          b.alpha *= 0.96;

          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(b.rot);
          ctx.globalAlpha = b.alpha;
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, b.size, b.size * 0.62, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [theme, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-particles)',
        pointerEvents: 'none',
      }}
    />
  );
}
