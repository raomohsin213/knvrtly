import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';

const faqData = [
  {
    category: 'General Questions',
    items: [
      { q: "How will you help me achieve my business goals?", a: "We'll work closely with you to understand your goals and develop a customized digital marketing strategy to achieve them." },
      { q: "What's your approach to digital marketing?", a: "Our approach is data-driven, and we use a combination of creative and technical skills to deliver effective digital marketing campaigns." },
      { q: "How will we communicate and collaborate?", a: "We'll schedule regular meetings and updates to ensure you're informed about the progress of our work. We also use project management tools to facilitate collaboration." },
      { q: "What's your experience with businesses like mine?", a: "We have experience working with businesses across various industries, and we'll leverage that expertise to deliver effective solutions for your business." },
      { q: "Can you share some success stories or case studies?", a: "Yes, we'd be happy to share case studies and success stories from our previous clients." }
    ]
  },
  {
    category: 'Pricing and Packages',
    items: [
      { q: "How much do your services cost?", a: "Our pricing varies depending on the scope and complexity of the project. We'll provide a customized quote after discussing your requirements." },
      { q: "What's included in each package or service?", a: "We'll outline the specific services and deliverables included in each package or service in our proposal." },
      { q: "Can you customize a package to fit my budget and needs?", a: "Yes, we can tailor our services to fit your budget and requirements." },
      { q: "Are there any additional fees or expenses?", a: "We'll outline any additional fees or expenses in our proposal, so you have a clear understanding of the costs involved." },
      { q: "What's the minimum commitment or contract term?", a: "Our contract terms vary depending on the scope of the project. We'll discuss the contract terms with you in our proposal." }
    ]
  },
  {
    category: 'SEO & SEM',
    items: [
      { q: "How will you improve my website's search engine rankings?", a: "We'll conduct keyword research, optimize your website's content and structure, and build high-quality backlinks to improve your search engine rankings." },
      { q: "What keywords will you target for my business?", a: "We'll conduct keyword research to identify the most relevant and high-traffic keywords for your business." },
      { q: "How long does it take to see SEO results?", a: "SEO results can take anywhere from a few weeks to several months to materialize, depending on the competitiveness of your industry and the quality of your website." },
      { q: "Can you help me with Google Ads or other search engine advertising?", a: "Yes, we can help you with Google Ads and other search engine advertising platforms." },
      { q: "How will you measure the success of SEO and SEM efforts?", a: "We'll track your website's search engine rankings, traffic, and conversions to measure the success of our SEO and SEM efforts." }
    ]
  },
  {
    category: 'Social Media & Content',
    items: [
      { q: "How will you help me grow my social media presence?", a: "We'll develop a social media strategy that includes content creation, engagement, and advertising to help you grow your social media presence." },
      { q: "What types of content will you create for my business?", a: "We'll create high-quality, engaging content that resonates with your target audience, including blog posts, social media posts, videos, and more." },
      { q: "How will you distribute and promote my content?", a: "We'll distribute and promote your content through social media channels, email marketing, and other channels to ensure it reaches your target audience." },
      { q: "Can you help me with email marketing and newsletters?", a: "Yes, we can help you with email marketing and newsletters." },
      { q: "How will you measure the success of social media and content marketing efforts?", a: "We'll track engagement metrics, such as likes, shares, and comments, as well as conversions and lead generation to measure the success of our social media and content marketing efforts." }
    ]
  },
  {
    category: 'Reporting & Analytics',
    items: [
      { q: "How will you track and measure the success of our campaigns?", a: "We'll use analytics tools, such as Google Analytics, to track website traffic, conversions, and other key metrics." },
      { q: "What metrics will you use to evaluate performance?", a: "We'll use metrics such as website traffic, engagement, conversions, and lead generation to evaluate the performance of our campaigns." },
      { q: "How often will I receive reporting and analysis?", a: "We'll provide regular reporting and analysis, usually on a monthly or quarterly basis." },
      { q: "Can you provide me with access to analytics tools and data?", a: "Yes, we can provide you with access to analytics tools and data." },
      { q: "How will you use data to inform future marketing decisions?", a: "We'll use data to identify trends, opportunities, and challenges, and to inform future marketing decisions." }
    ]
  },
  {
    category: 'Timing & Deadlines',
    items: [
      { q: "How long will it take to see results from our campaigns?", a: "The time it takes to see results from our campaigns varies depending on the scope and complexity of the project. However, we'll provide you with a detailed project schedule and timeline, so you know what to expect." },
      { q: "What's the typical timeline for completing projects and tasks?", a: "Our project timelines vary depending on the scope and complexity of the project. However, we'll provide you with a detailed project schedule and timeline, so you know what to expect." },
      { q: "Are there any deadlines or milestones I should be aware of?", a: "Yes, we'll work with you to establish clear deadlines and milestones for each project. We'll also provide you with regular updates and progress reports, so you're always informed." },
      { q: "How will you handle urgent or time-sensitive requests?", a: "We understand that urgent or time-sensitive requests can arise. We'll work with you to prioritize these requests and provide a timely solution." },
      { q: "Can you provide me with a detailed project schedule and timeline?", a: "Yes, we'll provide you with a detailed project schedule and timeline, outlining all the tasks, deadlines, and milestones." }
    ]
  },
  {
    category: 'Support & Maintenance',
    items: [
      { q: "What kind of support and maintenance do you offer?", a: "We offer ongoing support and maintenance services to ensure your digital presence continues to thrive. This includes website updates, content creation, social media management, and more." },
      { q: "How will you help me troubleshoot issues or problems?", a: "We'll provide you with a dedicated point of contact, who'll be available to help you troubleshoot any issues or problems that arise." },
      { q: "Can you provide me with training or resources to help me manage my digital presence?", a: "Yes, we'll provide you with training and resources to help you manage your digital presence. This includes website management, social media management, and more." },
      { q: "How will you keep my website and digital presence up-to-date and secure?", a: "We'll provide you with regular website updates, security checks, and backups to ensure your website and digital presence remain up-to-date and secure." },
      { q: "Are there any additional fees for support and maintenance services?", a: "Our support and maintenance services are included in our monthly retainer fees. However, any additional services or requests may incur additional fees, which we'll discuss with you in advance." }
    ]
  }
];

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const setCursorVariant = useStore((s) => s.setCursorVariant);

  return (
    <section id="faq" className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-12 sm:mb-16 lg:mb-20 text-center lg:text-left"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-knvrtly-accent text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-3 sm:mb-4">
            Knowledge Base
          </p>
          <h2
            className="section-title font-black"
            onMouseEnter={() => setCursorVariant('text')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            Frequently Asked <span className="text-gradient">Questions.</span>
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
          {/* Category Sidebar */}
          <div className="w-full lg:w-1/3 shrink-0 sticky top-32 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide">
            {faqData.map((cat, idx) => (
              <button
                key={cat.category}
                onClick={() => {
                  setActiveCategory(idx);
                  setOpenIndex(0); // Reset accordion when switching categories
                }}
                onMouseEnter={() => setCursorVariant('link')}
                onMouseLeave={() => setCursorVariant('default')}
                className={`relative px-5 py-4 text-left rounded-xl transition-all duration-300 whitespace-nowrap lg:whitespace-normal ${
                  activeCategory === idx
                    ? 'bg-knvrtly-accent/10 border-knvrtly-accent/30 text-knvrtly-white'
                    : 'bg-transparent border-transparent text-knvrtly-mid hover:text-knvrtly-light hover:bg-white/[0.02]'
                } border`}
              >
                {activeCategory === idx && (
                  <motion.div
                    layoutId="activeCategory"
                    className="absolute inset-0 bg-gradient-to-r from-knvrtly-accent/5 to-transparent rounded-xl pointer-events-none"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className={`relative z-10 font-medium ${activeCategory === idx ? 'text-knvrtly-accent' : ''}`}>
                  {cat.category}
                </span>
              </button>
            ))}
          </div>

          {/* Accordion List */}
          <div className="w-full lg:w-2/3 space-y-3 sm:space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-3 sm:space-y-4"
              >
                {faqData[activeCategory].items.map((item, idx) => {
                  const isOpen = openIndex === idx;

                  return (
                    <motion.div
                      key={idx}
                      className={`glass rounded-2xl overflow-hidden transition-colors duration-300 ${
                        isOpen ? 'border-knvrtly-accent/30 bg-knvrtly-charcoal/60' : 'hover:bg-knvrtly-charcoal/30'
                      }`}
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        onMouseEnter={() => setCursorVariant('link')}
                        onMouseLeave={() => setCursorVariant('default')}
                        className="w-full px-6 py-5 sm:py-6 flex items-center justify-between text-left gap-4"
                      >
                        <span className={`text-sm sm:text-base font-bold tracking-tight transition-colors ${
                          isOpen ? 'text-knvrtly-white' : 'text-knvrtly-light'
                        }`}>
                          {item.q}
                        </span>
                        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 border ${
                          isOpen 
                            ? 'bg-knvrtly-accent/20 border-knvrtly-accent text-knvrtly-accent rotate-45' 
                            : 'border-white/10 text-knvrtly-mid'
                        }`}>
                          <span className="text-xl font-light leading-none mb-0.5">+</span>
                        </div>
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                          >
                            <div className="px-6 pb-6 text-sm sm:text-base text-knvrtly-mid leading-relaxed">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}