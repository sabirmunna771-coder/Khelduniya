import Link from "next/link";
import { brand } from "@/lib/brand";
import { categories } from "@/lib/games";
import { Logo } from "./Logo";

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-gradient-to-b from-[#081c42f2] to-[#02081af5] shadow-[inset_0_3px_0_rgba(255,255,255,0.14),inset_0_-6px_0_rgba(1,5,18,0.8),0_-24px_60px_rgba(2,8,26,0.55)] backdrop-blur">
      <div className="h-[3px] bg-gradient-to-r from-transparent via-cyan2 to-transparent shadow-[0_4px_18px_rgba(6,182,212,0.8)]" />
      <div className="aurora animate-glow-drift -top-32 left-1/4 h-56 w-96 bg-violet-700/30" aria-hidden="true" />
      <div className="aurora animate-aurora -bottom-28 right-1/5 h-52 w-80 bg-cyan-500/20" aria-hidden="true" />
      <div className="sparkles" aria-hidden="true" />
      <div className="hero-floor-glow" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-9 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            {brand.positioning} Play instantly in your browser on phone, tablet and desktop.
          </p>
        </div>
        <nav aria-label="Game categories">
          <h3 className="heading-3d-sm font-heading text-sm font-extrabold uppercase tracking-wider text-white">Categories</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/games/${c.slug}`} className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">{c.name} games</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Discover">
          <h3 className="heading-3d-sm font-heading text-sm font-extrabold uppercase tracking-wider text-white">Discover</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link href="/games" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">All games</Link></li>
            <li><Link href="/categories" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Categories</Link></li>
            <li><Link href="/trending" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Trending now</Link></li>
            <li><Link href="/new" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">New games</Link></li>
            <li><Link href="/popular" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Most popular</Link></li>
            <li><Link href="/playable" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Playable now</Link></li>
            <li><Link href="/recent" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Recently played</Link></li>
            <li><Link href="/favorites" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Your favorites</Link></li>
            <li><Link href="/search" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Search games</Link></li>
          </ul>
        </nav>
        <nav aria-label="Company">
          <h3 className="heading-3d-sm font-heading text-sm font-extrabold uppercase tracking-wider text-white">Company</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link href="/developer" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Developer portal</Link></li>
            <li><Link href="/developer/submit" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Submit your game</Link></li>
            <li><Link href="/login" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Sign in</Link></li>
            <li><Link href="/register" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Create account</Link></li>
            <li><Link href="/about" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">About us</Link></li>
            <li><Link href="/contact" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Contact</Link></li>
            <li><Link href="/privacy" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Privacy policy</Link></li>
            <li><Link href="/terms" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Terms of service</Link></li>
            <li><Link href="/cookies" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Cookie policy</Link></li>
            <li><Link href="/dmca" className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-cyan-300">Copyright / DMCA</Link></li>
          </ul>
        </nav>
      </div>
      <div className="relative border-t border-white/[0.06] px-5 py-5 pb-24 text-center text-xs text-muted lg:pb-5">
        {new Date().getFullYear()} {brand.name} - {brand.tagline}. All games are original or properly licensed.
      </div>
    </footer>
  );
}
