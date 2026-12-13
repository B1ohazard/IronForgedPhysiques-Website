import PageIntro from "../../components/PageIntro";
import ResultsHighlights from "../../components/ResultsHighlights";
import ResultsStoryRedirect from "../../components/ResultsStoryRedirect";

export const metadata = {
  title: "Client Results",
  description: "Explore competitive results and lifestyle transformations from Iron Forged Physiques coaching clients.",
};

export default function ResultsPage() {
  return (
    <>
      <ResultsStoryRedirect />
      <PageIntro
        title="Client results"
        description="Explore competition placings and stage journeys, or see how lifestyle clients have progressed with coaching."
      />
      <ResultsHighlights heading="h2" />
    </>
  );
}
