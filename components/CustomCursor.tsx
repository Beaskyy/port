"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 460, damping: 36, mass: 0.45 });
  const springY = useSpring(cursorY, { stiffness: 460, damping: 36, mass: 0.45 });

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mediaQuery.matches) {
      return;
    }

    const frameId = requestAnimationFrame(() => setEnabled(true));

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest<HTMLElement>("[data-cursor]");
      if (cursorTarget) {
        setLabel(cursorTarget.dataset.cursor || null);
        setIsInteractive(true);
        return;
      }

      const clickable = target.closest("a, button, [role='button']");
      setLabel(null);
      setIsInteractive(Boolean(clickable));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [cursorX, cursorY, prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[80] hidden lg:block"
      style={{
        x: springX,
        y: springY,
      }}
      animate={{
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border transition-colors duration-200"
        animate={{
          width: label ? "auto" : isInteractive ? 36 : 18,
          height: label ? 32 : isInteractive ? 36 : 18,
          paddingLeft: label ? 14 : 0,
          paddingRight: label ? 14 : 0,
          backgroundColor: label
            ? "#C8FF3D"
            : isInteractive
              ? "rgba(200, 255, 61, 0.14)"
              : "transparent",
          borderColor: label
            ? "#C8FF3D"
            : isInteractive
              ? "rgba(200, 255, 61, 0.7)"
              : "rgba(242, 240, 232, 0.35)",
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      >
        {label ? (
          <span className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-[#080909] whitespace-nowrap">
            {label}
          </span>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
