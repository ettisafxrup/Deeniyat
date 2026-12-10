import { useEffect, useRef } from 'react';

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  spin: number;
  life: number;
  maxLife: number;
  alpha: number;
  sprite: HTMLCanvasElement;
};

const MAX_PARTICLES = 110;
const MAX_DPR = 2;

const makeSprite = (
  size: number,
  draw: (ctx: CanvasRenderingContext2D, size: number) => void,
): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx, size);
  return canvas;
};

const mistSprite = (color: string, alpha: number): HTMLCanvasElement =>
  makeSprite(64, (ctx, size) => {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, `rgba(${color}, ${alpha})`);
    gradient.addColorStop(0.45, `rgba(${color}, ${alpha * 0.4})`);
    gradient.addColorStop(1, `rgba(${color}, 0)`);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.fill();
  });

const petalSprite = (fill: string, edge: string): HTMLCanvasElement =>
  makeSprite(40, (ctx) => {
    ctx.translate(20, 20);
    ctx.fillStyle = fill;
    ctx.strokeStyle = edge;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.bezierCurveTo(13, -9, 13, 9, 0, 16);
    ctx.bezierCurveTo(-13, 9, -13, -9, 0, -16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

const starSprite = (fill: string): HTMLCanvasElement =>
  makeSprite(32, (ctx) => {
    ctx.translate(16, 16);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.quadraticCurveTo(2, -2, 14, 0);
    ctx.quadraticCurveTo(2, 2, 0, 14);
    ctx.quadraticCurveTo(-2, 2, -14, 0);
    ctx.quadraticCurveTo(-2, -2, 0, -14);
    ctx.closePath();
    ctx.fill();
  });

export function PerfumeCursor() {
  const layerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const layer = layerRef.current;
    const ring = ringRef.current;
    const canvas = canvasRef.current;
    if (!layer || !ring || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const root = document.documentElement;
    root.classList.add('perfume-cursor-on');

    const sprites = {
      brassMist: mistSprite('169, 129, 69', 0.34),
      forestMist: mistSprite('28, 74, 53', 0.22),
      brassPetal: petalSprite('rgba(169, 129, 69, 0.85)', 'rgba(122, 90, 46, 0.9)'),
      creamPetal: petalSprite('rgba(246, 241, 231, 0.9)', 'rgba(216, 189, 132, 0.9)'),
      star: starSprite('rgba(216, 189, 132, 0.95)'),
    };

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const particles: Particle[] = [];
    let raf = 0;
    let running = false;
    let lastFrame = performance.now();
    let lastX = -100;
    let lastY = -100;
    let lastTime = 0;
    let hasMoved = false;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = (now: number) => {
      const dt = Math.min(34, now - lastFrame);
      lastFrame = now;

      ctx.clearRect(0, 0, width, height);

      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.life -= dt;
        if (particle.life <= 0) {
          particles.splice(index, 1);
          continue;
        }

        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        particle.vy -= 0.00004 * dt;
        particle.vx *= 0.995;
        particle.vy *= 0.995;
        particle.rotation += particle.spin * dt;

        const progress = particle.life / particle.maxLife;
        const alpha = particle.alpha * Math.min(1, progress * 2.2) * (progress > 0.94 ? (1 - progress) / 0.06 : 1);
        if (alpha <= 0.002) continue;

        const scale = 1 + (1 - progress) * 0.55;
        const size = particle.size * scale;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rotation);
        ctx.drawImage(particle.sprite, -size / 2, -size / 2, size, size);
        ctx.restore();
      }

      if (particles.length > 0) {
        raf = requestAnimationFrame(draw);
      } else {
        running = false;
        ctx.clearRect(0, 0, width, height);
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      lastFrame = performance.now();
      raf = requestAnimationFrame(draw);
    };

    const emit = (
      x: number,
      y: number,
      speed: number,
      directionX: number,
      directionY: number,
      count: number,
    ) => {
      if (particles.length >= MAX_PARTICLES) return;

      for (let index = 0; index < count; index += 1) {
        if (particles.length >= MAX_PARTICLES) break;

        const angle = Math.random() * Math.PI * 2;
        const petalChance = Math.min(0.62, 0.1 + speed * 0.26);
        const isPetal = Math.random() < petalChance;
        const isStar = !isPetal && Math.random() < 0.16;
        const sprite = isPetal
          ? Math.random() < 0.55
            ? sprites.brassPetal
            : sprites.creamPetal
          : isStar
            ? sprites.star
            : Math.random() < 0.6
              ? sprites.brassMist
              : sprites.forestMist;

        const spread = (0.02 + Math.random() * 0.06) * (1 + speed * 0.32);
        const life = isStar ? 520 + Math.random() * 420 : isPetal ? 700 + Math.random() * 650 : 900 + Math.random() * 900;

        particles.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * spread + directionX * 0.09,
          vy: Math.sin(angle) * spread - 0.014 + directionY * 0.05,
          size: isStar ? 6 + Math.random() * 6 : isPetal ? 6 + Math.random() * 9 : 14 + Math.random() * 26,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.005,
          life,
          maxLife: life,
          alpha: isPetal ? 0.8 : isStar ? 0.9 : 0.5,
          sprite,
        });
      }

      start();
    };

    const handlePointerMove = (event: PointerEvent) => {
      const now = event.timeStamp || performance.now();
      const dt = Math.max(8, now - lastTime);
      const dx = lastX < -50 ? 0 : event.clientX - lastX;
      const dy = lastY < -50 ? 0 : event.clientY - lastY;
      const distance = Math.hypot(dx, dy);
      const speed = distance / dt;

      ring.style.transform = `translate3d(${event.clientX - 14}px, ${event.clientY - 14}px, 0)`;

      if (!hasMoved) {
        hasMoved = true;
        ring.style.opacity = '1';
      }

      const target = event.target instanceof Element ? event.target : null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], input, select, textarea, label, summary'),
      );
      ring.dataset.hover = interactive ? 'true' : 'false';

      if (distance > 0.8 && speed > 0.4) {
        const count = Math.max(1, Math.min(4, Math.round(speed * 1.6)));
        emit(event.clientX, event.clientY, speed, dx / dt, dy / dt, count);
      }

      lastX = event.clientX;
      lastY = event.clientY;
      lastTime = now;
    };

    const handlePointerDown = (event: PointerEvent) => {
      ring.dataset.pressed = 'true';
      emit(event.clientX, event.clientY, 1.6, 0, -1, 10);
    };

    const handlePointerUp = () => {
      ring.dataset.pressed = 'false';
    };

    const handlePointerLeave = () => {
      ring.style.opacity = '0';
      lastX = -100;
      lastY = -100;
    };

    const handlePointerEnter = () => {
      if (hasMoved) ring.style.opacity = '1';
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        running = false;
        particles.length = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    document.documentElement.addEventListener('pointerenter', handlePointerEnter);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('perfume-cursor-on');
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      document.documentElement.removeEventListener('pointerenter', handlePointerEnter);
      document.removeEventListener('visibilitychange', handleVisibility);
      layer.dataset.ready = 'false';
    };
  }, []);

  return (
    <div ref={layerRef} aria-hidden="true" className="perfume-cursor-layer">
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
      <div ref={ringRef} className="perfume-ring" style={{ opacity: 0 }}>
        <span className="perfume-ring__inner" />
      </div>
    </div>
  );
}
