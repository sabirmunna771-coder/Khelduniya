import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, gamesByCategory, getCategory } from "@/lib/games";
import GameCard from "@/components/GameCard";
import HouseAd from "@/components/HouseAd";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Category not found" };
  return {
    title: `${category.name} Games - Play Free Online`,
    description: category.description,
    alternates: { canonical: `/games/${category.slug}` },
    openGraph: {
      title: `${category.name} Games on KhelDuniya`,
      description: category.description
    }
  };
}

export default async function CategoryPage({
  params
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const list = gamesByCategory(slug);

  return (
    <div className="py-6">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-muted">
        <Link href="/" className="hover:text-cyan2">Home</Link>
        {" / "}
        <Link href="/games" className="hover:text-cyan2">Games</Link>
        {" / "}
        <span className="text-white">{category.name}</span>
      </nav>
      <h1 className="mt-2 font-heading text-3xl font-black text-white">{category.name} games</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{category.description}</p>

      {list.length === 0 ? (
        <div className="mt-8 rounded-3xl bg-surface p-8 text-center ring-1 ring-white/10">
          <p className="font-heading text-lg font-extrabold text-white">Games are on the way</p>
          <p className="mt-1 text-sm text-muted">This category is being filled. Explore all games meanwhile.</p>
          <Link href="/games" className="mt-4 inline-block rounded-full bg-gradient-to-r from-violet2 to-cyan2 px-5 py-2.5 font-heading text-sm font-extrabold text-white">
            Browse all games
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
          {list.map((g) => (
            <GameCard key={g.slug} game={g} />
          ))}
        </div>
      )}

      <div className="mt-10">
        <HouseAd slot="leaderboard" />
      </div>
    </div>
  );
}
