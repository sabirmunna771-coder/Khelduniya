import Link from "next/link";
import { brand } from "@/lib/brand";
import { categories } from "@/lib/games";
import { Logo } from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-14 border-t border-white/10 bg-[#04102a]">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            {brand.positioning} Play instantly in your browser on phone, tablet and desktop.
          </p>
        </div>
        <nav aria-label="Game categories">
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-white">Categories</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/games/${c.slug}`} className="transition hover:text-cyan2">{c.name} games</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Discover">
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-white">Discover</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link href="/games" className="transition hover:text-cyan2">All games</Link></li>
            <li><Link href="/recent" className="transition hover:text-cyan2">Recently played</Link></li>
            <li><Link href="/favorites" className="transition hover:text-cyan2">Your favorites</Link></li>
            <li><Link href="/search" className="transition hover:text-cyan2">Search games</Link></li>
          </ul>
        </nav>
        <nav aria-label="Company">
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-white">Company</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link href="/about" className="transition hover:text-cyan2">About us</Link></li>
            <li><Link href="/contact" className="transition hover:text-cyan2">Contact</Link></li>
            <li><Link href="/privacy" className="transition hover:text-cyan2">Privacy policy</Link></li>
            <li><Link href="/terms" className="transition hover:text-cyan2">Terms of service</Link></li>
            <li><Link href="/cookies" className="transition hover:text-cyan2">Cookie policy</Link></li>
            <li><Link href="/dmca" className="transition hover:text-cyan2">Copyright / DMCA</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-muted">
        {new Date().getFullYear()} {brand.name} - {brand.tagline}. All games are original or properly licensed.
      </div>
    </footer>
  );
}
