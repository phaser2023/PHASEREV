export type CoachCategory = "strength" | "athletic" | "nutrition" | "mental";

export const coaches = [
  {
    id: "anikait",
    name: "Anikait Chadha",
    role: "S&C Coach",
    pillar: "Athletic",
    category: "athletic" as CoachCategory,
    specialty: "Performance · Rehab · Group strength",
    experience: "Sports science",
    highlight: "Science-based training",
    bio: "Strength and conditioning for athletes who want to train smarter — performance, rehab, and strength that lasts.",
    focus: ["S&C", "Nutrition", "Injury rehab", "Group fitness"],
    credentials: ["S&C", "Sports science", "Injury rehab", "Group fitness"],
    approach:
      "Science-based programming with sustainable load management — building stronger athletes through smarter training cycles.",
    availability: "Live & remote · 1:1 + group",
    featured: true,
    image: "/images/coaches/anikait-chadha.png",
    portrait: "/images/coaches/anikait-chadha-portrait.jpg",
    tagline: "Train smarter.",
    positioning: "Building stronger athletes and stronger foundations.",
  },
  {
    id: "selva",
    name: "Selva",
    role: "Body Transform Coach",
    pillar: "Physical",
    category: "strength" as CoachCategory,
    specialty: "Strength · Fat loss · Functional training",
    experience: "10+ years",
    highlight: "Mr India · 2× Mr Bangalore",
    bio: "A decade of building people who show up stronger — hypertrophy, fat loss, and functional work with no shortcuts.",
    focus: ["Weight gain", "Weight loss", "Functional training", "Body toning"],
    credentials: ["Mr India", "2× Mr Bangalore Winner", "10+ years experience"],
    approach:
      "Transformation through disciplined training blocks — strength, fat loss and functional capacity built in sequence.",
    availability: "Live sessions · In-person",
    featured: true,
    image: "/images/coaches/selva.jpg",
    portrait: "/images/coaches/selva-portrait.jpg",
    tagline: "Strong today, unstoppable tomorrow.",
    positioning: "A decade of building people who show up stronger.",
  },
  {
    id: "amlan",
    name: "Amlan Shekhar Baruah",
    role: "Calisthenics & Mobility",
    pillar: "Physical",
    category: "strength" as CoachCategory,
    specialty: "Skill work · Mobility · Fat loss",
    experience: "Certified coach",
    highlight: "Bodyweight mastery",
    bio: "Control first, then power. Progressions, mobility, yoga, and nutrition that keep results sustainable.",
    focus: ["Calisthenics", "Mobility", "Fat loss", "Yoga"],
    credentials: ["Calisthenics", "Mobility", "Yoga", "Nutrition"],
    approach:
      "Bodyweight mastery through controlled progressions — mobility, skill work and sustainable fat loss.",
    availability: "Live & remote · 1:1",
    featured: true,
    image: "/images/coaches/amlan-shekhar-baruah.png",
    portrait: "/images/coaches/amlan-shekhar-baruah-portrait.jpg",
    tagline: "Strong body. Flexible mind.",
    positioning: "Control first, then power — in every rep.",
  },
  {
    id: "ankur",
    name: "Ankur Sharma",
    role: "Physique Coach",
    pillar: "Physical",
    category: "strength" as CoachCategory,
    specialty: "Hypertrophy · Fat loss · Arm wrestling",
    experience: "7+ years",
    highlight: "6th · Muscle Mania",
    bio: "Natural physique with real timelines — lean muscle, fat loss, and the grit of competitive arm wrestling.",
    focus: ["Muscle building", "Fat loss", "Functional training", "Arm wrestling"],
    credentials: ["6th Place Muscle Mania", "Arm wrestling", "7+ years experience"],
    approach:
      "Natural physique development with honest timelines — hypertrophy, fat loss and competitive strength.",
    availability: "Live sessions · In-person",
    featured: true,
    image: "/images/coaches/ankur-sharma.png",
    portrait: "/images/coaches/ankur-sharma-portrait.jpg",
    tagline: "Train hard. Transform fast.",
    positioning: "Natural physique. Real results. Lasting impact.",
  },
] as const;

export type Coach = (typeof coaches)[number];

export const featuredCoaches = coaches.filter((c) => c.featured);

export const featuredCoach = coaches[0];

export const testimonials = [
  {
    id: "1",
    quote: "Phase Rev changed how I approach training. Everything connects — strength, recovery, nutrition, and mindset in one place.",
    author: "Karan S.",
    role: "Performance Member",
    pillar: "Physical",
  },
  {
    id: "2",
    quote: "The mental wellness pillar alone is worth the membership. My focus on the pitch has never been sharper.",
    author: "Divya M.",
    role: "Elite Member",
    pillar: "Athletic",
  },
  {
    id: "3",
    quote: "Thoughtful meal suggestions removed all the guesswork. I finally understand how to fuel properly.",
    author: "Rohan K.",
    role: "Performance Member",
    pillar: "Nutrition",
  },
] as const;
