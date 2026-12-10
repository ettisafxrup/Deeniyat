import { useEffect, useRef } from 'react';

type ParticleKind = 'dust' | 'spark' | 'ripple';

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  growth: number;
  rotation: number;
  spin: number;
  life: number;
  maxLife: number;
  alpha: number;
  sprite: HTMLCanvasElement;
};

const MAX_PARTICLES = 90;
const MAX_DPR = 2;
const MOON_SIZE = 44;
const HOTSPOT_X = 22;
const HOTSPOT_Y = 23;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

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

const dustSprite = (color: string, alpha: number): HTMLCanvasElement =>
  makeSprite(48, (ctx, size) => {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, `rgba(${color}, ${alpha})`);
    gradient.addColorStop(0.4, `rgba(${color}, ${alpha * 0.32})`);
    gradient.addColorStop(1, `rgba(${color}, 0)`);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.fill();
  });

const sparkSprite = (fill: string): HTMLCanvasElement =>
  makeSprite(32, (ctx) => {
    ctx.translate(16, 16);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(0, -13);
    ctx.quadraticCurveTo(2, -2, 13, 0);
    ctx.quadraticCurveTo(2, 2, 0, 13);
    ctx.quadraticCurveTo(-2, 2, -13, 0);
    ctx.quadraticCurveTo(-2, -2, 0, -13);
    ctx.closePath();
    ctx.fill();
  });

const rippleSprite = (): HTMLCanvasElement =>
  makeSprite(64, (ctx) => {
    ctx.strokeStyle = 'rgba(216, 189, 132, 0.8)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(32, 32, 27, 0, Math.PI * 2);
    ctx.stroke();
  });

