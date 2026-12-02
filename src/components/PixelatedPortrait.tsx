
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'framer-motion';
import './PixelatedPortrait.css';

interface PixelatedPortraitProps {
  src: string;
  alt: string;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  g: number;
  b: number;
  alpha: number;
  size: number;
  scatterX: number;
  scatterY: number;
  phase: number;
  speed: number;
  curve: number;
  drift: number;
  rotation: number;
}

const SAMPLE_STEP = 7;
const BURGUNDY = { r: 128, g: 0, b: 32 };
const INTRO_DURATION = 1400;

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

const smoothstep = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

const easeOutCubic = (value: number) => 1 - Math.pow(1 - clamp(value), 3);

export function PixelatedPortrait({ src, alt }: PixelatedPortraitProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const [particleHost, setParticleHost] = useState<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setParticleHost(document.getElementById('hero'));
  }, []);

  useEffect(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const hero = document.getElementById('hero');

    if (!image || !canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrame = 0;
    let startTime = 0;
    let disposed = false;
    let particles = particlesRef.current;

    const prepareParticles = () => {
      if (!image.complete || !image.naturalWidth) return;

      const sampleCanvas = document.createElement('canvas');
      const sampleCtx = sampleCanvas.getContext('2d');
      if (!sampleCtx) return;

      const sampleWidth = 460;
      const sampleHeight = Math.round(
        sampleWidth * (image.naturalHeight / image.naturalWidth)
      );

      sampleCanvas.width = sampleWidth;
      sampleCanvas.height = sampleHeight;

      sampleCtx.drawImage(image, 0, 0, sampleWidth, sampleHeight);

      const pixels = sampleCtx.getImageData(
        0,
        0,
        sampleWidth,
        sampleHeight
      ).data;

      const nextParticles: Particle[] = [];

      for (let y = 0; y < sampleHeight; y += SAMPLE_STEP) {
        for (let x = 0; x < sampleWidth; x += SAMPLE_STEP) {
          const index = (y * sampleWidth + x) * 4;
          const alpha = pixels[index + 3] / 255;

          if (alpha < 0.12) continue;

          nextParticles.push({
            x,
            y,
            r: pixels[index],
            g: pixels[index + 1],
            b: pixels[index + 2],
            alpha,
            size: 1.5 + Math.random() * 1.5,
            scatterX: Math.random(),
            scatterY: Math.random(),
            phase: Math.random(),
            speed: 0.75 + Math.random() * 0.5,
            curve: (Math.random() - 0.5) * 100,
            drift: 8 + Math.random() * 24,
            rotation: Math.random() * Math.PI * 2,
          });
        }
      }

      particles = nextParticles;
      particlesRef.current = nextParticles;
    };

    const resizeCanvas = () => {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      if (disposed) return;

      const heroRect = hero.getBoundingClientRect();
      const imageRect = image.getBoundingClientRect();

      const width = hero.clientWidth;
      const height = hero.clientHeight;

      ctx.clearRect(0, 0, width, height);

      if (!startTime) startTime = time;

      const introProgress = smoothstep(
        (time - startTime) / INTRO_DURATION
      );

      const scrollProgress = clamp(
        (window.innerHeight - heroRect.bottom) /
          Math.max(heroRect.height * 0.72, 1)
      );

      const progress = introProgress * (1 - scrollProgress);

      image.style.opacity = String(progress);
		if (progress >= 0.999 && scrollProgress <= 0.001) {
  ctx.clearRect(0, 0, width, height);
  canvas.style.opacity = '0';
  animationFrame = requestAnimationFrame(draw);
  return;
}

canvas.style.opacity = '1';

      const imageAspect = image.naturalWidth / image.naturalHeight;
      const boxAspect = imageRect.width / imageRect.height;

      let renderedWidth = imageRect.width;
      let renderedHeight = imageRect.height;
      let offsetX = 0;
      let offsetY = 0;

      if (imageAspect > boxAspect) {
        renderedHeight = renderedWidth / imageAspect;
        offsetY = (imageRect.height - renderedHeight) / 2;
      } else {
        renderedWidth = renderedHeight * imageAspect;
        offsetX = (imageRect.width - renderedWidth) / 2;
      }

      const targetLeft = imageRect.left - heroRect.left + offsetX;
      const targetTop = imageRect.top - heroRect.top + offsetY;

      for (const particle of particles) {
	     const delay = particle.phase * 0.08;
        const localProgress = clamp(
          (progress - delay) / (1 - delay)
        );

        const eased = easeOutCubic(localProgress);
        const remaining = 1 - eased;

        const targetX =
          targetLeft + (particle.x / 460) * renderedWidth;

        const targetY =
          targetTop +
          (particle.y /
            (460 * (image.naturalHeight / image.naturalWidth))) *
            renderedHeight;

        const timeSeconds = time * 0.001 * particle.speed;

        const scatterX = particle.scatterX * width;
        const scatterY = particle.scatterY * height;

        const driftX =
          Math.sin(timeSeconds + particle.rotation) *
          particle.drift *
          remaining;

        const driftY =
          Math.cos(timeSeconds * 0.8 + particle.rotation) *
          particle.drift *
          remaining;

        const curveOffset =
          Math.sin(eased * Math.PI) * particle.curve * remaining;

        const x =
          scatterX +
          (targetX - scatterX) * eased +
          driftX;

        const y =
          scatterY +
          (targetY - scatterY) * eased +
          curveOffset +
          driftY;

        const red =
          BURGUNDY.r + (particle.r - BURGUNDY.r) * eased;
        const green =
          BURGUNDY.g + (particle.g - BURGUNDY.g) * eased;
        const blue =
          BURGUNDY.b + (particle.b - BURGUNDY.b) * eased;

        const size = particle.size * (0.7 + eased * 0.3);

        const alpha =
          particle.alpha *
          (0.35 + eased * 0.65) *
          (1 - eased * 0.92);

        ctx.beginPath();
        ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (prefersReducedMotion) {
        image.style.opacity = '1';
        return;
      }

      prepareParticles();
      resizeCanvas();

      animationFrame = requestAnimationFrame(draw);
    };

    if (image.complete && image.naturalWidth) {
      start();
    } else {
      image.addEventListener('load', start, { once: true });
    }

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(hero);

    window.addEventListener('resize', resizeCanvas);

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrame);
      image.removeEventListener('load', start);
      window.removeEventListener('resize', resizeCanvas);
      resizeObserver.disconnect();
    };
}, [src, prefersReducedMotion, particleHost]);

  return (
    <>
      <div className="portrait-stage">
        <div className="portrait-aura" aria-hidden="true" />

        <img
          ref={imageRef}
          className="portrait-source-image"
          src={src}
          alt={alt}
          draggable={false}
        />
      </div>

      {particleHost &&
        !prefersReducedMotion &&
        createPortal(
          <canvas
            ref={canvasRef}
            className="portrait-particles-canvas"
            aria-hidden="true"
          />,
          particleHost
        )}
    </>
  );
}
