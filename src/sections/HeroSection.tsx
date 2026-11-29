import { motion } from 'framer-motion';
import { DESIGNER_INFO, PROJECTS } from '../data/portfolioData';
import { PixelatedPortrait } from '../components/PixelatedPortrait';
import { CircularProjectOrbit } from '../components/CircularProjectOrbit';
import './HeroSection.css';

interface HeroSectionProps {
  onSelectProject: (slug: string, title: string) => void;
}

export function HeroSection({ onSelectProject }: HeroSectionProps) {
  return (
    <section id="hero" className="hero-section">
      {/* Decorative soft radial rings in background */}
      <div className="hero-bg-ring hero-bg-ring--1" aria-hidden="true" />
      <div className="hero-bg-ring hero-bg-ring--2" aria-hidden="true" />

      {/* Continuous looping project strip behind portrait */}
      <CircularProjectOrbit projects={PROJECTS} onSelectProject={onSelectProject} />

      <div className="container hero-stage">
        {/* Introductory Typography on Left */}
        <motion.div
          className="hero-intro-block"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="hero-greeting">
            HI I&apos;m <span className="hero-accent">ABDUL-WAHAB</span>
          </h1>
          <p className="hero-working">
            Working as <span className="hero-accent">UI/UX-designer</span>
          </p>
        </motion.div>

        {/* Centered Interactive Pixelated Portrait in Front of Ribbon */}
        <motion.div
          className="hero-portrait-center"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <PixelatedPortrait
            src={DESIGNER_INFO.portrait}
            bwSrc={DESIGNER_INFO.portraitBw}
            alt="Interactive portrait of Abdul-wahab Ashour"
          />
        </motion.div>
      </div>
    </section>
  );
}
