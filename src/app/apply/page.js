import ApplyForm from "../../components/apply/ApplyForm";
import PageIntro from "../../components/PageIntro";

export const metadata = {
  title: "Apply for Coaching",
  description: "Apply for personalised physique coaching with Iron Forged Physiques.",
};

export default function ApplyPage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen">
      <PageIntro
        title="Apply for coaching"
        description="Tell us about your training and goals so we can see if Iron Forged Physiques is the right fit for you."
      />

      <div className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <section className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 sm:p-8">
          <h2 className="mb-3 text-2xl font-semibold">Application form</h2>
          <ApplyForm />
        </section>

        <section className="mt-10 text-zinc-300">
          <h2 className="text-lg font-semibold text-zinc-100">Before you apply</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            <li>Coaching works best when communication is honest and consistent.</li>
            <li>Results come from execution, not just information.</li>
            <li>We expect commitment, patience, and effort.</li>
            <li>We personalise plans and adjust them using your feedback and data.</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
