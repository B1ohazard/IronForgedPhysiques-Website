import Link from "next/link";
import { resultCategories } from "../lib/clientStories";

export default function ResultsNavigation({ current }) {
  return (
    <nav aria-label="Client results" className="mb-8 border-b border-zinc-800 sm:mb-10">
      <ul className="flex flex-wrap gap-x-5 sm:gap-x-8">
        <li>
          <Link href="/results" prefetch={false} className="inline-flex min-h-11 items-center text-sm font-medium text-zinc-300 hover:text-white">
            All results
          </Link>
        </li>
        {resultCategories.map(({ id, href, label }) => (
          <li key={id}>
            <Link
              href={href}
              prefetch={false}
              aria-current={current === id ? "page" : undefined}
              className="inline-flex min-h-11 items-center border-b-2 border-transparent text-sm font-semibold text-zinc-300 hover:text-white aria-[current=page]:border-red-500 aria-[current=page]:text-red-200"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
