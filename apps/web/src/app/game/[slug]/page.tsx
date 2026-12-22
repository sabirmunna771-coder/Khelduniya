import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brand } from "@/lib/brand";
import { formatPlays, games, getCategory, getGame, relatedGames } from "@/lib/games";
import Player from "@/components/Player";
import Rail from "@/components/Rail";
import HouseAd from "@/components/HouseAd";
import { StarIcon } from "@/components/icons";

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) return { title: "Game not found" };
  return {
    title: `${game.title} - Play Free Online`,
    description: `${game.shortDescription} Play ${game.title} free in your browser on KhelDuniya. No download, works on phone and desktop.`,
    alternates: { canonical: `/game/${game.slug}` },
    openGraph: {
      type: "website",
      title: `${game.title} on ${brand.name}`,
      description: game.shortDescription,
      url: `${brand.siteUrl}/game/${game.slug}`
    }
  };
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) notFound();
  const category = getCategory(game.category);
  const related = relatedGames(game);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "VideoGame",
      name: game.title,
      description: game.description,
      url: `${brand.siteUrl}/game/${game.slug}`,
      genre: category?.name ?? game.category,
      gamePlatform: ["Web Browser", "Mobile", "Desktop"],
      applicationCategory: "Game",
      operatingSystem: "Any",
      author: game.developerUsername
        ? {
            "@type": "Person",
            name: game.developer,
            url: `${brand.siteUrl}/developer/${game.developerUsername}`
          }
        : { "@type": "Organization", name: game.developer },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: game.rating,
        ratingCount: game.ratingCount,
        bestRating: 5
      },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: brand.siteUrl },
        { "@type": "ListItem", position: 2, name: "Games", item: `${brand.siteUrl}/games` },
        {
          "@type": "ListItem",
          position: 3,
          name: category?.name ?? game.category,
          item: `${brand.siteUrl}/games/${game.category}`
        },
        { "@type": "ListItem", position: 4, name: game.title, item: `${brand.siteUrl}/game/${game.slug}` }
      ]
    }
  ];

  return (
    <div className="py-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs font-medium text-white/50">
        <Link href="/" className="transition hover:text-white">Home</Link>
        {" / "}
        <Link href="/games" className="transition hover:text-white">Games</Link>
        {" / "}
        <Link href={`/games/${game.category}`} className="capitalize transition hover:text-white">
          {category?.name ?? game.category}
        </Link>
        {" / "}
        <span className="text-white">{game.title}</span>
      </nav>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">{game.title}</h1>
          <p className="mt-1 max-w-2xl text-sm text-white/60">{game.shortDescription}</p>
          <p className="mt-1.5 text-[13px] text-white/55">
            by{" "}
            {game.developerUsername ? (
              <Link
                href={`/developer/${game.developerUsername}`}
                className="font-semibold text-violet-300 transition hover:text-violet-200"
              >
                {game.developer}
              </Link>
            ) : (
              <span className="font-bold text-white/80">{game.developer}</span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="flex items-center gap-1 font-bold text-amber-400">
            <StarIcon className="h-4 w-4" /> {game.rating.toFixed(1)}
            <span className="font-medium text-white/45">({game.ratingCount.toLocaleString()})</span>
          </span>
          <span className="text-white/55">{formatPlays(game.plays)} plays</span>
          <span className="rounded bg-white/[0.08] px-2 py-0.5 text-xs font-semibold text-white/80">{game.ageRating}</span>
        </div>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_320px]">
        <div>
          <Player game={game} />

          <section className="panel mt-5 rounded-lg p-5" aria-label={`About ${game.title}`}>
            <h2 className="text-base font-bold text-white">About {game.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/65">{game.description}</p>
            <h3 className="mt-5 text-sm font-bold text-white">How to play</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/65">{game.instructions}</p>
            <dl className="mt-5 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
              <div className="rounded-lg bg-[#17171d] p-3 ring-1 ring-white/[0.06]">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-white/45">Category</dt>
                <dd className="mt-1 font-semibold capitalize text-white">{category?.name ?? game.category}</dd>
              </div>
              <div className="rounded-lg bg-[#17171d] p-3 ring-1 ring-white/[0.06]">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-white/45">Developer</dt>
                <dd className="mt-1 font-semibold text-white">
                  {game.developerUsername ? (
                    <Link
                      href={`/developer/${game.developerUsername}`}
                      className="text-violet-300 transition hover:text-violet-200"
                    >
                      {game.developer}
                    </Link>
                  ) : (
                    game.developer
                  )}
                </dd>
              </div>
              <div className="rounded-lg bg-[#17171d] p-3 ring-1 ring-white/[0.06]">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-white/45">Devices</dt>
                <dd className="mt-1 font-semibold text-white">
                  {[game.supportsMobile && "Mobile", game.supportsDesktop && "Desktop"].filter(Boolean).join(" + ")}
                </dd>
              </div>
              <div className="rounded-lg bg-[#17171d] p-3 ring-1 ring-white/[0.06]">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-white/45">Orientation</dt>
                <dd className="mt-1 font-semibold capitalize text-white">{game.orientation}</dd>
              </div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              {game.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tag/${tag}`}
                  className="rounded-lg bg-[#23232b] px-3 py-1.5 text-xs font-semibold capitalize text-white/80 ring-1 ring-white/[0.06] transition hover:bg-[#2a2a33] hover:text-white"
                >
                  {tag.replace(/-/g, " ")}
                </Link>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <HouseAd slot="rectangle" />
          <div className="panel rounded-lg p-5">
            <h2 className="text-base font-bold text-white">Why play on KhelDuniya?</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-white/60">
              <li>Instant play in your browser, no download or install.</li>
              <li>Free on phone, tablet and desktop.</li>
              <li>No account needed; favorites and recent games are saved on your device.</li>
              <li>Original and properly licensed games only.</li>
            </ul>
          </div>
        </aside>
      </div>

      <Rail title="You may also like" subtitle="More free games picked for you" games={related} href="/games" />
    </div>
  );
}
