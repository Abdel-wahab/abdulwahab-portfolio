
import { useEffect, useRef } from 'react';
import { ProjectItem } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './CircularProjectOrbit.css';

interface CircularProjectOrbitProps {
  projects: ProjectItem[];
  onSelectProject: (slug: string, title: string) => void;
}

const SLOTS_COUNT = 12;
const AUTO_SPEED = 11;
const DRAG_SENSITIVITY = 0.22;
const FRICTION = 5;

export function CircularProjectOrbit({
  projects,
  onSelectProject,
}: CircularProjectOrbitProps) {
  const reducedMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const angleRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  // Drag interaction
  const isDraggingRef = useRef(false);
  const velocityRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const suppressClickRef = useRef(false);

  const slots = Array.from({ length: SLOTS_COUNT }, (_, i) => ({
    index: i,
    project: projects[i % projects.length],
  }));

  useEffect(() => {
    if (projects.length === 0) return;

    const updateCards = () => {
      const stage = stageRef.current;
      if (!stage) return;

      const stageW = stage.clientWidth || window.innerWidth;
      const isMobile = stageW < 768;

      const radius = isMobile
        ? Math.min(220, Math.max(140, stageW * 0.34))
        : Math.min(760, stageW * 0.56);

      const stepDeg = 360 / SLOTS_COUNT;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;

        const deg =
          ((angleRef.current + idx * stepDeg) % 360 + 540) % 360 - 180;

        const absDeg = Math.abs(deg);

        if (absDeg > 96) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          el.style.transform =
            'translate3d(-50%, -50%, -999px)';
          return;
        }

        const rad = (deg * Math.PI) / 180;
        const x = Math.sin(rad) * radius;
        const z = -Math.cos(rad) * radius + radius * 0.35;
        const rotateY = -deg * 0.92;

        const edgeFade =
          absDeg > 74
            ? Math.max(0, 1 - (absDeg - 74) / 22)
            : 1;

        el.style.opacity = edgeFade.toFixed(3);
        el.style.pointerEvents = edgeFade > 0.15 ? 'auto' : 'none';
        el.style.zIndex = String(Math.round(100 + z));

        el.style.transform = `translate3d(
          calc(-50% + ${x.toFixed(1)}px),
          -50%,
          ${z.toFixed(1)}px
        ) rotateY(${rotateY.toFixed(2)}deg)`;
      });
    };

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }

      const dt = Math.min(
        0.05,
        (now - lastTimeRef.current) / 1000
      );

      lastTimeRef.current = now;

      // Automatic rotation continues even while dragging
      const automaticSpeed = reducedMotion ? 0 : AUTO_SPEED;

      // Combine automatic speed with user drag momentum
      angleRef.current +=
        (automaticSpeed + velocityRef.current) * dt;

      // Gradually reduce the extra speed after releasing
      if (!isDraggingRef.current) {
        velocityRef.current *= Math.exp(-FRICTION * dt);

        if (Math.abs(velocityRef.current) < 0.1) {
          velocityRef.current = 0;
        }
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

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [reducedMotion, projects.length]);

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (e.button !== 0) return;

    isDraggingRef.current = true;
    suppressClickRef.current = false;

    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isDraggingRef.current) return;

    const now = performance.now();

    const deltaX = e.clientX - lastPointerXRef.current;

    const deltaTime = Math.max(
      (now - lastPointerTimeRef.current) / 1000,
      0.001
    );

    if (Math.abs(deltaX) > 1) {
      suppressClickRef.current = true;
    }

    const deltaAngle = deltaX * DRAG_SENSITIVITY;

    // Directly move the ring with the pointer
    angleRef.current += deltaAngle;

    // Calculate extra rotation speed from drag velocity
    velocityRef.current = Math.max(
      -720,
      Math.min(720, deltaAngle / deltaTime)
    );

    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;
  };

  const handlePointerUp = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    isDraggingRef.current = false;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handlePointerCancel = () => {
    isDraggingRef.current = false;
    velocityRef.current = 0;
  };

  if (projects.length === 0) return null;

  return (
    <div
      ref={stageRef}
      className="curved-wall-stage"
      aria-label="Featured projects showcase"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onClickCapture={(e) => {
        if (suppressClickRef.current) {
          e.stopPropagation();
          e.preventDefault();
          suppressClickRef.current = false;
        }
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
              draggable={false}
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
