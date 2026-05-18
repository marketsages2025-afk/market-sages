'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react';
import { Smartphone, PenTool, Share2, ShoppingCart, Link as LinkIcon, Printer } from 'lucide-react';
import { FloatingBackgroundIcons } from '@/components/ui/floating-background-icons';
import Link from 'next/link';

type Service = {
  icon: any;
  title: string;
  description: string;
  link?: string;
};

const services: Service[] = [
  { icon: Smartphone, title: 'Social Media Handling', description: 'Complete management of your social profiles to build brand presence and engage with your audience daily.' },
  { icon: PenTool, title: 'Content Marketing', description: 'Compelling, value-driven content creation that tells your brand story and converts readers into customers.' },
  { icon: Share2, title: 'Social Media Marketing', description: 'Targeted ad campaigns across platforms to maximize ROI and reach your ideal demographic.' },
  { icon: ShoppingCart, title: 'E-commerce Management', description: 'End-to-end management of your online store, optimizing performance, sales, and user experience.', link: '/ecommerce' },
  { icon: LinkIcon, title: 'Affiliate Marketing', description: 'Build and manage a network of partners who promote your products for performance-based rewards.' },
  { icon: Printer, title: 'Print & Outdoor Media', description: 'High-impact physical marketing materials and billboard designs that capture real-world attention.' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 70, damping: 18 } },
};

/* ─────────────────────────────────────────────
   SERVICE CARD
───────────────────────────────────────────── */
function ServiceCard({ service }: { service: Service }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mx = useSpring(x, { stiffness: 180, damping: 22 });
  const my = useSpring(y, { stiffness: 180, damping: 22 });
  const rotateX = useTransform(my, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(mx, [-0.5, 0.5], ['-8deg', '8deg']);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };

  const content = (
    <div
      className="relative rounded-[1.5rem] p-10 overflow-hidden transition-all duration-500 group-hover:-translate-y-1 h-full"
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.4) 100%)',
        backdropFilter: 'blur(12px) saturate(120%)',
        WebkitBackdropFilter: 'blur(12px) saturate(120%)',
        border: '1px solid rgba(0, 0, 0, 0.05)',
        boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 1), 0 24px 48px rgba(0, 0, 0, 0.05)',
      }}
    >
      {/* specular top edge */}
      <div className="absolute top-0 left-[15%] right-[15%] h-px"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(0,0,0,0.05),transparent)' }} />
      {/* hover inner glow */}
      <div className="absolute inset-0 rounded-[1.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 30% 30%,rgba(0,0,0,0.02) 0%,transparent 65%)' }} />
      {/* shimmer sweep */}
      <div className="absolute top-0 left-0 w-1/3 h-full pointer-events-none opacity-0 group-hover:opacity-100 group-hover:translate-x-[350%] transition-all duration-[800ms] ease-in-out"
        style={{ background: 'linear-gradient(105deg,transparent 30%,rgba(255,255,255,0.8) 50%,transparent 70%)', transform: 'skewX(-15deg)' }} />

      <div className="relative z-10" style={{ transform: 'translateZ(20px)' }}>
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110"
          style={{ background: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.05)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,1)' }}>
          <service.icon className="w-5 h-5" style={{ color: 'rgba(17,24,39,0.8)', strokeWidth: 1.6 }} />
        </div>
        <h4 className="font-semibold mb-3 leading-snug"
          style={{ fontFamily: 'var(--font-manrope), sans-serif', fontSize: '1.375rem', color: 'rgba(17,24,39,0.92)', letterSpacing: '-0.01em' }}>
          {service.title}
        </h4>
        <p style={{ fontFamily: 'var(--font-manrope), sans-serif', fontSize: '0.9rem', lineHeight: 1.65, color: 'rgba(75,85,99,0.9)', fontWeight: 400 }}>
          {service.description}
        </p>
      </div>
    </div>
  );

  return (
    <motion.div
      variants={cardVariants}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', height: '100%' }}
      onMouseMove={onMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className="group relative cursor-pointer h-full"
    >
      {service.link ? (
        <Link href={service.link} className="block h-full">
          {content}
        </Link>
      ) : (
        content
      )}
    </motion.div>
  );
}





export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Track scroll progress within the section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  return (
    <>
      <section ref={sectionRef} id="services" className="relative overflow-hidden" style={{ background: '#f7f9fb', perspective: '1200px' }}>
        <FloatingBackgroundIcons />

        {/* ══════════════════════════════
            HERO TEXT
        ══════════════════════════════ */}
        <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16 pt-28 pb-20">
          <motion.p
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="uppercase mb-5"
            style={{ fontFamily: 'var(--font-manrope), sans-serif', fontSize: '0.75rem', letterSpacing: '0.05em', color: 'rgba(107,114,128,0.8)', fontWeight: 500 }}
          >
            What We Do
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="max-w-xl"
            style={{ fontFamily: 'var(--font-manrope), sans-serif', fontSize: 'clamp(2.4rem,4vw,3.4rem)', fontWeight: 800, lineHeight: 1.12, letterSpacing: '-0.02em', color: 'rgba(17,24,39,0.95)', marginBottom: '1.5rem' }}
          >
            Execution That Drives Real Growth.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.18 }}
            className="max-w-sm"
            style={{ fontFamily: 'var(--font-manrope), sans-serif', fontSize: '0.95rem', lineHeight: 1.65, color: 'rgba(75,85,99,0.9)', fontWeight: 400 }}
          >
            From scroll-stopping content to high-converting ad campaigns, we provide the aggressive digital strategy needed to double your reach and dominate your market.
          </motion.p>
        </div>

        {/* ══════════════════════════════
            SERVICE CARDS
        ══════════════════════════════ */}
        <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16 pb-32">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map(s => <ServiceCard key={s.title} service={s} />)}
          </motion.div>
        </div>
      </section>
    </>
  );
}
