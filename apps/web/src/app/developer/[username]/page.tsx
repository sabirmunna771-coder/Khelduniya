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
    <div className="py-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1 text-xs font-medium text-white/50"
      >
        <Link href="/" className="transition hover:text-white">
          Home
        </Link>
        {" / "}
        <Link href="/developer" className="transition hover:text-white">
          Developer
        </Link>
        {" / "}
        <span className="text-white">{developer.name}</span>
      </nav>

      <section className="panel mt-3 rounded-lg px-5 py-6 sm:px-6">
        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          <span
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg text-3xl font-bold text-white"
            style={{
              background: developer.gradient[0]
            }}
            aria-hidden="true"
          >
            {developer.name.charAt(0)}
          </span>
          <div className="min-w-0 flex-1">
            <span className="chip !bg-white/[0.07] text-violet-300">
              <CodeIcon className="h-3.5 w-3.5" /> Game developer
            </span>
            <h1 className="mt-2.5 text-xl font-bold text-white sm:text-2xl">
              {developer.name}
            </h1>
            <p className="mt-0.5 text-sm font-semibold text-violet-300">@{developer.username}</p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/65">
              {developer.bio}
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-lg bg-[#17171d] p-4 text-center ring-1 ring-white/[0.06]">
              <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.07] text-white/70">
                <Icon className="h-5 w-5" />
              </span>
              <dd className="mt-2 text-lg font-bold text-white">
                {value}
              </dd>
              <dt className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-white/45">
                {label}
              </dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-8" aria-label={`Games by ${developer.name}`}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-white">
              Games by {developer.name}
            </h2>
            <p className="mt-1 text-sm text-white/55">
              {devGames.length} published {devGames.length === 1 ? "game" : "games"} -{" "}
              {formatPlays(totalPlays)} total plays - {averageRating.toFixed(1)} average rating.
              Tap a game to play it free, no download.
            </p>
          </div>
          <Link
            href="/developer"
            className="btn-secondary rounded-lg px-4 py-2 text-[13px] font-semibold"
          >
            Publish your game
          </Link>
        </div>

        {devGames.length === 0 ? (
          <div className="panel mt-4 rounded-lg p-8 text-center">
            <p className="text-base font-bold text-white">No published games yet</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-white/55">
              This developer has not published a game on KhelDuniya yet. Check back soon.
            </p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {devGames.map((game, i) => (
              <GameCard key={game.slug} game={game} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
