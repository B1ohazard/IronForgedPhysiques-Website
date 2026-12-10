import ResponsivePhoto from "./ResponsivePhoto";

const images = {
  r1: "A men’s physique competitor and coach posing together after a show",
  b1: "A competitor with her trophy alongside her coach",
  b2: "A competitor posing in profile on a bodybuilding stage",
  b3: "A competitor posing at the South African championships",
  br1: "A smiling competitor holding a trophy",
  br2: "A competitor under the stage lights at the 2025 South African championships",
  c1: "A competitor posing at the KwaZulu-Natal championships",
  t1: "Side-by-side photos showing a client’s physique progress",
};

export default function ResultsGallery({ photoIds }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
      {photoIds.map((id) => (
        <ResponsivePhoto
          key={id}
          name={`results-${id}`}
          alt={images[id]}
          sizes="(min-width: 1152px) 180px, (min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
          className="aspect-[3/4] w-full rounded-sm object-cover"
        />
      ))}
    </div>
  );
}
