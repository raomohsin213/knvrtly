import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

const capabilities = [
  { name: 'Strategy', desc: 'We dissect markets, not follow trends.' },
  { name: 'Design', desc: 'Every pixel is a deliberate business decision.' },
  { name: 'Engineering', desc: 'Code that scales from 0 to 10M users.' },
  { name: 'Growth', desc: 'Data-driven systems that compound results.' },
];

export default function AboutSection() {
  const setCursorVariant = useStore((s) => s.setCursorVariant);

  return (
    <section id="about" className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-12 sm:mb-20 lg:mb-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-knvrtly-accent text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-3 sm:mb-4">
              Who We Are
            </p>
            <h2
              className="section-title font-black mb-5 sm:mb-8 max-w-4xl"
              onMouseEnter={() => setCursorVariant('text')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              We don't build websites.
              <br />
              We build <span className="text-gradient">revenue machines.</span>
            </h2>
            <p className="text-knvrtly-mid text-sm sm:text-lg lg:text-xl leading-relaxed max-w-2xl">
              Knvrtly is a collective of engineers, designers, and strategists obsessed with one
              thing: building digital products that generate measurable business outcomes.
            </p>
          </motion.div>

          <motion.div
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[250px] sm:h-[300px] lg:h-[380px]"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
              alt="Knvrtly team collaborating"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-knvrtly-black/70 via-transparent to-knvrtly-black/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-knvrtly-accent/10 to-knvrtly-violet/10 mix-blend-overlay" />
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 backdrop-blur-xl bg-black/40 rounded-xl px-4 py-2 border border-white/10">
              <p className="text-knvrtly-accent text-lg sm:text-xl font-black">Since 2019</p>
              <p className="text-knvrtly-mid text-[10px] sm:text-xs">Crafting Digital Excellence</p>
            </div>
          </motion.div>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {capabilities.map((dept, i) => (
            <motion.div
              key={dept.name}
              className="p-5 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl border border-white/[0.06] bg-knvrtly-charcoal/20 group hover:border-knvrtly-accent/15 transition-colors duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              onMouseEnter={() => setCursorVariant('link')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <div className="text-xl sm:text-2xl lg:text-3xl mb-3 sm:mb-4 opacity-30 group-hover:opacity-100 transition-opacity text-knvrtly-accent font-mono">
                0{i + 1}
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-1.5 sm:mb-2">{dept.name}</h3>
              <p className="text-knvrtly-mid text-xs sm:text-sm leading-relaxed">{dept.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}