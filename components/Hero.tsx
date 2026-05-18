'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';

import { Component as Globe } from '@/components/ui/interactive-globe';

const titleVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const wordVariants = {
  hidden: { y: "120%", opacity: 0, rotate: 5 },
  visible: { 
    y: 0, 
    opacity: 1, 
    rotate: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const } 
  }
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <motion.div 
        style={{ opacity, scale }}
        className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center justify-between w-full gap-12"
      >
        <div className="flex-1 text-left flex flex-col items-start w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass mb-8 border border-gray-200 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-orange-accent animate-pulse" />
            <span className="text-sm font-medium text-gray-800 tracking-wide uppercase">Your Growth Partner</span>
          </motion.div>

          <motion.h1 
            variants={titleVariants}
            initial="hidden"
            animate="visible"
            className="font-oswald font-bold tracking-tighter leading-[1.05] mb-6 flex flex-col items-start w-full text-gray-900"
          >
            <div className="overflow-hidden pb-2 text-4xl md:text-5xl lg:text-6xl whitespace-nowrap flex gap-3">
              <motion.span variants={wordVariants} className="inline-block">Building</motion.span>
              <motion.span variants={wordVariants} className="inline-block">Digital</motion.span>
            </div>
            <motion.div variants={wordVariants} className="mt-2 sm:-ml-6">
              <div className="glass px-6 py-3 md:py-4 rounded-2xl md:rounded-3xl inline-block border border-gray-200 shadow-sm">
                <span className="text-4xl md:text-5xl lg:text-6xl font-oswald font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-primary to-orange-accent">
                  Powerhouses 🚀
                </span>
              </div>
            </motion.div>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-gray-600 max-w-xl mb-10 font-light leading-relaxed"
          >
            Market Sages builds brands that don’t just look good - they actually grow. We mix content, strategy, and execution to turn local businesses into digital powerhouses.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href="https://wa.me/917001590377" target="_blank" rel="noopener noreferrer"
              className="group relative px-8 py-4 bg-gray-900 text-white rounded-full font-semibold text-lg overflow-hidden transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3 shadow-md"
            >
              <span className="relative z-10">Get Started</span>
              <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-teal-primary to-orange-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white z-20">
                Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a 
              href="#services"
              className="px-8 py-4 glass rounded-full font-semibold text-lg text-gray-800 hover:bg-gray-50 transition-all hover:scale-105 active:scale-95 flex items-center justify-center"
            >
              Our Services
            </a>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex items-center justify-center w-full min-h-[400px] lg:min-h-[600px] relative"
        >
          {/* Ambient glow behind globe */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 rounded-full bg-teal-primary/10 blur-[100px] pointer-events-none" />
          <Globe 
            size={600} 
            dotColor="rgba(15, 127, 122, ALPHA)" 
            arcColor="rgba(255, 122, 69, 0.5)" 
            markerColor="rgba(255, 122, 69, 1)" 
            autoRotateSpeed={0.003}
            className="w-full h-full max-w-[600px] max-h-[600px]"
          />
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-gray-400"
      >
        <span className="text-xs uppercase tracking-widest font-medium">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
