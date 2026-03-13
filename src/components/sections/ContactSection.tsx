import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';

export default function ContactSection() {
  const setCursorVariant = useStore((s) => s.setCursorVariant);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errs.email = 'Valid email is required';
    if (!formData.message.trim()) errs.message = 'Tell us about your project';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', company: '', budget: '', message: '' });
  };

  const inputClass =
    'w-full bg-transparent border-b border-white/10 py-3 sm:py-4 text-knvrtly-white text-sm sm:text-base placeholder:text-knvrtly-mid/40 focus:border-knvrtly-accent focus:outline-none transition-colors duration-300';

  return (
    <section id="contact" className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left column - Info + Image */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-knvrtly-accent text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-3 sm:mb-4">
              Start Building
            </p>
            <h2
              className="section-title font-black mb-5 sm:mb-8"
              onMouseEnter={() => setCursorVariant('text')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              Let's create
              <br />
              <span className="text-gradient">something epic.</span>
            </h2>
            <p className="text-knvrtly-mid text-sm sm:text-lg leading-relaxed max-w-md mb-8 sm:mb-10">
              Whether you're launching a startup, scaling an enterprise, or reimagining your brand
              — we're the team that makes it happen.
            </p>

            {/* Contact image */}
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[180px] sm:h-[220px] mb-8 sm:mb-10">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
                alt="Team collaboration meeting"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-knvrtly-black/80 via-knvrtly-black/40 to-transparent" />
              <div className="absolute inset-0 bg-knvrtly-accent/5 mix-blend-overlay" />
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                <p className="text-knvrtly-white text-sm sm:text-base font-bold">Ready to scale?</p>
                <p className="text-knvrtly-accent text-xs sm:text-sm">Average response: &lt;4 hours</p>
              </div>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-knvrtly-accent/10 border border-knvrtly-accent/20 flex items-center justify-center text-knvrtly-accent text-sm sm:text-base shrink-0">
                  ✉
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs text-knvrtly-mid uppercase tracking-wider">
                    Email
                  </p>
                  <p className="text-knvrtly-white text-sm sm:text-base font-medium">
                    hello@knvrtly.com
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-knvrtly-violet/10 border border-knvrtly-violet/20 flex items-center justify-center text-knvrtly-violet text-sm sm:text-base shrink-0">
                  ◎
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs text-knvrtly-mid uppercase tracking-wider">
                    Location
                  </p>
                  <p className="text-knvrtly-white text-sm sm:text-base font-medium">
                    Global · Remote-First
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column - Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-full min-h-[300px] flex items-center justify-center"
                >
                  <div className="text-center">
                    <motion.div
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-knvrtly-accent/10 border border-knvrtly-accent/30 flex items-center justify-center text-knvrtly-accent text-2xl sm:text-3xl mx-auto mb-5"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                    >
                      ✓
                    </motion.div>
                    <h3 className="text-2xl sm:text-3xl font-black mb-2 text-knvrtly-accent">
                      Message Sent
                    </h3>
                    <p className="text-knvrtly-mid text-sm sm:text-base">
                      We'll get back to you within 24 hours.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-1"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name *"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={inputClass}
                      onFocus={() => setCursorVariant('hidden')}
                      onBlur={() => setCursorVariant('default')}
                    />
                    {errors.name && (
                      <p className="text-knvrtly-rose text-[11px] mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address *"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={inputClass}
                      onFocus={() => setCursorVariant('hidden')}
                      onBlur={() => setCursorVariant('default')}
                    />
                    {errors.email && (
                      <p className="text-knvrtly-rose text-[11px] mt-1">{errors.email}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                    <input
                      type="text"
                      placeholder="Company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className={inputClass}
                      onFocus={() => setCursorVariant('hidden')}
                      onBlur={() => setCursorVariant('default')}
                    />
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className={`${inputClass} appearance-none`}
                      onFocus={() => setCursorVariant('hidden')}
                      onBlur={() => setCursorVariant('default')}
                    >
                      <option value="" className="bg-knvrtly-black">
                        Budget Range
                      </option>
                      <option value="5k-15k" className="bg-knvrtly-black">
                        $5K – $15K
                      </option>
                      <option value="15k-50k" className="bg-knvrtly-black">
                        $15K – $50K
                      </option>
                      <option value="50k-100k" className="bg-knvrtly-black">
                        $50K – $100K
                      </option>
                      <option value="100k+" className="bg-knvrtly-black">
                        $100K+
                      </option>
                    </select>
                  </div>
                  <div>
                    <textarea
                      placeholder="Tell us about your project *"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`${inputClass} resize-none`}
                      onFocus={() => setCursorVariant('hidden')}
                      onBlur={() => setCursorVariant('default')}
                    />
                    {errors.message && (
                      <p className="text-knvrtly-rose text-[11px] mt-1">{errors.message}</p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    className="w-full mt-6 sm:mt-8 py-4 sm:py-5 rounded-xl sm:rounded-2xl bg-knvrtly-accent text-knvrtly-black font-black text-base sm:text-lg tracking-tight hover:bg-knvrtly-accent/90 active:bg-knvrtly-accent/80 transition-colors relative overflow-hidden group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onMouseEnter={() => setCursorVariant('hidden')}
                    onMouseLeave={() => setCursorVariant('default')}
                  >
                    <span className="relative z-10">Send Message →</span>
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.6 }}
                    />
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
