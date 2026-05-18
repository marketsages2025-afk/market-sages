'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { TextReveal } from './TextReveal';
import { useHoverSound } from '@/hooks/useHoverSound';

const founders = [
  {
    name: 'Ritam Tikadar',
    role: 'Co Founder',
    bio: 'Hey, I’m Ritam 👋 Co-founder at Market Sages. I handle design, ads, and everything web—from clean brand visuals to full-on e-commerce setups. Currently leveling up with a degree in advertising, so always bringing fresh, data-backed ideas to the table.',
    image: '/croc.png',
  },
  {
    name: 'Priyajit Bhowmik',
    role: 'Co Founder',
    bio: 'Hey, I’m Priyajit 👋 Co-founder at Market Sages. I handle the client side—calls, meetings, and making sure your vision is clearly understood and executed right. I also shoot and edit content, turning ideas into visuals that actually perform. Got something in mind? I’m probably the first person you’ll talk to—let’s build it right',
    image: '/rabbit.png',
  },
  {
    name: 'Sohini Roy',
    role: 'CEO',
    bio: 'Hey, I’m Sohini 👋 CEO at Market Sages. I manage the backend, operations, and everything that keeps the system running smooth—but you’ll also catch me on calls and meetings, making sure things are aligned from both ends',
    image: '/cat.png',
  }
];

export default function Founders() {
  const playSound = useHoverSound();

  return (
    <section id="team" className="py-24 md:py-32 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-sm font-bold tracking-widest uppercase text-orange-accent mb-4">Our Leadership</h2>
          <h3 className="text-4xl md:text-5xl font-oswald font-bold text-gray-900 flex flex-col items-center">
            <TextReveal text="Meet the Founders" />
          </h3>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto font-light">
            The visionaries behind Market Sages, dedicated to transforming your digital presence with premium strategies and creative excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {founders.map((founder, index) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center h-full pt-10"
            >
              {/* Image floating independently */}
              <motion.div 
                className="relative w-full aspect-[4/5] z-10 -mb-24 pointer-events-none"
                animate={{ 
                  y: [0, index === 1 ? -25 : -18, 0],
                  x: [0, index === 0 ? 8 : (index === 2 ? -8 : 0), 0],
                  rotate: [0, index === 0 ? 3 : (index === 1 ? -2 : 4), 0]
                }}
                transition={{ 
                  duration: 4.5 + index * 0.7, 
                  repeat: Infinity, 
                  ease: "easeInOut", 
                  delay: index * 0.3 
                }}
              >
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  className="object-contain drop-shadow-2xl pointer-events-auto hover:-translate-y-2 hover:scale-105 transition-all duration-300"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Info area floating independently */}
              <motion.div
                animate={{ 
                  y: [0, index === 0 ? 15 : (index === 2 ? 10 : -10), 0],
                  x: [0, index === 1 ? 5 : -4, 0],
                  rotate: [0, index === 1 ? 1 : -1, 0]
                }}
                transition={{ 
                  duration: 6 + index * 0.5, 
                  repeat: Infinity, 
                  ease: "easeInOut", 
                  delay: index * 0.4 
                }}
                onMouseEnter={playSound}
                className="flex-grow glass-card p-6 pt-24 md:p-8 md:pt-28 rounded-[2.5rem] w-full relative z-0 flex flex-col justify-end hover:shadow-[0_8px_40px_rgba(15,127,122,0.25)] transition-shadow duration-300"
              >
                <div className="text-center">
                  <h4 className="text-3xl font-oswald font-bold text-gray-900 mb-2">{founder.name}</h4>
                  <p className="text-teal-primary font-medium uppercase tracking-wider text-sm mb-4">{founder.role}</p>
                  <p className="text-gray-600 font-light leading-relaxed">
                    {founder.bio}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
