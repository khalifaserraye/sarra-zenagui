'use client';

import { MotionConfig } from 'motion/react';

/** `reducedMotion="user"` : Motion désactive les déplacements si l'utilisateur l'a demandé au système. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
