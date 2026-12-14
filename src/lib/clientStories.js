export const beaulahStory = {
  id: "beaulah",
  name: "Beaulah Palha",
  results: [
    "2025 IFBB Women’s Physique KZN Champion",
    "2025 IFBB Women’s Physique South African Champion",
    "2026 IFBB Women’s Physique KZN Champion",
    "2026 IFBB Women’s Physique South African Champion",
    "2026 IFBB Women’s Physique President Santonja African Cup Champion",
    "2026 IFBB Women’s Physique World Championships · 8th place",
  ],
  leadPhoto: {
    name: "beaulah-sa-podium-2026",
    alt: "Beaulah Palha holding her trophy on the podium at the 2026 South African Championships",
  },
  comparison: [
    {
      name: "beaulah-start",
      alt: "Beaulah Palha’s original starting-point photo in a red posing suit",
      caption: "Starting point with Sean",
      detail: "December 2024",
    },
    {
      name: "beaulah-front-check-in-2026",
      alt: "Beaulah Palha facing forward with her hands on her hips in a 2026 check-in photo",
      caption: "2026 check-in",
      detail: "During her competition season",
    },
  ],
};

export const ronanStory = {
  id: "ronan",
  name: "Ronan Farquharson",
  description: "Ronan worked with Sean for a full year to build the physique he brought to the NPC Natural stage. His drive and work ethic showed in his conditioning on show day.",
  results: [
    "2025 NPC Natural Men’s Physique Class C Winner",
    "2025 NPC Natural Men’s Physique Overall Winner",
  ],
  leadPhoto: {
    name: "ronan-npc-natural-2025",
    alt: "Ronan Farquharson posing in board shorts onstage at the 2025 NPC Natural",
  },
};

export const bridgetResult = {
  id: "bridget",
  name: "Bridget Fynn",
  results: [
    "2025 IFBB Women’s Body Fitness KZN Champion",
    "2025 IFBB Women’s Body Fitness South African Champion",
  ],
  photo: {
    name: "results-br1",
    alt: "Bridget Fynn holding her 2025 South African Championships trophy",
  },
};

export const competitionTotals = [
  { label: "Overall wins", count: 3 },
  { label: "Gold medals", count: 12 },
  { label: "Silver medals", count: 4 },
  { label: "Bronze medals", count: 4 },
];

const nilsStory = {
  id: "nils",
  title: "Nils Von Alften",
  result: "18 weeks of progress · 78.2 kg to 71.2 kg",
  description: "Nils set out to lose body fat while building muscle. His check-ins show a leaner, more defined physique. Over the course of his coaching, we’ve worked through three phases.",
  highlights: [
    "4 weeks at maintenance",
    "9 weeks of metabolic priming, gradually increasing food intake",
    "16 weeks in a fat-loss phase",
  ],
  closing: "Next is a six-week recovery block, followed by our first muscle-building phase together. The goal is to add as much muscle as possible while keeping his conditioning in check. Nils has put in the work so far, and we have big goals for 2027.",
  photos: { front: "lifestyle-nils-front", side: "lifestyle-nils-side", back: "lifestyle-nils-back" },
};

export const lifestyleStories = [
  nilsStory,
  {
    id: "sarah",
    title: "Sarah Pita",
    result: "24 weeks of progress · 64.5 kg to 60.9 kg",
    description: "Sarah made progress while working full-time, raising her son, keeping up with sport and taking holidays. We built her training and nutrition around the life she already lived.",
    highlights: [
      "Aimed for at least three training sessions a week",
      "Followed a nutrition plan that fit her routine",
      "Made flexible food choices on holiday and returned to her usual routine afterwards",
    ],
    closing: "Sarah put in the work week after week. A plan that left room for the things she enjoys helped her stay consistent and build habits she can stick with over the long term.",
    photos: { front: "lifestyle-sarah", side: "lifestyle-sarah-side", back: "lifestyle-sarah-back" },
  },
];

export const featuredLifestyleTransformations = [
  {
    id: "nic",
    name: "Nic",
    duration: "15 months",
    startWeight: "107 kg",
    checkInWeight: "84.25 kg",
    photos: { front: "lifestyle-nic-front", side: "lifestyle-nic-side", back: "lifestyle-nic-back" },
  },
  {
    id: "georgie",
    name: "Georgie",
    duration: "15 months",
    startWeight: "104.7 kg",
    checkInWeight: "81.1 kg",
    photos: { front: "lifestyle-georgie-front", side: "lifestyle-georgie-side", back: "lifestyle-georgie-back" },
  },
];

export const lifestyleTransformations = [
  {
    photo: "lifestyle-bryce",
    alt: "Bryce’s front-facing progress comparison across 27 weeks",
    caption: "Bryce · 27 weeks",
  },
  {
    photo: "results-collage-1",
    alt: "Six client transformations shown as pairs of progress photos",
    caption: "Client transformations",
  },
  {
    photo: "results-collage-2",
    alt: "Six more client transformations shown as pairs of progress photos",
    caption: "More client transformations",
  },
  {
    photo: "results-t1",
    alt: "A client’s physique progress shown in two photos",
    caption: "Client progress comparison",
  },
];

export const resultCategories = [
  {
    id: "competitive",
    label: "Competitive",
    title: "Competitive results",
    href: "/results/competitive",
    photo: beaulahStory.leadPhoto.name,
    alt: beaulahStory.leadPhoto.alt,
    description: "Client placings, competition stories and stage photos.",
    photoClassName: "object-cover",
  },
  {
    id: "lifestyle",
    label: "Lifestyle",
    title: "Lifestyle results",
    href: "/results/lifestyle",
    photo: nilsStory.photos.front,
    alt: `${nilsStory.title}’s front-facing comparison across 18 weeks`,
    description: "Client stories and before-and-after photos.",
    photoClassName: "object-contain",
  },
];
