import Link from "next/link";
import PageIntro from "../../components/PageIntro";
import ResponsivePhoto from "../../components/ResponsivePhoto";
import ResultsGallery from "../../components/ResultsGallery";
import BeaulahCaseStudy from "../../components/BeaulahCaseStudy";

export const metadata = {
  title: "Client Results",
  description: "See lifestyle transformations and competition results from Iron Forged Physiques coaching clients.",
};

export default function ResultsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="site-container pb-16 sm:pb-24">
      <PageIntro
        title="Client results"
        description="See how Iron Forged Physiques clients have progressed towards lifestyle and competition goals."
      />

      <BeaulahCaseStudy />

      <section aria-labelledby="transformations-heading" className="mt-12">
        <h2 id="transformations-heading" className="section-title mb-4">Client transformations</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <ResponsivePhoto
            name="results-collage-1"
            alt="Six clients’ progress shown in side-by-side physique photos"
            sizes="(min-width: 1280px) 390px, (min-width: 768px) 32vw, 100vw"
            className="h-auto w-full rounded-lg"
          />
          <ResponsivePhoto
            name="results-collage-2"
            alt="Six training transformations shown in before-and-after photos"
            sizes="(min-width: 1280px) 390px, (min-width: 768px) 32vw, 100vw"
            className="h-auto w-full rounded-lg"
          />
          <ResponsivePhoto
            name="results-t1"
            alt="Side-by-side photos showing a client’s physique progress"
            sizes="(min-width: 1280px) 390px, (min-width: 768px) 32vw, 100vw"
            className="h-auto w-full rounded-lg"
          />
        </div>
      </section>

      <section aria-labelledby="gallery-heading" className="mt-12">
        <h2 id="gallery-heading" className="section-title mb-4">On stage and beyond</h2>
        <ResultsGallery photoIds={["r1", "b1", "b2", "br2", "c1"]} />
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/apply" prefetch={false} className="button-primary">Apply for coaching</Link>
        <Link href="/coaching#packages" prefetch={false} className="button-secondary">Compare packages</Link>
      </div>
    </main>
  );
}
