import Link from "next/link";
import PageIntro from "../../../components/PageIntro";
import ResponsivePhoto from "../../../components/ResponsivePhoto";

export const metadata = {
  title: "Sean Fowles",
  description: "Meet Sean Fowles, a physique coach and co-founder of Iron Forged Physiques.",
};

export default function SeanPage() {
  return (
    <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen max-w-6xl px-4 pb-16 sm:px-6">
      <PageIntro
        title="Sean Fowles"
        description="Structured training, precision nutrition and data-driven coaching."
      />

      {/* Who am I?*/}
      <section className="grid grid-cols-1 md:grid-cols-2 py-8 gap-y-10 md:gap-x-12">
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="text-3xl text-red-400 font-bold text-center">Who Am I?</h2>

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
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-auto md:min-h-96">
          <ResponsivePhoto
            name="sean-1"
            alt=""
            className="absolute inset-0 size-full object-cover object-[center_10%]"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Second Image */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-auto md:min-h-96">
          <ResponsivePhoto
            name="sean-2"
            alt=""
            className="absolute inset-0 size-full object-cover object-[center_10%]"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link href="/apply" prefetch={false} className="button-primary">Apply for coaching</Link>
          <a
            className="button-secondary"
            href="mailto:sean@ironforgedphysiques.com"
          >
            Contact Sean
          </a>
        </div>
      </section>
    </main>
  );
}
