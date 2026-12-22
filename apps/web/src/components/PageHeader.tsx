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

/** Flat page header shared by every dedicated page: breadcrumb, icon, title, subtitle. */
export default function PageHeader({
  title,
  subtitle,
  icon,
  iconClass = "bg-violet-600",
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
    <div className="panel rounded-lg px-4 py-5 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs font-medium text-white/50">
          <Link href="/" className="transition hover:text-white">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronIcon className="h-3 w-3 text-muted/60" />
              {c.href ? (
                <Link href={c.href} className="transition hover:text-white">{c.label}</Link>
              ) : (
                <span className="text-white" aria-current="page">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <div className="mt-4 flex items-start gap-3.5">
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${iconClass} text-white [&>svg]:h-6 [&>svg]:w-6`}>
            {icon}
          </span>
          <div className="min-w-0">
            <h1 className="text-xl font-bold leading-tight text-white sm:text-2xl">{title}</h1>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-white/60">{subtitle}</p>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
