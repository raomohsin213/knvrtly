import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

const steps = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We deep-dive into your business, market, and users. No assumptions — only research-backed insights that shape every decision.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80',
   accent: '#e81cff', // Magenta
  },
  {
    num: '02',
    title: 'Design',
    desc: 'From wireframes to pixel-perfect prototypes. Every interface is crafted to convert, delight, and scale beautifully across devices.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80',
    accent: '#8a2be2', // Violet
  },
  {
    num: '03',
    title: 'Develop',
    desc: 'Clean, performant, production-grade code. We engineer for speed, accessibility, and the ability to handle exponential growth.',
    image: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&w=600&q=80',
    accent: '#0066ff', // Blue
  },
  {
    num: '04',
    title: 'Deploy & Grow',
    desc: 'Launch is just the beginning. We monitor, optimize, and iterate based on real data to continuously amplify your results.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
   accent: '#00e5ff', // Cyan
  },
];

export default function ProcessSection() {
  const setCursorVariant = useStore((s) => s.setCursorVariant);

  return (
    <section className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-10 sm:mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-knvrtly-accent text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-3 sm:mb-4">
            Our Process
          </p>
          <h2
            className="section-title font-black"
            onMouseEnter={() => setCursorVariant('text')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            How we turn ideas
            <br />
            <span className="text-gradient">into empires.</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="space-y-6 sm:space-y-8 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/[0.06] bg-knvrtly-charcoal/20"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              onMouseEnter={() => setCursorVariant('link')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <div className="relative w-full sm:w-2/5 h-[180px] sm:h-auto sm:min-h-[240px] overflow-hidden shrink-0">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-knvrtly-black/90 hidden sm:block" />
                  <div className="absolute inset-0 bg-gradient-to-t from-knvrtly-black/90 to-transparent sm:hidden" />
                  <div
                    className="absolute inset-0 opacity-20 mix-blend-overlay"
                    style={{ backgroundColor: step.accent }}
                  />
                  {/* Step number on image */}
                  <div className="absolute top-4 left-4 sm:top-5 sm:left-5">
                    <span
                      className="text-3xl sm:text-4xl lg:text-5xl font-black opacity-40 group-hover:opacity-70 transition-opacity"
                      style={{ color: step.accent }}
                    >
                      {step.num}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-5 sm:p-6 lg:p-8 flex flex-col justify-center">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight mb-2 sm:mb-3 group-hover:text-knvrtly-accent transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-knvrtly-mid text-xs sm:text-sm lg:text-base leading-relaxed">
                    {step.desc}
                  </p>

                  {/* Progress line */}
                  <div className="mt-4 sm:mt-6">
                    <div className="h-px bg-white/[0.06] relative overflow-hidden">
                      <motion.div
                        className="absolute left-0 top-0 h-full"
                        style={{ backgroundColor: step.accent }}
                        initial={{ width: '0%' }}
                        whileInView={{ width: '100%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: i * 0.2 + 0.3, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
