import { motion } from 'framer-motion';
import { ABOUT_CONTENT } from '../data/portfolioData';
import { AnimatedText } from '../components/AnimatedText';
import './AboutSection.css';

export function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <span className="section-eyebrow">About Me</span>

        <div className="about-grid">
          <div className="about-headline-col">
            <AnimatedText
              as="h2"
              text={ABOUT_CONTENT.headline}
              accentWord="story."
              className="about-headline"
            />

            <div className="about-pillars">
              {ABOUT_CONTENT.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.label}
                  className="about-pillar"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="about-pillar-label">{pillar.label}</span>
                  <span className="about-pillar-value">{pillar.value}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="about-story-col">
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                className={`about-paragraph ${idx === 0 ? 'is-lead' : ''}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.div
              className="about-bridge-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="about-bridge-half">
                <span className="about-bridge-tag">Creative</span>
                <p>Understanding users, identifying pain points, and crafting visual clarity.</p>
              </div>
              <div className="about-bridge-divider" aria-hidden="true">+</div>
              <div className="about-bridge-half">
                <span className="about-bridge-tag">Technical</span>
                <p>Programming &amp; networking mindset for feasible, structured digital solutions.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
