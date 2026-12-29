import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { getScrollRevealProps } from "@/lib/motion";

interface Props {
  children: ReactNode;
  className?: string;
  intensity?: number;
  delay?: number;
}

/** Glass card with a subtle 3D tilt that follows the pointer. */
const TiltCard = ({ children, className = "", intensity = 8, delay = 0 }: Props) => {
  const reducedMotion = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20 });
  const sy = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [intensity, -intensity]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-intensity, intensity]);

  return (
    <motion.div
      ref={ref}
      {...getScrollRevealProps(reducedMotion, { delay, distance: 18, amount: 0.2 })}
      style={{ rotateX: reducedMotion ? 0 : rotateX, rotateY: reducedMotion ? 0 : rotateY, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (reducedMotion || e.pointerType !== "mouse") return;
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`glass gradient-border rounded-2xl shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)] ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default TiltCard;
