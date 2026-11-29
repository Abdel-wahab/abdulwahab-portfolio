import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './PageTransition.css';

interface PageTransitionProps {
  isTransitioning: boolean;
  label?: string;
}

export function PageTransition({ isTransitioning, label }: PageTransitionProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          className="page-transition-overlay"
          initial={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0.9 }}
          animate={{ clipPath: 'circle(150% at 50% 50%)', opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.48, ease: [0.87, 0, 0.13, 1] }}
          aria-hidden="true"
        >
          <div className="page-transition-inner">
            <span className="page-transition-mark">A.</span>
            {label && <span className="page-transition-label">{label}</span>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
