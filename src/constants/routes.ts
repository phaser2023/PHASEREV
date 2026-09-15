export const publicRoutes = {
  home: "/",
  ecosystem: "/ecosystem",
  physicalPerformance: "/physical-performance",
  athleticPerformance: "/athletic-performance",
  revNutrition: "/rev-nutrition",
  mentalWellness: "/mental-wellness",
  coaches: "/coaches",
  pricing: "/pricing",
  login: "/login",
} as const;

export const revRoutes = {
  root: "/rev",
  overview: "/rev/overview",
  workouts: "/rev/workouts",
} as const;

export const allRoutes = {
  ...publicRoutes,
  ...revRoutes,
} as const;

export type PublicRoute = (typeof publicRoutes)[keyof typeof publicRoutes];
export type RevRoute = (typeof revRoutes)[keyof typeof revRoutes];
