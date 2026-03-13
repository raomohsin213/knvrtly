import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

export default function Footer() {
  const setCursorVariant = useStore((s) => s.setCursorVariant);

  return (
    <footer className="relative z-10 border-t border-white/[0.06]">
      {/* CTA Banner */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80"
              alt="Modern workspace"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-knvrtly-black/95 via-knvrtly-black/80 to-knvrtly-black/60" />
            <div className="absolute inset-0 bg-knvrtly-accent/5 mix-blend-overlay" />

            <div className="relative z-10 p-6 sm:p-10 lg:p-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3
                  className="text-2xl sm:text-3xl lg:text-5xl font-black tracking-tight mb-2 sm:mb-3"
                  onMouseEnter={() => setCursorVariant('text')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  Ready to <span className="text-gradient">convert</span>?
                </h3>
                <p className="text-knvrtly-mid text-xs sm:text-sm lg:text-base max-w-md">
                  Let's build something that makes your competitors nervous.
                </p>
              </div>
              <motion.a
                href="#contact"
                className="shrink-0 px-6 sm:px-8 py-3 sm:py-4 bg-knvrtly-accent text-knvrtly-black font-bold rounded-full text-sm sm:text-base hover:bg-knvrtly-accent/90 active:bg-knvrtly-accent/80 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => setCursorVariant('hidden')}
                onMouseLeave={() => setCursorVariant('default')}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Start a Project →
              </motion.a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="px-4 sm:px-6 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-12 mb-10 sm:mb-16">
            {/* Brand */}
            <div className="col-span-2 sm:col-span-2 md:col-span-2">
              <motion.div
                className="mb-4 sm:mb-6 inline-block"
                onMouseEnter={() => setCursorVariant('text')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <img 
                  src="/logo.png" 
                  alt="Knvrtly Logo" 
                  className="h-10 sm:h-12 md:h-14 w-auto object-contain" 
                />
              </motion.div>


              <p className="text-knvrtly-mid text-xs sm:text-sm max-w-xs leading-relaxed mb-5">
                Engineering digital ecosystems that convert attention into revenue. From concept to
                scale.
              </p>
              {/* Small team avatars */}
              <div className="flex -space-x-2">
                {[
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&q=80',
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&q=80',
                  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=60&q=80',
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=60&q=80',
                  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=60&q=80',
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`Team member ${i + 1}`}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-knvrtly-black object-cover"
                    loading="lazy"
                  />
                ))}
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-knvrtly-black bg-knvrtly-accent/20 flex items-center justify-center text-[9px] sm:text-[10px] text-knvrtly-accent font-bold">
                  +12
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] text-knvrtly-mid mb-3 sm:mb-4">
                Services
              </h4>
              <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                {['Web Development', 'Brand Identity', 'E-Commerce', 'UI/UX Design', 'Social Media'].map(
                  (s) => (
                    <li key={s}>
                      <a
                        href="#services"
                        className="text-knvrtly-light/50 hover:text-knvrtly-accent active:text-knvrtly-accent transition-colors"
                        onClick={(e) => {
                          e.preventDefault();
                          document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        {s}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] text-knvrtly-mid mb-3 sm:mb-4">
                Connect
              </h4>
              <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                {['Instagram', 'LinkedIn', 'Twitter / X', 'Dribbble', 'GitHub'].map((s) => (
                  <li key={s}>
                    <a
                      href="#"
                      className="text-knvrtly-light/50 hover:text-knvrtly-accent active:text-knvrtly-accent transition-colors"
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-white/[0.06]">
            <p className="text-[10px] sm:text-xs text-knvrtly-mid/40">
              © {new Date().getFullYear()} Knvrtly. All rights reserved.
            </p>
            <div className="flex gap-4 sm:gap-6 text-[10px] sm:text-xs text-knvrtly-mid/40">
              <a href="#" className="hover:text-knvrtly-accent transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-knvrtly-accent transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-knvrtly-accent transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
