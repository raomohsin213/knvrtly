import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

const industries = [
  { 
    name: 'Luxury & Fashion', 
    desc: 'Premium digital experiences that convey exclusivity and drive high-ticket conversions.', 
    img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80' 
  },
  { 
    name: 'Fintech & Web3', 
    desc: 'Secure, high-performance dashboards and decentralized applications.', 
    // Updated with a new, reliable Fintech/Digital Finance image
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80' 
  },
  { 
    name: 'E-Commerce Retail', 
    desc: 'Omnichannel shopping ecosystems built to handle massive traffic spikes seamlessly.', 
    img: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=600&q=80' 
  },
  { 
    name: 'SaaS & Enterprise', 
    desc: 'Scalable software architectures designed for global user bases and recurring revenue.', 
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80' 
  },
];

export default function IndustryExpertise() {
  const setCursorVariant = useStore((s) => s.setCursorVariant);

  return (
    <section id="industries" className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="mb-10 sm:mb-16" 
          initial={{ opacity: 0, y: 50 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, margin: '-50px' }} 
          transition={{ duration: 0.8 }}
        >
          <p className="text-knvrtly-accent text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-3 sm:mb-4">Domain Expertise</p>
          <h2 className="section-title font-black" onMouseEnter={() => setCursorVariant('text')} onMouseLeave={() => setCursorVariant('default')}>
            Industries we <span className="text-gradient">dominate.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((ind, i) => (
            <motion.div 
              key={ind.name} 
              className="relative group overflow-hidden rounded-2xl aspect-[4/5] sm:aspect-[3/4]" 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true, margin: '-30px' }} 
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <img 
                src={ind.img} 
                alt={ind.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                loading="lazy" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-knvrtly-black via-knvrtly-black/50 to-transparent" />
              <div className="absolute inset-0 bg-knvrtly-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-knvrtly-accent transition-colors">{ind.name}</h3>
                <p className="text-xs text-knvrtly-light/70">{ind.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}