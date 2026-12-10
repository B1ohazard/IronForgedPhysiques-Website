import Link from "next/link";
import PageIntro from "../../components/PageIntro";
import ResponsivePhoto from "../../components/ResponsivePhoto";

export const metadata = {
  title: "Coaching",
  description: "Explore personalised training, nutrition and physique coaching with Iron Forged Physiques.",
};

export default function CoachingPage() {
  return (
    <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen max-w-6xl px-4 pb-16 sm:px-6">
      <PageIntro
        title="Coaching"
        description="Structured training, precision nutrition and data-driven coaching."
      />

      {/* Who we Coach */}
      <section className="grid grid-cols-1 md:grid-cols-2 py-8 gap-y-10 md:gap-x-12">
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="text-3xl text-red-400 font-bold uppercase text-center">
            Who We Coach
          </h2>

          <p className="mt-2 text-lg text-white leading-relaxed text-center">
            Most people don’t start perfect, we just need coachability and
            consistency.
          </p>

          <h3 className="mt-10 text-xl text-red-400 font-bold text-center">
            You’re a good fit if you:
          </h3>

          <ul className="mt-3 text-lg text-center">
            <li>Want a structured plan and clear weekly targets</li>
            <li>Can be consistent most days, even with a busy schedule</li>
            <li>Are open to accountability and feedback</li>
            <li>Care about long-term progress, not quick fixes</li>
          </ul>

          <h4 className="mt-5 text-xl text-red-400 font-bold text-center">
            You’re not a good fit if you:
          </h4>

          <ul className="mt-3 text-lg text-center">
            <li>Want a plan but don’t want to follow it</li>
            <li>Change goals every week or expect instant results</li>
            <li>Avoid tracking anything but still want “precision” coaching</li>
          </ul>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-auto md:min-h-96">
          <ResponsivePhoto
            name="coaching-1"
            alt=""
            className="absolute inset-0 size-full object-cover object-[center_33%]"
          />
        </div>
      </section>

      {/* What you Get */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-auto md:min-h-96">
          <ResponsivePhoto
            name="coaching-2"
            alt=""
            className="absolute inset-0 size-full object-cover object-top"
          />
        </div>
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="text-3xl text-red-400 font-bold uppercase text-center">
            What You Get
          </h2>

          <p className="mt-2 text-lg text-white leading-relaxed uppercase text-center">
            The Forge Protocol
          </p>

          <ul className="mt-3 text-lg text-center">
            <li>
              Assessment Phase: Using data and tech to establish baseline
              metrics
            </li>
            <li>
              Plan Creation: Evidence-based, customised nutrition and training
              plans.
            </li>
            <li>
              Execution with Precision: Leveraging tracking tools and regular
              refinements
            </li>
            <li>
              Resilience Refinement: Building physical and mental discipline
              over time
            </li>
          </ul>
        </div>
      </section>

      {/* How it Works */}
      <section className="grid grid-cols-1 md:grid-cols-2 py-8 gap-y-10 md:gap-x-12">
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="text-3xl text-red-400 font-bold uppercase text-center">
            How It Works
          </h2>

          <p className="mt-2 text-lg text-white leading-relaxed text-center">
            Most people don’t start perfect, we just need coachability and
            consistency.
          </p>

          <h3 className="mt-10 text-xl text-red-400 font-bold text-center">
            You’re a good fit if you:
          </h3>

          <ul className="mt-3 text-lg text-center">
            <li>Want a structured plan and clear weekly targets</li>
            <li>Can be consistent most days, even with a busy schedule</li>
            <li>Are open to accountability and feedback</li>
            <li>Care about long-term progress, not quick fixes</li>
          </ul>

          <h4 className="mt-5 text-xl text-red-400 font-bold text-center">
            You’re not a good fit if you:
          </h4>

          <ul className="mt-3 text-lg text-center">
            <li>Want a plan but don’t want to follow it</li>
            <li>Change goals every week or expect instant results</li>
            <li>Avoid tracking anything but still want “precision” coaching</li>
          </ul>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-auto md:min-h-96">
          <ResponsivePhoto
            name="coaching-3"
            alt=""
            className="absolute inset-0 size-full object-cover object-center"
          />
        </div>
      </section>

      {/* Packages Preview */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-auto md:min-h-96">
          <ResponsivePhoto
            name="coaching-5"
            alt=""
            className="absolute inset-0 size-full object-cover object-[center_65%]"
          />
        </div>
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="text-3xl text-red-400 font-bold text-center">
            Packages Preview
          </h2>

          <p className="mt-2 text-lg text-white leading-relaxed text-center">
            Best Fit for Your Needs
          </p>

          <ul className="mt-3 text-lg text-center">
            <li>
              Once Off Plans: Bespoke plans created for your needs to be run for
              a 12 week period
            </li>
            <li>
              Lifestyle Coaching: Developed around the lifestyle client with
              built in flexibility to cater for busy people
            </li>
            <li>
              Competitive Coaching: Specifically for competitve athletes who are serious about results 
            </li>
            <li>
              Optional Additions: Training only, Nutrition only, Couples packages
            </li>
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              className="button-secondary"
              href="/pdf/rsapackage.pdf"
              download
            >
              Download packages (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Proof + CTA */}
      <section className="grid grid-cols-1 md:grid-cols-2 py-8 gap-y-10 md:gap-x-12">
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="text-3xl text-red-400 font-bold text-center">Proof</h2>

          <p className="mt-2 text-lg text-white leading-relaxed text-center">
            Multiple SA titles, countless lifestyle transformations, decades of experiences
          </p>

          <h3 className="mt-10 text-xl text-red-400 font-bold uppercase text-center">
            Join The Forge
          </h3>

          <p className="mt-3 text-lg text-white text-center">
            Stop second guessing your progress, put yourself first
          </p>

          
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/apply" prefetch={false} className="button-primary">Apply for coaching</Link>
            <a
              className="button-secondary"
              href="mailto:sean@ironforgedphysiques.com"
            >
              Contact Us
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-auto md:min-h-96">
          <ResponsivePhoto
            name="coaching-4"
            alt=""
            className="absolute inset-0 size-full object-cover object-bottom"
          />
        </div>
      </section>
    </main>
  );
}
