'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { TextReveal } from './TextReveal';
import { useHoverSound } from '@/hooks/useHoverSound';

export default function Goals() {
  const containerRef = useRef<HTMLDivElement>(null);
  const playSound = useHoverSound();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-150, 150]);

  return (
    <section ref={containerRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          style={{ y }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-teal-primary/20 to-orange-accent/20 rounded-full blur-[120px] opacity-50" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div 
          className="max-w-4xl mx-auto text-center glass-card p-12 md:p-16 rounded-[3rem] hover:shadow-[0_8px_40px_rgba(15,127,122,0.2)] hover:scale-[1.01] transition-all duration-500"
          onMouseEnter={playSound}
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-oswald font-bold mb-10 leading-tight flex flex-col items-center">
            <div className="flex gap-4">
              <TextReveal text="Driven by" />
              <span className="text-gradient"><TextReveal text="Purpose." delay={0.2} /></span>
            </div>
            <div className="flex gap-4 mt-2">
              <TextReveal text="Defined by" delay={0.4} />
              <span className="text-gradient-light"><TextReveal text="Results." delay={0.6} /></span>
            </div>
          </h2>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-2xl text-gray-700 font-light leading-relaxed"
          >
            Our objective is simple: <strong className="text-gray-900 font-medium">200% commitment</strong> to your brand&apos;s success. We focus on maximizing engagement, accelerating growth, and building unwavering brand loyalty that translates into long-term revenue.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
