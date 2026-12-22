import Link from "next/link";
import { brand } from "@/lib/brand";
import { categories } from "@/lib/games";
import { LogoMark } from "./Logo";

const discover = [
  { href: "/games", label: "All games" },
  { href: "/categories", label: "Categories" },
  { href: "/trending", label: "Trending now" },
  { href: "/new", label: "New games" },
  { href: "/popular", label: "Most popular" },
  { href: "/playable", label: "Playable now" },
  { href: "/recent", label: "Recently played" },
  { href: "/favorites", label: "Your favorites" },
  { href: "/search", label: "Search games" }
];

const company = [
  { href: "/developer", label: "Developer portal" },
  { href: "/developer/submit", label: "Submit your game" },
  { href: "/login", label: "Log in" },
  { href: "/register", label: "Create account" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of service" },
  { href: "/cookies", label: "Cookie policy" },
  { href: "/dmca", label: "Copyright / DMCA" }
];

function Col({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h3 className="font-heading text-[13px] font-bold uppercase tracking-wider text-white">{title}</h3>
      <ul className="mt-2.5 space-y-1.5 text-[13px] text-white/55">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="transition hover:text-white">{l.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-white/[0.06] bg-[#101014]">
      <div className="mx-auto grid max-w-[1600px] gap-8 px-3 py-8 sm:grid-cols-2 md:px-4 lg:grid-cols-4">
        <div>
          <span className="flex items-center gap-2">
            <LogoMark size={32} />
            <span className="font-heading text-lg font-black tracking-tight text-white">
              {brand.nameParts[0]}
              <span className="text-cyan-300">{brand.nameParts[1]}</span>
            </span>
          </span>
          <p className="mt-2.5 max-w-xs text-[13px] leading-relaxed text-white/55">
            {brand.positioning} Play instantly in your browser on phone, tablet and desktop.
          </p>
        </div>
        <Col
          title="Categories"
          links={categories.map((c) => ({ href: `/games/${c.slug}`, label: `${c.name} games` }))}
        />
        <Col title="Discover" links={discover} />
        <Col title="Company" links={company} />
      </div>
      <div className="border-t border-white/[0.06] px-4 py-4 pb-20 text-center text-xs text-white/40 lg:pb-4">
        {new Date().getFullYear()} {brand.name} - {brand.tagline}. All games are original or properly licensed.
      </div>
    </footer>
  );
}
