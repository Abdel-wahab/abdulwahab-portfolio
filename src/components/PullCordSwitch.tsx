import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './PullCordSwitch.css';

interface PullCordSwitchProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function PullCordSwitch({ theme, onToggleTheme }: PullCordSwitchProps) {
  const reducedMotion = useReducedMotion();
  const pathRef = useRef<SVGPathElement>(null);
  const knobRef = useRef<SVGGElement>(null);
  const hitAreaRef = useRef<SVGCircleElement>(null);

  // Spring physics state for rope end (dx, dy from rest position)
  const phys = useRef({
    dx: 0,
    dy: 0,
    vx: 0,
    vy: 0,
    dragging: false,
    startClientX: 0,
    startClientY: 0,
    hasDragged: false,
  });

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const restLength = 128;
  const anchorX = 40;

  useEffect(() => {
    const step = (now: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = now;
      const dt = Math.min(0.032, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      const p = phys.current;

      if (!p.dragging) {
        // Gentle ambient breeze sway when idle
        const ambientX = reducedMotion ? 0 : Math.sin(now * 0.0018) * 3.8;
        const stiffness = 210;
        const damping = 9.5;

        const ax = stiffness * (ambientX - p.dx) - damping * p.vx;
        const ay = stiffness * (0 - p.dy) - damping * p.vy;

        p.vx += ax * dt;
        p.vy += ay * dt;
        p.dx += p.vx * dt;
        p.dy += p.vy * dt;
      }

      const endX = anchorX + p.dx;
      const endY = restLength + p.dy;

      // Quadratic Bezier control point lags slightly for realistic rope curvature
      const ctrlX = anchorX + p.dx * 0.42;
      const ctrlY = endY * 0.55;

      if (pathRef.current) {
        pathRef.current.setAttribute(
          'd',
          `M ${anchorX} 0 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`
        );
      }

      if (knobRef.current) {
        const tiltDeg = Math.max(-22, Math.min(22, -p.dx * 0.65));
        knobRef.current.setAttribute(
          'transform',
          `translate(${endX.toFixed(1)}, ${endY.toFixed(1)}) rotate(${tiltDeg.toFixed(1)})`
        );
      }

      if (hitAreaRef.current) {
        hitAreaRef.current.setAttribute('cx', endX.toFixed(1));
        hitAreaRef.current.setAttribute('cy', (endY + 12).toFixed(1));
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion]);

  const triggerPull = () => {
    phys.current.vy = 290;
    phys.current.vx += (Math.random() > 0.5 ? 1 : -1) * 55;
    onToggleTheme();
  };

  const handlePointerDown = (e: React.PointerEvent<SVGCircleElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    phys.current.dragging = true;
    phys.current.hasDragged = false;
    phys.current.startClientX = e.clientX;
    phys.current.startClientY = e.clientY;
    phys.current.vx = 0;
    phys.current.vy = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<SVGCircleElement>) => {
    if (!phys.current.dragging) return;
    const rawDx = e.clientX - phys.current.startClientX;
    const rawDy = e.clientY - phys.current.startClientY;

    if (Math.hypot(rawDx, rawDy) > 5) {
      phys.current.hasDragged = true;
    }

    phys.current.dx = Math.max(-28, Math.min(28, rawDx * 0.65));
    phys.current.dy = Math.max(-8, Math.min(54, rawDy * 0.85));
  };

  const handlePointerUp = (e: React.PointerEvent<SVGCircleElement>) => {
    if (!phys.current.dragging) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    const pulledEnough = phys.current.dy > 16 || !phys.current.hasDragged;
    phys.current.dragging = false;

    if (pulledEnough) {
      triggerPull();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerPull();
    }
  };

  return (
    <div className="pull-cord-wrap">
      <svg
        className="pull-cord-svg"
        width="80"
        height="210"
        viewBox="0 0 80 210"
        fill="none"
        aria-hidden="true"
      >
        {/* Top ceiling grommet */}
        <circle cx={anchorX} cy="3" r="4" className="pull-cord-mount" />

        {/* Flexible hanging cord */}
        <path
          ref={pathRef}
          d={`M ${anchorX} 0 Q ${anchorX} ${restLength * 0.55} ${anchorX} ${restLength}`}
          className="pull-cord-line"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Pull handle / acorn weight */}
        <g ref={knobRef} transform={`translate(${anchorX}, ${restLength})`}>
          <rect x="-2.5" y="0" width="5" height="6" rx="2" className="pull-cord-collar" />
          <path
            d="M-6 6 C-6 6, -8 18, 0 24 C8 18, 6 6, 6 6 Z"
            className="pull-cord-bulb"
          />
          <circle cx="0" cy="14" r="2.2" className="pull-cord-gem" />
        </g>

        {/* Generous invisible pointer hit target */}
        <circle
          ref={hitAreaRef}
          cx={anchorX}
          cy={restLength + 12}
          r="26"
          fill="transparent"
          className="pull-cord-hit"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        />
      </svg>

      {/* Accessible keyboard button + hover hint */}
      <button
        type="button"
        className="pull-cord-a11y-btn"
        onClick={triggerPull}
        onKeyDown={handleKeyDown}
        aria-label={
          theme === 'light'
            ? 'Pull cord to switch to dark mode'
            : 'Pull cord to switch to light mode'
        }
        title={theme === 'light' ? 'Pull for Dark Mode' : 'Pull for Light Mode'}
      >
        <span className="pull-cord-tooltip">
          {theme === 'light' ? 'Pull for Dark' : 'Pull for Light'}
        </span>
      </button>
    </div>
  );
}
