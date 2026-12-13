import Link from "next/link";

export default function ResultsLayout({ children }) {
  return (
    <main id="main-content" tabIndex={-1} className="site-container pb-16 sm:pb-24">
      {children}
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/apply" prefetch={false} className="button-primary">Apply for coaching</Link>
        <Link href="/coaching#packages" prefetch={false} className="button-secondary">Compare packages</Link>
      </div>
    </main>
  );
}
