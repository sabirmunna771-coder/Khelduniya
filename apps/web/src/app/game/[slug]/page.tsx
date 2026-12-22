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
    <div className="animate-rise py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="glass-soft inline-flex flex-wrap items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold text-muted">
        <Link href="/" className="hover:text-cyan2">Home</Link>
        {" / "}
        <Link href="/games" className="hover:text-cyan2">Games</Link>
        {" / "}
        <Link href={`/games/${game.category}`} className="capitalize hover:text-cyan2">
          {category?.name ?? game.category}
        </Link>
        {" / "}
        <span className="text-white">{game.title}</span>
      </nav>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="heading-3d font-heading text-4xl font-black tracking-tight text-white drop-shadow sm:text-5xl">{game.title}</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">{game.shortDescription}</p>
          <p className="mt-1.5 text-[13px] font-semibold text-muted">
            by{" "}
            {game.developerUsername ? (
              <Link
                href={`/developer/${game.developerUsername}`}
                className="font-extrabold text-cyan-300 transition hover:text-cyan-200"
              >
                {game.developer}
              </Link>
            ) : (
              <span className="font-extrabold text-blue-100">{game.developer}</span>
            )}
          </p>
        </div>
        <div className="glass flex items-center gap-4 rounded-3xl px-5 py-3.5 text-sm">
          <span className="flex items-center gap-1 font-bold text-gold">
            <StarIcon className="h-4 w-4" /> {game.rating.toFixed(1)}
            <span className="font-medium text-muted">({game.ratingCount.toLocaleString()})</span>
          </span>
          <span className="text-muted">{formatPlays(game.plays)} plays</span>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-white">{game.ageRating}</span>
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div>
          <Player game={game} />

          <section className="glass mt-8 rounded-[2rem] p-6 sm:p-8" aria-label={`About ${game.title}`}>
            <h2 className="heading-3d-sm font-heading text-xl font-extrabold text-white">About {game.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{game.description}</p>
            <h3 className="mt-5 font-heading text-base font-extrabold text-white">How to play</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{game.instructions}</p>
            <dl className="mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
              <div className="glass-soft rounded-2xl p-3.5">
                <dt className="text-[11px] font-extrabold uppercase tracking-wider text-muted">Category</dt>
                <dd className="mt-1 font-bold capitalize text-white">{category?.name ?? game.category}</dd>
              </div>
              <div className="glass-soft rounded-2xl p-3.5">
                <dt className="text-[11px] font-extrabold uppercase tracking-wider text-muted">Developer</dt>
                <dd className="mt-1 font-bold text-white">
                  {game.developerUsername ? (
                    <Link
                      href={`/developer/${game.developerUsername}`}
                      className="text-cyan-300 transition hover:text-cyan-200"
                    >
                      {game.developer}
                    </Link>
                  ) : (
                    game.developer
                  )}
                </dd>
              </div>
              <div className="glass-soft rounded-2xl p-3.5">
                <dt className="text-[11px] font-extrabold uppercase tracking-wider text-muted">Devices</dt>
                <dd className="mt-1 font-bold text-white">
                  {[game.supportsMobile && "Mobile", game.supportsDesktop && "Desktop"].filter(Boolean).join(" + ")}
                </dd>
              </div>
              <div className="glass-soft rounded-2xl p-3.5">
                <dt className="text-[11px] font-extrabold uppercase tracking-wider text-muted">Orientation</dt>
                <dd className="mt-1 font-bold capitalize text-white">{game.orientation}</dd>
              </div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              {game.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tag/${tag}`}
                  className="rounded-full bg-white/[0.07] px-3.5 py-1.5 text-xs font-bold capitalize text-white ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-white/[0.14] hover:ring-cyan2/50"
                >
                  {tag.replace(/-/g, " ")}
                </Link>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <HouseAd slot="rectangle" />
          <div className="glass rounded-[2rem] p-6">
            <h2 className="heading-3d-sm font-heading text-base font-extrabold text-white">Why play on KhelDuniya?</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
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
