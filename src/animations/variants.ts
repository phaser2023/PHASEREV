import { animationDurations, animationEasings } from "@/constants/theme";

export const viewport = {
  once: true,
  margin: "-80px" as const,
};

export const viewportTight = {
  once: true,
  margin: "-40px" as const,
};

export const transition = {
  entrance: {
    duration: animationDurations.slow,
    ease: animationEasings.entrance,
  },
  base: {
    duration: animationDurations.base,
    ease: animationEasings.entrance,
  },
  spring: {
    type: "spring" as const,
    stiffness: 380,
    damping: 32,
  },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: animationDurations.base },
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: animationDurations.slow,
      ease: animationEasings.entrance,
    },
  },
};

export const fadeInUpSubtle = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: animationDurations.base,
      ease: animationEasings.entrance,
    },
  },
};

export const heroContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

export const staggerContainerFast = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.02,
    },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.97 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: animationDurations.base,
      ease: animationEasings.entrance,
    },
  },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -20 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: animationDurations.slow,
      ease: animationEasings.entrance,
    },
  },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 20 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: animationDurations.slow,
      ease: animationEasings.entrance,
    },
  },
};

export const pageEnter = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: animationDurations.base,
      ease: animationEasings.entrance,
    },
  },
};

export const panelSwap = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: animationEasings.entrance },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.18, ease: animationEasings.exit },
  },
};
