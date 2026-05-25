export default function Home() {
  return (
    <main className="min-h-scree">
      {/* Hero Content */}
      <section className="h-screen flex items-center justify-center">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h1 className="text-6xl md:text-8xl uppercase font-extrabold tracking-light">
            Coaching
          </h1>

          <p className="mt-6 text-xl md:text-base uppercase tracking-widest text-neutral-400">
            Strength forged through dedication and precision
          </p>
        </div>
      </section>

      {/* Who we Coach */}
      <section className="grid grid-cols-1 md:grid-cols-2 py-10 min-h-175 gap-y-10 md:gap-x-12">
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="text-3xl text-red-900 font-bold uppercase text-center">
            Who We Coach
          </h2>

          <p className="mt-2 text-lg text-white leading-relaxed text-center">
            Most people don’t start perfect, we just need coachability and
            consistency.
          </p>

          <h3 className="mt-10 text-xl text-red-900 font-bold text-center">
            You’re a good fit if you:
          </h3>

          <ul className="mt-3 text-lg text-center">
            <li>Want a structured plan and clear weekly targets</li>
            <li>Can be consistent most days, even with a busy schedule</li>
            <li>Are open to accountability and feedback</li>
            <li>Care about long-term progress, not quick fixes</li>
          </ul>

          <h4 className="mt-5 text-xl text-red-900 font-bold text-center">
            You’re not a good fit if you:
          </h4>

          <ul className="mt-3 text-lg text-center">
            <li>Want a plan but don’t want to follow it</li>
            <li>Change goals every week or expect instant results</li>
            <li>Avoid tracking anything but still want “precision” coaching</li>
          </ul>
        </div>

        <div
          className="min-h-100 md:min-h-130 bg-cover bg-position-[center_33%]"
          style={{ backgroundImage: "url('/images/coaching/co1.jpg')" }}
        ></div>
      </section>

      {/* What you Get */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-175 gap-4">
        <div
          className="min-h-100 md:min-h-130 bg-cover bg-[top-center]"
          style={{ backgroundImage: "url('/images/coaching/co2.png')" }}
        ></div>
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="text-3xl text-red-900 font-bold uppercase text-center">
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
      <section className="grid grid-cols-1 md:grid-cols-2 py-10 min-h-175 gap-y-10 md:gap-x-12">
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="text-3xl text-red-900 font-bold uppercase text-center">
            How It Works
          </h2>

          <p className="mt-2 text-lg text-white leading-relaxed text-center">
            Most people don’t start perfect, we just need coachability and
            consistency.
          </p>

          <h3 className="mt-10 text-xl text-red-900 font-bold text-center">
            You’re a good fit if you:
          </h3>

          <ul className="mt-3 text-lg text-center">
            <li>Want a structured plan and clear weekly targets</li>
            <li>Can be consistent most days, even with a busy schedule</li>
            <li>Are open to accountability and feedback</li>
            <li>Care about long-term progress, not quick fixes</li>
          </ul>

          <h4 className="mt-5 text-xl text-red-900 font-bold text-center">
            You’re not a good fit if you:
          </h4>

          <ul className="mt-3 text-lg text-center">
            <li>Want a plan but don’t want to follow it</li>
            <li>Change goals every week or expect instant results</li>
            <li>Avoid tracking anything but still want “precision” coaching</li>
          </ul>
        </div>

        <div
          className="min-h-130 md:min-h-130 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/coaching/co3.jpg')" }}
        ></div>
      </section>

      {/* Packages Preview */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-175 gap-4">
        <div
          className="min-h-100 md:min-h-100 bg-cover bg-position-[center_65%]"
          style={{ backgroundImage: "url('/images/coaching/co5.jpg')" }}
        ></div>
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="text-3xl text-red-900 font-bold text-center">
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

          <div className="mt-10 flex items-center justify-center">
            <a
              className="border border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-black"
              href="/pdf/rsapackage.pdf"
              download
            >
              Download Our Pacakges
            </a>
          </div>
        </div>
      </section>

      {/* Proof + CTA */}
      <section className="grid grid-cols-1 md:grid-cols-2 py-10 min-h-175 gap-y-10 md:gap-x-12">
        <div className="flex flex-col justify-center px-6 md:px-10">
          <h2 className="text-3xl text-red-900 font-bold text-center">Proof</h2>

          <p className="mt-2 text-lg text-white leading-relaxed text-center">
            Multiple SA titles, countless lifestyle transformations, decades of experiences
          </p>

          <h3 className="mt-10 text-xl text-red-900 font-bold uppercase text-center">
            Join The Forge
          </h3>

          <p className="mt-3 text-lg text-white text-center">
            Stop second guessing your progress, put yourself first
          </p>

          
          <div className="mt-10 flex items-center justify-center">
            <a
              className="border border-white px-9 py-3 text-lg font-semibold text-white hover:bg-white hover:text-black"
              href="mailto:sean@ironforgedphysiques.com"
            >
              Contact Us
            </a>
          </div>
        </div>

        <div
          className="min-h-100 md:min-h-130 bg-cover bg-bottom"
          style={{ backgroundImage: "url('/images/coaching/co4.jpg')" }}
        ></div>
      </section>
    </main>
  );
}
