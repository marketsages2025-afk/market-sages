'use client';

import { useRef, useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { FloatingBackgroundIcons } from '@/components/ui/floating-background-icons';

const testimonial = {
  name: "Dr. Tripti Debnath",
  role: "Founder, Aliva Eco Stay",
  content: "I am Dr. Tripti Debnath, a development professional and entrepreneur running a homestay. Partnering with Market Sages for my social media marketing has been a truly enriching experience. What sets them apart is not just their professionalism, but their genuine passion and commitment to understanding our work and vision. Their approach is thoughtful, creative, and highly personalized—making the entire process seamless and effective. They don't just offer services; they build strategies that truly resonate. We are very happy with the results so far and excited about the many meaningful collaborations we are planning ahead.",
  image: "/review/dr-tripti.png",
};

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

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
    >
      <FloatingBackgroundIcons />

      <div className="relative z-10 max-w-4xl mx-auto px-8 md:px-16 w-full">

        {/* Single Testimonial Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative"
          style={{ perspective: '1000px' }}
        >
          <div
            className="relative p-10 md:p-14 rounded-3xl overflow-hidden"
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
            <blockquote className="text-xl md:text-2xl font-medium text-gray-800 leading-relaxed mb-10">
              &quot;{testimonial.content}&quot;
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-4">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-teal-primary/30"
              />
              <div>
                <div className="text-xl font-bold text-gray-900">
                  {testimonial.name}
                </div>
                <div className="text-sm text-gray-500">
                  {testimonial.role}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Write a Review Section */}
        <div className="mt-32 pt-20 border-t border-teal-primary/10 flex flex-col items-center">
          <div className="text-center mb-10">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
              Have you worked with us?
            </h3>
            <p className="text-lg text-gray-600 max-w-xl mx-auto">
              We value your feedback. Share your experience and help us continue to grow and improve our services.
            </p>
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

            <form
              className="relative flex flex-col gap-6"
              onSubmit={(e) => { e.preventDefault(); alert("Thank you for your review!"); }}
            >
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
                  <label className="block text-sm font-semibold text-gray-800 mb-2 ml-1">Role &amp; Company</label>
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
                />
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
