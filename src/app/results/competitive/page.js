import Link from "next/link";
import BeaulahCaseStudy from "../../../components/BeaulahCaseStudy";
import PageIntro from "../../../components/PageIntro";
import ResponsivePhoto from "../../../components/ResponsivePhoto";
import ResultsGallery from "../../../components/ResultsGallery";
import ResultsNavigation from "../../../components/ResultsNavigation";
import { competitiveStories, ronanStory } from "../../../lib/clientStories";
import { coaches } from "../../../lib/coaches";

export const metadata = {
  title: "Competitive Results",
  description: "See Iron Forged Physiques clients’ competition wins, placings and prep stories.",
};

const resultsByYear = new Map();

for (const { id, name, seasons } of competitiveStories) {
  for (const { year, results } of seasons) {
    const entries = results.map((result) => ({ ...result, athlete: name, storyId: id }));
    resultsByYear.set(year, [...(resultsByYear.get(year) ?? []), ...entries]);
  }
}

const seasons = [...resultsByYear].sort(([firstYear], [secondYear]) => secondYear - firstYear);

function CompetitionRecord() {
  return (
    <section aria-labelledby="beaulah-results-heading">
      <h2 id="beaulah-results-heading" className="section-title">Client wins and placings</h2>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {seasons.map(([year, results]) => (
          <div key={year} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 sm:p-5">
            <h3 className="text-xl font-bold">{year}</h3>
            <dl className="mt-2 divide-y divide-zinc-800">
              {results.map(({ event, placing, athlete, storyId }) => (
                <div key={`${storyId}-${event}`} className="grid grid-cols-[1fr_auto] gap-4 py-3 text-sm">
                  <dt>
                    <p className="font-semibold text-zinc-100">{event}</p>
                    <a href={`#${storyId}`} className="text-link mt-1 inline-block">{athlete}</a>
                  </dt>
                  <dd className="font-semibold text-red-200">{placing}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-lg border border-zinc-800 border-l-red-700 bg-zinc-950 p-4 sm:p-5">
        <h3 className="font-bold">2025 team recap</h3>
        <p className="mt-2 max-w-prose leading-relaxed text-zinc-300">
          At the South African Championships, the team recorded two class wins, one second place and three third places.
          The season also included wins at the KwaZulu-Natal Championships and the NPC Natural overall title.
        </p>
        <a href="https://www.instagram.com/p/DO5A1xvirff/" className="text-link mt-3 inline-block text-sm">
          Read Sean’s 2025 team recap
        </a>
      </div>
    </section>
  );
}

function RonanCaseStudy() {
  const { id, title, division, leadPhoto, recap } = ronanStory;

  return (
    <article id={id} aria-labelledby="ronan-heading" className="grid items-center gap-6 border-t border-zinc-800 pt-8 sm:pt-10 lg:grid-cols-[1.15fr_0.9fr] lg:gap-10">
      <header>
        <p className="text-sm font-semibold text-red-300">{division} · Coached by Sean</p>
        <h3 id="ronan-heading" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h3>
        <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">
          Ronan and Sean spent a full year preparing for the stage. At the August 2025 NPC Natural,
          Ronan won Men’s Physique Class C and went on to take the overall title.
        </p>
        <a href={recap} className="text-link mt-4 inline-block text-sm">Read Sean’s recap of Ronan’s win</a>
      </header>
      <figure className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
        <ResponsivePhoto
          name={leadPhoto.name}
          alt={leadPhoto.alt}
          sizes="(min-width: 1280px) 510px, (min-width: 1024px) 44vw, 100vw"
          className="aspect-[4/3] w-full bg-zinc-900 object-contain"
        />
        <figcaption className="px-4 py-3 text-sm text-zinc-300">{leadPhoto.caption}</figcaption>
      </figure>
    </article>
  );
}

export default function CompetitiveResultsPage() {
  return (
    <>
      <PageIntro
        title="Competitive results"
        description="Competition wins, stage placings and the client stories behind them."
      />
      <ResultsNavigation current="competitive" />

      <CompetitionRecord />

      <section aria-labelledby="competitive-stories-heading" className="mt-12 sm:mt-16">
        <h2 id="competitive-stories-heading" className="section-title mb-5 sm:mb-7">Competition stories</h2>
        <div className="space-y-8 sm:space-y-10">
          <BeaulahCaseStudy />
          <RonanCaseStudy />
        </div>
      </section>

      <section aria-labelledby="gallery-heading" className="mt-12 sm:mt-16">
        <h2 id="gallery-heading" className="section-title mb-4">Competition gallery</h2>
        <ResultsGallery photoIds={["r1", "b1", "b2", "br2", "c1"]} />
      </section>

      <section aria-labelledby="coach-results-heading" className="mt-12 sm:mt-16">
        <h2 id="coach-results-heading" className="section-title">Coach results</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {coaches.map(({ id, name, achievements }) => (
            <article key={id} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 sm:p-5">
              <h3 className="text-xl font-bold">
                <Link href={`/team/${id}`} prefetch={false} className="text-link">{name}</Link>
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-zinc-300 marker:text-red-400">
                {achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
