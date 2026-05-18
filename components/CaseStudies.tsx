'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, BarChart, Users, Eye, MousePointerClick, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { TextReveal } from './TextReveal';
import { FloatingBackgroundIcons } from '@/components/ui/floating-background-icons';

const caseStudies = [
  {
    id: 1,
    client: "Mahalaya Bastralaya",
    industry: "Retail Clothing",
    timeline: "Combined Data",
    link: "https://www.facebook.com/profile.php?id=61572861795056",
    description: "Driven entirely by organic strategies across Facebook and Instagram, combining targeted content with consistent posting to build local awareness and high footfall without any ad spend.",
    metrics: [
      { label: "Views", value: "180k+", icon: Eye },
      { label: "Engagement", value: "5k+", icon: BarChart },
      { label: "Visits", value: "10k+", icon: MousePointerClick },
    ],
    logo: "/logo cn/4.png",
    bgGradient: "from-emerald-500/30 via-teal-400/20 to-cyan-300/10",
    accentColor: "#0f7f7a",
    color: "from-teal-primary/20",
  },
  {
    id: 2,
    client: "Radhashyam Fashion",
    industry: "Apparel & Fashion",
    timeline: "Organic Campaign",
    link: "https://www.facebook.com/RadhashyamFashion",
    description: "Achieved massive organic reach and community building. Through localized trends and highly relatable visual content, we exponentially grew their follower base completely organically.",
    metrics: [
      { label: "Views", value: "669.1k+", icon: Eye },
      { label: "Engagement", value: "6.8k+", icon: BarChart },
      { label: "Followers", value: "1.8k+", icon: Users },
    ],
    logo: "/logo cn/3.png",
    bgGradient: "from-orange-500/30 via-amber-400/20 to-yellow-300/10",
    accentColor: "#FF7A45",
    color: "from-orange-accent/20",
  },
  {
    id: 3,
    client: "Alivia Eco Stay",
    industry: "Hospitality",
    timeline: "1 Month Data",
    link: "https://www.facebook.com/aliviaecostaysantiniketan",
    description: "Showcased the serene and unique eco-friendly experience through authentic storytelling. Generated substantial organic reach, interactions, and bookings in just a single month of consistent content.",
    metrics: [
      { label: "Views", value: "10k+", icon: Eye },
      { label: "Engagement", value: "1.2k+", icon: BarChart },
      { label: "Visits", value: "1k+", icon: MousePointerClick },
    ],
    logo: "/logo cn/8.png",
    bgGradient: "from-sky-500/30 via-blue-400/20 to-indigo-300/10",
    accentColor: "#3b82f6",
    color: "from-blue-500/20",
  },
  {
    id: 4,
    client: "Fatik Chandra Pvt. Ltd",
    industry: "Tea Estate",
    timeline: "3 Months Data",
    link: "https://www.facebook.com/profile.php?id=61574927357232",
    description: "Built strong brand presence and generated consistent traffic, highlighting the unique heritage and premium quality of the tea estate over a focused three-month campaign.",
    metrics: [
      { label: "Views", value: "36.5k+", icon: Eye },
      { label: "Engagement", value: "1.3k+", icon: BarChart },
      { label: "Visits", value: "1k+", icon: MousePointerClick },
    ],
    logo: "/logo cn/6.png",
    bgGradient: "from-green-600/30 via-lime-500/20 to-emerald-300/10",
    accentColor: "#16a34a",
    color: "from-green-600/20",
  },
  {
    id: 5,
    client: "Biswanath Emporium",
    industry: "Women Boutique",
    timeline: "7 Days Data",
    link: "https://www.facebook.com/profile.php?id=61579270754588",
    description: "Rapidly scaled local visibility and interest with targeted short-term campaigns, driving significant reach and community engagement in just one week.",
    metrics: [
      { label: "Views", value: "5.2k+", icon: Eye },
      { label: "Engagement", value: "500+", icon: BarChart },
      { label: "Reach", value: "4.2k+", icon: Users },
    ],
    logo: "/logo cn/11.png",
    bgGradient: "from-pink-500/30 via-rose-400/20 to-fuchsia-300/10",
    accentColor: "#ec4899",
    color: "from-pink-500/20",
  },
  {
    id: 6,
    client: "U-Fit",
    industry: "Gym",
    timeline: "Campaign Data",
    link: "https://www.facebook.com/profile.php?id=100063549025435",
    description: "Motivated health enthusiasts and boosted gym memberships through high-energy visual content, driving exceptional reach and bringing new visitor footfall.",
    metrics: [
      { label: "Views", value: "39.3k+", icon: Eye },
      { label: "Reach", value: "13.7k+", icon: Users },
      { label: "Visits", value: "2.5k+", icon: MousePointerClick },
    ],
    logo: "/logo cn/5.png",
    bgGradient: "from-teal-600/30 via-cyan-500/20 to-teal-300/10",
    accentColor: "#0f7f7a",
    color: "from-teal-600/20",
  }
];

