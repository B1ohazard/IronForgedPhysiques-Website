import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Content */}
      <section className="h-screen flex items-center justify-center">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-extrabold uppercase tracking-light">
            About Us 
          </h1>

          <p className="mt-6 text-xl md:text-base uppercase tracking-widest text-neutral-400">
            Structured training · Precision nutrition · Data-driven coaching
          </p>
        </div>
      </section>

      {/* About Us */}
      <section>
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="mt-6 text-xl md:text-2xl uppercase tracking-widest text-red-900">
            About Us
          </p>

          <p className="mt-6 text-white text-lg leading-relaxed text-center">
            Iron Forged Physiques is built on one belief: real transformation is
            engineered, not guessed. We’re Sean and Cayleigh Fowles. Between
            coaching clients and competing ourselves, we live inside the process
            every day. That’s why our coaching is practical, structured, and
            brutally outcome-driven. No hype. No generic templates. Just a
            system that produces results when you execute it.
          </p>

          <p className="mt-10 text-xl md:text-2xl uppercase tracking-widest text-red-900">
            The Forge System
          </p>

          <p className="mt-6 text-lg text-white leading-relaxed">
            We built the brand around The Forge because it describes the process
            perfectly. Science is the heat. Technology is the hammer. You are
            the iron. Your plan isn’t a “set-and-forget” PDF. It’s a living
            system. We apply the right training stimulus, set nutrition with
            intent, track the response, and refine until progress becomes
            predictable.
          </p>

          <p className="mt-10 text-xl md:text-2xl uppercase tracking-widest text-red-900">
            How We Coach
          </p>

          <p className="mt-6 text-lg text-white leading-relaxed">
            We coach with precision, not vibes. You get personalised training,
            nutrition, and recovery targets built around your goal, your body,
            your schedule, and your current constraints. We track what matters,
            keep the process simple enough to follow, and adjust based on
            real-world feedback, not theory. The goal isn’t just to change how
            you look for a few weeks. It’s to build strength, discipline, and a
            physique you can sustain.
          </p>

          <p className="mt-10 text-xl md:text-2xl uppercase tracking-widest text-red-900">
            Who We Work With
          </p>

          <p className="mt-6 text-lg  text-white leading-relaxed">
            Iron Forged Physiques is for driven people who want standards and
            measurable outcomes. That includes lifestyle clients who want a
            complete transformation, athletes who want performance with
            structure, and competitors who need detail, accountability, and
            execution at a higher level. If you’re coachable and consistent,
            we’ll give you the tools, the plan, and the pressure to become your
            best.
          </p>

          <p className="mt-10 text-xl md:text-2xl uppercase tracking-widest text-red-900">
            Step Into the Forge
          </p>

          <p className="mt-6 text-lg  text-white leading-relaxed">
            If you’re ready to stop guessing and start executing a proven
            system, apply to work with us.
          </p>

          <div className="mt-20 mb-10 flex justify-center gap-4">
            <Link
              className="border border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-black"
              href="/apply"
            >
              Coaching Sean
            </Link>
            <Link
              className="border border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-black"
              href="/apply"
            >
              Coaching Cay
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
