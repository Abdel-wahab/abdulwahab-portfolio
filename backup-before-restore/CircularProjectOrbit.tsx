
import { useEffect, useRef } from 'react';
import { ProjectItem } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './CircularProjectOrbit.css';

interface CircularProjectOrbitProps {
  projects: ProjectItem[];
  onSelectProject: (slug: string, title: string) => void;
}

const SLOTS_COUNT = 12;
const SPEED = 90;

export function CircularProjectOrbit({
  projects,
  onSelectProject,
}: CircularProjectOrbitProps) {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const positionRef = useRef(0);
  const pausedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const slots = Array.from({ length: SLOTS_COUNT }, (_, i) => ({
    index: i,
    project: projects[i % projects.length],
  }));

  useEffect(() => {
    const updateCards = () => {
      const stage = stageRef.current;
      if (!stage) return;

      const stageWidth = stage.clientWidth;
      const cardWidth =
        window.innerWidth <= 480 ? 190 :
        window.innerWidth <= 900 ? 220 : 300;

      const gap = window.innerWidth <= 480 ? 24 : 45;
      const step = cardWidth + gap;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        const totalWidth = SLOTS_COUNT * step;
        const rawX = index * step + positionRef.current;
        const x = ((rawX % totalWidth) + totalWidth) % totalWidth;
        const finalX = x - step;

        card.style.transform =
          `translate3d(${finalX}px, -50%, 0)`;

        card.style.zIndex = '2';
        card.style.opacity = '1';
        card.style.pointerEvents = 'auto';
      });
    };

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }

      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      if (!pausedRef.current && !reducedMotion) {
        positionRef.current += dt * SPEED;

        const cardWidth =
          window.innerWidth <= 480 ? 190 :
          window.innerWidth <= 900 ? 220 : 300;

        const gap = window.innerWidth <= 480 ? 24 : 45;
        const totalWidth = SLOTS_COUNT * (cardWidth + gap);

        if (positionRef.current >= totalWidth) {
          positionRef.current -= totalWidth;
        }
      }

      updateCards();
      rafRef.current = requestAnimationFrame(tick);
    };

    updateCards();
    rafRef.current = requestAnimationFrame(tick);

    const handleResize = () => updateCards();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [reducedMotion]);

  if (!projects.length) return null;

  return (
    <div
      ref={stageRef}
      className="curved-wall-stage"
      aria-label="Featured projects showcase"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
    >
      <div className="curved-wall-scene">
        {slots.map(({ index, project }) => (
          <button
            key={`${project.slug}-${index}`}
            ref={(node) => {
              cardRefs.current[index] = node;
            }}
            type="button"
            className="curved-wall-card"
            onClick={() =>
              onSelectProject(project.slug, project.title)
            }
            data-cursor-label="View Project"
            aria-label={`Open ${project.title} project details`}
          >
            <img
              src={project.coverImage}
              alt={project.coverAlt}
              className="curved-wall-img"
              loading="eager"
            />

            <span className="curved-wall-badge">
              <span className="curved-wall-num">
                {project.number}
              </span>
              <span>{project.title}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
