import { useEffect, useRef } from 'react';
import { ProjectItem } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './CircularProjectOrbit.css';

interface CircularProjectOrbitProps {
  projects: ProjectItem[];
  onSelectProject: (slug: string, title: string) => void;
}

const SLOTS_COUNT = 12; // 3 projects repeated 4x around a 360deg cylinder

export function CircularProjectOrbit({
  projects,
  onSelectProject,
}: CircularProjectOrbitProps) {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const angleRef = useRef(0);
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

      const stageW = stage.clientWidth || window.innerWidth;
      const isMobile = stageW < 768;
      // Concave cylinder radius & perspective tuned to viewport width
      const radius = isMobile
  ? Math.min(190, Math.max(90, stageW * 0.30))
  : Math.min(760, stageW * 0.56);
      const stepDeg = 360 / SLOTS_COUNT;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;

        // Normalize angle to [-180, 180]
        let deg = ((angleRef.current + idx * stepDeg) % 360 + 540) % 360 - 180;
        const absDeg = Math.abs(deg);

        // Only display the concave back-wall arc [-96deg, +96deg]
        if (absDeg > 96) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          el.style.transform = 'translate3d(-50%, -50%, -999px)';
          return;
        }

        const rad = (deg * Math.PI) / 180;
        const x = Math.sin(rad) * radius;
        // Concave arc: center (deg=0) is furthest back (-radius), edges come forward
        const z = -Math.cos(rad) * radius + radius * 0.35;
        const rotateY = -deg * 0.92;

        // Smooth fade at the far left/right edges
        const edgeFade = absDeg > 74 ? Math.max(0, 1 - (absDeg - 74) / 22) : 1;

        el.style.opacity = edgeFade.toFixed(3);
        el.style.pointerEvents = edgeFade > 0.15 ? 'auto' : 'none';
        el.style.zIndex = String(Math.round(100 + z));
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), -50%, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg)`;
      });
    };

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      if (!pausedRef.current && !reducedMotion) {
        // Smooth, unhurried rotation (~11 degrees/sec)
        angleRef.current = (angleRef.current + dt * 11) % 360;
      }

      updateCards();
      rafRef.current = requestAnimationFrame(tick);
    };

    updateCards();
    rafRef.current = requestAnimationFrame(tick);

    const onResize = () => updateCards();
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('resize', onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion]);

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
            onClick={() => onSelectProject(project.slug, project.title)}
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
              <span className="curved-wall-num">{project.number}</span>
              <span>{project.title}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
