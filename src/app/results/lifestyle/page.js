import PageIntro from "../../../components/PageIntro";
import ResponsivePhoto from "../../../components/ResponsivePhoto";
import ResultsNavigation from "../../../components/ResultsNavigation";
import { lifestyleStories, lifestyleTransformations } from "../../../lib/clientStories";
import photos from "../../../lib/photos.json";

export const metadata = {
  title: "Lifestyle Results",
  description: "See how Iron Forged Physiques lifestyle clients have progressed, with coaching stories and before-and-after photos.",
};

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
          {lifestyleStories.map(({ id, name, title, result, description, photo, alt, recap }) => (
            <article
              key={id}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
            >
              <div className="flex flex-1 flex-col items-start p-5 sm:p-6">
                <h3 id={`${id}-heading`} className="text-xl font-bold sm:text-2xl">{title}</h3>
                <p className="mt-2 font-semibold text-red-200">{result}</p>
                <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">{description}</p>
                <a href={recap} className="text-link mt-auto pt-4 text-sm">View {name}’s original progress post</a>
              </div>
              <ResponsivePhoto
                name={photo}
                alt={alt}
                sizes="(min-width: 1024px) 360px, (min-width: 768px) 40vw, 100vw"
                className="aspect-[4/5] w-full border-t border-zinc-800 bg-zinc-900 object-contain md:aspect-[4/3]"
              />
            </article>
          ))}
        </div>
      </section>

      <section id="transformations" aria-labelledby="transformations-heading" className="mt-12 sm:mt-16">
        <h2 id="transformations-heading" className="section-title">Client transformations</h2>
        <p className="mt-2 text-sm text-zinc-300">Select a comparison to view it full size.</p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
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
