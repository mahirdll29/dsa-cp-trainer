"use client";

import Link from "next/link";
import { BrandLockup } from "@/components/brand";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Overview" },
  { href: "/practice", label: "Practice" },
  { href: "/contest", label: "Contest" },
  { href: "/similar", label: "Similar" },
  { href: "/trajectory", label: "Progress" },
  { href: "/revision", label: "Revision" },
  { href: "/integrations", label: "Accounts" },
  { href: "/pricing", label: "Plans" },
];

export function ReadoutBar() {
  const pathname = usePathname();

  const navLink = (href: string, label: string) => {
    const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={`flex min-h-11 items-center border-b-2 px-2 text-sm transition-colors duration-200 ${
          active ? "border-brand text-ink" : "border-transparent text-quiet hover:text-ink"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/90">
      <div className="mx-auto flex min-h-16 max-w-[100rem] items-center gap-4 px-4 sm:px-6 lg:gap-7">
        <BrandLockup href="/dashboard" className="shrink-0" />

        <nav aria-label="Product" className="hidden min-w-0 flex-1 items-center gap-1 md:flex">
          {links.map(({ href, label }) => navLink(href, label))}
        </nav>

        <details className="group relative ml-auto md:hidden">
          <summary aria-label="Open product navigation" className="flex size-11 list-none cursor-pointer items-center justify-center rounded-full border border-rule text-ink transition-colors hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand [&::-webkit-details-marker]:hidden">
            <span className="grid gap-1" aria-hidden="true"><span className="h-px w-4 bg-current" /><span className="h-px w-4 bg-current" /><span className="h-px w-4 bg-current" /></span>
          </summary>
          <nav aria-label="Product" className="absolute right-0 top-full z-40 mt-2 w-56 border border-rule bg-surface px-4 pb-3 shadow-lg">
            {links.map(({ href, label }) => navLink(href, label))}
          </nav>
        </details>

        <Link
          href="/account"
          aria-label="My account overview"
          aria-current={pathname === "/account" ? "page" : undefined}
          className={`flex size-11 shrink-0 items-center justify-center rounded-full border text-ink transition-colors hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${pathname === "/account" ? "border-brand" : "border-rule"}`}
        >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
              <circle cx="12" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.6" />
              <path d="M5.5 19c.65-3.1 2.8-4.8 6.5-4.8s5.85 1.7 6.5 4.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
        </Link>
      </div>
    </header>
  );
}
