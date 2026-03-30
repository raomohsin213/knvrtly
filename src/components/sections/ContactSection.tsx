import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

export default function ContactSection() {
  const setCursorVariant = useStore((s) => s.setCursorVariant);

  return (
    <section id="contact" className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left column - Info + Image */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-knvrtly-accent text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-3 sm:mb-4">
              Start Building
            </p>
            <h2
              className="section-title font-black mb-5 sm:mb-8"
              onMouseEnter={() => setCursorVariant('text')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              Wanna create
              <br />
              <span className="text-gradient">something epic?</span>
            </h2>
            <p className="text-knvrtly-mid text-sm sm:text-lg leading-relaxed max-w-md mb-8 sm:mb-10">
              Whether you're launching a startup, scaling an enterprise, or reimagining your brand
              — we're the team that makes it happen.
            </p>

            {/* Contact image */}
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[180px] sm:h-[220px] mb-8 sm:mb-10">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
                alt="Team collaboration meeting"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-knvrtly-black/80 via-knvrtly-black/40 to-transparent" />
              <div className="absolute inset-0 bg-knvrtly-accent/5 mix-blend-overlay" />
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                <p className="text-knvrtly-white text-sm sm:text-base font-bold">Ready to scale?</p>
                <p className="text-knvrtly-accent text-xs sm:text-sm">Average response: &lt;4 hours</p>
              </div>
            </div>
          </motion.div>

          {/* Right column - CTA */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col items-start lg:items-center justify-center text-left lg:text-center p-8 sm:p-12 rounded-3xl bg-knvrtly-charcoal/20 border border-white/[0.06]"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-knvrtly-accent/10 border border-knvrtly-accent/20 flex items-center justify-center text-knvrtly-accent text-2xl sm:text-3xl mb-6">
              ✉
            </div>
            <h3 className="text-2xl sm:text-3xl font-black mb-4 text-knvrtly-white">
              Send us an email
            </h3>
            <p className="text-knvrtly-mid text-sm sm:text-base mb-8 max-w-sm">
              Skip the forms. Reach out directly and let's discuss how we can help you grow.
            </p>
            
            <motion.a
              href="mailto:knvrtly@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 sm:px-10 sm:py-5 rounded-2xl bg-knvrtly-accent text-knvrtly-black font-black text-lg sm:text-xl tracking-tight hover:bg-knvrtly-accent/90 transition-colors group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setCursorVariant('hidden')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              knvrtly@gmail.com
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </motion.a>
            
            <div className="mt-8 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <p className="text-[10px] sm:text-xs text-knvrtly-mid uppercase tracking-widest">
                Available for new projects
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}