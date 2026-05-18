'use client';

import { motion } from "motion/react";

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-8 border-t border-gray-200 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-teal-primary to-orange-accent flex items-center justify-center">
            <span className="text-white text-[10px] font-bold">MS</span>
          </div>
          <span className="text-gray-900 font-display font-bold tracking-tight">Market Sages</span>
        </div>
        
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Market Sages. All rights reserved.
        </p>
        
        <div className="flex gap-6 text-sm text-gray-500">
          <motion.a 
            whileHover={{ scale: 1.1, color: '#0F7F7A' }}
            whileTap={{ scale: 0.95 }}
            href="#" 
            className="transition-colors"
          >
            Privacy Policy
          </motion.a>
          <motion.a 
            whileHover={{ scale: 1.1, color: '#0F7F7A' }}
            whileTap={{ scale: 0.95 }}
            href="#" 
            className="transition-colors"
          >
            Terms of Service
          </motion.a>
        </div>
      </div>
    </motion.footer>
  );
}
