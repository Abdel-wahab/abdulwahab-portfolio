import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './PixelatedPortrait.css';

interface PixelatedPortraitProps {
  src: string;
  bwSrc: string;
  alt: string;
}

export function PixelatedPortrait({ src, bwSrc, alt }: PixelatedPortraitProps) {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  // Offscreen canvases for 1:1 pixel-aligned B&W base and full-color reveal
  const colorCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const bwCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const revealMaskCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Smooth animation state
  const pointerTarget = useRef({ x: 0, y: 0, active: false });
  const pointerCurrent = useRef({ x: 0, y: 0, radius: 0 });
  const touchReleaseTimeout = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadImage = (url: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = url;
      });

    Promise.all([loadImage(src), loadImage(bwSrc)])
      .then(([colorImg, bwImg]) => {
        if (cancelled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const aspect = colorImg.naturalHeight / colorImg.naturalWidth;
        const logicalW = 460;
        const logicalH = Math.round(logicalW * aspect);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = logicalW * dpr;
        canvas.height = logicalH * dpr;

        // 1. Full-color crisp offscreen canvas
        const colorCanvas = document.createElement('canvas');
        colorCanvas.width = canvas.width;
        colorCanvas.height = canvas.height;
        const colorCtx = colorCanvas.getContext('2d');
        if (colorCtx) {
          colorCtx.drawImage(colorImg, 0, 0, colorCanvas.width, colorCanvas.height);
        }
        colorCanvasRef.current = colorCanvas;

        // 2. Crisp Black & White offscreen canvas (exact same dimensions)
        const bwCanvas = document.createElement('canvas');
        bwCanvas.width = canvas.width;
        bwCanvas.height = canvas.height;
        const bwCtx = bwCanvas.getContext('2d');
        if (bwCtx) {
          bwCtx.drawImage(bwImg, 0, 0, bwCanvas.width, bwCanvas.height);
        }
        bwCanvasRef.current = bwCanvas;

        // 3. Scratch canvas for feathered circular reveal
        const revealCanvas = document.createElement('canvas');
        revealCanvas.width = canvas.width;
        revealCanvas.height = canvas.height;
        revealMaskCanvasRef.current = revealCanvas;

        pointerCurrent.current = {
          x: canvas.width * 0.5,
          y: canvas.height * 0.36,
          radius: 0,
        };
        pointerTarget.current = {
          x: canvas.width * 0.5,
          y: canvas.height * 0.36,
          active: false,
        };

        setIsLoaded(true);
      })
      .catch(() => {
        // Ignore load errors on unmount
      });

    return () => {
      cancelled = true;
    };
  }, [src, bwSrc]);

  useEffect(() => {
    if (!isLoaded) return;

    const renderFrame = () => {
      const canvas = canvasRef.current;
      const colorCanvas = colorCanvasRef.current;
      const bwCanvas = bwCanvasRef.current;
      const revealCanvas = revealMaskCanvasRef.current;

      if (!canvas || !colorCanvas || !bwCanvas || !revealCanvas) return;

      const ctx = canvas.getContext('2d');
      const revealCtx = revealCanvas.getContext('2d');
      if (!ctx || !revealCtx) return;

      const dpr = canvas.width / 460;
      const maxRadius = 115 * dpr;
      const targetRadius = pointerTarget.current.active ? maxRadius : 0;

      const lerpPos = reducedMotion ? 1 : 0.22;
      const lerpRad = reducedMotion ? 1 : pointerTarget.current.active ? 0.16 : 0.11;

      pointerCurrent.current.x += (pointerTarget.current.x - pointerCurrent.current.x) * lerpPos;
      pointerCurrent.current.y += (pointerTarget.current.y - pointerCurrent.current.y) * lerpPos;
      pointerCurrent.current.radius += (targetRadius - pointerCurrent.current.radius) * lerpRad;

      // Draw crisp B&W base
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bwCanvas, 0, 0);

      // Draw feathered full-color reveal around cursor/touch
      const r = pointerCurrent.current.radius;
      if (r > 1.5) {
        const cx = pointerCurrent.current.x;
        const cy = pointerCurrent.current.y;

        revealCtx.clearRect(0, 0, revealCanvas.width, revealCanvas.height);
        revealCtx.globalCompositeOperation = 'source-over';
        revealCtx.drawImage(colorCanvas, 0, 0);

        revealCtx.globalCompositeOperation = 'destination-in';
        const grad = revealCtx.createRadialGradient(cx, cy, r * 0.22, cx, cy, r);
        grad.addColorStop(0, 'rgba(0, 0, 0, 1)');
        grad.addColorStop(0.62, 'rgba(0, 0, 0, 0.92)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        revealCtx.fillStyle = grad;
        revealCtx.fillRect(0, 0, revealCanvas.width, revealCanvas.height);

        ctx.drawImage(revealCanvas, 0, 0);
      }

      rafRef.current = requestAnimationFrame(renderFrame);
    };

    rafRef.current = requestAnimationFrame(renderFrame);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isLoaded, reducedMotion]);

  const updatePointerFromClient = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    pointerTarget.current.x = (clientX - rect.left) * scaleX;
    pointerTarget.current.y = (clientY - rect.top) * scaleY;
    pointerTarget.current.active = true;
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'mouse') {
      setIsInteracting(true);
      updatePointerFromClient(e.clientX, e.clientY);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'mouse' || e.buttons > 0) {
      setIsInteracting(true);
      updatePointerFromClient(e.clientX, e.clientY);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'mouse') {
      setIsInteracting(false);
      pointerTarget.current.active = false;
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (touchReleaseTimeout.current) {
      window.clearTimeout(touchReleaseTimeout.current);
    }
    const touch = e.touches[0];
    if (touch) {
      setIsInteracting(true);
      updatePointerFromClient(touch.clientX, touch.clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const touch = e.touches[0];
    if (touch) {
      updatePointerFromClient(touch.clientX, touch.clientY);
    }
  };

  const handleTouchEnd = () => {
    touchReleaseTimeout.current = window.setTimeout(() => {
      setIsInteracting(false);
      pointerTarget.current.active = false;
    }, 650);
  };

  return (
    <div ref={containerRef} className="portrait-stage">
      <div className="portrait-aura" aria-hidden="true" />

      <canvas
        ref={canvasRef}
        className={`portrait-canvas ${isLoaded ? 'is-loaded' : ''}`}
        role="img"
        aria-label={alt}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      />

      <div className={`portrait-hint ${isInteracting ? 'is-hidden' : ''}`} aria-hidden="true">
        <span className="portrait-hint-dot" />
        <span className="portrait-hint-desktop">Hover to reveal color</span>
        <span className="portrait-hint-mobile">Tap &amp; drag for color</span>
      </div>
    </div>
  );
}
