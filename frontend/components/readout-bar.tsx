"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { absoluteTime, relativeTime } from "@/lib/format";
import type { IntegrationStatus } from "@/lib/types";
import { useIntegrationsVersion } from "@/lib/integrations-context";
import { useResource } from "@/lib/use-resource";
import { StatusPill } from "./status-pill";

async function fetchStatus(provider: "codeforces" | "leetcode") {
  try {
    return await api<IntegrationStatus>(`/api/integrations/${provider}/status`);
  } catch (caught) {
    if (caught instanceof ApiError && caught.status === 404) return null;
    throw caught;
  }
}

function ProviderReadout({
  tag,
  status,
  loading,
  failed,
}: {
  tag: string;
  status: IntegrationStatus | null;
  loading: boolean;
  failed: boolean;
}) {
  if (loading) return <span className="t-data-xs text-quiet">{tag} ····</span>;
  if (!status) return <span className="t-data-xs text-quiet">{tag} {failed ? "status unavailable" : "not linked"}</span>;
  return (
    <span className="t-data-xs text-quiet flex items-center gap-2">
      <span className="text-ink">{tag}</span>
      <span>{status.handle}</span>
      <StatusPill status={status.syncStatus} />
      <span title={absoluteTime(status.lastSyncedAt)}>{relativeTime(status.lastSyncedAt)}</span>
    </span>
  );
}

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
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const { version } = useIntegrationsVersion();
  const codeforces = useResource(() => fetchStatus("codeforces"), version);
  const leetcode = useResource(() => fetchStatus("leetcode"), version);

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
        <Link href="/dashboard" aria-label="DSA/CP Trainer overview" className="flex shrink-0 items-center gap-2.5">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-sm bg-brand font-mono text-sm font-semibold text-primary-foreground">D</span>
          <span className="hidden text-sm font-semibold tracking-[-0.02em] sm:inline">DSA/CP Trainer</span>
        </Link>

        <nav aria-label="Product" className="hidden min-w-0 flex-1 items-center gap-1 md:flex">
          {links.map(({ href, label }) => navLink(href, label))}
        </nav>

        <details className="group ml-auto md:hidden">
          <summary aria-label="Open product navigation" className="flex size-11 list-none cursor-pointer items-center justify-center rounded-sm border border-rule text-ink [&::-webkit-details-marker]:hidden">
            <span className="grid gap-1" aria-hidden="true"><span className="h-px w-4 bg-current" /><span className="h-px w-4 bg-current" /><span className="h-px w-4 bg-current" /></span>
          </summary>
          <nav aria-label="Product" className="absolute inset-x-0 top-full border-b border-rule bg-surface px-4 pb-3 shadow-lg">
            {links.map(({ href, label }) => navLink(href, label))}
          </nav>
        </details>

        <div className="ml-auto hidden items-center gap-4 xl:flex">
          <ProviderReadout tag="CF" status={codeforces.data} loading={codeforces.loading} failed={codeforces.error !== null} />
          <ProviderReadout tag="LC" status={leetcode.data} loading={leetcode.loading} failed={leetcode.error !== null} />
        </div>
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <span className="max-w-40 truncate text-xs text-quiet">{user?.name}</span>
          <button type="button" onClick={() => void signOut()} className="min-h-11 px-2 text-sm text-quiet transition-colors hover:text-ink">Sign out</button>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-rule/60 px-4 py-1.5 text-xs text-quiet md:hidden">
        <span>{pathname === "/dashboard" ? "Overview" : links.find(({ href }) => pathname.startsWith(href))?.label ?? "Trainer"}</span>
        <button type="button" onClick={() => void signOut()} className="min-h-9 px-1">Sign out · {user?.name}</button>
      </div>
    </header>
  );
}
