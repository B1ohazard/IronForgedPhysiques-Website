export default function PageIntro({ title, description, children }) {
  return (
    <section className="px-5 pt-16 pb-14 text-center sm:pt-24 sm:pb-20">
      <h1 className="mx-auto max-w-5xl text-4xl font-extrabold tracking-tight text-balance uppercase sm:text-6xl lg:text-7xl">
        {title}
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-pretty text-zinc-300 sm:text-lg">
        {description}
      </p>
      {children}
    </section>
  );
}
