import { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

export default function PortalSection() {
  const setCursorVariant = useStore((s) => s.setCursorVariant);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    console.log('Portal login:', { email, password });
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <section id="portal" className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left - Visual */}
          <motion.div
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[280px] sm:h-[360px] lg:h-[520px] order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80"
              alt="Secure client workspace"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-knvrtly-black via-knvrtly-black/50 to-knvrtly-black/20" />
            <div className="absolute inset-0 bg-knvrtly-accent/5 mix-blend-overlay" />

            {/* Feature cards floating on image */}
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 space-y-2 sm:space-y-3">
              <motion.div
                className="backdrop-blur-xl bg-white/5 rounded-xl p-3 sm:p-4 border border-white/10 flex items-center gap-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-knvrtly-accent/20 flex items-center justify-center text-knvrtly-accent text-sm shrink-0">
                  📊
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-knvrtly-white">Real-Time Analytics</p>
                  <p className="text-[10px] sm:text-xs text-knvrtly-mid">Track project progress live</p>
                </div>
              </motion.div>
              <motion.div
                className="backdrop-blur-xl bg-white/5 rounded-xl p-3 sm:p-4 border border-white/10 flex items-center gap-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45 }}
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-knvrtly-violet/20 flex items-center justify-center text-knvrtly-violet text-sm shrink-0">
                  🔒
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-knvrtly-white">Secure Deliverables</p>
                  <p className="text-[10px] sm:text-xs text-knvrtly-mid">End-to-end encrypted files</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Login form */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left mb-8 sm:mb-10"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-knvrtly-accent/10 border border-knvrtly-accent/20 flex items-center justify-center text-knvrtly-accent text-xl sm:text-2xl mx-auto lg:mx-0 mb-5 sm:mb-6">
                ⬡
              </div>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-3 sm:mb-4"
                onMouseEnter={() => setCursorVariant('text')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                Client Portal
              </h2>
              <p className="text-knvrtly-mid text-sm sm:text-base max-w-sm mx-auto lg:mx-0">
                Access your project deliverables, analytics, and communication hub.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 max-w-md mx-auto lg:mx-0"
            >
              <form onSubmit={handleLogin} className="space-y-5 sm:space-y-6">
                <div>
                  <label className="text-[10px] sm:text-xs text-knvrtly-mid uppercase tracking-wider block mb-1.5 sm:mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full bg-knvrtly-charcoal/50 border border-white/[0.06] rounded-xl px-4 py-3 sm:py-3.5 text-knvrtly-white text-sm sm:text-base placeholder:text-knvrtly-mid/40 focus:border-knvrtly-accent/50 focus:outline-none transition-colors"
                    onFocus={() => setCursorVariant('hidden')}
                    onBlur={() => setCursorVariant('default')}
                  />
                </div>
                <div>
                  <label className="text-[10px] sm:text-xs text-knvrtly-mid uppercase tracking-wider block mb-1.5 sm:mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••"
                    className="w-full bg-knvrtly-charcoal/50 border border-white/[0.06] rounded-xl px-4 py-3 sm:py-3.5 text-knvrtly-white text-sm sm:text-base placeholder:text-knvrtly-mid/40 focus:border-knvrtly-accent/50 focus:outline-none transition-colors"
                    onFocus={() => setCursorVariant('hidden')}
                    onBlur={() => setCursorVariant('default')}
                  />
                </div>

                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <label className="flex items-center gap-2 text-knvrtly-mid">
                    <input type="checkbox" className="accent-knvrtly-accent w-3.5 h-3.5" />
                    <span>Remember me</span>
                  </label>
                  <a href="#" className="text-knvrtly-accent hover:underline">
                    Forgot password?
                  </a>
                </div>

                <motion.button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 sm:py-4 rounded-xl bg-knvrtly-accent text-knvrtly-black font-bold text-sm sm:text-base hover:bg-knvrtly-accent/90 active:bg-knvrtly-accent/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onMouseEnter={() => setCursorVariant('hidden')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  {isLoading ? (
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                      className="inline-block"
                    >
                      ⟳
                    </motion.span>
                  ) : (
                    'Sign In to Portal'
                  )}
                </motion.button>
              </form>

              <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-white/[0.06] text-center">
                <p className="text-knvrtly-mid text-xs sm:text-sm">
                  Not a client yet?{' '}
                  <a
                    href="#contact"
                    className="text-knvrtly-accent hover:underline"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Let's talk
                  </a>
                </p>
              </div>
            </motion.div>

            <motion.p
              className="text-center lg:text-left text-[10px] sm:text-xs text-knvrtly-mid/40 mt-5 sm:mt-6 max-w-md mx-auto lg:mx-0"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Protected by enterprise-grade encryption · SOC 2 compliant
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
