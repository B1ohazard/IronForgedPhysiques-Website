import Link from "next/link";
import CompetitionResults from "./CompetitionResults";
import ResponsivePhoto from "./ResponsivePhoto";
import { beaulahStory } from "../lib/clientStories";

export default function BeaulahCaseStudy() {
  const { id, name, comparison, results } = beaulahStory;

  return (
    <article id={id} aria-labelledby="beaulah-heading">
      <div id="beaulah-comparison" className="grid items-center gap-5 lg:grid-cols-[0.65fr_1.35fr] lg:gap-10">
        <header>
          <p className="text-sm font-semibold text-red-300">Coached by Sean</p>
          <h3 id="beaulah-heading" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{name}</h3>
          <p id="beaulah-comparison-heading" className="mt-3 max-w-prose leading-relaxed text-zinc-300">
            A side-by-side look at Beaulah’s starting point in December 2024 and a front-facing check-in from her 2026 competition season.
          </p>
          <CompetitionResults id={id} results={results} />
          <Link href="/apply?coach=sean" prefetch={false} className="text-link mt-5 inline-block">Apply for coaching with Sean</Link>
        </header>

        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          {comparison.map(({ name, alt, caption, detail }) => (
            <figure key={name} className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
              <ResponsivePhoto
                name={name}
                alt={alt}
                sizes="(min-width: 1280px) 380px, (min-width: 1024px) 32vw, 48vw"
                className="aspect-[3/5] w-full bg-zinc-900 object-cover object-[66%_top]"
              />
              <figcaption className="px-3 py-3 sm:px-4">
                <p className="font-semibold">{caption}</p>
                <p className="mt-1 text-sm text-zinc-400">{detail}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </article>
  );
}
