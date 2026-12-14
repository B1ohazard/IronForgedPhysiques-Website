import Link from "next/link";
import ResponsivePhoto from "../../components/ResponsivePhoto";
import { teamEmailLink } from "../../lib/coaches";
import { applicationResponse, coachingPackages, packagesPdf } from "../../lib/coaching";

export const metadata = {
  title: "Online Coaching and 2027 South African Packages",
  description: "Compare four online coaching packages for South Africa, from self-guided nutrition and training to full coaching and competition prep.",
};

const steps = [
  {
    title: "Apply with your preferred coach",
    description: applicationResponse,
  },
  {
    title: "Choose your package and complete onboarding",
    description: "Your coach will discuss your goals and level of support. Once you’re ready to start, you’ll complete a more detailed intake about your training, schedule and preferences.",
  },
  {
    title: "Start your plan",
    description: "Your coach builds your nutrition or training plan around your intake. Iron Legacy and Elite Forge include weekly check-ins so your coach can adjust the plan as you progress.",
  },
];

const coachingDetails = [
  {
    title: "Structured training",
    text: "Your coach builds training around your goals, experience and equipment. The app gives you exercise videos, tempo and range-of-motion cues, progression targets, and a place to log workouts. Training updates follow your progress and the demands of your current phase.",
    access: "App-Use Only, Iron Legacy and Elite Forge",
    photo: "coaching-1",
    alt: "Athletes and a coach working through poses in a gym studio",
    position: "object-[center_35%]",
  },
  {
    title: "Nutrition you can put into practice",
    text: "Full coaching uses coach-managed Google Sheets. Flexible plans give lifestyle clients food and meal options. Structured plans use prescribed meals and can vary intake across training days, rest days and high days. Your coach uses your check-ins, performance and recovery feedback to guide changes.",
    access: "Iron Legacy and Elite Forge",
    photo: "coaching-3",
    alt: "An Iron Forged Physiques coach working on a plan",
    position: "object-[center_48%]",
  },
  {
    title: "Contest prep, planned week by week",
    text: "We work back from your target show and map the phases you need, from off-season growth to peak week. Your roadmap in Google Sheets lays out training blocks, nutrition phases, step and cardio targets, and planned deloads. Your coach reviews each check-in against the roadmap and logs changes alongside your progress, so you know what to focus on next.",
    access: "Iron Legacy and Elite Forge",
    photo: "coaching-5",
    alt: "An athlete and coaches together at a bodybuilding competition",
    position: "object-[center_57%]",
  },
];

const questions = [
  {
    question: "Can I start with a once-off plan and upgrade later?",
    answer: "Yes. You can move from Forged Foundations to another once-off plan, App-Use Only or Iron Legacy as your needs change.",
  },
  {
    question: "How do check-ins work?",
    answer: "Iron Legacy and Elite Forge include weekly check-ins on an agreed day. Your coach reviews your progress data and gives personalised feedback and updates when needed.",
  },
  {
    question: "Is competition prep a separate package?",
    answer: "Competition guidance is included with Iron Legacy where relevant to your goals. Tell your coach your show date when you speak so they can plan around it.",
  },
];

