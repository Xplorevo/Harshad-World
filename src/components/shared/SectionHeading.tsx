import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { getScrollRevealProps } from "@/lib/motion";

interface Props {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  invert?: boolean;
}

const SectionHeading = ({ eyebrow, title, subtitle, align = "center", invert = false }: Props) => {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      {...getScrollRevealProps(reducedMotion, { distance: 18, amount: 0.24 })}
      className={`mb-14 ${align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}`}
    >
      <p
        className={`text-xs font-semibold tracking-[0.22em] uppercase mb-4 ${
          invert ? "text-cyan" : "text-primary"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-3xl md:text-5xl font-heading font-bold text-balance ${
          invert ? "text-primary-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${invert ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
