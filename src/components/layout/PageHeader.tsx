export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-mint">
      <div className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        {eyebrow ? <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{eyebrow}</p> : null}
        <h1 className="mt-2 max-w-3xl font-heading text-[2rem] leading-tight font-semibold text-navy md:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-body md:text-lg">{description}</p>
      </div>
    </section>
  );
}
