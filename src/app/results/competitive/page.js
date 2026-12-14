import Link from "next/link";
import BeaulahCaseStudy from "../../../components/BeaulahCaseStudy";
import CompetitionResults from "../../../components/CompetitionResults";
import PageIntro from "../../../components/PageIntro";
import ResponsivePhoto from "../../../components/ResponsivePhoto";
import ResultsGallery from "../../../components/ResultsGallery";
import ResultsNavigation from "../../../components/ResultsNavigation";
import { bridgetResult, competitionTotals, ronanStory } from "../../../lib/clientStories";
import { coaches } from "../../../lib/coaches";

export const metadata = {
  title: "Competitive Results",
  description: "See Iron Forged Physiques clients’ competition wins, placings and prep stories.",
};

function CompetitionRecord() {
  return (
    <section aria-labelledby="beaulah-results-heading">
      <h2 id="beaulah-results-heading" className="section-title">Client wins and placings</h2>
      <p className="mt-2 text-sm text-zinc-300">2025–2026 combined</p>
      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {competitionTotals.map(({ label, count }) => (
          <div key={label} className="flex flex-col gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-4 sm:p-5">
            <dt className="text-sm font-semibold text-zinc-200 sm:text-base">{label}</dt>
            <dd className="order-first text-4xl font-black leading-none text-red-200 tabular-nums sm:text-5xl">{count}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function RonanCaseStudy() {
  const { id, name, description, results, leadPhoto } = ronanStory;

  return (
    <article id={id} aria-labelledby="ronan-heading" className="grid items-center gap-6 border-t border-zinc-800 pt-8 sm:pt-10 lg:grid-cols-[1.15fr_0.9fr] lg:gap-10">
      <div>
        <h3 id="ronan-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">{name}</h3>
        <p className="mt-4 max-w-prose leading-relaxed text-zinc-300">{description}</p>
        <CompetitionResults id={id} results={results} />
      </div>
      <ResponsivePhoto
        name={leadPhoto.name}
        alt={leadPhoto.alt}
        sizes="(min-width: 1280px) 510px, (min-width: 1024px) 44vw, 100vw"
        className="aspect-[4/3] w-full rounded-xl border border-zinc-800 bg-zinc-900 object-contain"
      />
    </article>
  );
}

function BridgetResult() {
  const { id, name, results, photo } = bridgetResult;

  return (
    <article id={id} aria-labelledby="bridget-heading" className="grid max-w-2xl grid-cols-[5rem_minmax(0,1fr)] items-center gap-x-4 rounded-xl border border-zinc-800 bg-zinc-950 p-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-6">
      <ResponsivePhoto
        name={photo.name}
        alt={photo.alt}
        sizes="(min-width: 640px) 160px, 80px"
        className="h-auto w-full rounded-lg sm:row-span-2"
      />
      <header className="sm:self-end">
        <h3 id="bridget-heading" className="text-xl font-bold sm:text-2xl">{name}</h3>
        <p className="mt-1 text-sm text-zinc-300">Coached by Cayleigh</p>
      </header>
      <div className="col-span-2 sm:col-span-1 sm:self-start">
        <CompetitionResults id={id} results={results} />
        <Link href="/apply?coach=cayleigh" prefetch={false} className="text-link mt-3 inline-block text-sm">Apply for coaching with Cayleigh</Link>
      </div>
    </article>
  );
}

export default function CompetitiveResultsPage() {
  return (
    <>
      <PageIntro
        title="Competitive results"
        description="Our clients and coaches have won South African Championship titles in Women’s Physique, Body Fitness, Classic Bodybuilding and Wellness."
      />
      <ResultsNavigation current="competitive" />

      <CompetitionRecord />

      <section aria-labelledby="competitive-stories-heading" className="mt-12 sm:mt-16">
        <h2 id="competitive-stories-heading" className="section-title mb-5 sm:mb-7">Competition stories</h2>
        <div className="space-y-8 sm:space-y-10">
          <BeaulahCaseStudy />
          <RonanCaseStudy />
          <BridgetResult />
        </div>
      </section>

      <section id="beaulah-gallery-heading" aria-label="Competition gallery" className="mt-12 sm:mt-16">
        <ResultsGallery />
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
