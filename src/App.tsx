import { useState, useCallback, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import MagneticCursor from '@/components/ui/MagneticCursor';
import MegaNav from '@/components/layout/MegaNav';
import Preloader from '@/components/ui/Preloader';

const HeroEnvironment = lazy(() => import('@/components/canvas/HeroEnvironment'));
const ClientLogos = lazy(() => import('@/components/sections/ClientLogos'));
const BentoServices = lazy(() => import('@/components/sections/BentoServices'));
const ProcessSection = lazy(() => import('@/components/sections/ProcessSection'));
const ProjectVault = lazy(() => import('@/components/sections/ProjectVault'));
const TestimonialsSection = lazy(() => import('@/components/sections/TestimonialsSection'));
const AboutSection = lazy(() => import('@/components/sections/AboutSection'));
const TechStackSection = lazy(() => import('@/components/sections/TechStackSection'));
const IndustryExpertise = lazy(() => import('@/components/sections/IndustryExpertise'));
const FaqSection = lazy(() => import('@/components/sections/FaqSection')); // Assuming you added this from the previous step!
const ContactSection = lazy(() => import('@/components/sections/ContactSection'));
const Footer = lazy(() => import('@/components/layout/Footer'));

function HeroContent() {
  const setCursorVariant = useStore((s) => s.setCursorVariant);

  return (
    <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 min-h-screen min-h-[100dvh]">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="w-full max-w-5xl"
      >
        <motion.p
          className="text-knvrtly-accent text-[10px] sm:text-xs lg:text-sm font-semibold tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-4 sm:mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Digital Agency Ecosystem
        </motion.p>

        <h1
          className="hero-title font-black mb-4 sm:mb-6"
          onMouseEnter={() => setCursorVariant('text')}
          onMouseLeave={() => setCursorVariant('default')}
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            We build
          </motion.span>
          <motion.span
            className="block text-gradient"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            what converts.
          </motion.span>
        </h1>

        <motion.p
          className="text-knvrtly-mid text-sm sm:text-base lg:text-xl max-w-xs sm:max-w-md lg:max-w-xl mx-auto leading-relaxed mb-8 sm:mb-10"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          Enterprise web development, luxury brand identity, and growth engineering — all under
          one obsessively crafted roof.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <motion.a
            href="#vault"
            className="w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 bg-knvrtly-accent text-knvrtly-black font-bold rounded-full text-sm sm:text-base hover:bg-knvrtly-accent/90 active:bg-knvrtly-accent/80 transition-colors text-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => setCursorVariant('hidden')}
            onMouseLeave={() => setCursorVariant('default')}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#vault')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore The Vault →
          </motion.a>
          <motion.a
            href="#services"
            className="w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 border border-white/10 text-knvrtly-white font-medium rounded-full text-sm sm:text-base hover:border-knvrtly-accent/30 hover:text-knvrtly-accent active:text-knvrtly-accent transition-colors text-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => setCursorVariant('link')}
            onMouseLeave={() => setCursorVariant('default')}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Our Services
          </motion.a>
        </motion.div>

        {/* Hero featured images strip */}
        <motion.div
          className="mt-12 sm:mt-16 lg:mt-20 flex items-center justify-center gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <div className="flex -space-x-3">
            {[
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80',
              'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80',
              'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&q=80',
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80',
            ].map((src, i) => (
              <motion.img
                key={i}
                src={src}
                alt={`Client ${i + 1}`}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-knvrtly-black object-cover"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 + i * 0.1 }}
              />
            ))}
          </div>
          <div className="text-left">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="text-knvrtly-accent text-[10px] sm:text-xs">
                  ★
                </span>
              ))}
            </div>
            <p className="text-knvrtly-mid text-[10px] sm:text-xs">
              <span className="text-knvrtly-white font-bold">150+</span> projects delivered
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="w-5 h-8 rounded-full border border-white/15 flex items-start justify-center p-1"
          animate={{
            borderColor: [
              'rgba(255,255,255,0.15)',
              'rgba(200,255,0,0.35)',
              'rgba(255,255,255,0.15)',
            ],
          }}
          transition={{ repeat: Infinity, duration: 2.5 }}
        >
          <motion.div
            className="w-1 h-1.5 rounded-full bg-knvrtly-accent"
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

function MarqueeStrip() {
  const items = [
    'WEB DEVELOPMENT',
    'BRAND IDENTITY',
    'E-COMMERCE',
    'UI/UX DESIGN',
    'SMM',
    'GROWTH ENGINEERING',
  ];
  const text = items.map((item) => `${item}  ◆  `).join('');

  return (
    <div className="relative z-10 py-4 sm:py-6 lg:py-8 border-y border-white/[0.04] overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
      >
        <span className="text-lg sm:text-2xl lg:text-4xl font-black tracking-tight text-knvrtly-white/[0.04] select-none">
          {text}
          {text}
        </span>
      </motion.div>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
    </div>
  );
}

const SectionSpinner = () => (
  <div className="h-[50vh] flex items-center justify-center">
    <div className="w-6 h-6 border-2 border-knvrtly-accent/30 border-t-knvrtly-accent rounded-full animate-spin" />
  </div>
);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const vaultColor = useStore((s) => s.vaultColor);
  const handleLoadComplete = useCallback(() => setLoaded(true), []);

  return (
    <div className="relative bg-knvrtly-black text-knvrtly-white overflow-x-hidden">
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Preloader */}
      {!loaded && <Preloader onComplete={handleLoadComplete} />}

      {/* Custom cursor (desktop with fine pointer only) */}
      <div className="hidden pointer-fine:md:block">
        <MagneticCursor />
      </div>

      {/* Navigation */}
      <MegaNav />

      {/* Background color from vault */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.025]"
        animate={{ backgroundColor: vaultColor }}
        transition={{ duration: 1.5 }}
      />

      {/* Hero */}
      <section id="hero" className="relative min-h-screen min-h-[100dvh] overflow-hidden">
        <Suspense fallback={null}>
          <HeroEnvironment />
        </Suspense>
        <HeroContent />
      </section>

      {/* Client Logos */}
      <Suspense fallback={null}>
        <ClientLogos />
      </Suspense>

     {/* Services */}
      <Suspense fallback={<SectionSpinner />}>
        <BentoServices />
      </Suspense>

      {/* Tech Stack Marquee (New) */}
      <Suspense fallback={null}>
        <TechStackSection />
      </Suspense>

      {/* Process */}
      <Suspense fallback={<SectionSpinner />}>
        <ProcessSection />
      </Suspense>

      <SectionDivider />

      {/* Project Vault */}
      <Suspense fallback={<SectionSpinner />}>
        <ProjectVault />
      </Suspense>

      <SectionDivider />

      {/* Industries (New) */}
      <Suspense fallback={<SectionSpinner />}>
        <IndustryExpertise />
      </Suspense>

      <SectionDivider />

      {/* Testimonials */}
      <Suspense fallback={<SectionSpinner />}>
        <TestimonialsSection />
      </Suspense>

      {/* Marquee */}
      <MarqueeStrip />

      {/* About */}
      <Suspense fallback={<div className="h-[50vh]" />}>
        <AboutSection />
      </Suspense>

      <SectionDivider />

      {/* FAQ */}
      <Suspense fallback={<div className="h-[50vh]" />}>
        <FaqSection />
      </Suspense>

      {/* Marquee 2 */}
      <MarqueeStrip />

      {/* Contact (No more Portal below this!) */}
      <Suspense fallback={<div className="h-[50vh]" />}>
        <ContactSection />
      </Suspense>

      {/* Footer */}
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
