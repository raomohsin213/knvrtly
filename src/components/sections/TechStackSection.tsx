import { motion } from 'framer-motion';

const techLogos = [
  'React', 'Next.js', 'Node.js', 'TypeScript', 'Three.js', 'Tailwind', 'PostgreSQL', 'AWS', 'Shopify', 'Figma', 'GraphQL', 'Docker'
];

export default function TechStackSection() {
  return (
    <section className="relative z-10 py-12 sm:py-20 border-y border-white/[0.04] overflow-hidden bg-knvrtly-charcoal/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 sm:mb-12 text-center">
        <motion.p className="text-xs sm:text-sm text-knvrtly-mid uppercase tracking-[0.25em]" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          Powered by modern technology
        </motion.p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-40 bg-gradient-to-r from-knvrtly-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-40 bg-gradient-to-l from-knvrtly-black to-transparent z-10 pointer-events-none" />

        <motion.div className="flex items-center gap-6 sm:gap-10" animate={{ x: ['0%', '-50%'] }} transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}>
          {[...techLogos, ...techLogos, ...techLogos].map((tech, i) => (
            <div key={`${tech}-${i}`} className="shrink-0 px-6 py-3 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-sm text-sm sm:text-base font-mono text-knvrtly-light/80 hover:text-knvrtly-accent hover:border-knvrtly-accent/30 transition-colors">
              {tech}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}