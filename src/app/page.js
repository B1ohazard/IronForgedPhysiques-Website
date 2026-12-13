import Link from "next/link";
import CoachCards from "../components/CoachCards";
import ResponsivePhoto from "../components/ResponsivePhoto";
import ResultsHighlights from "../components/ResultsHighlights";
import { packagesPdf } from "../lib/coaching";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="relative isolate overflow-hidden border-b border-zinc-800 bg-zinc-950">
        <div className="relative aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[72%]">
          <ResponsivePhoto
            name="coaches"
            alt="Sean and Cayleigh Fowles in the gym"
            sizes="(min-width: 1024px) 72vw, 100vw"
            className="absolute inset-0 size-full object-cover object-[center_30%]"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-transparent to-black/10 lg:bg-linear-to-r lg:from-zinc-950 lg:via-zinc-950/30 lg:to-transparent" />
        </div>

        <div className="site-container relative -mt-6 pb-10 lg:mt-0 lg:flex lg:min-h-[38rem] lg:items-center lg:py-16">
          <div className="max-w-xl xl:max-w-2xl">
            <h1 className="text-[clamp(2.5rem,8vw,6.25rem)] leading-[0.9] font-black tracking-[-0.055em] uppercase">
              <span className="block">Iron Forged{" "}</span>
              <span className="block text-zinc-200">Physiques</span>
            </h1>
            <p className="mt-5 max-w-lg border-l-2 border-red-600 pl-4 text-xl font-semibold leading-snug text-white sm:text-2xl">
              Online physique coaching for lifestyle and competition
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-300">
              Choose Sean or Cayleigh for personalised training and nutrition built around your goals, schedule,
              and training experience.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/apply" prefetch={false} className="button-primary">Apply for coaching</Link>
              <Link href="/coaching" prefetch={false} className="button-secondary">Explore coaching</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="site-container space-y-14 py-12 sm:space-y-20 sm:py-18">
        <section className="grid items-center gap-7 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <ResponsivePhoto
            name="about"
            alt="Sean and Cayleigh wearing Iron Forged Physiques shirts"
            sizes="(min-width: 1280px) 575px, (min-width: 1024px) 47vw, 100vw"
            className="order-2 aspect-[4/3] w-full rounded-xl border border-zinc-800 object-cover object-[center_40%] lg:order-1"
          />
          <div className="order-1 lg:order-2">
            <h2 className="section-title">Who we are</h2>
            <div className="mt-4 max-w-prose space-y-4 leading-relaxed text-zinc-300">
              <p>
                We’re Sean and Cayleigh Fowles, competitive athletes and the coaches behind Iron Forged Physiques.
                Between coaching clients and competing ourselves, we live inside the process every day.
              </p>
              <p>
                The Forge System combines structured training, precise nutrition and consistent feedback. We use
                real-world coaching experience and your check-in data to build a plan you can follow and adjust
                as you progress.
              </p>
            </div>
            <Link href="/about#forge-system" prefetch={false} className="text-link mt-5 inline-block">Read about the Forge System</Link>
          </div>
        </section>

        <section aria-labelledby="goals-heading" className="border-y border-zinc-800 py-8 sm:py-10">
          <h2 id="goals-heading" className="section-title">Coaching for your goal</h2>
          <div className="mt-5 grid divide-y divide-zinc-800 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <article className="pb-5 sm:pr-8 sm:pb-0">
              <h3 className="text-xl font-bold text-red-300">Lifestyle coaching</h3>
              <p className="mt-2 max-w-prose leading-relaxed text-zinc-300">
                Build muscle, lose fat or improve body composition with training and nutrition that fit your routine.
                Full coaching includes flexible meal options and weekly feedback.
              </p>
            </article>
            <article className="pt-5 sm:pt-0 sm:pl-8">
              <h3 className="text-xl font-bold text-red-300">Competition prep</h3>
              <p className="mt-2 max-w-prose leading-relaxed text-zinc-300">
                Get a plan for your off-season and contest prep, with posing feedback, condition checks and peak-week
                support where relevant.
              </p>
            </article>
          </div>
        </section>

        <section id="coaches" aria-labelledby="coaches-heading">
          <h2 id="coaches-heading" className="section-title mb-4">Meet your coaches</h2>
          <CoachCards />
        </section>

        <section className="relative isolate flex min-h-64 items-end overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 sm:min-h-80 sm:items-center">
          <ResponsivePhoto
            name="packages"
            alt=""
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="absolute inset-0 -z-20 size-full object-cover object-right"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/70 to-transparent sm:bg-linear-to-r sm:via-black/80" />
          <div className="max-w-lg p-6 sm:p-9">
            <h2 className="section-title">2027 coaching packages</h2>
            <p className="mt-2 max-w-sm leading-relaxed text-zinc-200">
              Compare full coaching, couples coaching, training only and a once-off nutrition blueprint.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link href="/coaching#packages" prefetch={false} className="button-primary">Compare packages</Link>
              <a href={packagesPdf.href} download={packagesPdf.filename} className="text-link text-sm">Download the RSA guide (PDF)</a>
            </div>
          </div>
        </section>

        <section aria-labelledby="results-heading">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 id="results-heading" className="section-title">Client results</h2>
            <Link href="/results" prefetch={false} className="text-link">View the results gallery</Link>
          </div>
          <ResultsHighlights />
        </section>
      </div>
    </main>
  );
}
