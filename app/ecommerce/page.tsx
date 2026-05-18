'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ShoppingCart, Store, Truck, Star, BarChart3, Palette, Globe, Shield,
  ArrowRight, CheckCircle, Zap, TrendingUp, Users, Camera, Package,
  CreditCard, Search, MessageCircle, ChevronDown, ArrowUpRight
} from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { TextReveal } from '@/components/TextReveal';
import { FloatingBackgroundIcons } from '@/components/ui/floating-background-icons';

// ─── Data ──────────────────────────────────────────────────────────────────

const services = [
  {
    icon: Store,
    title: 'Store Setup & Architecture',
    description: 'We build and scale your Shopify, WooCommerce, or custom store from scratch — guaranteeing a fast, flawless user experience.',
    color: 'from-teal-primary/10 to-teal-primary/5',
    border: 'border-teal-primary/20',
    tag: 'Foundation',
  },
  {
    icon: TrendingUp,
    title: 'Performance Marketing',
    description: 'Data-driven Meta, Google Shopping, and TikTok ad campaigns laser-focused on acquiring customers at the lowest CAC.',
    color: 'from-orange-accent/10 to-orange-accent/5',
    border: 'border-orange-accent/20',
    tag: 'Acquisition',
  },
  {
    icon: Palette,
    title: 'A+ Content & Cataloging',
    description: 'High-converting product descriptions, premium A+ content, and structured cataloging to dominate Amazon, Flipkart & Myntra.',
    color: 'from-purple-500/10 to-purple-500/5',
    border: 'border-purple-500/20',
    tag: 'Listing',
  },
  {
    icon: Search,
    title: 'Marketplace SEO',
    description: 'Strategic keyword optimization, listing tweaks, and proven ranking methods to push your products to the top of search results.',
    color: 'from-teal-primary/10 to-teal-primary/5',
    border: 'border-teal-primary/20',
    tag: 'Organic',
  },
  {
    icon: Camera,
    title: 'Product Reels & UGC',
    description: 'Scroll-stopping product photography, UGC sourcing, and short-form video ads engineered strictly for high engagement and sales.',
    color: 'from-orange-accent/10 to-orange-accent/5',
    border: 'border-orange-accent/20',
    tag: 'Content',
  },
  {
    icon: Zap,
    title: 'Conversion Rate Optimisation',
    description: 'We continuously A/B test your landing pages, checkout flows, and UI/UX to squeeze maximum revenue out of your existing traffic.',
    color: 'from-blue-500/10 to-blue-500/5',
    border: 'border-blue-500/20',
    tag: 'CRO',
  },
  {
    icon: MessageCircle,
    title: 'Social Commerce Strategy',
    description: 'Daily community management and influencer seeding to build brand trust and drive direct sales through social channels.',
    color: 'from-purple-500/10 to-purple-500/5',
    border: 'border-purple-500/20',
    tag: 'Social',
  },
  {
    icon: BarChart3,
    title: 'Profit & Analytics Tracking',
    description: 'Real-time custom dashboards tracking your ROAS, LTV, net margins, and true profit so you scale without burning cash.',
    color: 'from-teal-primary/10 to-teal-primary/5',
    border: 'border-teal-primary/20',
    tag: 'Data',
  },
];

const process = [
  { step: '01', title: 'Market Research', desc: 'Deep dive into your competitors, pricing, and audience to craft an irresistible offer.', icon: Search },
  { step: '02', title: 'Store & Cataloging', desc: 'Building a fast, high-converting store and crafting premium, sales-driven product listings.', icon: Store },
  { step: '03', title: 'Traffic & Sales', desc: 'Launching targeted ad campaigns across Meta, Google, and Marketplaces to drive daily orders.', icon: Zap },
  { step: '04', title: 'Scale & Profit', desc: 'Aggressively scaling winning ads, boosting conversion rates (CRO), and maximizing your ROAS.', icon: TrendingUp },
];

