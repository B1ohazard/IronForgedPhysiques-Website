import PageIntro from "../../../components/PageIntro";
import ResponsivePhoto from "../../../components/ResponsivePhoto";
import ResultsNavigation from "../../../components/ResultsNavigation";
import { featuredLifestyleTransformations, lifestyleStories, lifestyleTransformations } from "../../../lib/clientStories";
import photos from "../../../lib/photos.json";

export const metadata = {
  title: "Lifestyle Results",
  description: "See how Iron Forged Physiques lifestyle clients have progressed, with coaching stories and before-and-after photos.",
};

const comparisonAngles = ["front", "side", "back"];

function ComparisonPhotos({ name, comparisonPhotos }) {
  return (
    <div className="grid grid-cols-2 gap-px border-t border-zinc-800 bg-zinc-800 lg:grid-cols-[2fr_1fr]">
      {comparisonAngles.map((angle) => {
        const photo = comparisonPhotos[angle];
        const primary = angle === "front";

        return (
          <a
            key={angle}
            href={`/images/optimized/${photo}-${photos[photo].widths.at(-1)}.webp`}
            className={`block bg-zinc-900 hover:brightness-110 focus-visible:outline-offset-[-3px] ${primary ? "col-span-2 lg:col-span-1 lg:row-span-2" : ""}`}
          >
            <ResponsivePhoto
              name={photo}
              alt={`${name}’s ${angle} before-and-after comparison`}
              sizes={primary
                ? "(min-width: 1280px) 392px, (min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw"
                : "(min-width: 1280px) 196px, (min-width: 1024px) 16vw, (min-width: 768px) 24vw, 50vw"}
              className="aspect-[4/5] w-full object-contain"
            />
          </a>
        );
      })}
    </div>
  );
}

export default function LifestyleResultsPage() {
  return (
    <>
      <PageIntro
        title="Lifestyle results"
        description="See how clients made progress while fitting training and nutrition around work, family and the rest of life."
      />
      <ResultsNavigation current="lifestyle" />

      <section aria-labelledby="lifestyle-stories-heading">
        <h2 id="lifestyle-stories-heading" className="section-title">Lifestyle stories</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 md:gap-6">
          {lifestyleStories.map(({ id, title, result, description, highlights, closing, photos: comparisonPhotos }) => (
            <article
              key={id}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
            >
              <div className="p-5 sm:p-6 md:flex-1">
                <h3 id={`${id}-heading`} className="text-xl font-bold sm:text-2xl">{title}</h3>
                <p className="mt-2 font-semibold text-red-200">{result}</p>
                <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">{description}</p>
                <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 leading-relaxed text-zinc-300">
                  {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">{closing}</p>
              </div>
              <ComparisonPhotos name={title} comparisonPhotos={comparisonPhotos} />
            </article>
          ))}
        </div>
      </section>

      <section id="transformations" aria-labelledby="transformations-heading" className="mt-12 sm:mt-16">
        <h2 id="transformations-heading" className="section-title">Client transformations</h2>
        <p className="mt-2 text-sm text-zinc-300">Select a photo to view it full size.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2 md:gap-6">
          {featuredLifestyleTransformations.map(({ id, name, duration, startWeight, checkInWeight, photos: comparisonPhotos }) => (
            <article
              key={id}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
            >
              <header className="px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 id={`${id}-heading`} className="text-xl font-bold">{name}</h3>
                  <p className="text-sm text-zinc-300">{duration}</p>
                </div>
                <p className="mt-1 font-semibold text-red-200">{startWeight} to {checkInWeight}</p>
              </header>
              <ComparisonPhotos name={name} comparisonPhotos={comparisonPhotos} />
            </article>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
          {lifestyleTransformations.map(({ photo, alt, caption }) => (
            <a
              key={photo}
              href={`/images/optimized/${photo}-${photos[photo].widths.at(-1)}.webp`}
              className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 hover:border-red-400"
            >
              <ResponsivePhoto
                name={photo}
                alt={alt}
                sizes="(min-width: 1280px) 288px, (min-width: 1024px) 25vw, 50vw"
                className="aspect-[4/5] w-full bg-zinc-900 object-contain"
              />
              <p className="border-t border-zinc-800 px-3 py-2.5 text-sm font-medium text-zinc-200">{caption}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
