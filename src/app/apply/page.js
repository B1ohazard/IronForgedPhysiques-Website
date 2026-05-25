import ApplyForm from "../../components/apply/ApplyForm";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Content */}
      <section className="h-screen flex items-center justify-center">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-extrabold uppercase tracking-light">
            Apply
          </h1>

          <p className="mt-6 text-xl md:text-base uppercase tracking-widest text-neutral-400">
            Complete the form below and we’ll review whether Iron Forged
            Physiques is the right fit for your goals.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-3xl px-6 text-center">

          <p className="mt-2 text-lg text-white leading-relaxed text-center">
            Before you apply, understand this:
          </p>

          <ul className="mt-3 text-lg text-center">
            <li>
              Coaching works best when communication is honest and consistent
            </li>
            <li>
              Results come from execution, not just information
            </li>
            <li>
              We expect commitment, patience, and effort
            </li>
            <li>
              Plans are personalised and adjusted through real feedback and data
            </li>
          </ul>

          <section className="mt-10 px-6 pb-20 md:px-10">
        <div className="mx-auto max-w-5xl rounded-2xl border border-zinc-800 bg-zinc-950 p-8">
          <h2 className="mb-6 text-2xl font-semibold">Application Form</h2>
          <ApplyForm />
        </div>
      </section>

        </div>
      </section>
    </main>
  );
}
