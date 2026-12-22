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
    <article className="panel mx-auto my-6 max-w-3xl rounded-lg p-6 sm:p-8">
      <h1 className="text-2xl font-bold text-white">{title}</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">{intro}</p>
      {sections.map((s) => (
        <section key={s.heading} className="mt-6">
          <h2 className="text-base font-bold text-white">{s.heading}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
        </section>
      ))}
      <p className="mt-8 text-xs text-white/45">Last updated: 21 December 2026.</p>
    </article>
  );
}