export default function CoachingPage() {
  return (
    <main id="main-content" tabIndex={-1} className="site-container pb-16 sm:pb-24">
      <section className="grid items-center gap-7 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <h1 className="page-title">Online coaching</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-zinc-300">
            Choose support for your lifestyle goals or contest prep, from a once-off nutrition blueprint
            to complete training and nutrition coaching.
          </p>
          <p className="mt-4 max-w-prose leading-relaxed text-zinc-300">
            Sean and Cayleigh build your plan around what you can do consistently. The Forge System combines
            structured training, precise nutrition and regular feedback so you know what to focus on in each phase.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#packages" className="button-secondary">Compare packages</a>
            <Link href="/apply" prefetch={false} className="button-primary">Apply for coaching</Link>
          </div>
        </div>
        <ResponsivePhoto
          name="coaching-4"
          alt="Cayleigh working with a physique competitor"
          sizes="(min-width: 1280px) 575px, (min-width: 1024px) 46vw, 100vw"
          className="aspect-[16/10] w-full rounded-xl border border-zinc-800 object-cover object-[center_63%]"
          priority
        />
      </section>

      <section id="packages" aria-labelledby="packages-heading" className="mb-14 sm:mb-20">
        <h2 id="packages-heading" className="section-title">2027 South African packages</h2>
        <p className="mt-2 max-w-2xl text-zinc-300">Compare what’s included and how often you’ll work with your coach.</p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {coachingPackages.map(({ name, type, price, cadence, fit, highlights }) => (
            <article key={name} className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 sm:p-7">
              <p className="text-sm font-semibold text-red-300">{type}</p>
              <h3 className="mt-1 text-2xl font-bold">{name}</h3>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
                <span className="text-3xl font-bold tracking-tight">{price}</span>
                <span className="text-sm text-zinc-300">{cadence}</span>
              </p>
              <p className="mt-4 max-w-prose leading-relaxed text-zinc-300">{fit}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-200 marker:text-red-400">
                {highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 sm:p-6">
          <div>
            <h3 className="text-base font-bold">Based outside South Africa?</h3>
            <p className="mt-1 text-sm text-zinc-300">International pricing varies by country.</p>
          </div>
          <a href={`${teamEmailLink}?subject=International%20coaching%20enquiry`} className="button-secondary">
            Enquire about international pricing
          </a>
        </div>

        <a href={packagesPdf.href} download={packagesPdf.filename} className="text-link mt-5 inline-block">
          Download the full 2027 RSA package guide (PDF)
        </a>
      </section>

      <section aria-labelledby="included-heading" className="border-y border-zinc-800 py-10 sm:py-14">
        <h2 id="included-heading" className="section-title">Inside the Forge System</h2>
        <div className="mt-7 space-y-8 sm:space-y-10">
          {coachingDetails.map(({ title, text, access, photo, alt, position }, index) => (
            <article key={title} className="grid items-center gap-5 md:grid-cols-2 md:gap-10">
              <div className={index % 2 ? "md:order-2" : ""}>
                <h3 className="text-xl font-bold sm:text-2xl">{title}</h3>
                <p className="mt-3 max-w-prose leading-relaxed text-zinc-300">{text}</p>
                <p className="mt-4 max-w-prose border-l-2 border-red-700 pl-3 text-sm font-semibold text-zinc-200">
                  Included with {access}
                </p>
              </div>
              <ResponsivePhoto
                name={photo}
                alt={alt}
                sizes="(min-width: 1280px) 580px, (min-width: 768px) 48vw, 100vw"
                className={`aspect-[16/10] w-full rounded-xl border border-zinc-800 object-cover ${position}`}
              />
            </article>
          ))}
        </div>

        <section id="competition-coaching" aria-labelledby="competition-coaching-heading" className="mt-8 grid gap-5 rounded-xl border border-zinc-800 border-l-red-700 bg-zinc-950 p-5 sm:mt-10 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h3 id="competition-coaching-heading" className="text-xl font-bold sm:text-2xl">South African champions across four divisions</h3>
            <p className="mt-2 max-w-prose leading-relaxed text-zinc-300">
              Beaulah Palha won Women’s Physique in 2025 and 2026, and Bridget Fynn won Body Fitness in 2025.
              In 2026, Sean won the Classic Bodybuilding overall title and Cayleigh won the Wellness overall title.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/apply" prefetch={false} className="button-primary">Apply for contest prep</Link>
            <Link href="/results/competitive" prefetch={false} className="button-secondary">View competitive results</Link>
          </div>
        </section>
      </section>

      <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <section aria-labelledby="process-heading">
          <h2 id="process-heading" className="section-title">How coaching starts</h2>
          <ol className="mt-5 space-y-4">
            {steps.map(({ title, description }) => (
              <li key={title} className="border-l-2 border-red-700 pl-4">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 max-w-prose leading-relaxed text-zinc-300">{description}</p>
              </li>
            ))}
          </ol>
          <Link href="/apply" prefetch={false} className="button-primary mt-6">Choose your coach</Link>
        </section>

        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="section-title">Common questions</h2>
          <div className="mt-5 divide-y divide-zinc-800 border-y border-zinc-800">
            {questions.map(({ question, answer }) => (
              <details key={question} className="py-3">
                <summary className="cursor-pointer py-1 font-semibold text-zinc-100 hover:text-red-300">{question}</summary>
                <p className="mt-2 max-w-prose pb-2 text-sm leading-relaxed text-zinc-300">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
