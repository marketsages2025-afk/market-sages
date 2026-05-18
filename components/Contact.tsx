'use client';

import { Component as AnimatedContact } from '@/components/ui/animated-characters-login-page';

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <AnimatedContact />
      </div>
    </section>
  );
}
