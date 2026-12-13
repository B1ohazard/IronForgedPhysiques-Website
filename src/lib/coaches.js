export const coaches = [
  {
    id: "sean",
    name: "Sean Fowles",
    firstName: "Sean",
    email: "sean@ironforgedphysiques.com",
    instagram: "sean_fowles",
    photo: "sean-home",
    photoPosition: "object-[center_38%]",
    portrait: "sean-1",
    secondaryPhoto: "sean-2",
    highlight: "2026 SA Classic Bodybuilding Overall Champion",
    achievements: [
      "2026 South African Classic Bodybuilding champion, under 175 cm",
      "2026 South African Classic Bodybuilding overall champion",
      "Represented South Africa at the World Championships",
    ],
    intro: "Sean coaches lifestyle clients and competitive bodybuilders with a focus on structure, precision and accountability.",
    bio: [
      "I’m Sean. A coach, competitor, and lifelong student of performance. I hold diplomas in Food and Nutritional Science and Exercise Science, and I later completed a degree in Software Engineering. I’m obsessive about learning and systems because better coaching comes from better thinking.",
      "I’ve worked across the fitness and nutrition space, from personal training at Virgin Active to private gym coaching. I’ve spent over a decade building my online coaching business alongside full-time work and studies. I’ve coached clients through lifestyle transformations and competition prep, with a focus on structure, precision and accountability.",
      "I’ve been competitive since childhood. I raced motocross for 12 years and I’ve trained in bodybuilding for over 15. An injury forced me to pivot from motocross. I brought the same mindset into bodybuilding and into my coaching. When a client hits a setback, we adjust the plan and keep working towards the goal.",
    ],
  },
  {
    id: "cayleigh",
    name: "Cayleigh Fowles",
    firstName: "Cayleigh",
    email: "cay@ironforgedphysiques.com",
    instagram: "cayleigh_jade",
    photo: "cayleigh-home",
    photoPosition: "object-[center_20%]",
    portrait: "cayleigh-1",
    secondaryPhoto: "cayleigh-2",
    highlight: "2026 SA Wellness Overall Champion",
    achievements: [
      "2026 South African Wellness open class champion",
      "2026 South African Wellness overall champion",
      "Represented South Africa at the 2026 World Championships, placing 5th in Masters and 9th in Open",
    ],
    intro: "Cayleigh helps clients build sustainable training and nutrition habits, drawing on her own experience in lifestyle transformation and competitive Wellness.",
    bio: [
      "I’m Cay, a coach, competitor, and someone who’s lived both sides of transformation. I started training at 17 and became fascinated by what it takes to change a body through intentional training, structured eating and consistency. My competitive journey took me from Bikini to Wellness.",
      "Before fitness became my life, I struggled with my weight through most of high school and didn’t play much sport beyond what was compulsory. In Grade 11 I joined the P.E.T. (Proper Eating Training) program, where I learned the basics of proper nutrition and portion control.",
      "That was the shift for me. I began to build habits around quality nutrition and self-respect. I bring that experience into coaching through practical systems, accountability, and a focus on long-term progress. My aim is to help you build a plan that’s realistic, structured and built to last.",
    ],
  },
];

export const teamInstagram = "ironforgedphysiques";
export const teamEmailLink = `mailto:${coaches.map(({ email }) => email).join(",")}`;
