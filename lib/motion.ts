import type { Transition, Variants } from "motion/react";

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;
export const SUBTLE_EASE = [0.22, 1, 0.36, 1] as const;

export const defaultTransition: Transition = {
  duration: 0.72,
  ease: EDITORIAL_EASE,
};

export const viewportConfig = {
  once: true,
  amount: 0.16,
} as const;

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
};

export const maskRevealVariants: Variants = {
  hidden: {
    y: "105%",
    opacity: 0,
  },
  visible: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.85,
      ease: EDITORIAL_EASE,
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};
