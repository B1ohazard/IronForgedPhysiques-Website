import Link from "next/link";
import PageIntro from "../components/PageIntro";
import ResponsivePhoto from "../components/ResponsivePhoto";
import ResultsGallery from "../components/ResultsGallery";

const coaches = [
  { name: "Cayleigh Fowles", route: "/team/cayleigh", photo: "cayleigh-home", position: "object-[center_20%]" },
  { name: "Sean Fowles", route: "/team/sean", photo: "sean-home", position: "object-[center_40%]" },
];

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro
        title="Iron Forged Physiques"
        description="Structured training, precision nutrition and data-driven coaching."
      >
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/apply" prefetch={false} className="button-primary">Apply for coaching</Link>
          <Link href="/coaching" prefetch={false} className="button-secondary">Explore coaching</Link>
        </div>
      </PageIntro>

      <div className="mx-auto max-w-6xl space-y-12 px-4 pb-16 sm:px-6 sm:pb-24">
        <section className="grid overflow-hidden rounded-lg border border-zinc-800 md:grid-cols-2">
          <div className="flex items-center p-6 sm:p-9">
            <div>
              <h2 className="text-2xl font-bold text-red-400">Who are we?</h2>
              <p className="mt-4 leading-relaxed text-zinc-200">
                Iron Forged Physiques is a coaching brand for driven individuals
                who want more from their training and nutrition. We combine
                personalised coaching, real-world experience, and consistent
                support to help you build a stronger body and mindset, without
                extremes or guesswork. Whether your goal is confidence,
                performance, or stepping on stage, you’re guided by coaches who
                understand the process and support you at every stage of the
                journey.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-80">
            <ResponsivePhoto name="about" alt="" className="absolute inset-0 size-full object-cover" />
          </div>
        </section>

        <section aria-labelledby="coaches-heading">
          <h2 id="coaches-heading" className="mb-4 text-2xl font-bold">Meet your coaches</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {coaches.map(({ name, route, photo, position }) => (
              <div key={route} className="relative isolate flex aspect-[4/5] items-end overflow-hidden rounded-lg sm:aspect-square">
                <ResponsivePhoto
                  name={photo}
                  alt=""
                  sizes="(min-width: 1152px) 548px, (min-width: 640px) 50vw, 100vw"
                  className={`absolute inset-0 -z-20 size-full object-cover ${position}`}
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 to-transparent" />
                <div className="p-5 sm:p-7">
                  <h3 className="mb-3 text-xl font-bold">{name}</h3>
                  <Link href={route} prefetch={false} className="button-secondary" aria-label={`Learn more about ${name}`}>
                    More info
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="relative isolate flex min-h-60 items-end overflow-hidden rounded-lg sm:min-h-80">
          <ResponsivePhoto
            name="packages"
            alt=""
            sizes="(min-width: 1152px) 1104px, 100vw"
            className="absolute inset-0 -z-20 size-full object-cover object-bottom"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 to-transparent" />
          <div className="p-5 sm:p-7">
            <h2 className="mb-3 text-2xl font-bold">Coaching packages</h2>
            <a href="/pdf/rsapackage.pdf" download className="button-secondary">Download packages (PDF)</a>
          </div>
        </section>

        <section aria-labelledby="results-heading">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 id="results-heading" className="text-2xl font-bold">Client results</h2>
            <Link href="/results" prefetch={false} className="button-secondary">See more results</Link>
          </div>
          <ResultsGallery photoIds={["r1", "b1", "b2", "br1", "c1", "t1"]} />
        </section>

        <ResponsivePhoto
          name="coaches"
          alt=""
          sizes="(min-width: 1152px) 1104px, 100vw"
          className="aspect-[2/1] w-full rounded-lg object-cover object-top"
        />
      </div>
    </main>
  );
}
