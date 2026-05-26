import Link from "next/link";
import Image from "next/image";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-transparent">
      <nav>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Brand / Home */}
          <Link href="/" className="font-semibold tracking-wide">
            <Image
              src="/images/logo.png"
              alt="Iron Forged Physiques Logo"
              width={311}
              height={100}
              priority
              className="h-20 w-auto"
            />
          </Link>

          {/* Primary links */}
          <div className="flex items-center gap-4 md:gap-6">
            <Link
              href="/coaching"
              className="text-white uppercase hover:opacity-70"
            >
              Coaching
            </Link>
            <Link
              href="/results"
              className="text-white uppercase hover:opacity-70"
            >
              Client Results
            </Link>
            <Link
              href="/about"
              className="text-white uppercase hover:opacity-70"
            >
              About
            </Link>
            <Link
              href="/team/sean"
              className="text-white uppercase hover:opacity-70"
            >
              Sean
            </Link>
            <Link
              href="/team/cayleigh"
              className="text-white uppercase hover:opacity-70"
            >
              Cayleigh
            </Link>
            <Link
              href="/apply"
              className="text-white uppercase hover:opacity-70"
            >
              Apply
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
