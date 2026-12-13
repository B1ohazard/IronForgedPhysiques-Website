import Link from "next/link";
import ApplyForm from "../../components/apply/ApplyForm";
import { coaches, teamEmailLink } from "../../lib/coaches";
import { applicationResponse } from "../../lib/coaching";

export const metadata = {
  title: "Apply for Online Coaching",
  description: "Choose Sean or Cayleigh Fowles and apply for online physique coaching with Iron Forged Physiques.",
};

export default async function ApplyPage({ searchParams }) {
  const { coach } = await searchParams;
  const initialCoach = coaches.some(({ id }) => id === coach) ? coach : "";

  return (
    <main id="main-content" tabIndex={-1} className="site-container grid gap-10 py-12 sm:py-20 lg:grid-cols-[2fr_3fr] lg:gap-14">
      <div>
        <h1 className="page-title">Apply for online coaching</h1>
        <p className="mt-5 max-w-md leading-relaxed text-zinc-300">
          Choose Sean or Cayleigh and share your contact details. {applicationResponse}
        </p>
        <p className="mt-6 text-sm leading-relaxed text-zinc-300">
          <Link href="/about#coaches" prefetch={false} className="text-link">Meet the coaches</Link>
          {" or "}
          <a href={teamEmailLink} className="text-link">email us</a>
          {" if you have a question before applying."}
        </p>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 sm:p-8">
        <ApplyForm key={initialCoach} initialCoach={initialCoach} />

        <section id="application-privacy" className="border-t border-zinc-800 pt-5">
          <h2 className="text-sm font-semibold">How we use your details</h2>
          <p className="mt-2 max-w-prose text-sm leading-relaxed text-zinc-400">
            Your application is sent by email to the coach you choose. They use your details to review your application
            and contact you about coaching. <a href={teamEmailLink} className="text-link">Email us</a> with privacy questions.
          </p>
        </section>
      </div>
    </main>
  );
}
