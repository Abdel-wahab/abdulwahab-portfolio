import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { AnimatedText } from '../components/AnimatedText';
import './ServicesSection.css';

export function ServicesSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="services-layout">
          <div className="services-sticky-col">
            <span className="section-eyebrow">What I Do</span>
            <AnimatedText
              as="h2"
              text="Design Services & Capabilities"
              accentWord="Services"
              className="section-title"
            />
            <p className="services-lead">
              From early user discovery to high-fidelity interfaces and product redesigns,
              each service is structured around clarity, usability, and visual craft.
            </p>
          </div>

          <div className="services-list" role="list">
            {SERVICES.map((service, index) => {
              const isOpen = openIndex === index;
              return (
                <motion.div
                  key={service.number}
                  className={`service-row ${isOpen ? 'is-open' : ''}`}
                  role="listitem"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    type="button"
                    className="service-trigger"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <div className="service-trigger-left">
                      <span className="service-num">{service.number}</span>
                      <h3 className="service-name">{service.title}</h3>
                    </div>

                    <span className="service-toggle-icon" aria-hidden="true">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="service-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <ul className="service-items">
                          {service.items.map((item) => (
                            <li key={item} className="service-item">
                              <span className="service-item-bullet" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
