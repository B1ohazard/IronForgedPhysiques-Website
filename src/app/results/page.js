import Link from "next/link";
import PageIntro from "../../components/PageIntro";
import ResponsivePhoto from "../../components/ResponsivePhoto";
import ResultsGallery from "../../components/ResultsGallery";

export const metadata = {
  title: "Client Results",
  description: "See physique transformations and competition results from Iron Forged Physiques coaching clients.",
};

export default function ResultsPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro
        title="Client results"
        description="Physique transformations and competition results from Iron Forged Physiques clients."
      />

      <div className="mx-auto max-w-6xl space-y-10 px-4 pb-20 sm:px-6">
        <section aria-label="Client transformations" className="grid gap-4 md:grid-cols-2">
          <ResponsivePhoto
            name="results-collage-1"
            alt="Six clients’ progress shown in side-by-side physique photos"
            className="h-auto w-full rounded-lg"
          />
          <ResponsivePhoto
            name="results-collage-2"
            alt="Six men’s training transformations shown in before-and-after photos"
            className="h-auto w-full rounded-lg"
          />
        </section>

        <section aria-labelledby="gallery-heading">
          <h2 id="gallery-heading" className="mb-4 text-2xl font-bold">Results gallery</h2>
          <ResultsGallery photoIds={["r1", "b3", "b2", "br1", "br2", "t1"]} />
        </section>

        <div className="text-center">
          <Link href="/apply" prefetch={false} className="button-primary">Apply for coaching</Link>
        </div>
      </div>
    </main>
  );
}
