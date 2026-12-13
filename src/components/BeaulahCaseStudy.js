import Link from "next/link";
import ResponsivePhoto from "./ResponsivePhoto";
import { beaulahStory } from "../lib/clientStories";
import photos from "../lib/photos.json";

export default function BeaulahCaseStudy() {
  const { id, title, division, recap, seasons, leadPhoto, podiumPhoto2025, comparison, gallery } = beaulahStory;

  return (
    <article id={id} aria-labelledby="beaulah-heading" className="border-b border-zinc-800 pb-12 sm:pb-16">
      <div className="grid items-center gap-6 lg:grid-cols-[0.9fr_1.15fr] lg:gap-10">
        <header>
          <p className="text-sm font-semibold text-red-300">{division} · Coached by Sean</p>
          <h2 id="beaulah-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-prose leading-relaxed text-zinc-300">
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
            priority
          />
          <figcaption className="px-4 py-3 text-sm text-zinc-300">{leadPhoto.caption}</figcaption>
        </figure>
      </div>

      <section aria-labelledby="beaulah-results-heading" className="mt-10 grid items-start gap-5 lg:grid-cols-[1.2fr_1fr] lg:gap-8">
        <div>
          <h3 id="beaulah-results-heading" className="section-title">Competition results</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:gap-4">
            {seasons.map(({ year, results }) => (
              <div key={year} className="rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                <h4 className="text-xl font-bold">{year}</h4>
                <dl className="mt-2 divide-y divide-zinc-800">
                  {results.map(({ event, placing }) => (
                    <div key={event} className="grid grid-cols-[1fr_auto] items-baseline gap-4 py-2.5 text-sm">
                      <dt className="text-zinc-300">{event}</dt>
                      <dd className="font-semibold text-zinc-100">{placing}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>

        <figure className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 lg:mt-11">
          <ResponsivePhoto
            name={podiumPhoto2025.name}
            alt={podiumPhoto2025.alt}
            sizes="(min-width: 1280px) 532px, (min-width: 1024px) 44vw, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="px-4 py-3 text-sm text-zinc-300">{podiumPhoto2025.caption}</figcaption>
        </figure>
      </section>

      <section id="beaulah-comparison" aria-labelledby="beaulah-comparison-heading" className="mt-10 grid items-center gap-5 lg:grid-cols-[0.65fr_1.35fr] lg:gap-10">
        <div>
          <h3 id="beaulah-comparison-heading" className="section-title">Starting point and 2026 check-in</h3>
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
        <h3 id="beaulah-gallery-heading" className="section-title">More photos from the 2026 season</h3>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {gallery.map(({ name, alt, caption }) => (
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
