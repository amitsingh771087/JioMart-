export const Animation = {
  spring: {
    damping: 15,
    stiffness: 120,
    mass: 1,
  },

  springSoft: {
    damping: 20,
    stiffness: 90,
    mass: 1,
  },

  springBounce: {
    damping: 10,
    stiffness: 180,
    mass: 0.8,
  },

  timing: {
    fast: 150,
    normal: 250,
    slow: 400,
    extraSlow: 600,
  },

  scale: {
    pressed: 0.96,
    normal: 1,
  },

  opacity: {
    hidden: 0,
    visible: 1,
  },
} as const;
