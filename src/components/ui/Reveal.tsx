'use client';

import { motion, type HTMLMotionProps } from 'motion/react';
import { EASE } from '@/lib/motion';

/** Apparition douce au défilement. `data-reveal` : rendu visible sans JavaScript (cf. layout). */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = 'div',
  ...rest
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'li' | 'article' | 'section' | 'p' | 'span';
} & Omit<HTMLMotionProps<'div'>, 'children'>) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      data-reveal=""
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  );
}
