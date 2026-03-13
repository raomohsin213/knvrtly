import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

const projects = [
  {
    id: 1,
    title: 'NEXUS COMMERCE',
    subtitle: 'Multi-Vendor E-Commerce Platform',
    description:
      'Enterprise-grade marketplace handling 2M+ daily transactions with real-time inventory, AI-powered recommendations, and sub-200ms response times.',
    tags: ['Next.js', 'PostgreSQL', 'Redis', 'Stripe'],
    color: '#c8ff00',
    year: '2024',
    metric: '2M+',
    metricLabel: 'Daily Transactions',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'E-commerce platform dashboard',
  },
  {
    id: 2,
    title: 'MIFRAH ATELIER',
    subtitle: 'Luxury Brand Identity Platform',
    description:
      'A premium digital experience for a luxury fragrance house. Immersive 3D product showcases, AR try-on, and headless CMS-driven editorial.',
    tags: ['R3F', 'Sanity', 'GSAP', 'Shopify'],
    color: '#7c3aed',
    year: '2024',
    metric: '340%',
    metricLabel: 'Conversion Lift',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Luxury perfume bottles display',
  },
  {
    id: 3,
    title: 'NASSCENTS DIGITAL',
    subtitle: 'Premium Fragrance E-Commerce',
    description:
      'Bespoke shopping experience with scent profiling algorithms, subscription commerce, and a visual identity rivaling Aesop and Le Labo.',
    tags: ['Next.js', 'Prisma', 'Tailwind', 'AWS'],
    color: '#f43f5e',
    year: '2023',
    metric: '€4.2M',
    metricLabel: 'Annual Revenue',
    image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Premium beauty and fragrance products',
  },
  {
    id: 4,
    title: 'ORBIT FINTECH',
    subtitle: 'DeFi Dashboard & Analytics',
    description:
      'Real-time financial analytics platform with WebSocket-driven charts, portfolio tracking, and institutional-grade security compliance.',
    tags: ['TypeScript', 'D3.js', 'WebSockets', 'Go'],
    color: '#06b6d4',
    year: '2024',
    metric: '$180M',
    metricLabel: 'Assets Under Mgmt',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Financial analytics dashboard',
  },
];

