import { motion } from 'framer-motion';

const clients = [
  { name: 'Nexus', logo: 'NEXUS' },
  { name: 'Mifrah', logo: 'MIFRAH' },
  { name: 'NASSCENTS', logo: 'NASSCENTS' },
  { name: 'Orbit', logo: 'ORBIT' },
  { name: 'Vantage', logo: 'VANTAGE' },
  { name: 'Elevate', logo: 'ELEVATE' },
  { name: 'Prism', logo: 'PRISM' },
  { name: 'Vertex', logo: 'VERTEX' },
];

export default function ClientLogos() {
  return (
    <section className="relative z-10 py-10 sm:py-14 lg:py-16 border-y border-white/[0.04] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 sm:mb-8">
        <motion.p
          className="text-center text-[10px] sm:text-xs text-knvrtly-mid uppercase tracking-[0.25em]"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Trusted by forward-thinking brands
        </motion.p>
      </div>

      {/* Scrolling logos */}
      <div className="relative">
        {/* Edge gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-knvrtly-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-knvrtly-black to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex items-center gap-8 sm:gap-12 lg:gap-16"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
        >
          {[...clients, ...clients].map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="shrink-0 flex items-center gap-2 sm:gap-3 opacity-25 hover:opacity-60 transition-opacity duration-500 group"
            >
              {/* Geometric icon */}
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl border border-white/10 flex items-center justify-center text-knvrtly-accent text-xs sm:text-sm font-black group-hover:border-knvrtly-accent/20 transition-colors">
                {client.logo[0]}
              </div>
              <span className="text-sm sm:text-lg lg:text-xl font-bold tracking-tight text-knvrtly-light whitespace-nowrap">
                {client.logo}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
