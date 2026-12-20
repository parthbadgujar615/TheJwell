import { useEffect, useRef } from 'react';

interface Sparkle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  speed: number;
}

export function SparkleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(44, Math.floor((width * height) / 36000));
    const sparkles: Sparkle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.08 - Math.random() * 0.22,
      alpha: 0.2 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
    }));

    const drawStar = (x: number, y: number, r: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(126, 77, 219, ${opacity * 0.7})`;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(angle) * r * 2.2, Math.sin(angle) * r * 2.2);
        ctx.lineTo(Math.cos(angle + Math.PI / 4) * r * 0.55, Math.sin(angle + Math.PI / 4) * r * 0.55);
      }
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of sparkles) {
        s.x += s.vx;
        s.y += s.vy;
        s.phase += s.speed;
        if (s.y < -12) {
          s.y = height + 12;
          s.x = Math.random() * width;
        }
        if (s.x < -12) s.x = width + 12;
        if (s.x > width + 12) s.x = -12;
        const pulse = 0.35 + 0.65 * Math.abs(Math.sin(s.phase));
        drawStar(s.x, s.y, s.r, s.alpha * pulse);
      }
      rafId = requestAnimationFrame(render);
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', onResize, { passive: true });
    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 opacity-75"
    />
  );
}

export function DiamondCursor() {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const outer = outerRef.current;
    const dot = dotRef.current;
    if (!outer || !dot) return;

    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;
    let hover = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.transform = `translate3d(${tx - 3}px, ${ty - 3}px, 0) rotate(45deg)`;
      const target = e.target as HTMLElement | null;
      hover = Boolean(target?.closest('a, button, input, [data-cursor="interactive"]'));
    };

    const loop = () => {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      const scale = hover ? 1.65 : 1;
      outer.style.transform = `translate3d(${cx - 18}px, ${cy - 18}px, 0) rotate(45deg) scale(${scale})`;
      outer.style.borderColor = hover ? 'rgba(130, 74, 224, 0.95)' : 'rgba(91, 36, 168, 0.45)';
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden md:block">
      <div
        ref={outerRef}
        className="fixed top-0 left-0 h-9 w-9 border border-violet-700/45 bg-white/10 backdrop-blur-[2px] transition-[border-color] duration-200"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 bg-violet-900"
      />
    </div>
  );
}

export function StarSpark({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d="M12 0C13.2 7.2 16.8 10.8 24 12C16.8 13.2 13.2 16.8 12 24C10.8 16.8 7.2 13.2 0 12C7.2 10.8 10.8 7.2 12 0Z" />
    </svg>
  );
}
