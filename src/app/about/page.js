import Link from "next/link";
import CoachCards from "../../components/CoachCards";
import PageIntro from "../../components/PageIntro";
import ResponsivePhoto from "../../components/ResponsivePhoto";

export const metadata = {
  title: "About Sean and Cayleigh Fowles",
  description: "Meet the South African champions and co-founders behind the Forge System and Iron Forged Physiques online coaching.",
};

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1} className="site-container pb-16 sm:pb-24">
      <PageIntro
        title="About Iron Forged Physiques"
        description="We’re Sean and Cayleigh Fowles. We coach clients online, from lifestyle transformations to competitive bodybuilding and Wellness."
      />

      <section id="forge-system" className="grid items-center gap-7 md:grid-cols-[1fr_1.08fr] lg:gap-12">
        <div>
          <h2 className="section-title">The Forge System</h2>
          <div className="mt-4 max-w-prose space-y-4 leading-relaxed text-zinc-300">
            <p>
              We built the brand around The Forge because it describes the process. Science is the heat.
              Technology is the hammer. You are the iron.
            </p>
            <p>
              For clients in full coaching, the plan evolves as you progress. We apply the right training stimulus,
              set nutrition with intent, track the response, and adjust based on evidence from your weekly check-in.
            </p>
            <p>
              Between coaching clients and competing ourselves, we live inside this process every day.
              That experience shapes the practical systems, structure and accountability we bring to each plan.
            </p>
          </div>
        </div>
        <ResponsivePhoto
          name="about"
          alt="Iron Forged Physiques co-founders Sean and Cayleigh Fowles"
          sizes="(min-width: 1280px) 570px, (min-width: 768px) 50vw, 100vw"
          className="aspect-[4/3] w-full rounded-xl border border-zinc-800 object-cover"
        />
      </section>

      <section className="my-10 grid gap-6 border-y border-zinc-800 py-8 sm:my-14 sm:grid-cols-2 sm:py-10">
        <div>
          <h2 className="section-title">How we coach</h2>
          <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">
            Your training, nutrition and recovery targets are built around your goals, body, schedule and experience.
            We use training logs, check-ins and recovery feedback to decide what to adjust and when. The goal is to
            build strength, discipline and a physique you can sustain.
          </p>
        </div>
        <div>
          <h2 className="section-title">Who we work with</h2>
          <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">
            We work with lifestyle clients who want a lasting transformation, athletes who want more structure,
            and competitors who need detailed support through an off-season or contest prep.
          </p>
          <Link href="/coaching" prefetch={false} className="text-link mt-4 inline-block">See what coaching includes</Link>
        </div>
      </section>

      <section id="coaches" aria-labelledby="coaches-heading">
        <h2 id="coaches-heading" className="section-title mb-4">Meet the coaches</h2>
        <CoachCards />
      </section>
    </main>
  );
}
