export default function CompetitionResults({ id, results }) {
  const headingId = `${id}-competitive-results-heading`;

  return (
    <section aria-labelledby={headingId} className="mt-5 max-w-prose border-l-2 border-red-700 pl-3 sm:pl-4">
      <h4 id={headingId} className="font-bold text-zinc-100">Competitive results</h4>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-200 marker:text-red-400">
        {results.map((result) => <li key={result}>{result}</li>)}
      </ul>
    </section>
  );
}
