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
        description="Structured training · Precision nutrition · Data-driven coaching"
      >
        <p className="mt-5 max-w-2xl leading-relaxed text-zinc-300">
          We’re Sean and Cayleigh Fowles. We built Iron Forged Physiques around the belief that real transformation
          takes a clear plan and consistent execution. Between coaching clients and competing ourselves, we live
          inside the process every day. That’s why our online coaching is practical, structured and focused on
          measurable outcomes.
        </p>
      </PageIntro>

      <section id="forge-system" className="grid items-center gap-7 md:grid-cols-[1fr_1.08fr] lg:gap-12">
        <div>
          <h2 className="section-title">The Forge System</h2>
          <div className="mt-4 max-w-prose space-y-4 leading-relaxed text-zinc-300">
            <p>
              We built the brand around The Forge because it describes the process perfectly. Science is the heat.
              Technology is the hammer. You are the iron.
            </p>
            <p>
              In full coaching, your plan evolves as you progress. We apply the right training stimulus, set nutrition
              with intent and track your response. Your weekly check-ins help us decide when to refine the plan and what
              to focus on next.
            </p>
          </div>
        </div>
        <ResponsivePhoto
          name="coaches-portrait"
          alt="Iron Forged Physiques coaches Sean and Cayleigh Fowles in team shirts"
          sizes="(min-width: 1280px) 570px, (min-width: 768px) 50vw, 100vw"
          className="h-auto w-full rounded-xl border border-zinc-800"
          priority
        />
      </section>

      <section className="my-10 grid gap-6 border-y border-zinc-800 py-8 sm:my-14 sm:grid-cols-2 sm:py-10">
        <div>
          <h2 className="section-title">How we coach</h2>
          <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">
            You get personalised training, nutrition and recovery targets built around your goals, your body, your
            schedule and your current constraints. We keep the process simple enough to follow and use your training
            logs, check-ins and recovery feedback to make adjustments.
          </p>
          <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">
            The goal is to build strength, discipline and a physique you can sustain.
          </p>
        </div>
        <div>
          <h2 className="section-title">Who we work with</h2>
          <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">
            Iron Forged Physiques is for driven people who want high standards and measurable results. That includes
            lifestyle clients who want a complete transformation, athletes who want more structure around their
            performance, and competitors who need detail and accountability through an off-season or contest prep.
          </p>
          <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">
            If you’re coachable and consistent, we’ll give you a clear plan and the tools to put it into practice.
          </p>
          <Link href="/coaching" prefetch={false} className="text-link mt-4 inline-block">See what coaching includes</Link>
        </div>
      </section>

      <section id="coaches" aria-labelledby="coaches-heading">
        <h2 id="coaches-heading" className="section-title mb-4">Meet the coaches</h2>
        <CoachCards />
      </section>

      <section aria-labelledby="apply-heading" className="mt-10 rounded-xl border border-zinc-800 border-l-red-700 bg-zinc-950 p-5 sm:mt-14 sm:p-7">
        <h2 id="apply-heading" className="section-title">Step into the Forge</h2>
        <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">
          Share what you’re working towards when you apply. Your coach will help you choose the right level of support.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/apply?coach=sean" prefetch={false} className="button-primary">Apply with Sean</Link>
          <Link href="/apply?coach=cayleigh" prefetch={false} className="button-primary">Apply with Cayleigh</Link>
        </div>
      </section>
    </main>
  );
}
