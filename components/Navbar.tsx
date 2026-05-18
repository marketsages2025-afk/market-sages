'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Home, Info, Users, Zap, ShoppingCart, Package, Mail, ArrowRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import GradientMenu, { GradientNavItem } from '@/components/ui/gradient-menu';

const navItems: GradientNavItem[] = [
  {
    title: 'Home',
    href: '/',
    icon: <Home size={18} />,
    gradientFrom: '#0f7f7a',
    gradientTo: '#34d399',
  },
  {
    title: 'About',
    href: '/#about',
    icon: <Info size={18} />,
    gradientFrom: '#6366f1',
    gradientTo: '#a855f7',
  },
  {
    title: 'Team',
    href: '/#team',
    icon: <Users size={18} />,
    gradientFrom: '#f59e0b',
    gradientTo: '#ef4444',
  },
  {
    title: 'Services',
    href: '/#services',
    icon: <Zap size={18} />,
    gradientFrom: '#FF7A45',
    gradientTo: '#f43f5e',
  },
  {
    title: 'E-Commerce',
    href: '/ecommerce',
    icon: <ShoppingCart size={18} />,
    gradientFrom: '#FF7A45',
    gradientTo: '#fbbf24',
    highlight: true,
  },
  {
    title: 'Packages',
    href: '/#packages',
    icon: <Package size={18} />,
    gradientFrom: '#14b8a6',
    gradientTo: '#3b82f6',
  },
  {
    title: 'Contact',
    href: '/#contact',
    icon: <Mail size={18} />,
    gradientFrom: '#8b5cf6',
    gradientTo: '#ec4899',
  },
];

const mobileNavLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/#about' },
  { name: 'Team', href: '/#team' },
  { name: 'Services', href: '/#services' },
  { name: 'E-commerce', href: '/ecommerce', highlight: true },
  { name: 'Packages', href: '/#packages' },
  { name: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isEcommerce = pathname?.startsWith('/ecommerce');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-3' : 'py-5 bg-transparent'
      }`}
      style={isScrolled ? {
        background: isEcommerce
          ? 'rgba(10,18,30,0.80)'
          : 'rgba(255,255,255,0.80)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: isEcommerce
          ? '1px solid rgba(255,255,255,0.07)'
          : '1px solid rgba(0,0,0,0.06)',
      } : {}}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">

        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-3 flex-shrink-0"
        >
          <img 
            src="/logo1.png" 
            alt="Market Sages Logo" 
            className="w-[52px] h-[52px] object-contain" 
          />
          <span
            className={`text-3xl font-display font-bold tracking-tighter ${
              isEcommerce ? 'text-white' : 'text-gray-900'
            }`}
          >
            Market Sages
          </span>
        </a>

        {/* Desktop — GradientMenu pills */}
        <div className="hidden md:flex items-center gap-5">
          <GradientMenu items={navItems} />

          {/* CTA */}
          <motion.a
            href="https://wa.me/917001590377"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white shadow-lg transition-all ml-2 flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #0f7f7a, #FF7A45)',
              boxShadow: '0 4px 20px rgba(15,127,122,0.3)',
            }}
          >
            Get Started
            <ArrowRight size={14} />
          </motion.a>
        </div>

        {/* Mobile toggle */}
        <button
          className={`md:hidden p-2 rounded-full transition-colors ${
            isEcommerce
              ? 'text-white hover:bg-white/10'
              : 'text-gray-900 hover:bg-black/5'
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t mt-3"
            style={{
              background: isEcommerce ? 'rgba(10,18,30,0.95)' : 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(20px)',
              borderColor: isEcommerce ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
            }}
          >
            <div className="flex flex-col px-6 py-5 gap-1">
              {mobileNavLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                    link.highlight
                      ? 'text-[#FF7A45] bg-[#FF7A45]/10'
                      : isEcommerce
                      ? 'text-gray-200 hover:text-white hover:bg-white/8'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-black/5'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/917001590377"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-3 px-6 py-3 rounded-xl text-white text-center font-bold"
                style={{ background: 'linear-gradient(135deg, #0f7f7a, #FF7A45)' }}
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
