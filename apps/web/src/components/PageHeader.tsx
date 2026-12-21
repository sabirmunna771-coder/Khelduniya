import Link from "next/link";
import type { ReactNode } from "react";
import { brand } from "@/lib/brand";
import { ChevronIcon } from "./icons";

interface Crumb {
  href?: string;
  label: string;
}

interface PageHeaderProps {
  title: string;
  subtitle: string;
  icon: ReactNode;
  iconClass?: string;
  crumbs: Crumb[];
  /** Path of this page, for the BreadcrumbList structured data. */
  path: string;
  children?: ReactNode;
}

/** Premium header shared by every dedicated page: breadcrumb, icon chip, title, subtitle. */
export default function PageHeader({
  title,
  subtitle,
  icon,
  iconClass = "from-violet2 to-cyan2",
  crumbs,
  path,
  children
}: PageHeaderProps) {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${brand.siteUrl}/` },
      ...crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: c.label,
        item: `${brand.siteUrl}${c.href ?? path}`
      }))
    ]
  };

  return (
    <div className="glass animate-rise relative overflow-hidden rounded-[2.2rem] px-5 py-7 ring-1 ring-white/15 sm:px-8 sm:py-9">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="aurora animate-glow-drift -right-16 -top-20 h-60 w-60 bg-violet-600/40" aria-hidden="true" />
      <div className="aurora animate-aurora -bottom-24 left-1/4 h-52 w-52 bg-cyan-500/30" aria-hidden="true" />
      <div className="sparkles" aria-hidden="true" />
      <div className="hero-floor-glow" aria-hidden="true" />
      <span className="pointer-events-none absolute inset-x-8 top-0 h-[3px] rounded-full bg-gradient-to-r from-transparent via-white/80 to-transparent" aria-hidden="true" />
      <div className="relative">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs font-bold text-muted">
          <Link href="/" className="transition hover:text-cyan-300">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronIcon className="h-3 w-3 text-muted/60" />
              {c.href ? (
                <Link href={c.href} className="transition hover:text-cyan-300">{c.label}</Link>
              ) : (
                <span className="text-white" aria-current="page">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <div className="group mt-5 flex items-start gap-4 sm:gap-5">
          <span className={`icon-clay flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.35rem] bg-gradient-to-br ${iconClass} text-white ring-1 ring-white/40 [&>svg]:relative [&>svg]:drop-shadow-[0_3px_0_rgba(2,8,26,0.45)]`}>
            {icon}
          </span>
          <div className="min-w-0">
            <h1 className="heading-3d font-heading text-[2.1rem] font-black leading-tight tracking-tight text-white sm:text-5xl">{title}</h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-blue-100/80 sm:text-[15px]">{subtitle}</p>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
