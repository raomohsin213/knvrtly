import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

const services = [
  {
    title: 'Enterprise Web Development',
    desc: 'Scalable architectures that handle millions of requests, built with cutting-edge frameworks like Next.js and React.',
    icon: '⟨/⟩',
    gradient: 'from-[#e81cff]/20 to-[#8a2be2]/10',
    accentColor: '#e81cff',
    span: 'md:col-span-2 md:row-span-2',
    big: true,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Luxury Brand Identity',
    desc: 'Visual systems and brand guidelines that command attention and convert browsers into buyers.',
    icon: '◆',
    gradient: 'from-[#8a2be2]/20 to-[#0066ff]/10',
    accentColor: '#8a2be2',
    span: 'md:col-span-2',
    big: false,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'E-Commerce & Shopify',
    desc: 'High-conversion storefronts engineered for performance at any scale. Multi-vendor and headless solutions.',
    icon: '⬡',
    gradient: 'from-[#00e5ff]/20 to-[#e81cff]/10',
    accentColor: '#00e5ff',
    span: 'md:col-span-2',
    big: false,
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Mobile App Development',
    desc: 'Native and cross-platform mobile applications for iOS and Android that users love to engage with.',
    icon: '📱',
    gradient: 'from-[#0066ff]/20 to-[#00e5ff]/10',
    accentColor: '#0066ff',
    span: 'md:col-span-1',
    big: false,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'UI/UX Design',
    desc: 'Human-centered interfaces that reduce friction and maximize delight across all digital touchpoints.',
    icon: '✦',
    gradient: 'from-[#e81cff]/20 to-[#f43f5e]/10',
    accentColor: '#e81cff',
    span: 'md:col-span-1',
    big: false,
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'SEO & Search Marketing',
    desc: 'Data-backed optimization and SEM to dominate search results and drive high-intent traffic.',
    icon: '🔍',
    gradient: 'from-[#00e5ff]/20 to-[#8a2be2]/10',
    accentColor: '#00e5ff',
    span: 'md:col-span-2',
    big: false,
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Custom SaaS Solutions',
    desc: 'End-to-end software as a service product development, from architecture to deployment.',
    icon: '☁️',
    gradient: 'from-[#8a2be2]/20 to-[#00e5ff]/10',
    accentColor: '#8a2be2',
    span: 'md:col-span-2 md:row-span-2',
    big: true,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Social Media Marketing',
    desc: 'Data-driven campaigns that generate real ROI, community growth, and brand loyalty.',
    icon: '◎',
    gradient: 'from-[#0066ff]/20 to-[#e81cff]/10',
    accentColor: '#0066ff',
    span: 'md:col-span-1',
    big: false,
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'AI Integration',
    desc: 'Leverage large language models and automation to streamline your operations and support.',
    icon: '🤖',
    gradient: 'from-[#f43f5e]/20 to-[#e81cff]/10',
    accentColor: '#f43f5e',
    span: 'md:col-span-1',
    big: false,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Conversion Optimization',
    desc: 'A/B testing and psychological triggers to turn more traffic into paying customers.',
    icon: '📈',
    gradient: 'from-[#00e5ff]/20 to-[#0066ff]/10',
    accentColor: '#00e5ff',
    span: 'md:col-span-2',
    big: false,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  }
];

export default function BentoServices() {
  const setCursorVariant = useStore((s) => s.setCursorVariant);

  return (
    <section id="services" className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-10 sm:mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-knvrtly-accent text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-3 sm:mb-4">
            Our Arsenal
          </p>
          <h2
            className="section-title font-black"
            onMouseEnter={() => setCursorVariant('text')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            Capabilities that
            <br />
            <span className="text-gradient">crush the competition.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 sm:gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className={`${service.span} group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-knvrtly-charcoal/40 flex flex-col ${
                service.big ? 'min-h-[300px] sm:min-h-[420px]' : 'min-h-[240px] sm:min-h-[220px]'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              whileHover={{ rotateX: -2, rotateY: 2, scale: 1.015, transition: { duration: 0.3 } }}
              style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
              onMouseEnter={() => setCursorVariant('link')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <div className="absolute inset-0">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover opacity-[0.12] group-hover:opacity-[0.22] transition-all duration-700 group-hover:scale-110" loading="lazy" />
              </div>
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-40 group-hover:opacity-80 transition-opacity duration-500`} />
              <div className="absolute inset-0 bg-gradient-to-t from-knvrtly-black/90 via-knvrtly-black/40 to-transparent" />

              <div className="relative z-10 flex flex-col justify-between h-full p-5 sm:p-6 lg:p-8">
                <div>
                  <span className="text-xl sm:text-2xl mb-2 sm:mb-3 block opacity-50 group-hover:opacity-100 transition-opacity" style={{ color: service.accentColor }}>
                    {service.icon}
                  </span>
                  <h3 className={`font-bold tracking-tight leading-tight ${service.big ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-lg sm:text-xl lg:text-2xl'}`}>
                    {service.title}
                  </h3>
                </div>
                <p className="text-knvrtly-mid text-xs sm:text-sm leading-relaxed mt-2 sm:mt-3 group-hover:text-knvrtly-light/80 transition-colors">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}