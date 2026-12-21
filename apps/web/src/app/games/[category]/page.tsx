import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, gamesByCategory, getCategory } from "@/lib/games";
import GameCard from "@/components/GameCard";
import ExplorePages from "@/components/ExplorePages";
import HouseAd from "@/components/HouseAd";
import PageHeader from "@/components/PageHeader";
import { categoryStyle } from "@/components/CategoryCards";
import { GamepadIcon } from "@/components/icons";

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

  const style = categoryStyle[category.slug];
  const Icon = style?.icon ?? GamepadIcon;

  return (
    <div className="py-6">
      <PageHeader
        title={`${category.name} games`}
        subtitle={category.description}
        icon={<Icon className="h-7 w-7" />}
        iconClass={style?.gradient ?? "from-violet2 to-cyan2"}
        crumbs={[{ href: "/categories", label: "Categories" }, { label: category.name }]}
        path={`/games/${category.slug}`}
      >
        <p className="mt-4">
          <span className="chip text-white">{list.length} free games - no download</span>
        </p>
      </PageHeader>

      {list.length === 0 ? (
        <div className="mt-8 glass rounded-[2rem] p-10 text-center">
          <p className="font-heading text-lg font-extrabold text-white">Games are on the way</p>
          <p className="mt-1 text-sm text-muted">This category is being filled. Explore all games meanwhile.</p>
          <Link href="/games" className="mt-4 inline-block btn-brand rounded-full px-6 py-3 font-heading text-sm font-extrabold text-white">
            Browse all games
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-7 lg:grid-cols-4 xl:grid-cols-6">
          {list.map((g, i) => (
            <GameCard key={g.slug} game={g} index={i} />
          ))}
        </div>
      )}

      <div className="mt-10">
        <HouseAd slot="leaderboard" />
      </div>

      <div className="mt-12">
        <ExplorePages heading="More pages to explore" />
      </div>
    </div>
  );
}
