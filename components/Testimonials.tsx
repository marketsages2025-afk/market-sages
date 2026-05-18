'use client';

import { useRef, useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { FloatingBackgroundIcons } from '@/components/ui/floating-background-icons';

const testimonials = [
  {
    name: "Dr. Tripti Debnath",
    role: "Founder, Aliva Eco Stay",
    content: "I am Dr. Tripti Debnath, a development professional and entrepreneur running a homestay. Partnering with Market Sages for my social media marketing has been a truly enriching experience. What sets them apart is not just their professionalism, but their genuine passion and commitment to understanding our work and vision. Their approach is thoughtful, creative, and highly personalized—making the entire process seamless and effective. They don’t just offer services; they build strategies that truly resonate. We are very happy with the results so far and excited about the many meaningful collaborations we are planning ahead.",
    image: "https://i.pravatar.cc/150?img=3",
  },
  {
    name: "Sarah Jenkins",
    role: "CMO, TechFlow",
    content: "Market Sages completely transformed our digital presence. Within 3 months, our inbound leads increased by 150%. Their strategic approach to social media is unmatched.",
    image: "https://i.pravatar.cc/150?img=1",
  },
  {
    name: "Marcus Thorne",
    role: "Founder, Zenith Retail",
    content: "The level of 24/7 commitment they bring is astounding. It feels like they are our internal team. Our brand loyalty has skyrocketed since we partnered with them.",
    image: "https://i.pravatar.cc/150?img=11",
  },
  {
    name: "Elena Rodriguez",
    role: "Director, Vibe Aesthetics",
    content: "I was skeptical about another marketing agency, but Market Sages delivered exactly what they promised: undeniable, data-backed results and stunning creative direction.",
    image: "https://i.pravatar.cc/150?img=5",
  },
  {
    name: "David Chen",
    role: "CEO, Nexa Startups",
    content: "Their content-driven approach helped us secure our Series A. They didn't just run ads; they built a community around our product that investors couldn't ignore.",
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Amelia Foster",
    role: "Marketing Head, Bloom & Co.",
    content: "Every single campaign they've run for us has generated a positive ROI. Their aesthetic is flawless and their execution is aggressive. Best decision we've made.",
    image: "https://i.pravatar.cc/150?img=9",
  },
  {
    name: "Julian Carter",
    role: "VP of Sales, OmniTech",
    content: "We've worked with five different agencies before finding Market Sages. They are the only ones who truly understood our technical product and how to market it simply.",
    image: "https://i.pravatar.cc/150?img=13",
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  const next = () => setActiveIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  // Auto-scroll every 3 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 3000);
    return () => clearInterval(interval);
  }, [isPaused]);

  // Memoize the star array to avoid re-creating on every render
  const stars = useMemo(() => [...Array(5)], []);

  return (
    <section
      ref={containerRef}
      id="testimonials"
      className="relative py-32 md:py-40 overflow-hidden"
      style={{
        background: '#f7f9fb',
        fontFamily: 'Manrope, sans-serif',
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <FloatingBackgroundIcons />

      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Main Testimonial Card */}
          <div className="order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: -50, rotateY: -10 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: 50, rotateY: 10 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative"
                style={{ perspective: '1000px' }}
              >
                {/* Glass Card */}
                <div
                  className="relative p-10 md:p-12 rounded-3xl overflow-hidden"
                  style={{
                    background: 'rgba(255, 255, 255, 0.7)',
                    backdropFilter: 'blur(20px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                    border: '1px solid rgba(15, 127, 122, 0.2)',
                    boxShadow: '0 8px 32px rgba(15, 127, 122, 0.15)',
                  }}
                >
                  {/* Shine effect */}
                  <div
                    className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, rgba(15,127,122,0.3), transparent)' }}
                  />

                  {/* Quote icon */}
                  <Quote className="w-16 h-16 text-teal-primary/20 mb-6" />

                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {stars.map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-orange-accent text-orange-accent" />
                    ))}
                  </div>

                  {/* Content */}
                  <blockquote
                    className="text-2xl md:text-3xl font-medium text-gray-800 leading-relaxed mb-8"
                  >
                    &quot;{testimonials[activeIndex].content}&quot;
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonials[activeIndex].image}
                      alt={testimonials[activeIndex].name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-teal-primary/30"
                    />
                    <div>
                      <div className="text-lg font-bold text-gray-900">
                        {testimonials[activeIndex].name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {testimonials[activeIndex].role}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                style={{
                  background: 'rgba(255, 255, 255, 0.8)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(15, 127, 122, 0.3)',
                  color: '#0f7f7a',
                }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Progress dots */}
              <div className="flex gap-2 flex-1 justify-center">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    className={`transition-all duration-300 rounded-full ${
                      idx === activeIndex ? 'w-10' : 'w-2 hover:w-4'
                    }`}
                    style={{
                      height: '8px',
                      background: idx === activeIndex ? '#0f7f7a' : 'rgba(15, 127, 122, 0.3)',
                    }}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                style={{
                  background: 'rgba(255, 255, 255, 0.8)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(15, 127, 122, 0.3)',
                  color: '#0f7f7a',
                }}
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Right: Thumbnail Cards */}
          <div className="order-1 lg:order-2">
            <div className="grid grid-cols-2 gap-4">
              {testimonials.map((t, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative p-4 rounded-2xl transition-all duration-300 text-left ${
                    idx === activeIndex ? 'scale-105' : 'hover:scale-102 opacity-70 hover:opacity-100'
                  }`}
                  style={{
                    background: idx === activeIndex
                      ? 'rgba(255, 255, 255, 0.9)'
                      : 'rgba(255, 255, 255, 0.6)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: idx === activeIndex
                      ? '1px solid rgba(15, 127, 122, 0.4)'
                      : '1px solid rgba(15, 127, 122, 0.15)',
                    boxShadow: idx === activeIndex
                      ? '0 8px 32px rgba(15, 127, 122, 0.2)'
                      : '0 4px 16px rgba(15, 127, 122, 0.1)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover border border-teal-primary/30"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-gray-800 truncate">
                        {t.name}
                      </div>
                      <div className="text-xs text-gray-500 truncate">
                        {t.role}
                      </div>
                    </div>
                    {idx === activeIndex && (
                      <div className="w-2 h-2 rounded-full bg-teal-primary" />
                    )}
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Auto-play indicator */}
            <div className="flex items-center gap-3 mt-6 justify-center">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                    className={`w-2 h-2 rounded-full ${!isPaused ? 'bg-teal-primary' : 'bg-gray-400'}`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">
                {isPaused ? 'Paused' : 'Auto-playing'}
              </span>
            </div>
          </div>
        </div>

        {/* Write a Review Section */}
        <div className="mt-32 pt-20 border-t border-teal-primary/10 flex flex-col items-center relative z-10 w-full">
          <div className="text-center mb-10">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Have you worked with us?</h3>
            <p className="text-lg text-gray-600 max-w-xl mx-auto">We value your feedback. Share your experience and help us continue to grow and improve our services.</p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-3xl relative p-8 md:p-12 rounded-[2rem]"
            style={{
              background: 'rgba(255, 255, 255, 0.8)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              border: '1px solid rgba(15, 127, 122, 0.2)',
              boxShadow: '0 20px 40px rgba(15, 127, 122, 0.08)',
            }}
          >
            {/* Inner glow */}
            <div className="absolute inset-0 rounded-[2rem] shadow-[inset_0_0_20px_rgba(255,255,255,0.5)] pointer-events-none" />

            <form className="relative flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); alert("Thank you for your review!"); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-5 py-4 rounded-2xl border border-gray-200/80 focus:border-teal-primary focus:outline-none focus:ring-4 focus:ring-teal-primary/10 bg-white/60 backdrop-blur-sm transition-all duration-300 placeholder:text-gray-400 font-medium text-gray-800" 
                    placeholder="John Doe" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2 ml-1">Role & Company</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-5 py-4 rounded-2xl border border-gray-200/80 focus:border-teal-primary focus:outline-none focus:ring-4 focus:ring-teal-primary/10 bg-white/60 backdrop-blur-sm transition-all duration-300 placeholder:text-gray-400 font-medium text-gray-800" 
                    placeholder="CEO at TechCorp" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3 ml-1">Rate Your Experience</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button 
                      type="button" 
                      key={star} 
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className={`transition-all duration-300 transform hover:scale-110 ${
                        star <= (hoverRating || rating) 
                          ? 'text-orange-accent' 
                          : 'text-gray-300'
                      }`}
                    >
                      <Star className={`w-8 h-8 md:w-10 md:h-10 ${star <= (hoverRating || rating) ? 'fill-current' : 'fill-transparent'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2 ml-1">Your Review</label>
                <textarea 
                  required
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200/80 focus:border-teal-primary focus:outline-none focus:ring-4 focus:ring-teal-primary/10 bg-white/60 backdrop-blur-sm transition-all duration-300 placeholder:text-gray-400 min-h-[160px] resize-none font-medium text-gray-800" 
                  placeholder="Tell us about the impact Market Sages had on your business..."
                ></textarea>
              </div>

              <div className="flex justify-end mt-4">
                <button 
                  type="submit" 
                  className="bg-[#0f7f7a] hover:bg-[#0b635f] text-white font-bold py-4 px-10 rounded-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-primary/30 flex items-center gap-2"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
