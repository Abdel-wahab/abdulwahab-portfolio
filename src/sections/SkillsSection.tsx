import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolioData';
import { AnimatedText } from '../components/AnimatedText';
import './SkillsSection.css';

function FigmaIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8.5 3H12V9H8.5C6.843 9 5.5 7.657 5.5 6C5.5 4.343 6.843 3 8.5 3Z" fill="#F24E1E" />
      <path d="M12 3H15.5C17.157 3 18.5 4.343 18.5 6C18.5 7.657 17.157 9 15.5 9H12V3Z" fill="#FF7262" />
      <path d="M12 12C12 10.343 13.343 9 15 9C16.657 9 18 10.343 18 12C18 13.657 16.657 15 15 15C13.343 15 12 13.657 12 12Z" fill="#1ABCFE" />
      <path d="M5.5 12C5.5 10.343 6.843 9 8.5 9H12V15H8.5C6.843 15 5.5 13.657 5.5 12Z" fill="#A259FF" />
      <path d="M5.5 18C5.5 16.343 6.843 15 8.5 15H12V18C12 19.657 10.657 21 9 21C7.343 21 5.5 19.657 5.5 18Z" fill="#0ACF83" />
    </svg>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="skills-header">
          <span className="section-eyebrow">Capabilities</span>
          <AnimatedText
            as="h2"
            text="Skills & Tools"
            accentWord="Tools"
            className="section-title"
          />
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, groupIdx) => {
            const isTools = group.id === 'tools';
            return (
              <motion.div
                key={group.id}
                className={`skill-group ${isTools ? 'skill-group--tools' : ''}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: groupIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="skill-group-head">
                  <span className="skill-group-num">0{groupIdx + 1}</span>
                  <div>
                    <h3 className="skill-group-title">{group.title}</h3>
                    <p className="skill-group-sub">{group.subtitle}</p>
                  </div>
                </div>

                {isTools ? (
                  <div className="tools-showcase">
                    {group.items.map((tool) => {
                      const isPrimary = tool.emphasis === 'primary';
                      return (
                        <div
                          key={tool.name}
                          className={`tool-tile ${isPrimary ? 'is-primary' : 'is-secondary'}`}
                        >
                          <div className="tool-tile-top">
                            {isPrimary ? (
                              <span className="tool-icon-wrap">
                                <FigmaIcon />
                              </span>
                            ) : (
                              <span className="tool-monogram">
                                {tool.name.includes('Photoshop') ? 'Ps' : 'Ai'}
                              </span>
                            )}
                            {tool.badge && <span className="tool-badge">{tool.badge}</span>}
                          </div>
                          <span className="tool-name">{tool.name}</span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <ul className="skill-tags">
                    {group.items.map((item) => (
                      <li key={item.name} className="skill-tag">
                        <span className="skill-tag-dot" aria-hidden="true" />
                        <span>{item.name}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
