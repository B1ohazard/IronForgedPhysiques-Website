import photos from "../lib/photos.json";

export default function ResponsivePhoto({
  name,
  alt,
  sizes = "(min-width: 768px) 50vw, 100vw",
  className = "",
  priority = false,
}) {
  const { widths, height } = photos[name];
  const width = widths.at(-1);
  const source = (size) => `/images/optimized/${name}-${size}.webp`;

  return (
    // The pre-sized WebP files work with the Cloudflare asset binding.
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={source(width)}
      srcSet={widths.map((size) => `${source(size)} ${size}w`).join(", ")}
      sizes={sizes}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      alt={alt}
      className={className}
    />
  );
}
