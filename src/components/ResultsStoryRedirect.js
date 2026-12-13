"use client";

import { useEffect } from "react";

const competitiveAnchors = new Set([
  "#beaulah",
  "#beaulah-comparison",
  "#beaulah-heading",
  "#beaulah-results-heading",
  "#beaulah-comparison-heading",
  "#beaulah-gallery-heading",
  "#gallery-heading",
]);

export default function ResultsStoryRedirect() {
  useEffect(() => {
    function moveLegacyAnchor() {
      const { hash } = window.location;
      if (competitiveAnchors.has(hash)) {
        window.location.replace(`/results/competitive${hash}`);
      } else if (hash === "#transformations-heading") {
        window.location.replace(`/results/lifestyle${hash}`);
      }
    }

    moveLegacyAnchor();
    window.addEventListener("hashchange", moveLegacyAnchor);
    return () => window.removeEventListener("hashchange", moveLegacyAnchor);
  }, []);

  return null;
}
