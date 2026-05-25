import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Content */}
      <section className="h-screen flex items-center justify-center">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-light">
            IRON FORGED PHYSIQUES
          </h1>

          <p className="mt-6 text-xl md:text-base uppercase tracking-widest text-neutral-400">
            Structured training · Precision nutrition · Data-driven coaching
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <Link
              className="border border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-black"
              href="/team/sean"
            >
              Coaching Sean
            </Link>
            <Link
              className="border border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-black"
              href="/team/cayleigh"
            >
              Coaching Cay
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 ">
        {/* Who are we?*/}
        <div className="flex items-center">
          <div className="mx-auto max-w-xl px-6 md:px-10">
            <h2 className="text-2xl text-red-900 font-bold">Who Are We?</h2>

            <p className="mb-6 mt-6 text-lg text-white leading-relaxed">
              Iron Forged Physiques is a coaching brand for driven individuals
              who want more from their training and nutrition. We combine
              personalised coaching, real-world experience, and consistent
              support to help you build a stronger body and mindset, without
              extremes or guesswork. Whether your goal is confidence,
              performance, or stepping on stage, you’re guided by coaches who
              understand the process and support you at every stage of the
              journey.
            </p>
          </div>
        </div>

        {/* Image */}
        <div
          className="relative h-[60vh] md-h-[80] bg-cover bg-center"
          style={{ backgroundImage: "url('/images/about1.jpg')" }}
        ></div>
        {/* <div
          className="min-h-100 md:min-h-150 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/about1.jpg')" }}
        ></div> */}
      </section>

      {/* Coaches Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 py-0.5">
        {/* Cayleigh */}
        <div
          className="relative h-[70vh] md:h-[80vh] bg-cover bg-position-[center_20%] hover:scale-102 transition-transform duration-500"
          style={{ backgroundImage: "url('/images/cay1.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/20" />

          <div className="absolute bottom-10 right-10">
            <Link
              className="border border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-black"
              href="/team/cayleigh"
            >
              More Info
            </Link>
          </div>
        </div>

        {/* Sean */}
        <div
          className="relative h-[70vh] md:h-[80vh] bg-cover bg-position-[center_40%] hover:scale-102 transition-transform duration-500"
          style={{ backgroundImage: "url('/images/sean1.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/20" />

          <div className="absolute bottom-10 right-10">
            <Link
              className="border border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-black"
              href="/team/sean"
            >
              More Info
            </Link>
          </div>
        </div>
      </section>

      {/* Coaches Section */}
      <section className="py-0.5">
        {/* Coaching Packages */}
        <div
          className="relative h-[60vh] md:h-[80vh] bg-cover bg-position-[center_bottom]"
          style={{ backgroundImage: "url('/images/packages1.png')" }}
        >
          <div className="absolute bottom-10 right-10">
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

      {/* Results Grid */}
      <section className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-6 ">
        <img
          src="/images/transformations/r1.jpg"
          className="aspect-3/4 w-full object-cover"
        />
        <img
          src="/images/transformations/b1.jpg"
          className="aspect-3/4 w-full object-cover"
        />
        <img
          src="/images/transformations/b2.jpg"
          className="aspect-3/4 w-full object-cover "
        />
        <img
          src="/images/transformations/br1.jpeg"
          className="aspect-3/4 w-full object-cover"
        />
        <img
          src="/images/transformations/c1.jpg"
          className="aspect-3/4 w-full object-cover"
        />
        <img
          src="/images/transformations/t1.png"
          className="aspect-3/4 w-full object-cover"
        />
      </section>

      {/* Coaches Section */}
      <section className="py-0.5">
        {/* Display */}
        <div
          className="relative h-[40vh] md:h-[60vh] bg-cover bg-position-[center-top]"
          style={{ backgroundImage: "url('/images/cpl1.jpg')" }}
        ></div>
      </section>
    </main>
  );
}
