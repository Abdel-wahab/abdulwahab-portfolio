import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA, EXPERIENCE_DATA } from '../data/portfolioData';
import { AnimatedText } from '../components/AnimatedText';
import './ExperienceSection.css';

export function ExperienceSection() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="exp-header">
          <span className="section-eyebrow">Background</span>
          <AnimatedText
            as="h2"
            text="Experience & Education"
            accentWord="Education"
            className="section-title"
          />
        </div>

        <div className="timeline">
          {/* Training Experience */}
          <motion.article
            className="timeline-item"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="timeline-marker" aria-hidden="true">
              <span className="timeline-icon">
                <Award size={18} />
              </span>
              <span className="timeline-line" />
            </div>

            <div className="timeline-card">
              <div className="timeline-top">
                <span className="timeline-kind">Training Experience</span>
                <span className="timeline-period">{EXPERIENCE_DATA.period}</span>
              </div>

              <h3 className="timeline-title">
                {EXPERIENCE_DATA.role} —{' '}
                <span className="timeline-org">{EXPERIENCE_DATA.organization}</span>
              </h3>

              <p className="timeline-note">{EXPERIENCE_DATA.note}</p>

              <ul className="timeline-list">
                {EXPERIENCE_DATA.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </motion.article>

          {/* Education */}
          <motion.article
            className="timeline-item"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="timeline-marker" aria-hidden="true">
              <span className="timeline-icon">
                <GraduationCap size={18} />
              </span>
            </div>

            <div className="timeline-card">
              <div className="timeline-top">
                <span className="timeline-kind">Education</span>
                <span className="timeline-period">{EDUCATION_DATA.period}</span>
              </div>

              <h3 className="timeline-title">{EDUCATION_DATA.degree}</h3>

              <p className="timeline-institution">{EDUCATION_DATA.institution}</p>
              <p className="timeline-faculty">{EDUCATION_DATA.faculty}</p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
