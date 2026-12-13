export const beaulahStory = {
  id: "beaulah",
  title: "Beaulah’s transformation",
  division: "IFBB Women’s Physique",
  leadPhoto: {
    name: "beaulah-sa-podium-2026",
    alt: "Beaulah holding her trophy on the podium at the 2026 South African Championships",
  },
  comparison: [
    {
      name: "beaulah-start",
      alt: "Beaulah’s original starting-point photo in a red posing suit",
      caption: "Starting point with Sean",
      detail: "December 2024",
    },
    {
      name: "beaulah-front-check-in-2026",
      alt: "Beaulah facing forward with her hands on her hips in a 2026 check-in photo",
      caption: "2026 check-in",
      detail: "During her competition season",
    },
  ],
};

export const ronanStory = {
  id: "ronan",
  title: "Ronan · Men’s Physique Class C and Overall Winner",
  event: "2025 NPC Natural",
  description: "Ronan worked with Sean for a full year to build the physique he brought to the NPC Natural stage. His drive and work ethic showed in his conditioning on show day.",
  leadPhoto: {
    name: "ronan-npc-natural-2025",
    alt: "Ronan posing in board shorts onstage at the 2025 NPC Natural",
  },
};

export const competitionTotals = [
  { label: "Overall wins", count: 3 },
  { label: "Gold medals", count: 12 },
  { label: "Silver medals", count: 4 },
  { label: "Bronze medals", count: 4 },
];

export const lifestyleStories = [
  {
    id: "georgina",
    title: "Georgina’s year of progress",
    result: "20 kg down in 12 months",
    photo: "lifestyle-georgina",
    alt: "Georgina’s front-facing progress comparison across 12 months",
    description: "Georgina built a routine that worked through a job change, holidays and a busy social calendar. She learned how to get back to her routine after time away and keep making progress over the year.",
  },
  {
    id: "sarah",
    title: "Sarah’s training around a busy life",
    result: "24 weeks of progress",
    photo: "lifestyle-sarah",
    alt: "Sarah’s front-facing progress comparison across 24 weeks",
    description: "Sarah worked towards three training sessions a week alongside full-time work, family and sport. She kept up her progress by adapting her food choices when she travelled and returning to her usual routine after holidays.",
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
    photo: lifestyleStories[0].photo,
    alt: lifestyleStories[0].alt,
    description: "Client stories and before-and-after photos.",
    photoClassName: "object-contain",
  },
];
