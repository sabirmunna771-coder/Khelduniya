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
    <div className="py-4">
      <PageHeader
        title={`${category.name} games`}
        subtitle={category.description}
        icon={<Icon className="h-7 w-7" />}
        iconClass={style?.color ?? "bg-violet-600"}
        crumbs={[{ href: "/categories", label: "Categories" }, { label: category.name }]}
        path={`/games/${category.slug}`}
      >
        <p className="mt-4">
          <span className="chip !bg-white/[0.07]">{list.length} free games - no download</span>
        </p>
      </PageHeader>

      {list.length === 0 ? (
        <div className="mt-5 panel rounded-lg p-8 text-center">
          <p className="text-base font-bold text-white">Games are on the way</p>
          <p className="mt-1 text-sm text-muted">This category is being filled. Explore all games meanwhile.</p>
          <Link href="/games" className="mt-4 inline-block btn-primary rounded-lg px-6 py-3 text-sm font-semibold text-white">
            Browse all games
          </Link>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {list.map((g, i) => (
            <GameCard key={g.slug} game={g} index={i} />
          ))}
        </div>
      )}

      <div className="mt-8">
        <HouseAd slot="leaderboard" />
      </div>

      <div className="mt-8">
        <ExplorePages heading="More pages to explore" />
      </div>
    </div>
  );
}
