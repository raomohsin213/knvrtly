import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';

const testimonials = [
  {
    quote:
      "Knvrtly didn't just build us a website — they engineered a revenue machine. Our conversions increased 340% within the first quarter of launch.",
    name: 'Amara Osei',
    role: 'CEO, Mifrah Atelier',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80',
    company: 'Mifrah',
    rating: 5,
  },
  {
    quote:
      "The level of engineering precision is unmatched. Our platform handles 2M+ transactions daily without breaking a sweat. Knvrtly is the real deal.",
    name: 'James Whitfield',
    role: 'CTO, Nexus Commerce',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    company: 'Nexus',
    rating: 5,
  },
  {
    quote:
      "They understood our luxury brand DNA from day one. The digital experience they created rivals anything from the top Parisian fashion houses.",
    name: 'Layla Hassan',
    role: 'Founder, NASSCENTS',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    company: 'NASSCENTS',
    rating: 5,
  },
  {
    quote:
      "From ideation to launch in 8 weeks. Knvrtly moves fast without compromising quality. Our fintech platform is now managing $180M in assets.",
    name: 'Marcus Chen',
    role: 'VP Product, Orbit Finance',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    company: 'Orbit',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const setCursorVariant = useStore((s) => s.setCursorVariant);

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-10 sm:mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-knvrtly-accent text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-3 sm:mb-4">
            Client Love
          </p>
          <h2
            className="section-title font-black"
            onMouseEnter={() => setCursorVariant('text')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            Words from those
            <br />
            <span className="text-gradient">who trust us.</span>
          </h2>
        </motion.div>

        {/* Testimonial Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-10 items-center">
          {/* Left - Image */}
          <motion.div
            className="lg:col-span-2 relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[4/5] max-h-[400px] lg:max-h-[500px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active}
                  src={testimonials[active].image}
                  alt={testimonials[active].name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-knvrtly-black/80 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-knvrtly-accent/5 mix-blend-overlay" />

              {/* Name overlay */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-knvrtly-white text-base sm:text-lg font-bold">
                      {testimonials[active].name}
                    </p>
                    <p className="text-knvrtly-accent text-xs sm:text-sm">
                      {testimonials[active].role}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Right - Quote */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="min-h-[200px] sm:min-h-[240px] flex flex-col justify-center">
              {/* Stars */}
              <div className="flex gap-1 mb-4 sm:mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-knvrtly-accent text-sm sm:text-base">
                    ★
                  </span>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={active}
                  className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-snug tracking-tight text-knvrtly-light mb-6 sm:mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  "{testimonials[active].quote}"
                </motion.blockquote>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.p
                  key={active}
                  className="text-knvrtly-mid text-xs sm:text-sm uppercase tracking-widest"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  — {testimonials[active].company}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-3 sm:gap-4 mt-6 sm:mt-8">
              <motion.button
                onClick={prev}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/10 flex items-center justify-center text-knvrtly-mid hover:border-knvrtly-accent/40 hover:text-knvrtly-accent active:bg-knvrtly-accent/10 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onMouseEnter={() => setCursorVariant('link')}
                onMouseLeave={() => setCursorVariant('default')}
                aria-label="Previous testimonial"
              >
                ←
              </motion.button>
              <motion.button
                onClick={next}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/10 flex items-center justify-center text-knvrtly-mid hover:border-knvrtly-accent/40 hover:text-knvrtly-accent active:bg-knvrtly-accent/10 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onMouseEnter={() => setCursorVariant('link')}
                onMouseLeave={() => setCursorVariant('default')}
                aria-label="Next testimonial"
              >
                →
              </motion.button>

              <div className="flex gap-1.5 ml-4">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className="p-0.5"
                    aria-label={`Go to testimonial ${i + 1}`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        active === i ? 'bg-knvrtly-accent scale-125' : 'bg-white/15 hover:bg-white/30'
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* Counter */}
              <span className="text-xs sm:text-sm text-knvrtly-mid ml-auto font-mono">
                {String(active + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