export function PerfumeCursor() {
  const layerRef = useRef<HTMLDivElement>(null);
  const moonRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const layer = layerRef.current;
    const moon = moonRef.current;
    const inner = innerRef.current;
    const canvas = canvasRef.current;
    if (!layer || !moon || !inner || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const root = document.documentElement;
    root.classList.add('perfume-cursor-on');

    const sprites = {
      goldDust: dustSprite('216, 189, 132', 0.4),
      brassDust: dustSprite('169, 129, 69', 0.3),
      spark: sparkSprite('rgba(240, 222, 178, 0.95)'),
      ripple: rippleSprite(),
    };

    let width = window.innerWidth;
    let height = window.innerHeight;
    const particles: Particle[] = [];

    // One coalesced rAF loop drives position, tilt, scale and particles.
    // It only runs while something is actually moving, then stops itself.
    let frameId = 0;
    let frameScheduled = false;
    let lastFrame = 0;

    let targetX = -100;
    let targetY = -100;
    let posX = -100;
    let posY = -100;
    let hasTarget = false;
    let lastEventX = -100;
    let lastEventY = -100;
    let lastEventTime = 0;
    let lastSpeed = 0;
    let travel = 0;

    let tilt = 0;
    let scale = 1;
    let targetScale = 1;
    let hover = false;
    let pressed = false;
    let hasMoved = false;
    let opacity = '0';
    let lastInnerTransform = '';

    const setOpacity = (value: string) => {
      if (opacity === value) return;
      opacity = value;
      moon.style.opacity = value;
    };

    const syncScaleTarget = () => {
      targetScale = pressed ? 0.9 : hover ? 1.09 : 1;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles.length = 0;
      ctx.clearRect(0, 0, width, height);
    };
    resize();

    const frame = (now: number) => {
      frameScheduled = false;
      const dt = lastFrame === 0 ? 16 : clamp(now - lastFrame, 1, 34);
      lastFrame = now;

      if (hasTarget) {
        const frameDx = targetX - posX;
        const frameDy = targetY - posY;
        const first = posX < -50;
        posX = targetX;
        posY = targetY;

        moon.style.transform = `translate3d(${posX - HOTSPOT_X}px, ${posY - HOTSPOT_Y}px, 0)`;

        const desiredTilt = first ? 0 : clamp(frameDx * 0.55, -18, 18);
        tilt += (desiredTilt - tilt) * 0.35;
        if (frameDx === 0 && frameDy === 0) tilt *= 0.82;
        if (Math.abs(tilt) < 0.05 && desiredTilt === 0) tilt = 0;

        scale += (targetScale - scale) * 0.3;
        if (Math.abs(targetScale - scale) < 0.002) scale = targetScale;

        const transform = `rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        if (transform !== lastInnerTransform) {
          lastInnerTransform = transform;
          inner.style.transform = transform;
        }
      }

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
        particle.vy -= 0.00003 * dt;
        particle.vx *= 0.994;
        particle.vy *= 0.994;
        particle.rotation += particle.spin * dt;

        const progress = particle.life / particle.maxLife;
        const alpha =
          particle.alpha *
          Math.min(1, progress * 2.4) *
          (progress > 0.9 ? (1 - progress) / 0.1 : 1);
        if (alpha <= 0.002) continue;

        const size = particle.size * (1 + (1 - progress) * particle.growth);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rotation);
        ctx.drawImage(particle.sprite, -size / 2, -size / 2, size, size);
        ctx.restore();
      }

      const settling = hasTarget && (tilt !== 0 || scale !== targetScale);
      if (particles.length > 0 || settling) {
        scheduleFrame();
      } else {
        lastFrame = 0;
      }
    };

    const scheduleFrame = () => {
      if (frameScheduled || document.hidden) return;
      frameScheduled = true;
      frameId = requestAnimationFrame(frame);
    };

    const emit = (
      x: number,
      y: number,
      speed: number,
      directionX: number,
      directionY: number,
      count: number,
      burst = false,
    ) => {
      for (let index = 0; index < count; index += 1) {
        if (particles.length >= MAX_PARTICLES) break;

        const kind: ParticleKind = Math.random() < (burst ? 0.28 : 0.18) ? 'spark' : 'dust';
        const angle = burst
          ? Math.atan2(directionY, directionX) + (Math.random() - 0.5) * 2.4
          : Math.random() * Math.PI * 2;
        const spread = (0.012 + Math.random() * 0.05) * (1 + speed * 0.55);
        const drift = 0.014 + Math.min(0.07, speed * 0.055);
        const life = kind === 'spark' ? 460 + Math.random() * 420 : 760 + Math.random() * 760;

        particles.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * spread + directionX * drift + (Math.random() - 0.5) * 0.018,
          vy: Math.sin(angle) * spread + directionY * drift - 0.018,
          size: kind === 'spark' ? 4 + Math.random() * 5 : 10 + Math.random() * 18,
          growth: kind === 'spark' ? 0.35 : 0.8,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.0022,
          life,
          maxLife: life,
          alpha: kind === 'spark' ? 0.9 : 0.34,
          sprite:
            kind === 'spark'
              ? sprites.spark
              : Math.random() < 0.62
                ? sprites.goldDust
                : sprites.brassDust,
        });
      }
      scheduleFrame();
    };

    const ripple = (x: number, y: number) => {
      if (particles.length >= MAX_PARTICLES) particles.shift();
      const life = 560;
      particles.push({
        x,
        y,
        vx: 0,
        vy: 0,
        size: 14,
        growth: 4.6,
        rotation: 0,
        spin: 0,
        life,
        maxLife: life,
        alpha: 0.5,
        sprite: sprites.ripple,
      });
      scheduleFrame();
    };

    const handlePointerMove = (event: PointerEvent) => {
      const now = event.timeStamp || performance.now();
      const dt = Math.max(8, now - lastEventTime);
      const dx = lastEventX < -50 ? 0 : event.clientX - lastEventX;
      const dy = lastEventY < -50 ? 0 : event.clientY - lastEventY;
      const distance = Math.hypot(dx, dy);
      const speed = distance / dt;
      const accel = Math.max(0, speed - lastSpeed);

      targetX = event.clientX;
      targetY = event.clientY;
      hasTarget = true;
      if (!hasMoved) {
        hasMoved = true;
        posX = targetX;
        posY = targetY;
      }
      scheduleFrame();

      const target = event.target instanceof Element ? event.target : null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], input, select, textarea, label, summary'),
      );
      const typing = Boolean(
        target?.closest(
          'textarea, input:not([type="checkbox"]):not([type="radio"]):not([type="range"])',
        ),
      );

      if (interactive !== hover) {
        hover = interactive;
        syncScaleTarget();
      }
      setOpacity(hasMoved && !typing ? '1' : '0');

      if (!typing && (dx !== 0 || dy !== 0)) {
        travel += distance;
        const directionX = dx / (distance || 1);
        const directionY = dy / (distance || 1);

        if (travel > 11 && speed > 0.05) {
          travel = 0;
          const count = Math.max(1, Math.min(3, Math.round(1 + speed * 1.2)));
          emit(event.clientX, event.clientY, speed, directionX, directionY, count);
        }

        if (accel > 0.3 && speed > 0.36) {
          emit(
            event.clientX,
            event.clientY,
            speed,
            directionX,
            directionY,
            Math.max(2, Math.min(5, Math.round(accel * 8))),
            true,
          );
        }
      }

      lastSpeed = speed;
      lastEventX = event.clientX;
      lastEventY = event.clientY;
      lastEventTime = now;
    };

    const handlePointerDown = (event: PointerEvent) => {
      pressed = true;
      syncScaleTarget();
      scheduleFrame();
      ripple(event.clientX, event.clientY);
      emit(event.clientX, event.clientY, 1.5, 0, -1, 6, true);
    };

    const handlePointerUp = () => {
      pressed = false;
      syncScaleTarget();
      scheduleFrame();
    };

    const handlePointerLeave = () => {
      setOpacity('0');
      hasTarget = false;
      lastEventX = -100;
      lastEventY = -100;
      lastSpeed = 0;
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frameId);
        frameScheduled = false;
        lastFrame = 0;
        particles.length = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(frameId);
      root.classList.remove('perfume-cursor-on');
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div ref={layerRef} aria-hidden="true" className="perfume-cursor-layer">
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
      <div ref={moonRef} className="perfume-moon" style={{ opacity: 0 }}>
        <div ref={innerRef} className="perfume-moon__inner">
          <svg
            viewBox="0 0 64 64"
            width={MOON_SIZE}
            height={MOON_SIZE}
            role="presentation"
            focusable="false"
          >
            <defs>
              <linearGradient
                id="perfume-moon-grad"
                x1="16"
                y1="52"
                x2="50"
                y2="14"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stopColor="#f2e3b8" />
                <stop offset="0.38" stopColor="#d8bd84" />
                <stop offset="0.72" stopColor="#a98145" />
                <stop offset="1" stopColor="#7a5a2e" />
              </linearGradient>
              <path
                id="perfume-moon-body"
                d="M29.2 13.5A20.5 20.5 0 1 0 49.6 40.1A16.8 16.8 0 1 1 29.2 13.5Z"
              />
            </defs>
            <g transform="rotate(-6 32 32)">
              <use
                href="#perfume-moon-body"
                transform="translate(1.3 1.8)"
                fill="#0b2419"
                opacity="0.2"
              />
              <use
                href="#perfume-moon-body"
                fill="url(#perfume-moon-grad)"
                stroke="#0b2419"
                strokeOpacity="0.45"
                strokeWidth="1"
                strokeLinejoin="round"
              />
              <path
                d="M30.5 17.5C22.5 21 17.5 29 18.5 38.5C19.3 46 24 52 30.5 54.8"
                fill="none"
                stroke="#f6f1e7"
                strokeOpacity="0.45"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M48 11.8C48.8 16.4 50.1 18.6 54.7 19.4C50.1 20.2 48.8 22.4 48 27C47.2 22.4 45.9 20.2 41.3 19.4C45.9 18.6 47.2 16.4 48 11.8Z"
                fill="#e6d2a6"
                stroke="#0b2419"
                strokeOpacity="0.4"
                strokeWidth="0.7"
                strokeLinejoin="round"
              />
              <circle cx="54.5" cy="31" r="1.4" fill="#d8bd84" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
