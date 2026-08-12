export const imageConfig = {
  defaultQuality: 85,
  placeholder: "blur" as const,
  priorityRoutes: ["/", "/ecosystem"],
  sizes: {
    hero: "(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px",
    card: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px",
    avatar: "64px",
    thumbnail: "128px",
  },
} as const;
