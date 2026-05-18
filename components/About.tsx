'use client';

import { useRef, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { Application } from '@splinetool/runtime';
import { TextReveal } from './TextReveal';
import { useHoverSound } from '@/hooks/useHoverSound';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const playSound = useHoverSound();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  useEffect(() => {
    const canvas = document.getElementById('canvas3d') as HTMLCanvasElement;
    if (canvas) {
      const app = new Application(canvas);
      app.load('https://prod.spline.design/OAfD4KwnKr-sl6m3/scene.splinecode');
    }
  }, []);

  const imageY = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const statsY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  // Mouse-tilt motion values — spring for smooth follow
  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const rotateX = useSpring(rawRotX, { stiffness: 80, damping: 20, mass: 0.5 });
  const rotateY = useSpring(rawRotY, { stiffness: 80, damping: 20, mass: 0.5 });

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // Normalise to -1 … 1
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    // Tilt: max ±14 degrees
    rawRotY.set(nx * 14);
    rawRotX.set(-ny * 14);
  }, [rawRotX, rawRotY]);

  const onMouseLeave = useCallback(() => {
    rawRotX.set(0);
    rawRotY.set(0);
  }, [rawRotX, rawRotY]);

  return (
    <section id="about" ref={containerRef} className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={playSound}
              className="glass-card p-10 md:p-14 rounded-[3rem] hover:shadow-[0_8px_40px_rgba(255,122,69,0.2)] hover:-translate-y-2 transition-all duration-300"
            >
            <h2 className="text-sm font-bold tracking-widest uppercase text-orange-accent mb-4">Who We Are</h2>
            <h3 className="text-4xl md:text-5xl font-oswald font-bold mb-6 leading-tight">
              <TextReveal text="We build brands that actually grow." />
            </h3>
            <p className="text-lg text-gray-600 mb-8 font-light leading-relaxed">
              At Market Sages, we refuse to settle for vanity metrics or pretty feeds that don't convert. We aggressively mix high-impact content, bulletproof strategy, and flawless execution to turn ambitious local businesses into undeniable digital powerhouses.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-4xl font-display font-bold text-gray-900 mb-2">200<span className="text-teal-primary">%</span></h4>
                <p className="text-sm text-gray-500">Commitment to Growth</p>
              </div>
              <div>
                <h4 className="text-4xl font-display font-bold text-gray-900 mb-2">24<span className="text-orange-accent">/7</span></h4>
                <p className="text-sm text-gray-500">Brand Monitoring</p>
              </div>
            </div>
            
            <a href="#packages" className="inline-flex items-center gap-2 text-teal-primary font-medium hover:text-gray-900 transition-colors group">
              View our packages 
              <span className="w-8 h-[1px] bg-teal-primary group-hover:bg-gray-900 transition-colors relative">
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t border-r border-current rotate-45 transform origin-center"></span>
              </span>
            </a>
          </motion.div>

          {/* 3D object — mouse tilt, no auto-rotation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.3, rotateZ: -45, rotateY: 90 }}
            whileInView={{ opacity: 1, scale: 1, rotateZ: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", damping: 12, stiffness: 100, duration: 1.5 }}
            className="relative"
            style={{ perspective: "1000px" }}
          >
            <div className="relative w-full aspect-square md:aspect-[4/5] transform-style-3d">
              <motion.div
                ref={wrapperRef}
                style={{ y: imageY, rotateX, rotateY, transformStyle: 'preserve-3d' }}
                onMouseMove={onMouseMove}
                onMouseLeave={onMouseLeave}
                className="relative w-full h-full flex items-center justify-center cursor-none"
              >
                {/* Static — no animate prop so it doesn't auto-rotate */}
                <div
                  className="w-full h-full relative spline-hide-logo transform-style-3d drop-shadow-[0_20px_50px_rgba(15,127,122,0.3)]"
                  style={{ aspectRatio: '16/9' }}
                >
                  <canvas id="canvas3d" className="w-full h-full block outline-none bg-transparent" />
                </div>
              </motion.div>
              
              {/* Floating engagement card */}
              <motion.div 
                style={{ y: statsY }}
                className="absolute bottom-10 -left-6 glass-card p-6 rounded-2xl max-w-[200px] z-10"
              >
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-10 h-10 rounded-full bg-teal-primary/20 flex items-center justify-center">
                    <span className="text-teal-primary text-xl">📈</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Engagement</p>
                    <p className="text-lg font-bold text-gray-900">+148%</p>
                  </div>
                </div>
                <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '75%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-teal-primary to-orange-accent"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
