'use client';

import { useEffect, useRef, useState } from 'react';
import Spline from '@splinetool/react-spline';

export default function SplineScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const stars = Array.from({ length: 240 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.3 + 0.2,
      base: Math.random() * 0.6 + 0.25,
      speed: Math.random() * 0.6 + 0.2,
      phase: Math.random() * Math.PI * 2
    }));

    let t = 0;
    const render = () => {
      const parent = canvas.parentElement;
      if (parent) {
        if (canvas.width !== parent.clientWidth || canvas.height !== parent.clientHeight) {
          canvas.width = parent.clientWidth;
          canvas.height = parent.clientHeight;
        }
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.016;
      stars.forEach(s => {
        const a = s.base + Math.sin(t * s.speed + s.phase) * 0.2;
        ctx.beginPath();
        ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(210,225,255,${Math.min(1, Math.max(0, a))})`;
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_60%,#0a0a2e_0%,#000008_70%)]">
      {/* Stars */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Loading */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/70 font-sans text-sm tracking-widest uppercase z-20 pointer-events-none transition-opacity duration-700 ${isLoading ? 'opacity-100' : 'opacity-0'}`}>
        Loading 3D Scene…
      </div>

      {/* Spline */}
      <div className="absolute inset-0 z-10 animate-spline-float spline-hide-logo">
        <Spline
          scene="https://prod.spline.design/OAfD4KwnKr-sl6m3/scene.splinecode?v=2"
          onLoad={() => setIsLoading(false)}
          style={{ width: '100%', height: '100%', display: 'block', outline: 'none', background: 'transparent' }}
        />
      </div>

      {/* Lights */}
      <div className="absolute inset-0 z-10 pointer-events-none mix-blend-screen">
        <div className="absolute w-[140%] h-[140%] -top-[20%] -left-[20%] bg-[radial-gradient(ellipse_at_30%_30%,rgba(255,240,200,0.13)_0%,transparent_65%)] animate-breathe-key" />
        <div className="absolute w-[110%] h-[200%] top-0 -right-[20%] bg-[radial-gradient(ellipse_at_80%_50%,rgba(80,160,255,0.15)_0%,transparent_60%)] animate-breathe-rim" />
        <div className="absolute w-[160%] h-[120%] -bottom-[20%] left-[20%] bg-[radial-gradient(ellipse_at_50%_90%,rgba(120,60,220,0.10)_0%,transparent_60%)] animate-breathe-fill" />
        <div className="absolute w-full h-full top-[25%] left-[25%] bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.04)_0%,transparent_70%)]" />
      </div>
    </div>
  );
}
