import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { AnimatedText } from '../components/AnimatedText';
import './ProjectDetailPage.css';

interface ProjectDetailPageProps {
  onBackToProjects: () => void;
  onSelectProject: (slug: string, title: string) => void;
}

export function ProjectDetailPage({
  onBackToProjects,
  onSelectProject,
}: ProjectDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : PROJECTS[0];
  const nextProject = PROJECTS[(projectIndex >= 0 ? projectIndex + 1 : 1) % PROJECTS.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  return (
    <main className="project-detail-page">
      <div className="container">
        <div className="detail-top-bar">
          <button
            type="button"
            className="detail-back-btn"
            onClick={onBackToProjects}
          >
            <ArrowLeft size={17} />
            <span>Back to Selected Works</span>
          </button>

          <span className="detail-counter">
            Project {project.number} / 0{PROJECTS.length}
          </span>
        </div>

        <header className="detail-header">
          <div className="detail-meta">
            <span className="project-num">{project.number}</span>
            <span className="project-type">{project.type}</span>
          </div>

          <AnimatedText
            as="h1"
            text={project.title}
            className="detail-title"
            immediate
          />

          <div className="detail-overview-grid">
            <motion.p
              className="detail-overview"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {project.overview}
            </motion.p>

            <motion.div
              className="detail-highlights-box"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="detail-highlights-label">Key Experience Focus</span>
              <ul className="detail-highlights-list">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </header>

        <section className="detail-gallery" aria-label={`${project.title} screenshots`}>
          {project.screenshots.map((shot, idx) => (
            <motion.figure
              key={shot.caption}
              className={`detail-shot detail-shot--${shot.format}`}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="detail-shot-frame">
                <img src={shot.src} alt={shot.alt} loading={idx === 0 ? 'eager' : 'lazy'} />
              </div>
              <figcaption className="detail-shot-caption">
                <span className="detail-shot-index">0{idx + 1}</span>
                <span>{shot.caption}</span>
              </figcaption>
            </motion.figure>
          ))}
        </section>

        <footer className="detail-footer">
          <button
            type="button"
            className="btn-secondary"
            onClick={onBackToProjects}
          >
            <ArrowLeft size={16} />
            <span>Return to Projects</span>
          </button>

          <button
            type="button"
            className="btn-primary"
            onClick={() => onSelectProject(nextProject.slug, nextProject.title)}
          >
            <span>Next Project: {nextProject.title}</span>
            <ArrowRight size={16} />
          </button>
        </footer>
      </div>
    </main>
  );
}
