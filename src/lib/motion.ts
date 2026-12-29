import type { Transition } from "framer-motion";

type RevealDirection = "up" | "left" | "right";

interface RevealOptions {
  delay?: number;
  distance?: number;
  amount?: number;
  direction?: RevealDirection;
}

/** Shared scroll-entry motion: short, spring-led, and static for reduced-motion users. */
export function getScrollRevealProps(reducedMotion: boolean, options: RevealOptions = {}) {
  const { delay = 0, distance = 22, amount = 0.18, direction = "up" } = options;
  const initialX = reducedMotion ? 0 : direction === "left" ? -distance : direction === "right" ? distance : 0;
  const initialY = reducedMotion || direction !== "up" ? 0 : distance;
  const transition: Transition = reducedMotion
    ? { duration: 0 }
    : { type: "spring", stiffness: 95, damping: 22, mass: 0.85, delay };

  return {
    initial: reducedMotion ? false : { opacity: 0, x: initialX, y: initialY },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: { once: true, amount },
    transition,
  };
}