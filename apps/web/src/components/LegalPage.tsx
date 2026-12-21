export default function LegalPage({
  title,
  intro,
  sections
}: {
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <article className="glass animate-rise mx-auto my-8 max-w-3xl rounded-[2rem] p-6 sm:p-10">
      <h1 className="heading-3d font-heading text-3xl font-black tracking-tight text-white sm:text-4xl">{title}</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">{intro}</p>
      {sections.map((s) => (
        <section key={s.heading} className="mt-7">
          <h2 className="heading-3d-sm font-heading text-lg font-extrabold text-white">{s.heading}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
        </section>
      ))}
      <p className="mt-10 text-xs text-muted">Last updated: 21 December 2026.</p>
    </article>
  );
}
