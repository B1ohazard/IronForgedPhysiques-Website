export default function Home() {
  return (
    <main className="w-screen py-5">
      {/* Hero Content */}
      <section className="h-screen flex items-center justify-center">
        <div className="mx-auto max-w-5xl px-6 text-center">

          <h1 className="text-6xl md:text-8xl font-extrabold uppercase tracking-light">
            Client Results
          </h1>

          <p className="mt-6 text-xl md:text-base uppercase tracking-widest text-neutral-400">
            Structured training · Precision nutrition · Data-driven coaching
          </p>
        </div>
      </section>

      <section className="min-h-screen">
        <div className="w-screen">
          <div className="flex flex-col md:flex-row w-full">
            <img
              src="/images/transformations/col1.png"
              alt="Client Transformation 1"
              className="block w-full md:w-1/2 h-auto"
            />

            <img
              src="/images/transformations/col2.png"
              alt="Client Transformation 2"
              className="block w-full md:w-1/2 h-auto"
            />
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
          src="/images/transformations/b3.jpg"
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
          src="/images/transformations/br2.jpg"
          className="aspect-3/4 w-full object-cover"
        />
        <img
          src="/images/transformations/t1.png"
          className="aspect-3/4 w-full object-cover"
        />
      </section>
    </main>
  );
}
