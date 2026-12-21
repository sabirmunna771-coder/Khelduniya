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
    <div className="animate-rise relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-white/[0.08] to-white/[0.03] px-5 py-6 shadow-[0_24px_60px_rgba(2,8,26,0.5)] ring-1 ring-white/10 sm:px-8 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-violet-600/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-44 w-44 rounded-full bg-cyan-500/20 blur-3xl" />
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
        <div className="mt-4 flex items-start gap-4">
          <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.2rem] bg-gradient-to-br ${iconClass} text-white shadow-[0_14px_34px_rgba(2,8,26,0.5)] ring-1 ring-white/25`}>
            {icon}
          </span>
          <div className="min-w-0">
            <h1 className="font-heading text-3xl font-black tracking-tight text-white sm:text-4xl">{title}</h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-blue-100/80 sm:text-[15px]">{subtitle}</p>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