const packages = [
  {
    name: 'Starter',
    price: '₹5,999',
    subtitle: '/month',
    platform: '1 Platform',
    platformIcon: null,
    description: 'Your first step into e-commerce. Fast and optimized store setup to start selling online.',
    features: [
      'Marketplace setup & onboarding',
      'Listing optimization (up to 20 products)',
      'Initial keyword & pricing research',
      'Basic product image enhancement',
      'Monthly performance summary',
      'Standard WhatsApp support'
    ],
    popular: false,
    cta: 'Choose Starter',
  },
  {
    name: 'Growth',
    price: '₹6,999',
    subtitle: '/month',
    platform: '2 Platforms',
    platformIcon: null,
    description: 'Expand your reach across multiple marketplaces with active catalog management.',
    features: [
      'Management across 2 marketplaces',
      'Listing optimization (up to 50 products)',
      'Marketplace SEO & visibility tuning',
      'Competitor product & pricing analysis',
      'Bi-weekly performance reporting',
      'Priority WhatsApp support'
    ],
    popular: false,
    cta: 'Choose Growth',
  },
  {
    name: 'Premium',
    price: '₹7,999',
    subtitle: '/month',
    platform: 'All Platforms',
    platformIcon: null,
    description: 'Omnichannel presence on India\'s top marketplaces with advanced A+ cataloging.',
    features: [
      'Amazon, Flipkart, Myntra & Meesho',
      'Unlimited product catalog management',
      'Premium A+ content & brand storefronts',
      'Promotional campaign setups (organic)',
      'Weekly deep-dive analytics & strategy',
      'Dedicated e-commerce account manager'
    ],
    popular: true,
    cta: 'Choose Premium',
  },
  {
    name: 'Performance',
    price: '₹11,999',
    subtitle: '/month',
    platform: 'Marketplaces + Ads',
    platformIcon: null,
    description: 'Aggressive scale combining marketplace dominance with targeted external paid ad traffic.',
    features: [
      'Complete omnichannel store management',
      'Performance ad campaigns (Meta/Google)',
      'Advanced ROAS tracking & bid strategy',
      'Conversion rate optimization (CRO)',
      'Real-time analytics & reporting',
      '24/7 dedicated support team'
    ],
    popular: false,
    cta: 'Choose Performance',
  },
];

const results = [
  { value: '2', label: 'Exclusive Brand Partners', sub: 'A highly focused, boutique approach' },
  { value: '3.8x', label: 'Average ROAS', sub: 'Outperforming industry standards' },
  { value: '+45%', label: 'Revenue Growth', sub: 'Average increase for our partners' },
  { value: '-35%', label: 'CAC Drop', sub: 'Efficient, data-driven ad spend' },
];

const faqs = [
  { q: 'Do you manage Amazon/Flipkart as well as my Shopify store?', a: 'Yes! We offer full omnichannel management. We optimize your A+ catalog for marketplace dominance while simultaneously running targeted ads to drive high-margin traffic to your standalone Shopify store.' },
  { q: 'How soon can I expect a profitable ROAS?', a: 'While every product is unique, our rigorous creative testing methodology typically identifies winning ads and high-converting audiences within the first 14 to 30 days, allowing us to then aggressively scale profits.' },
  { q: 'Do you help reduce RTO (Return to Origin) rates?', a: 'Absolutely. High RTOs can cripple an e-commerce brand. We implement pre-paid purchase incentives, automated WhatsApp order confirmations, and smart audience exclusions to keep your return rates minimal.' },
  { q: 'Who handles product videos and ad creatives?', a: 'We do. Depending on your package, we direct lifestyle shoots, source authentic UGC (User Generated Content), and edit short-form videos tailored purely for high engagement and conversion.' },
  { q: 'How do you structure the ad spend?', a: 'Our packages cover the strategy, creation, and daily management. Your actual ad spend is billed directly by Meta or Google under your own business accounts, ensuring you retain 100% ownership of your data.' },
];

