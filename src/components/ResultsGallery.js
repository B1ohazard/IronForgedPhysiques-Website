import ResponsivePhoto from "./ResponsivePhoto";
import photoAssets from "../lib/photos.json";

const competitionPhotos = [
  {
    name: "beaulah-world-championships-2026",
    alt: "Women’s Physique athletes posing onstage at the World Championships",
  },
  {
    name: "ronan-npc-natural-side-2025",
    alt: "Ronan Farquharson turning to the side onstage at the NPC Natural",
  },
  {
    name: "results-c1",
    alt: "An athlete in a green suit posing onstage at the KwaZulu-Natal Championships",
  },
  {
    name: "beaulah-african-cup-pose-2026",
    alt: "A Women’s Physique athlete in a blue suit flexing onstage at the African Cup",
  },
  {
    name: "results-br2",
    alt: "Bridget Fynn holding up her trophy onstage at the 2025 South African Championships",
  },
  {
    name: "beaulah-stage-lineup-2026",
    alt: "Two Women’s Physique competitors in a side-pose comparison onstage",
  },
  {
    name: "results-br3",
    alt: "Bridget Fynn onstage with her medal at the 2025 KwaZulu-Natal Championships",
  },
  {
    name: "beaulah-sa-stage-2026",
    alt: "A Women’s Physique athlete in a red suit posing onstage at the South African Championships",
  },
];

export default function ResultsGallery() {
  return (
    <div id="gallery-heading" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {competitionPhotos.map(({ name, alt }) => (
        <a
          key={name}
          href={`/images/optimized/${name}-${photoAssets[name].widths.at(-1)}.webp`}
          className="block overflow-hidden rounded-lg border border-zinc-800 focus-visible:outline-offset-[-3px]"
        >
          <ResponsivePhoto
            name={name}
            alt={alt}
            sizes="(min-width: 1280px) 288px, (min-width: 1024px) 25vw, 50vw"
            className="aspect-[4/5] w-full bg-zinc-900 object-contain"
          />
        </a>
      ))}
    </div>
  );
}
