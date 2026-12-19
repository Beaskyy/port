"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { EDITORIAL_EASE, viewportConfig } from "@/lib/motion";

interface RevealAnimationProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function RevealAnimation({
  children,
  className,
  delay = 0,
  y = 24,
}: RevealAnimationProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportConfig}
      transition={{
        duration: 0.72,
        delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

interface TextMaskRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function TextMaskReveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: TextMaskRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        initial={{ y: "104%", opacity: 0 }}
        {...(immediate
          ? { animate: { y: "0%", opacity: 1 } }
          : {
              whileInView: { y: "0%", opacity: 1 },
              viewport: viewportConfig,
            })}
        transition={{
          duration: 0.84,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
