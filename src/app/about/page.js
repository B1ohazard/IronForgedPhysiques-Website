import Link from "next/link";
import PageIntro from "../../components/PageIntro";

export const metadata = {
  title: "About Us",
  description: "Meet the coaches behind Iron Forged Physiques and learn how they build personalised training and nutrition plans.",
};

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen max-w-6xl px-4 pb-16 sm:px-6">
      <PageIntro
        title="About Us"
        description="Structured training, precision nutrition and data-driven coaching."
      />

      {/* About Us */}
      <section>
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="mt-6 text-white text-lg leading-relaxed text-center">
            Iron Forged Physiques is built on one belief: real transformation is
            engineered, not guessed. We’re Sean and Cayleigh Fowles. Between
            coaching clients and competing ourselves, we live inside the process
            every day. That’s why our coaching is practical, structured, and
            brutally outcome-driven. No hype. No generic templates. Just a
            system that produces results when you execute it.
          </p>

          <h2 className="mt-10 text-xl md:text-2xl uppercase tracking-widest text-red-400">
            The Forge System
          </h2>

          <p className="mt-6 text-lg text-white leading-relaxed">
            We built the brand around The Forge because it describes the process
            perfectly. Science is the heat. Technology is the hammer. You are
            the iron. Your plan isn’t a “set-and-forget” PDF. It’s a living
            system. We apply the right training stimulus, set nutrition with
            intent, track the response, and refine until progress becomes
            predictable.
          </p>

          <h2 className="mt-10 text-xl md:text-2xl uppercase tracking-widest text-red-400">
            How We Coach
          </h2>

          <p className="mt-6 text-lg text-white leading-relaxed">
            We coach with precision, not vibes. You get personalised training,
            nutrition, and recovery targets built around your goal, your body,
            your schedule, and your current constraints. We track what matters,
            keep the process simple enough to follow, and adjust based on
            real-world feedback, not theory. The goal isn’t just to change how
            you look for a few weeks. It’s to build strength, discipline, and a
            physique you can sustain.
          </p>

          <h2 className="mt-10 text-xl md:text-2xl uppercase tracking-widest text-red-400">
            Who We Work With
          </h2>

          <p className="mt-6 text-lg  text-white leading-relaxed">
            Iron Forged Physiques is for driven people who want standards and
            measurable outcomes. That includes lifestyle clients who want a
            complete transformation, athletes who want performance with
            structure, and competitors who need detail, accountability, and
            execution at a higher level. If you’re coachable and consistent,
            we’ll give you the tools, the plan, and the pressure to become your
            best.
          </p>

          <h2 className="mt-10 text-xl md:text-2xl uppercase tracking-widest text-red-400">
            Step Into the Forge
          </h2>

          <p className="mt-6 text-lg  text-white leading-relaxed">
            If you’re ready to stop guessing and start executing a proven
            system, apply to work with us.
          </p>

          <div className="mt-10">
            <Link href="/apply" prefetch={false} className="button-primary">Apply for coaching</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
