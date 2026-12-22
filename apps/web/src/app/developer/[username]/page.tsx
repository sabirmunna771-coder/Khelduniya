import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brand } from "@/lib/brand";
import { getDeveloperByUsername, testDevelopers } from "@/lib/developers";
import { formatPlays, gamesByDeveloper } from "@/lib/games";
import GameCard from "@/components/GameCard";
import { CalendarIcon, CodeIcon, GamepadIcon, PlayIcon, StarIcon } from "@/components/icons";

export function generateStaticParams() {
  return testDevelopers.map((d) => ({ username: d.username }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await params;
  const developer = getDeveloperByUsername(username);
  if (!developer) return { title: "Developer not found" };
  const devGames = gamesByDeveloper(developer.username);
  const gameNames = devGames.map((g) => g.title).join(" and ");
  return {
    title: `${developer.name} (@${developer.username}) - Game Developer`,
    description: `${developer.bio} Play ${gameNames} free in your browser on KhelDuniya, no download needed.`,
    alternates: { canonical: `/developer/${developer.username}` },
    openGraph: {
      type: "profile",
      title: `${developer.name} on ${brand.name}`,
      description: developer.bio,
      url: `${brand.siteUrl}/developer/${developer.username}`
    }
  };
}

function memberSinceLabel(iso: string): string {
  return new Date(`${iso}T00:00:00.000Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  });
}

export default async function DeveloperProfilePage({
  params
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const developer = getDeveloperByUsername(username);
  if (!developer) notFound();

  const devGames = gamesByDeveloper(developer.username);
  const totalPlays = devGames.reduce((sum, g) => sum + g.plays, 0);
  const averageRating =
    devGames.length > 0
      ? devGames.reduce((sum, g) => sum + g.rating, 0) / devGames.length
      : 0;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      mainEntity: {
        "@type": "Person",
        name: developer.name,
        alternateName: `@${developer.username}`,
        description: developer.bio,
        url: `${brand.siteUrl}/developer/${developer.username}`
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: brand.siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Developer",
          item: `${brand.siteUrl}/developer`
        },
        {
          "@type": "ListItem",
          position: 3,
          name: developer.name,
          item: `${brand.siteUrl}/developer/${developer.username}`
        }
      ]
    }
  ];

  const stats = [
    {
      icon: GamepadIcon,
      label: "Published games",
      value: String(devGames.length)
    },
    {
      icon: PlayIcon,
      label: "Total plays",
      value: formatPlays(totalPlays)
    },
    {
      icon: StarIcon,
      label: "Average rating",
      value: averageRating > 0 ? averageRating.toFixed(1) : "-"
    },
    {
      icon: CalendarIcon,
      label: "Member since",
      value: memberSinceLabel(developer.memberSince)
    }
  ];

  return (
    <div className="animate-rise py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav
        aria-label="Breadcrumb"
        className="glass-soft inline-flex flex-wrap items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold text-muted"
      >
        <Link href="/" className="hover:text-cyan2">
          Home
        </Link>
        {" / "}
        <Link href="/developer" className="hover:text-cyan2">
          Developer
        </Link>
        {" / "}
        <span className="text-white">{developer.name}</span>
      </nav>

      <section className="glass relative mt-4 overflow-hidden rounded-[2.2rem] px-5 py-8 ring-1 ring-white/15 sm:px-8 sm:py-10">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-70"
          style={{
            background: `linear-gradient(100deg, ${developer.gradient[0]}55, ${developer.gradient[1]}55, transparent)`
          }}
          aria-hidden="true"
        />
        <div className="aurora animate-glow-drift -right-16 -top-20 h-56 w-56 bg-violet-600/40" aria-hidden="true" />
        <div className="sparkles" aria-hidden="true" />
        <span
          className="pointer-events-none absolute inset-x-8 top-0 h-[3px] rounded-full bg-gradient-to-r from-transparent via-white/80 to-transparent"
          aria-hidden="true"
        />
        <div className="relative flex flex-wrap items-center gap-5 sm:gap-7">
          <span
            className="icon-clay flex h-24 w-24 shrink-0 items-center justify-center rounded-[1.8rem] font-heading text-5xl font-black text-white ring-1 ring-white/40 [text-shadow:0_3px_0_rgba(2,8,26,0.45)] sm:h-28 sm:w-28"
            style={{
              background: `linear-gradient(140deg, ${developer.gradient[0]}, ${developer.gradient[1]})`
            }}
            aria-hidden="true"
          >
            {developer.name.charAt(0)}
          </span>
          <div className="min-w-0 flex-1">
            <span className="chip text-cyan-200">
              <CodeIcon className="h-3.5 w-3.5" /> Game developer
            </span>
            <h1 className="heading-3d mt-2.5 font-heading text-4xl font-black tracking-tight text-white sm:text-5xl">
              {developer.name}
            </h1>
            <p className="mt-1 text-sm font-extrabold text-cyan-300">@{developer.username}</p>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-blue-100/85 sm:text-[15px]">
              {developer.bio}
            </p>
          </div>
        </div>

        <dl className="relative mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="glass-soft rounded-3xl p-4 text-center sm:p-5">
              <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-300/30">
                <Icon className="h-5 w-5" />
              </span>
              <dd className="heading-3d-sm mt-2.5 font-heading text-xl font-black text-white">
                {value}
              </dd>
              <dt className="mt-0.5 text-[11px] font-extrabold uppercase tracking-wide text-muted">
                {label}
              </dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10" aria-label={`Games by ${developer.name}`}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="heading-3d-sm font-heading text-2xl font-black text-white sm:text-3xl">
              Games by {developer.name}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {devGames.length} published {devGames.length === 1 ? "game" : "games"} -{" "}
              {formatPlays(totalPlays)} total plays - {averageRating.toFixed(1)} average rating.
              Tap a game to play it free, no download.
            </p>
          </div>
          <Link
            href="/developer"
            className="rounded-full bg-white/[0.07] px-5 py-2.5 font-heading text-[13px] font-extrabold text-white ring-1 ring-white/15 transition hover:bg-white/[0.12]"
          >
            Publish your game
          </Link>
        </div>

        {devGames.length === 0 ? (
          <div className="glass mt-5 rounded-[2rem] p-10 text-center">
            <p className="font-heading text-lg font-extrabold text-white">No published games yet</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted">
              This developer has not published a game on KhelDuniya yet. Check back soon.
            </p>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {devGames.map((game, i) => (
              <GameCard key={game.slug} game={game} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
