import Link from "next/link";
import ResponsivePhoto from "./ResponsivePhoto";
import { resultCategories } from "../lib/clientStories";

export default function ResultsHighlights({ heading: Heading = "h3" }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
      {resultCategories.map(({ id, title, photo, alt, description, href, photoClassName }) => (
        <Link
          key={id}
          href={href}
          prefetch={false}
          aria-labelledby={`results-card-${id}`}
          className="group grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 hover:border-red-400/80 sm:flex sm:flex-col"
        >
          <div className="relative min-h-32 overflow-hidden border-r border-zinc-800 bg-zinc-900 sm:aspect-[16/10] sm:border-r-0 sm:border-b">
            <ResponsivePhoto
              name={photo}
              alt={alt}
              sizes="(min-width: 1280px) 588px, (min-width: 640px) 48vw, 40vw"
              className={`absolute inset-0 size-full ${photoClassName}`}
            />
          </div>
          <div className="flex items-start justify-between gap-2 p-3 sm:gap-4 sm:p-6">
            <div>
              <Heading id={`results-card-${id}`} className="text-lg font-bold text-white sm:text-2xl">{title}</Heading>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:text-base">{description}</p>
            </div>
            <span aria-hidden="true" className="text-xl text-red-300 group-hover:text-red-100">→</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
