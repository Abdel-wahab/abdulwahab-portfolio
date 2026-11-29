import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import { AtmosphericBackground } from './components/AtmosphericBackground';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { PageTransition } from './components/PageTransition';
import { PullCordSwitch } from './components/PullCordSwitch';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

export default function App() {
  const navigate = useNavigate();
  const [transitioning, setTransitioning] = useState(false);
  const [transitionLabel, setTransitionLabel] = useState<string | undefined>(undefined);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const navigateWithTransition = useCallback(
    (to: string, label?: string, state?: unknown) => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        navigate(to, { state });
        return;
      }

      setTransitionLabel(label);
      setTransitioning(true);

      window.setTimeout(() => {
        navigate(to, { state });
        window.setTimeout(() => {
          setTransitioning(false);
        }, 260);
      }, 360);
    },
    [navigate]
  );

  const handleSelectProject = useCallback(
    (slug: string, title: string) => {
      navigateWithTransition(`/projects/${slug}`, title);
    },
    [navigateWithTransition]
  );

  const handleBackToProjects = useCallback(() => {
    navigateWithTransition('/', 'Selected Works', { scrollTo: 'projects' });
  }, [navigateWithTransition]);

  return (
    <>
      <AtmosphericBackground />
      <CustomCursor />
      <Navbar />
      <PullCordSwitch theme={theme} onToggleTheme={handleToggleTheme} />
      <PageTransition isTransitioning={transitioning} label={transitionLabel} />

      <Routes>
        <Route path="/" element={<HomePage onSelectProject={handleSelectProject} />} />
        <Route
          path="/projects/:slug"
          element={
            <ProjectDetailPage
              onBackToProjects={handleBackToProjects}
              onSelectProject={handleSelectProject}
            />
          }
        />
        <Route path="*" element={<HomePage onSelectProject={handleSelectProject} />} />
      </Routes>
    </>
  );
}
