import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { AnimatedText } from '../components/AnimatedText';
import './ProjectsSection.css';

interface ProjectsSectionProps {
  onSelectProject: (slug: string, title: string) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="projects-header">
          <div>
            <span className="section-eyebrow">Selected Works</span>
            <AnimatedText
              as="h2"
              text="Featured Design Projects"
              accentWord="Projects"
              className="section-title"
            />
          </div>
          <p className="projects-subtitle">
            Crafted digital interfaces spanning web platforms and mobile applications —
            grounded in user research, clear visual hierarchy, and purposeful interaction.
          </p>
        </div>

        <div className="projects-showcase">
          {PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={project.slug}
                className={`project-row ${isReversed ? 'is-reversed' : ''}`}
                initial={{ opacity: 0, y: 42 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  type="button"
                  className="project-media-btn"
                  onClick={() => onSelectProject(project.slug, project.title)}
                  data-cursor-label="View Project"
                  aria-label={`View ${project.title} case study`}
                >
                  <div className="project-media-frame">
                    <img
                      src={project.coverImage}
                      alt={project.coverAlt}
                      className="project-media-img"
                      loading="lazy"
                    />
                    <div className="project-media-overlay" />
                    <span className="project-mobile-pill">
                      View Project <ArrowUpRight size={14} />
                    </span>
                  </div>
                </button>

                <div className="project-info">
                  <div className="project-index-line">
                    <span className="project-num">{project.number}</span>
                    <span className="project-type">{project.type}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>

                  <p className="project-overview">{project.overview}</p>

                  <ul className="project-highlights">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="project-link-btn"
                    onClick={() => onSelectProject(project.slug, project.title)}
                  >
                    <span>Explore {project.title}</span>
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
