import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Content */}
      <section className="h-screen flex items-center justify-center">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-extrabold uppercase tracking-light">
            Sean Fowles
          </h1>

          <p className="mt-6 text-xl md:text-base uppercase tracking-widest text-neutral-400">
            Structured training · Precision nutrition · Data-driven coaching
          </p>
        </div>
      </section>

      {/* Who am I?*/}
      <section className="grid grid-cols-1 md:grid-cols-2 py-10 min-h-175 gap-y-10 md:gap-x-12">
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="text-3xl text-red-900 font-bold text-center">Who Am I?</h2>

          <p className="mt-6 text-lg text-white leading-relaxed text-center">
            I’m Sean. A coach, competitor, and lifelong student of performance.
            I hold diplomas in Food and Nutritional Science and Exercise
            Science, and I later completed a degree in Software Engineering. I’m
            obsessive about learning and systems, because better coaching comes
            from better thinking, not hype. I’ve worked across the fitness and
            nutrition space, from personal training at Virgin Active to private
            gym coaching, and I’ve spent over a decade building my online
            coaching business alongside full-time work and full-time studies.
            I’ve coached clients through lifestyle transformations and
            competitive prep, and I’m known for structure, precision, and
            accountability, the things that actually move the needle. I’ve been
            competitive since childhood. I raced motocross for 12 years and I’ve
            trained in bodybuilding for over 15. An injury forced me to pivot
            from motocross, but the mindset didn’t change, it just got
            redirected. That’s the core of how I coach: setbacks aren’t a reason
            to stall, they’re a reason to build something stronger and keep
            moving forward.
          </p>
        </div>

        {/* Image */}
        <div
          className="min-h-100 md:min-h-130 bg-cover bg-position-[center_10%]"
          style={{ backgroundImage: "url('/images/sean/s1.jpg')" }}
        ></div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 min-h-175 gap-4">
        {/* Second Image */}
        <div
          className="min-h-100 md:min-h-130 bg-cover bg-position-[center_20%]"
          style={{ backgroundImage: "url('/images/sean/s2.jpg')" }}
        ></div>

        <div className="mt-10 flex items-center justify-center">
          <a
            className="border border-white px-9 py-3 text-lg font-semibold text-white hover:bg-white hover:text-black"
            href="mailto:sean@ironforgedphysiques.com"
          >
            Contact Sean
          </a>
        </div>
      </section>
    </main>
  );
}
