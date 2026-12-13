import Link from "next/link";
import ResponsivePhoto from "./ResponsivePhoto";
import { beaulahStory } from "../lib/clientStories";

const highlights = [
  {
    photo: "results-t1",
    title: "Lifestyle transformation",
    alt: "Side-by-side photos showing a client’s physique progress",
    description: "A client’s progress shown in two photos.",
  },
  {
    photo: beaulahStory.leadPhoto.name,
    title: beaulahStory.title,
    alt: beaulahStory.leadPhoto.alt,
    description: beaulahStory.result,
    href: `/results#${beaulahStory.id}`,
  },
];

export default function ResultsHighlights() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {highlights.map(({ photo, title, alt, description, href }) => (
        <figure key={photo} className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
          <ResponsivePhoto
            name={photo}
            alt={alt}
            sizes="(min-width: 1280px) 592px, (min-width: 640px) 50vw, 100vw"
            className="aspect-[4/3] w-full bg-zinc-900 object-contain"
          />
          <figcaption className="p-5">
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="mt-1 text-sm text-zinc-300">{description}</p>
            {href && <Link href={href} prefetch={false} className="text-link mt-3 inline-block text-sm">Read Beaulah’s story</Link>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
