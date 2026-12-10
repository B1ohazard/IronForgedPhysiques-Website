import Link from "next/link";
import PageIntro from "../../../components/PageIntro";
import ResponsivePhoto from "../../../components/ResponsivePhoto";

export const metadata = {
  title: "Cayleigh Fowles",
  description: "Meet Cayleigh Fowles, a physique coach and co-founder of Iron Forged Physiques.",
};

export default function CayleighPage() {
  return (
    <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen max-w-6xl px-4 pb-16 sm:px-6">
      <PageIntro
        title="Cayleigh Fowles"
        description="Structured training, precision nutrition and data-driven coaching."
      />

      {/* Who am I?*/}
      <section className="grid grid-cols-1 md:grid-cols-2 py-8 gap-y-10 md:gap-x-12">
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="mt-6 text-2xl text-red-400 font-bold">Who Am I?</h2>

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
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-auto md:min-h-96">
          <ResponsivePhoto
            name="cayleigh-1"
            alt=""
            className="absolute inset-0 size-full object-cover object-[center_10%]"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Second Image */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-auto md:min-h-96">
          <ResponsivePhoto
            name="cayleigh-2"
            alt=""
            className="absolute inset-0 size-full object-cover object-[center_10%]"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link href="/apply" prefetch={false} className="button-primary">Apply for coaching</Link>
          <a
            className="button-secondary"
            href="mailto:cay@ironforgedphysiques.com"
          >
            Contact Cayleigh
          </a>
        </div>
      </section>
    </main>
  );
}