// ─── GlowCard ─────────────────────────────────────────────────────────────
function GlowCard({ children, className, style, glowColor = 'rgba(15,127,122,0.4)' }: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  glowColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: -999, y: -999, opacity: 0 });

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setGlow({ x: e.clientX - rect.left, y: e.clientY - rect.top, opacity: 1 });
  }, []);

  const onLeave = useCallback(() => {
    setGlow(g => ({ ...g, opacity: 0 }));
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative overflow-hidden ${className ?? ''}`}
      style={style}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(350px circle at ${glow.x}px ${glow.y}px, ${glowColor}, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}

// ─── Sub-components ─────────────────────────────────────────────────────────

function SectionBadge({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-primary/20 bg-white/5 backdrop-blur-md mb-6 shadow-sm"
    >
      <div className="w-2 h-2 rounded-full bg-orange-accent animate-pulse" />
      <span className="text-sm font-semibold tracking-widest uppercase text-teal-primary">{text}</span>
    </motion.div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function EcommercePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  return (
    <main className="min-h-screen relative bg-gray-900 text-white selection:bg-orange-accent selection:text-white overflow-x-hidden">
      <FloatingBackgroundIcons />
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"

      >
        {/* Ambient blobs */}
        <div className="absolute top-[-5%] right-[-10%] w-[55%] h-[55%] rounded-full bg-teal-primary/8 blur-[140px] pointer-events-none" />
        <div className="absolute bottom-[-5%] left-[-10%] w-[45%] h-[45%] rounded-full bg-orange-accent/8 blur-[120px] pointer-events-none" />

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-16 w-full"
        >
          {/* Left — text */}
          <div className="flex-1 text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass mb-8 border border-gray-200 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-orange-accent animate-pulse" />
              <span className="text-sm font-medium text-gray-100 tracking-wide uppercase">E-Commerce Total Package</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-oswald font-bold tracking-tighter leading-[1.05] mb-6 text-white text-5xl md:text-6xl lg:text-7xl"
            >
              Your Store.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-primary to-orange-accent">
                Built. Grown.
              </span>
              Dominated.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg md:text-xl text-gray-300 max-w-xl mb-10 font-light leading-relaxed"
            >
              From zero to profitable — we handle your entire e-commerce presence. Store design, product content, paid ads, social media, SEO, and analytics. One team. One vision. Real results.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="https://wa.me/917001590377" target="_blank" rel="noopener noreferrer"
                className="group relative px-8 py-4 bg-teal-primary text-white rounded-full font-semibold text-lg overflow-hidden transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3 shadow-md border border-teal-primary/50 hover:border-transparent"
              >
                <span className="relative z-10">Start Your Store</span>
                <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-teal-primary to-orange-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              <a
                href="#packages"
                className="px-8 py-4 glass rounded-full font-semibold text-lg text-gray-100 hover:bg-white/10 transition-all hover:scale-105 active:scale-95 flex items-center justify-center"
              >
                View Packages
              </a>
            </motion.div>
          </div>

          {/* Right — floating metric cards */}
          <div className="flex-1 flex items-center justify-center w-full relative min-h-[420px]">
            {/* Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-teal-primary/12 blur-[100px] pointer-events-none" />

            {/* Central icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-40 h-40 rounded-[2rem] glass-card flex items-center justify-center shadow-xl border border-teal-primary/20"
              style={{ background: 'rgba(17,24,39,0.6)' }}
            >
              <ShoppingCart className="w-20 h-20 text-teal-primary" strokeWidth={1.2} />
            </motion.div>

            {/* Orbiting stat chips (Restored) */}
            {[
              { label: 'Avg ROAS', value: '3.8x', icon: TrendingUp, pos: '-top-4 -left-4', delay: 0.6 },
              { label: 'Brands Scaled', value: '2', icon: Store, pos: '-top-4 -right-4', delay: 0.75 },
              { label: 'Growth', value: '+45%', icon: CreditCard, pos: '-bottom-4 -left-4', delay: 0.9 },
              { label: 'Focus', value: '100%', icon: Star, pos: '-bottom-4 -right-4', delay: 1.05 },
              { label: 'Execution', value: 'Rapid', icon: Truck, pos: 'top-1/2 -translate-y-1/2 -left-28', delay: 1.2 },
              { label: 'Platforms', value: 'Omnichannel', icon: Package, pos: 'top-1/2 -translate-y-1/2 -right-28', delay: 1.35 },
            ].map(({ label, value, icon: Icon, pos, delay }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
                className={`absolute ${pos} flex items-center gap-2 px-4 py-2.5 rounded-2xl shadow-lg border border-white/60 z-20`}
                style={{ background: 'rgba(17,24,39,0.7)', backdropFilter: 'blur(16px)' }}
              >
                <Icon className="w-4 h-4 text-teal-primary" />
                <div>
                  <div className="text-xs text-gray-400 font-medium leading-none mb-0.5">{label}</div>
                  <div className="text-sm font-bold text-white">{value}</div>
                </div>
              </motion.div>
            ))}

            {/* Orbiting platform logos */}
            {[
              { name: 'Amazon', image: '/e com/amazon.png', pos: '-top-20 left-8 md:left-12', delay: 0.8 },
              { name: 'Flipkart', image: '/e com/flipkart.png', pos: '-top-24 right-8 md:right-16', delay: 0.95 },
              { name: 'Myntra', image: '/e com/myntra.png', pos: '-bottom-20 left-8 md:left-16', delay: 1.1 },
              { name: 'Meesho', image: '/e com/meesho.png', pos: '-bottom-24 right-10 md:right-20', delay: 1.25 },
              { name: 'Shopify', image: '/e com/shopify.png', pos: 'top-1/4 -right-12 md:-right-16', delay: 1.4 },
            ].map(({ name, image, pos, delay }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
                  scale: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
                  y: { duration: 4 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay }
                }}
                className={`absolute ${pos} flex items-center justify-center z-10 drop-shadow-2xl`}
                title={name}
              >
                <img
                  src={image}
                  alt={`${name} logo`}
                  className={`w-[106px] h-[106px] object-contain drop-shadow-md ${name === 'Amazon' ? 'brightness-0 invert' : ''}`}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = `<span class="text-sm font-bold text-gray-800 px-2">${name}</span>`;
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-gray-400"
        >
          <span className="text-xs uppercase tracking-widest font-medium">Scroll to explore</span>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── Results Numbers ──────────────────────────────────── */}
      <section className="relative py-20 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-teal-primary/15 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-orange-accent/10 blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {results.map((r, i) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center"
            >
              <span className="text-5xl md:text-6xl font-oswald font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-primary to-orange-accent mb-2">
                {r.value}
              </span>
              <span className="text-white font-semibold text-lg mb-1">{r.label}</span>
              <span className="text-gray-400 text-sm">{r.sub}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Services Grid ─────────────────────────────────────── */}
      <section
        id="services"
        className="relative py-32 md:py-40 overflow-hidden"

      >
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-primary/8 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-orange-accent/8 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <SectionBadge text="What's Included" />
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-oswald font-bold leading-[1.1] text-white">
              Everything Your Store{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-primary to-orange-accent">
                Needs to Grow
              </span>
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-6 text-gray-300 max-w-xl mx-auto text-lg font-light"
            >
              No scattered vendors. No misaligned strategies. Just one expert team managing every layer of your e-commerce growth.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative p-8 rounded-[2rem] border transition-all duration-500 overflow-hidden hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] ${s.border}`}
                style={{
                  background: 'linear-gradient(145deg, rgba(30,41,59,0.4) 0%, rgba(15,23,42,0.6) 100%)',
                  backdropFilter: 'blur(20px)'
                }}
              >
                {/* Dynamic Gradient Background Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-overlay`} />

                {/* Animated Top border shine */}
                <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center border border-white/5 shadow-inner" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)' }}>
                      <s.icon className="w-7 h-7 text-white/90 group-hover:text-orange-accent group-hover:scale-110 transition-all duration-500" strokeWidth={1.5} />
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border border-white/10 bg-white/5 text-gray-300 group-hover:border-orange-accent/30 group-hover:text-orange-accent transition-colors duration-500">
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-oswald font-bold text-white mb-3 tracking-wide">{s.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-light flex-grow">{s.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ───────────────────────────────────────────── */}
      <section className="relative py-32 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-teal-primary/4 blur-[150px] rounded-full" />
          <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-orange-accent/4 blur-[150px] rounded-full" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-24 relative">
            {/* Left side: Text */}
            <div className="text-center md:text-left md:w-1/2 relative z-10">
              <SectionBadge text="How It Works" />
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-oswald font-bold text-white leading-tight">
                <TextReveal text="From Idea to" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-primary to-orange-accent block">
                  <TextReveal text="Profitable Brand." delay={0.3} />
                </span>
              </h2>
            </div>

            {/* Right side: Phone Icon perfectly aligned */}
            <div className="md:w-1/2 flex justify-center md:justify-end relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Glow behind phone */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-teal-primary/20 blur-[80px]" />

                <motion.img
                  src="/ecomi/Untitled design - 2026-04-12T024118.834.png"
                  alt="E-commerce Structure"
                  animate={{ y: [0, -15, 0], rotate: [0, 2, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 w-full max-w-[420px] lg:max-w-[480px] object-contain drop-shadow-[0_20px_50px_rgba(15,127,122,0.4)]"
                />
              </motion.div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connector line (desktop) */}
            <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-teal-primary/20 via-orange-accent/30 to-teal-primary/20" />

            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg z-10 relative"
                    style={{ background: 'linear-gradient(135deg, rgba(15,127,122,0.12), rgba(255,122,69,0.08))', border: '1px solid rgba(15,127,122,0.2)' }}>
                    <p.icon className="w-7 h-7 text-teal-primary" strokeWidth={1.5} />
                  </div>
                  <span className="absolute -top-3 -right-3 text-xs font-bold text-orange-accent font-oswald">{p.step}</span>
                </div>
                <h3 className="text-xl font-oswald font-bold text-white mb-3">{p.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed max-w-xs">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Packages ──────────────────────────────────────────── */}
      <section
        id="packages"
        className="relative py-32 md:py-40 bg-gray-900 overflow-hidden"
      >
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-primary/8 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-orange-accent/8 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-12 mb-24 relative">
            {/* Right side: Text */}
            <div className="text-center md:text-right md:w-1/2 relative z-10 flex flex-col items-center md:items-end">
              <SectionBadge text="Pricing" />
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-oswald font-bold text-white leading-tight">
                <TextReveal text="Transparent Packages" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-primary to-orange-accent block">
                  <TextReveal text="for Every Stage." delay={0.3} />
                </span>
              </h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-6 text-gray-300 max-w-xl text-lg font-light"
              >
                No lock-ins. Upgrade or downgrade anytime. Ad spend billed separately.
              </motion.p>
            </div>

            {/* Left side: perfectly aligned left image */}
            <div className="md:w-1/2 flex justify-center md:justify-start relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Glow behind image */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-orange-accent/20 blur-[100px]" />

                <motion.img
                  src="/ecomi/4.png"
                  alt="E-commerce Packages"
                  animate={{ y: [0, -15, 0], rotate: [0, -3, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 w-full max-w-[670px] lg:max-w-[760px] min-w-[320px] md:min-w-[500px] object-contain drop-shadow-[0_20px_50px_rgba(255,122,69,0.3)] origin-center -ml-[5%]"
                />
              </motion.div>
            </div>
          </div>

          {/* ── 4 tiered pricing cards ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 items-stretch">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col rounded-3xl transition-all duration-500 hover:-translate-y-2 ${pkg.popular
                  ? 'shadow-[0_20px_60px_rgba(15,127,122,0.28)] scale-[1.03]'
                  : 'shadow-[0_8px_32px_rgba(15,127,122,0.08)] hover:shadow-[0_16px_48px_rgba(15,127,122,0.15)]'
                  }`}
              >
                <GlowCard
                  glowColor={pkg.popular ? 'rgba(255,122,69,0.3)' : 'rgba(15,127,122,0.3)'}
                  className="flex-1 rounded-3xl"
                  style={{
                    background: pkg.popular
                      ? 'linear-gradient(145deg, #063331 0%, #0f7f7a 100%)'
                      : 'rgba(17,24,39,0.55)',
                    backdropFilter: 'blur(20px)',
                    border: pkg.popular
                      ? '1px solid rgba(255,122,69,0.35)'
                      : '1px solid rgba(15,127,122,0.15)',
                  }}
                >
                  {/* Top shine */}
                  <div className="absolute top-0 left-0 right-0 h-px z-20" style={{ background: pkg.popular ? 'linear-gradient(90deg,transparent,rgba(255,122,69,0.55),transparent)' : 'linear-gradient(90deg,transparent,rgba(15,127,122,0.25),transparent)' }} />

                  {pkg.popular && (
                    <div className="absolute top-5 right-5 px-3 py-1 rounded-full bg-orange-accent text-white text-xs font-bold tracking-wider uppercase shadow-lg z-20">
                      Most Popular
                    </div>
                  )}

                  <div className="p-8 md:p-10 flex flex-col flex-grow">
                    {/* Platform badge */}
                    <div className="flex items-center gap-2 mb-5">
                      {pkg.platformIcon ? (
                        <img src={pkg.platformIcon} alt={pkg.platform} className="w-6 h-6 object-contain" />
                      ) : (
                        <Globe className={`w-4 h-4 ${pkg.popular ? 'text-orange-accent' : 'text-teal-primary'}`} />
                      )}
                      <span className={`text-xs font-bold tracking-widest uppercase ${pkg.popular ? 'text-orange-accent' : 'text-teal-primary'}`}>
                        {pkg.platform}
                      </span>
                    </div>

                    <span className="text-xl font-oswald font-bold text-white mb-3">{pkg.name}</span>

                    <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-4xl md:text-5xl font-oswald font-bold text-white">{pkg.price}</span>
                      <span className={`text-sm font-medium ${pkg.popular ? 'text-teal-primary/80' : 'text-gray-400'}`}>{pkg.subtitle}</span>
                    </div>

                    <p className={`text-sm leading-relaxed mb-8 ${pkg.popular ? 'text-white/75' : 'text-gray-300'}`}>{pkg.description}</p>

                    <ul className="flex-grow space-y-3 mb-10">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${pkg.popular ? 'text-orange-accent' : 'text-teal-primary'}`} />
                          <span className={`text-sm ${pkg.popular ? 'text-white/85' : 'text-gray-200'}`}>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="https://wa.me/917001590377"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group w-full py-4 rounded-2xl font-semibold text-base flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 ${pkg.popular
                        ? 'bg-orange-accent text-white hover:bg-orange-400'
                        : 'bg-white/10 text-white border border-white/20 hover:bg-teal-primary hover:border-teal-primary'
                        }`}
                    >
                      {pkg.cta}
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>


          {/* ── Signature Package — wide horizontal rectangle ── */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 relative rounded-3xl overflow-hidden"
            style={{
              background: 'linear-gradient(120deg, rgba(10,10,20,0.9) 0%, rgba(6,51,49,0.85) 50%, rgba(30,10,5,0.9) 100%)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255,122,69,0.2)',
              boxShadow: '0 0 80px rgba(255,122,69,0.08), 0 20px 60px rgba(0,0,0,0.5)',
            }}
          >
            {/* Animated shimmer border */}
            <div className="absolute inset-0 rounded-3xl pointer-events-none" style={{ background: 'linear-gradient(120deg, transparent 0%, rgba(255,122,69,0.06) 40%, rgba(15,127,122,0.06) 60%, transparent 100%)' }} />
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,122,69,0.6), rgba(15,127,122,0.4), transparent)' }} />
            <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(15,127,122,0.4), rgba(255,122,69,0.3), transparent)' }} />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 p-10 md:p-14">
              {/* Left — text */}
              <div className="flex-1 text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5" style={{ background: 'rgba(255,122,69,0.12)', border: '1px solid rgba(255,122,69,0.3)' }}>
                  <Star className="w-3.5 h-3.5 text-orange-accent" />
                  <span className="text-xs font-bold tracking-widest uppercase text-orange-accent">Signature Package</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-oswald font-bold text-white mb-4 leading-tight">
                  Built Completely
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-accent to-teal-primary">Around You.</span>
                </h3>
                <p className="text-gray-300 text-base leading-relaxed max-w-lg">
                  No fixed templates. No one-size-fits-all. Your business is unique — so your growth strategy should be too.
                  We sit down, understand your exact goals, and architect a completely custom e-commerce solution from the ground up.
                </p>
              </div>

              {/* Center — feature pillars */}
              <div className="flex-1 grid grid-cols-2 gap-4">
                {[
                  { icon: Globe, label: 'Platform of Choice', sub: 'Any marketplace or custom site' },
                  { icon: Palette, label: 'Custom Content Strategy', sub: 'Tailored to your brand voice' },
                  { icon: TrendingUp, label: 'Flexible Ad Budget', sub: 'We work within your limits' },
                  { icon: Shield, label: 'Dedicated Strategy Team', sub: 'Your growth, our obsession' },
                ].map(({ icon: Icon, label, sub }) => (
                  <div key={label} className="flex items-start gap-3 p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(15,127,122,0.15)' }}>
                      <Icon className="w-4 h-4 text-teal-primary" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold leading-snug">{label}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right — CTA */}
              <div className="flex flex-col items-center text-center gap-5 flex-shrink-0">
                <div className="flex flex-col items-center">
                  <span className="text-gray-400 text-sm mb-1 uppercase tracking-widest font-medium">Pricing</span>
                  <span className="text-4xl font-oswald font-bold text-white">Custom</span>
                  <span className="text-gray-400 text-xs mt-1">Revealed after discovery call</span>
                </div>
                <Link
                  href="https://wa.me/917001590377"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-base text-white transition-all hover:scale-105 active:scale-95"
                  style={{ background: 'linear-gradient(135deg, #ff7a45, #e8612a)', boxShadow: '0 8px 30px rgba(255,122,69,0.35)' }}
                >
                  Let&apos;s Talk Strategy
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <p className="text-gray-500 text-xs">Free 30-min discovery call</p>
              </div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-gray-400 text-sm mt-8"
          >
            * All plans are month-to-month. Ad spend is billed separately and goes directly to the ad platforms.
          </motion.p>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────── */}
      <section className="relative py-32 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-teal-primary/4 blur-[150px] rounded-full" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <SectionBadge text="FAQ" />
            <h2 className="text-4xl md:text-5xl font-oswald font-bold text-white">
              <TextReveal text="Common Questions" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-primary to-orange-accent block">
                <TextReveal text="Answered." delay={0.3} />
              </span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl p-6 md:p-8"
                style={{
                  background: 'rgba(17,24,39,0.5)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(15,127,122,0.12)',
                  boxShadow: '0 4px 20px rgba(15,127,122,0.06)',
                }}
              >
                <h3 className="font-oswald font-bold text-xl text-white mb-3">{faq.q}</h3>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────── */}
      <section className="relative py-32 overflow-hidden bg-gray-900">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/3 w-[40%] h-full rounded-full bg-teal-primary/15 blur-[150px]" />
          <div className="absolute top-0 right-1/4 w-[30%] h-full rounded-full bg-orange-accent/10 blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-teal-primary/30 bg-teal-primary/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-orange-accent animate-pulse" />
            <span className="text-sm font-medium text-teal-primary tracking-wide uppercase">Limited Onboarding Slots</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-oswald font-bold text-white mb-6 leading-tight">
            Ready to Build a Brand
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-primary to-orange-accent">
              That Actually Sells?
            </span>
          </h2>

          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Book a free 30-minute discovery call and we will map out your full e-commerce growth strategy — on the house.
          </p>

          <Link
            href="https://wa.me/917001590377" target="_blank" rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-orange-accent text-white rounded-full font-bold text-lg hover:bg-orange-400 transition-all hover:scale-105 active:scale-95 shadow-[0_8px_32px_rgba(255,122,69,0.3)]"
          >
            Book Free Strategy Call
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
