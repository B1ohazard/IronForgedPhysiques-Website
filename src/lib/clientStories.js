export const beaulahStory = {
  id: "beaulah",
  name: "Beaulah",
  title: "Beaulah’s 2026 competition season",
  recap: "https://www.instagram.com/p/DgxtvUPkdhm/",
  division: "IFBB Women’s Physique",
  result: "Three IFBB Women’s Physique titles in 2026 and eighth place at her first World Championships.",
  seasons: [
    {
      year: 2025,
      results: [
        { event: "KwaZulu-Natal Championships", placing: "1st" },
        { event: "South African Championships", placing: "1st" },
      ],
    },
    {
      year: 2026,
      results: [
        { event: "KwaZulu-Natal Championships", placing: "1st" },
        { event: "South African Championships", placing: "1st" },
        { event: "President Santonja African Cup", placing: "1st" },
        { event: "World Championships", placing: "8th" },
      ],
    },
  ],
  podiumPhoto2025: {
    name: "results-b3",
    alt: "Beaulah holding her trophy on the podium at the 2025 South African Championships",
    caption: "2025 South African Championships podium",
  },
  leadPhoto: {
    name: "beaulah-sa-podium-2026",
    alt: "Beaulah holding her trophy on the podium at the 2026 South African Championships",
    caption: "2026 South African Championships",
  },
  comparison: [
    {
      name: "beaulah-start",
      alt: "Beaulah’s original starting-point photo in a red posing suit",
      caption: "Starting point with Sean",
      detail: "About two years before the 2026 season",
    },
    {
      name: "beaulah-front-check-in-2026",
      alt: "Beaulah facing forward with her hands on her hips in a 2026 check-in photo",
      caption: "2026 check-in",
      detail: "During her competition season",
    },
  ],
  gallery: [
    {
      name: "beaulah-world-championships-2026",
      alt: "Beaulah posing onstage in Women’s Physique at the 2026 World Championships",
      caption: "2026 World Championships",
    },
    {
      name: "beaulah-kzn-podium-2026",
      alt: "Beaulah posing with a medal on the KwaZulu-Natal Championships podium",
      caption: "KwaZulu-Natal Championships podium",
    },
    {
      name: "beaulah-african-cup-podium-2026",
      alt: "Beaulah on the African Cup podium wearing her medal",
      caption: "President Santonja African Cup podium",
    },
    {
      name: "beaulah-african-cup-pose-2026",
      alt: "Beaulah performing a double-biceps pose in a blue suit at the 2026 African Cup",
      caption: "Onstage at the President Santonja African Cup",
    },
    {
      name: "beaulah-sa-stage-2026",
      alt: "Beaulah holding a side pose onstage in a red suit at the South African Championships",
      caption: "Onstage at the South African Championships",
    },
    {
      name: "beaulah-stage-lineup-2026",
      alt: "Beaulah in a side-pose comparison with another competitor onstage",
      caption: "Stage comparisons",
    },
    {
      name: "beaulah-medal-photo-2026",
      alt: "Beaulah and another competitor wearing their medals",
      caption: "After the show",
    },
    {
      name: "beaulah-check-in-2026",
      alt: "Beaulah posing in a mirror during her 2026 season",
      caption: "2026 check-in",
    },
  ],
};

export const ronanStory = {
  id: "ronan",
  name: "Ronan",
  title: "Ronan’s NPC Natural double win",
  recap: "https://www.instagram.com/p/DN4mXunCrvG/",
  division: "NPC Natural Men’s Physique",
  seasons: [
    {
      year: 2025,
      results: [
        { event: "NPC Natural · Men’s Physique Class C", placing: "1st" },
        { event: "NPC Natural · Men’s Physique Overall", placing: "Winner" },
      ],
    },
  ],
  leadPhoto: {
    name: "ronan-npc-natural-2025",
    alt: "Ronan posing in board shorts onstage at the 2025 NPC Natural",
    caption: "NPC Natural, August 2025",
  },
};

export const competitiveStories = [beaulahStory, ronanStory];

export const lifestyleStories = [
  {
    id: "georgina",
    name: "Georgina",
    title: "Georgina’s year of progress",
    result: "20 kg down in 12 months",
    photo: "lifestyle-georgina",
    alt: "Georgina’s front-facing progress comparison across 12 months",
    description: "Georgina built a routine that worked through a job change, holidays and a busy social calendar. She learned how to get back to her routine after time away and keep making progress over the year.",
    recap: "https://www.instagram.com/p/DezJeJMjXlM/",
  },
  {
    id: "sarah",
    name: "Sarah",
    title: "Sarah’s training around a busy life",
    result: "24 weeks of progress",
    photo: "lifestyle-sarah",
    alt: "Sarah’s front-facing progress comparison across 24 weeks",
    description: "Sarah worked towards three training sessions a week alongside full-time work, family and sport. She kept up her progress by adapting her food choices when she travelled and returning to her usual routine after holidays.",
    recap: "https://www.instagram.com/p/DfpOKWwjc6Q/",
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