export default function CaseStudies() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section 
      id="case-studies" 
      ref={containerRef} 
      className="relative py-32 md:py-40 overflow-hidden text-gray-900"
      style={{
        background: '#f7f9fb',
        fontFamily: 'var(--font-manrope), sans-serif',
      }}
    >
      {/* Background Ambient Effects */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none opacity-60 mix-blend-multiply"
      >
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-orange-accent/10 blur-[120px]" />
      </motion.div>
      
      <FloatingBackgroundIcons />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-primary/20 bg-white/70 backdrop-blur-md mb-6 shadow-sm"
            >
              <div className="w-2 h-2 rounded-full bg-orange-accent animate-pulse" />
              <span className="text-sm font-semibold tracking-widest uppercase text-teal-primary">Proof of Work</span>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-oswald font-bold leading-[1.1] text-gray-900">
              <TextReveal text="Don't just take our word for it." />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-primary to-orange-accent">
                <TextReveal text="Look at the data." delay={0.3} />
              </span>
            </h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 font-manrope max-w-sm text-lg"
          >
            Real results for real brands. We leverage data and aesthetic mastery to drive measurable outcomes.
          </motion.p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-8 md:gap-12">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <a
                href={study.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col rounded-[2.5rem] overflow-hidden hover:-translate-y-2 transition-all duration-500 shadow-[0_8px_32px_rgba(15,127,122,0.08)] hover:shadow-[0_20px_50px_rgba(15,127,122,0.18)] h-full"
                style={{
                  background: 'rgba(255, 255, 255, 0.85)',
                  backdropFilter: 'blur(20px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                  border: '1px solid rgba(15, 127, 122, 0.15)',
                }}
              >
                {/* Top shine */}
                <div
                  className="absolute top-0 left-0 right-0 h-px z-20 pointer-events-none"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(15,127,122,0.3), transparent)' }}
                />

                {/* ── Creative Logo Header ── */}
                <div className="relative h-56 w-full overflow-hidden flex-shrink-0">
                  {/* Gradient background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${study.bgGradient}`} />
                  {/* Subtle noise texture overlay */}
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")', backgroundSize: '150px' }} />

                  {/* Glowing circle behind logo */}
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full blur-2xl opacity-40 group-hover:opacity-70 transition-opacity duration-500"
                    style={{ background: study.accentColor }}
                  />

                  {/* Logo centered */}
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <div
                      className="rounded-2xl p-3 shadow-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-500"
                      style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)', maxWidth: '200px', maxHeight: '120px' }}
                    >
                      <img
                        src={study.logo}
                        alt={`${study.client} logo`}
                        className="max-h-[90px] max-w-[180px] w-auto h-auto object-contain"
                      />
                    </div>
                  </div>

                  {/* Meta badges */}
                  <div className="absolute top-5 left-5 z-20 flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-white text-xs font-bold tracking-wider uppercase text-gray-800 shadow-sm">
                      {study.industry}
                    </span>
                    <span className="px-3 py-1 rounded-full backdrop-blur-md text-xs font-bold uppercase text-white shadow-sm" style={{ background: study.accentColor }}>
                      {study.timeline}
                    </span>
                  </div>

                  {/* Facebook link indicator */}
                  <div className="absolute top-5 right-5 z-20 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <ExternalLink className="w-3.5 h-3.5" style={{ color: study.accentColor }} />
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-8 md:p-9 flex flex-col flex-grow relative z-20">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-2xl md:text-2xl font-oswald font-bold text-gray-900 group-hover:text-teal-primary transition-colors pr-4">
                      {study.client}
                    </h3>
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-100 border border-teal-primary/20 transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-teal-primary transition-all duration-300 shadow-sm flex-shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-white" />
                    </div>
                  </div>
                  
                  <p className="text-gray-600 font-manrope leading-relaxed mb-8 flex-grow font-medium text-sm">
                    {study.description}
                  </p>

                  {/* Metrics Grid */}
                  <div className="flex justify-between items-start gap-2 pt-5 border-t border-teal-primary/10 w-full">
                    {study.metrics.map((metric, i) => (
                      <div key={i} className="flex flex-col gap-1 items-start">
                        <div className="flex items-center gap-1 text-gray-500 mb-0.5 whitespace-nowrap">
                          <metric.icon className="w-3 h-3 flex-shrink-0" style={{ color: study.accentColor }} />
                          <span className="text-[10px] lg:text-xs font-bold uppercase tracking-wide" style={{ color: study.accentColor }}>{metric.label}</span>
                        </div>
                        <span className="text-lg md:text-xl font-display font-bold text-gray-900">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
