import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Content */}
      <section className="h-screen flex items-center justify-center">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-extrabold uppercase tracking-light">
            Cayleigh Fowles
          </h1>

          <p className="mt-6 text-xl md:text-base uppercase tracking-widest text-neutral-400">
            Structured training · Precision nutrition · Data-driven coaching
          </p>
        </div>
      </section>

      {/* Who am I?*/}
      <section className="grid grid-cols-1 md:grid-cols-2 py-10 min-h-175 gap-y-10 md:gap-x-12">
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="mt-6 text-2xl text-red-900 font-bold">Who Am I?</h2>

          <p className="mt-6 text-lg text-white leading-relaxed">
            I’m Cay - a coach, competitor, and someone who’s lived both sides of
            transformation. I started training at 17, and over the last decade
            I’ve built a deep obsession with what it takes to change a body:
            training with intent, eating with structure, and staying consistent
            long enough for it to compound. My competitive journey took me from
            bikini to Wellness, and I earned a top ranking at SA Champs, not
            because I’m “talented”, but because I stayed disciplined and kept
            evolving. That same standard is what I bring into coaching:
            practical systems, high accountability, and a focus on long-term
            progress. Before fitness became my life, I struggled with my weight
            through most of high school and didn’t play much sport beyond what
            was compulsory. In Grade 11 I joined the P.E.T (Proper Eating
            Training) program, where I learned the basics of proper nutrition
            and portion control. That was the shift. Not just losing weight, but
            learning how to build habits around quality nutrition and
            self-respect. Now I use that experience to help others do the same,
            with a plan that’s realistic, structured, and built to last.
          </p>
        </div>

        {/* Image */}
        <div
          className="min-h-100 md:min-h-130 bg-cover bg-position-[center_10%]"
          style={{ backgroundImage: "url('/images/cayleigh/c1.jpg')" }}
        ></div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 min-h-175 gap-4">
        {/* Second Image */}
        <div
          className="min-h-100 md:min-h-130 bg-cover bg-position-[center_10%]"
          style={{ backgroundImage: "url('/images/cayleigh/c2.jpg')" }}
        ></div>

        <div className="mt-10 flex items-center justify-center">
          <a
            className="border border-white px-9 py-3 text-lg font-semibold text-white hover:bg-white hover:text-black"
            href="mailto:cay@ironforgedphysiques.com"
          >
            Contact Cayleigh
          </a>
        </div>
      </section>
    </main>
  );
}
