import Link from "next/link";
import { coaches, teamInstagram } from "../lib/coaches";

export default function SiteFooter() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="site-container grid gap-9 py-10 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1.5fr]">
        <div>
          <Link href="/" prefetch={false} className="font-bold text-white">Iron Forged Physiques</Link>
          <p className="mt-2 max-w-60 text-sm leading-relaxed text-zinc-400">
            Online coaching for lifestyle clients and physique competitors.
          </p>
          <a href={`https://www.instagram.com/${teamInstagram}/`} className="text-link mt-3 inline-block text-sm">
            @{teamInstagram}
          </a>
        </div>

        <nav aria-label="Footer" className="flex flex-col items-start gap-2.5 text-sm text-zinc-300">
          <Link href="/coaching#packages" prefetch={false} className="hover:text-white">Coaching packages</Link>
          <Link href="/results" prefetch={false} className="hover:text-white">Client results</Link>
          <Link href="/about#coaches" prefetch={false} className="hover:text-white">Meet the coaches</Link>
          <Link href="/apply#application-privacy" prefetch={false} className="hover:text-white">Application privacy</Link>
        </nav>

        <div className="grid min-w-0 gap-5">
          {coaches.map(({ id, firstName, email, instagram }) => (
            <div key={id}>
              <p className="text-sm font-semibold text-white">Contact {firstName}</p>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-300">
                <a href={`mailto:${email}`} className="break-all hover:text-white">{email}</a>
                <a href={`https://www.instagram.com/${instagram}/`} className="hover:text-white">@{instagram}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
