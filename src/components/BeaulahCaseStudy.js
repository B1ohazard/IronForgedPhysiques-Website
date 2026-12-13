import Link from "next/link";
import ResponsivePhoto from "./ResponsivePhoto";
import { beaulahStory } from "../lib/clientStories";
import photos from "../lib/photos.json";

export default function BeaulahCaseStudy() {
  const { id, title, division, recap, result, leadPhoto, podiumPhoto2025, comparison, gallery } = beaulahStory;

  return (
    <article id={id} aria-labelledby="beaulah-heading">
      <div className="grid items-center gap-6 lg:grid-cols-[0.9fr_1.15fr] lg:gap-10">
        <header>
          <p className="text-sm font-semibold text-red-300">{division} · Coached by Sean</p>
          <h3 id="beaulah-heading" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h3>
          <p className="mt-3 max-w-prose font-semibold text-white">{result}</p>
          <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">
            Beaulah came into her second season with Sean without a full off-season between 2025 and 2026.
            She had held her condition for much of that time, so managing fatigue became a big part of her
            2026 prep.
          </p>
          <a href={recap} className="text-link mt-4 inline-block text-sm">Read Sean’s season recap</a>
        </header>

        <figure className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
          <ResponsivePhoto
            name={leadPhoto.name}
            alt={leadPhoto.alt}
            sizes="(min-width: 1280px) 640px, (min-width: 1024px) 53vw, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="px-4 py-3 text-sm text-zinc-300">{leadPhoto.caption}</figcaption>
        </figure>
      </div>

      <section id="beaulah-comparison" aria-labelledby="beaulah-comparison-heading" className="mt-10 grid items-center gap-5 lg:grid-cols-[0.65fr_1.35fr] lg:gap-10">
        <div>
          <h4 id="beaulah-comparison-heading" className="section-title">Starting point and 2026 check-in</h4>
          <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">
            Beaulah’s starting point with Sean and a front-facing check-in from her 2026 season, taken about two years apart.
          </p>
          <Link href="/apply?coach=sean" prefetch={false} className="text-link mt-5 inline-block">Apply for coaching with Sean</Link>
        </div>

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
      </section>

      <section aria-labelledby="beaulah-gallery-heading" className="mt-10">
        <h4 id="beaulah-gallery-heading" className="section-title">Photos from the 2025 and 2026 seasons</h4>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {[podiumPhoto2025, ...gallery].map(({ name, alt, caption }) => (
            <figure key={name} className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
              <a href={`/images/optimized/${name}-${photos[name].widths.at(-1)}.webp`} className="block">
                <ResponsivePhoto
                  name={name}
                  alt={alt}
                  sizes="(min-width: 1280px) 284px, (min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw"
                  className="aspect-square w-full bg-zinc-900 object-contain"
                />
              </a>
              <figcaption className="px-3 py-2.5 text-sm text-zinc-300">{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </article>
  );
}
