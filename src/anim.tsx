import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { ReactNode, CSSProperties } from 'react';

export type { Variants };

/* Framer-style entrance animations matching the reference site's motion language:
   load-in stagger, scroll fade/slide reveals, hover emphasis. */

const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
};

export const fadeSlide: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
};

export const scaleUp: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
};

export function stagger(staggerChildren = 0.1, delayChildren = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren, delayChildren } },
  };
}

interface RevealProps {
  children: ReactNode;
  variants?: Variants;
  delay?: number;
  className?: string;
  once?: boolean;
}

/** Scroll-triggered reveal (one-shot, matching Framer's default whileInView behaviour). */
export function Reveal({ children, variants = fadeUp, delay = 0, className, once = true }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-80px' }}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </motion.div>
  );
}

/** Stagger container that reveals its children in sequence. */
export function Stagger({ children, staggerChildren = 0.1, delayChildren = 0, className, style }: { children: ReactNode; staggerChildren?: number; delayChildren?: number; className?: string; style?: CSSProperties }) {
  return (
    <motion.div className={className} style={style} variants={stagger(staggerChildren, delayChildren)} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
      {children}
    </motion.div>
  );
}

/** Child for a Stagger container. */
export function StaggerItem({ children, variants = scaleUp, className }: RevealProps) {
  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}

/** Full-viewport load-in used for hero word per-letter effects. */
export const letterUp: Variants = {
  hidden: { y: '115%' },
  visible: (i: number) => ({ y: 0, transition: { duration: 0.9, ease: EASE, delay: i * 0.07 } }),
};
