import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface AnimatedTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  accentWord?: string;
  delay?: number;
  immediate?: boolean;
}

export function AnimatedText({
  text,
  as: Tag = 'p',
  className = '',
  accentWord,
  delay = 0,
  immediate = false,
}: AnimatedTextProps) {
  const reducedMotion = useReducedMotion();
  const words = text.split(' ');

  if (reducedMotion) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => {
          const isAccent = accentWord && word.toLowerCase().includes(accentWord.toLowerCase());
          return (
            <span key={idx} style={isAccent ? { color: 'var(--red-primary)' } : undefined}>
              {word}
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {words.map((word, idx) => {
        const isAccent = accentWord && word.toLowerCase().includes(accentWord.toLowerCase());
        const motionProps = immediate
          ? {
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
            }
          : {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, amount: 0.35 },
            };

        return (
          <span
            key={idx}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              verticalAlign: 'bottom',
              marginRight: idx < words.length - 1 ? '0.28em' : 0,
              color: isAccent ? 'var(--red-primary)' : 'var(--text-primary)',
            }}
          >
            <motion.span
              style={{ display: 'inline-block' }}
              {...motionProps}
              transition={{
                duration: 0.58,
                delay: delay + idx * 0.045,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
