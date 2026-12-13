import Link from "next/link";
import ResponsivePhoto from "./ResponsivePhoto";

export default function CoachProfile({ coach }) {
  return (
    <main id="main-content" tabIndex={-1} className="site-container pb-16 sm:pb-24">
      <section className="grid gap-8 py-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-12 lg:py-18">
        <div>
          <h1 className="page-title">{coach.name}</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-zinc-300">{coach.intro}</p>
          <ul aria-label="Competition achievements" className="mt-6 space-y-2 border-l-2 border-red-700 pl-4 text-sm font-semibold leading-relaxed text-zinc-200">
            {coach.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`/apply?coach=${coach.id}`} prefetch={false} className="button-primary">
              Apply with {coach.firstName}
            </Link>
            <a href={`mailto:${coach.email}`} className="button-secondary">Email {coach.firstName}</a>
          </div>
        </div>
        <ResponsivePhoto
          name={coach.portrait}
          alt={coach.name}
          sizes="(min-width: 1280px) 550px, (min-width: 1024px) 45vw, 100vw"
          className="aspect-[4/3] w-full rounded-xl border border-zinc-800 object-cover object-[center_12%]"
          priority
        />
      </section>

      <section className="grid gap-8 border-t border-zinc-800 pt-8 md:grid-cols-[1.2fr_1fr] sm:pt-12">
        <div>
          <h2 className="section-title">About {coach.firstName}</h2>
          <div className="mt-4 max-w-prose space-y-4 leading-relaxed text-zinc-300">
            {coach.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <a href={`https://www.instagram.com/${coach.instagram}/`} className="text-link mt-5 inline-block">
            @{coach.instagram} on Instagram
          </a>
        </div>
        <ResponsivePhoto
          name={coach.secondaryPhoto}
          alt=""
          sizes="(min-width: 1280px) 540px, (min-width: 768px) 45vw, 100vw"
          className="aspect-[4/3] w-full rounded-xl border border-zinc-800 object-cover object-[center_18%]"
        />
      </section>
    </main>
  );
}
