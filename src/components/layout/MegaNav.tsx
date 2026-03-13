import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';

// At the top of the file, update the navLinks array:
const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'The Vault', href: '#vault' },
  { label: 'Industries', href: '#industries' }, // Added new section link
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function MegaNav() {
  const { isMenuOpen, toggleMenu, setMenuOpen, setCursorVariant } = useStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-[100] px-4 sm:px-6 transition-all duration-500 ${
          scrolled ? 'glass-strong py-3' : 'py-4 sm:py-5'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
      
          {/* Logo */}
          <motion.a
            href="#hero"
            className="relative z-[101] flex items-center"
            onMouseEnter={() => setCursorVariant('text')}
            onMouseLeave={() => setCursorVariant('default')}
            onClick={(e) => { e.preventDefault(); scrollTo('#hero'); }}
            whileHover={{ scale: 1.05 }}
          >
            <img 
              src="/logo.png" 
              alt="Knvrtly Logo" 
              className="h-7 sm:h-9 md:h-10 w-auto object-contain drop-shadow-lg" 
            />
          </motion.a>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.slice(0, 5).map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-knvrtly-mid hover:text-knvrtly-white transition-colors duration-300"
                onMouseEnter={() => setCursorVariant('link')}
                onMouseLeave={() => setCursorVariant('default')}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                whileHover={{ y: -2 }}
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <motion.a
              href="#contact"
              className="hidden lg:block glass px-5 py-2.5 rounded-full text-sm font-semibold text-knvrtly-accent border border-knvrtly-accent/20 hover:bg-knvrtly-accent hover:text-knvrtly-black transition-all duration-300"
              onMouseEnter={() => setCursorVariant('link')}
              onMouseLeave={() => setCursorVariant('default')}
              onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start a Project
            </motion.a>

            {/* Mobile hamburger - 44px touch target */}
            <motion.button
              className="lg:hidden relative z-[101] w-11 h-11 flex flex-col items-center justify-center gap-[5px] rounded-xl active:bg-white/5 transition-colors"
              onClick={toggleMenu}
              onMouseEnter={() => setCursorVariant('link')}
              onMouseLeave={() => setCursorVariant('default')}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <motion.span
                className="block w-5 h-[1.5px] bg-knvrtly-white rounded-full origin-center"
                animate={{
                  rotate: isMenuOpen ? 45 : 0,
                  y: isMenuOpen ? 3.25 : 0,
                  width: isMenuOpen ? 18 : 20,
                }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block w-5 h-[1.5px] bg-knvrtly-white rounded-full"
                animate={{
                  opacity: isMenuOpen ? 0 : 1,
                  scaleX: isMenuOpen ? 0 : 1,
                }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block w-5 h-[1.5px] bg-knvrtly-white rounded-full origin-center"
                animate={{
                  rotate: isMenuOpen ? -45 : 0,
                  y: isMenuOpen ? -3.25 : 0,
                  width: isMenuOpen ? 18 : 20,
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[98] bg-knvrtly-black/[0.98] flex flex-col items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <nav className="flex flex-col items-center gap-5 sm:gap-7">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-knvrtly-white hover:text-knvrtly-accent active:text-knvrtly-accent transition-colors"
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 40, opacity: 0 }}
                  transition={{
                    delay: i * 0.07,
                    type: 'spring',
                    damping: 22,
                    stiffness: 120,
                  }}
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                  onMouseEnter={() => setCursorVariant('text')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* CTA in mobile menu */}
            <motion.a
              href="#contact"
              className="mt-10 px-8 py-3.5 rounded-full bg-knvrtly-accent text-knvrtly-black font-bold text-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.4 }}
              onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
            >
              Start a Project →
            </motion.a>

            {/* Social links */}
            <motion.div
              className="absolute bottom-8 sm:bottom-10 flex gap-6 sm:gap-8 text-xs sm:text-sm text-knvrtly-mid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <a href="#" className="hover:text-knvrtly-accent active:text-knvrtly-accent transition-colors">Instagram</a>
              <a href="#" className="hover:text-knvrtly-accent active:text-knvrtly-accent transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-knvrtly-accent active:text-knvrtly-accent transition-colors">Twitter</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
