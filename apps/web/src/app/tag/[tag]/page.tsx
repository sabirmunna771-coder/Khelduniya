import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allTags, gamesByTag } from "@/lib/games";
import GameCard from "@/components/GameCard";

export function generateStaticParams() {
  return allTags().map((tag) => ({ tag }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag } = await params;
  const label = tag.replace(/-/g, " ");
  return {
    title: `${label} Games - Play Free Online`,
    description: `Play free ${label} games on KhelDuniya. Instant browser games, no download, on phone and desktop.`,
    alternates: { canonical: `/tag/${tag}` }
  };
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  const list = gamesByTag(tag);
  if (list.length === 0) notFound();
  const label = tag.replace(/-/g, " ");

  return (
    <div className="py-6">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-muted">
        <Link href="/" className="hover:text-cyan2">Home</Link>
        {" / "}
        <Link href="/games" className="hover:text-cyan2">Games</Link>
        {" / "}
        <span className="capitalize text-white">{label}</span>
      </nav>
      <h1 className="heading-3d mt-3 font-heading text-4xl font-black capitalize tracking-tight text-white">{label} games</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Free {label} games you can play instantly in your browser. No download, no install.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-7 lg:grid-cols-4 xl:grid-cols-6">
        {list.map((g, i) => (
          <GameCard key={g.slug} game={g} index={i} />
        ))}
      </div>
    </div>
  );
}
