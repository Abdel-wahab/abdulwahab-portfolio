import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  Layers,
  Sparkles,
  User,
  Cpu,
  GraduationCap,
  Mail,
} from 'lucide-react';
import { NAV_SECTIONS } from '../data/portfolioData';
import './Navbar.css';

const SECTION_ICONS = {
  hero: Home,
  projects: Layers,
  services: Sparkles,
  about: User,
  skills: Cpu,
  experience: GraduationCap,
  contact: Mail,
} as const;

interface NavbarProps {
  onNavigateProject?: () => void;
}

export function Navbar({ onNavigateProject }: NavbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const [activeSection, setActiveSection] = useState<string>('hero');
  const [navVisible, setNavVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  // Hide desktop navbar on scroll down, reappear on scroll up
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 36);

      if (currentY < 80) {
        setNavVisible(true);
      } else if (currentY > lastY + 8) {
        setNavVisible(false);
      } else if (currentY < lastY - 8) {
        setNavVisible(true);
      }
      lastY = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section with IntersectionObserver on home page
  useEffect(() => {
    if (!isHome) {
      setActiveSection('projects');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  const handleNavClick = (sectionId: string) => {
    if (!isHome) {
      if (onNavigateProject) onNavigateProject();
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Desktop Top Navigation */}
      <motion.header
        className={`desktop-nav-wrap ${isScrolled ? 'is-scrolled' : ''}`}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: navVisible ? 0 : -110, opacity: navVisible ? 1 : 0 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav className="desktop-nav" aria-label="Primary Navigation">
          <button
            type="button"
            className="nav-brand"
            onClick={() => handleNavClick('hero')}
            aria-label="Abdul-wahab Ashour — Go to top"
          >
            <span className="nav-brand-dot" />
            <span className="nav-brand-text">
              Abdul-wahab<span className="nav-brand-accent">.</span>
            </span>
          </button>

          <ul className="nav-links">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navActiveIndicator"
                        className="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="nav-cta"
            onClick={() => handleNavClick('contact')}
          >
            Let&apos;s Talk
          </button>
        </nav>
      </motion.header>

      {/* Mobile Vertical Right-Side Icon Rail */}
      <nav className="mobile-rail" aria-label="Mobile Section Navigation">
        <ul className="mobile-rail-list">
          {NAV_SECTIONS.map((item) => {
            const Icon = SECTION_ICONS[item.id];
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="mobile-rail-item">
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`mobile-rail-btn ${isActive ? 'is-active' : ''}`}
                  aria-label={item.label}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <Icon size={17} strokeWidth={2} />
                  <span className="mobile-rail-tooltip">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