export default function ProjectVault() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const setCursorVariant = useStore((s) => s.setCursorVariant);
  const setVaultColor = useStore((s) => s.setVaultColor);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      const scrollLeft = scrollContainer.scrollLeft;
      const containerWidth = scrollContainer.offsetWidth;
      const cardWidth = containerWidth * 0.8;
      const index = Math.round(scrollLeft / (cardWidth + 16));
      const clampedIndex = Math.min(Math.max(index, 0), projects.length - 1);
      setActiveIndex(clampedIndex);
      setVaultColor(projects[clampedIndex].color);
    };

    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, [setVaultColor]);

  const scrollToCard = (index: number) => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;
    const cardWidth = scrollContainer.offsetWidth * 0.8;
    scrollContainer.scrollTo({ left: index * (cardWidth + 16), behavior: 'smooth' });
  };

  return (
    <section id="vault" ref={containerRef} className="relative z-10 py-16 sm:py-24 lg:py-32">
      {/* Header */}
      <div className="px-4 sm:px-6 max-w-7xl mx-auto mb-8 sm:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-knvrtly-accent text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-3 sm:mb-4">
            The Vault
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2
              className="section-title font-black"
              onMouseEnter={() => setCursorVariant('text')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              Case studies that
              <br />
              <span className="text-gradient">speak volumes.</span>
            </h2>
            <p className="text-knvrtly-mid text-sm sm:text-base max-w-xs hidden sm:block">
              Scroll to explore our elite portfolio of digital products.
            </p>
          </div>
        </motion.div>
      </div>

      <div className="relative">
        {/* Background color transition */}
        <motion.div
          className="absolute inset-0 opacity-[0.07] pointer-events-none rounded-3xl"
          animate={{ backgroundColor: projects[activeIndex].color }}
          transition={{ duration: 0.8 }}
        />

        {/* Horizontal scroll container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto px-4 sm:px-6 pb-6 snap-x snap-mandatory scrollbar-hide"
          onMouseEnter={() => setCursorVariant('drag')}
          onMouseLeave={() => setCursorVariant('default')}
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className="shrink-0 w-[85vw] sm:w-[75vw] md:w-[65vw] lg:w-[55vw] xl:w-[48vw] snap-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/[0.06] group"
                style={{
                  background: `linear-gradient(145deg, ${project.color}08, ${project.color}12, ${project.color}04)`,
                }}
              >
                {/* Project Image */}
                <div className="relative w-full h-[200px] sm:h-[260px] md:h-[300px] lg:h-[340px] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Image overlay gradient */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(180deg, ${project.color}15 0%, transparent 30%, transparent 50%, rgba(10,10,10,0.85) 100%)`,
                    }}
                  />
                  {/* Top tags on image */}
                  <div className="absolute top-3 sm:top-5 left-3 sm:left-5 right-3 sm:right-5 flex items-start justify-between">
                    <span
                      className="px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase backdrop-blur-md"
                      style={{
                        backgroundColor: `${project.color}25`,
                        color: project.color,
                        border: `1px solid ${project.color}30`,
                      }}
                    >
                      {project.subtitle}
                    </span>
                    <span className="text-[10px] sm:text-xs font-mono opacity-60 text-white backdrop-blur-md bg-black/30 px-2 py-1 rounded-full">
                      {project.year}
                    </span>
                  </div>
                  {/* Metric badge overlapping the image bottom */}
                  <div className="absolute bottom-3 sm:bottom-5 right-3 sm:right-5">
                    <div className="backdrop-blur-xl bg-black/50 rounded-xl sm:rounded-2xl px-3 sm:px-5 py-2 sm:py-3 border border-white/10">
                      <p
                        className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight leading-none"
                        style={{ color: project.color }}
                      >
                        {project.metric}
                      </p>
                      <p className="text-[9px] sm:text-[10px] text-knvrtly-mid mt-0.5 tracking-wide uppercase">
                        {project.metricLabel}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Project content */}
                <div className="p-5 sm:p-7 md:p-8 lg:p-10">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter leading-[0.9] mb-3 sm:mb-4">
                    {project.title}
                  </h3>

                  <p className="text-knvrtly-mid text-xs sm:text-sm md:text-base leading-relaxed max-w-lg mb-4 sm:mb-6">
                    {project.description}
                  </p>

                  {/* Tags + Action */}
                  <div className="flex items-end justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium border"
                          style={{
                            borderColor: `${project.color}25`,
                            color: project.color,
                            backgroundColor: `${project.color}08`,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <motion.div
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/10 flex items-center justify-center text-sm sm:text-base text-knvrtly-mid group-hover:border-white/25 group-hover:text-white transition-all shrink-0"
                      whileHover={{ scale: 1.15, borderColor: project.color }}
                    >
                      ↗
                    </motion.div>
                  </div>
                </div>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse at 50% 80%, ${project.color}10, transparent 60%)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
          {/* End padding */}
          <div className="shrink-0 w-4 sm:w-6" />
        </div>

        {/* Progress indicators */}
        <div className="flex justify-center items-center gap-2 mt-6 sm:mt-8">
          {projects.map((project, i) => (
            <button
              key={i}
              onClick={() => scrollToCard(i)}
              className="p-1"
              aria-label={`Go to project ${i + 1}`}
            >
              <motion.div
                className="h-1 rounded-full"
                animate={{
                  width: activeIndex === i ? 40 : 12,
                  backgroundColor: activeIndex === i ? project.color : '#333',
                }}
                transition={{ duration: 0.3 }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
