export default function PageIntro({ title, description, children }) {
  return (
    <section className="pt-12 pb-9 sm:pt-20 sm:pb-12">
      <h1 className="page-title">{title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
        {description}
      </p>
      {children}
    </section>
  );
}
