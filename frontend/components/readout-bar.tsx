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

// Permanent, on every screen. Every number in this app is a snapshot of an on-demand
// import, so it is ALWAYS some amount of stale - that is a permanent property of the
// data, not an event, and a toast is the wrong shape for a permanent property.

// 404 from /status means NO ACCOUNT IS LINKED - a normal state and the single most
// common response this component gets. Mapping it to null is what stops a brand-new
// user seeing an error bar on a working page.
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
  if (loading) {
    return (
      <span className="t-data-xs text-quiet">
        {tag} <span className="opacity-40">····</span>
      </span>
    );
  }

  if (!status) {
    return (
      <span className="t-data-xs text-quiet">
        {tag} {failed ? "status unavailable" : "not linked"}
      </span>
    );
  }

  return (
    <span className="t-data-xs text-quiet flex items-center gap-2">
      <span className="text-ink">{tag}</span>
      <span>{status.handle}</span>
      <StatusPill status={status.syncStatus} />
      <span title={absoluteTime(status.lastSyncedAt)}>
        {relativeTime(status.lastSyncedAt)}
      </span>
    </span>
  );
}

export function ReadoutBar() {
  const { user, signOut } = useAuth();
  const pathname = usePathname();

  // `version` bumps when the integrations page links, syncs or unlinks something.
  const { version } = useIntegrationsVersion();
  const codeforces = useResource(() => fetchStatus("codeforces"), version);
  const leetcode = useResource(() => fetchStatus("leetcode"), version);

  const links = [
    { href: "/", label: "Instrument" },
    { href: "/practice", label: "Practice" },
    { href: "/contest", label: "Contest" },
    { href: "/similar", label: "Adjacent" },
    { href: "/trajectory", label: "Trajectory" },
    { href: "/revision", label: "Revision" },
    { href: "/integrations", label: "Accounts" },
  ];

  return (
    <header className="border-rule bg-surface sticky top-0 z-20 border-b">
      <div className="mx-auto flex max-w-[100rem] flex-wrap items-baseline gap-x-6 gap-y-2 px-4 py-2 sm:px-6">
        <Link href="/" className="t-eyebrow text-ink shrink-0">
          Trainer
        </Link>

        {/* Real <nav> with aria-current, so the active page is announced and
            not merely coloured. */}
        <nav
          aria-label="Sections"
          className="flex flex-1 flex-wrap gap-x-4 gap-y-1.5 sm:flex-none"
        >
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`t-body-sm ${
                  active ? "text-ink underline underline-offset-4" : "text-quiet hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* One group, so a bar too narrow for a single row wraps into two full ones. */}
        <div className="flex w-full flex-wrap items-baseline gap-x-6 gap-y-1 sm:w-auto sm:grow">
          <div className="flex flex-col flex-wrap gap-x-5 gap-y-1 sm:flex-row">
            <ProviderReadout
              tag="CF"
              status={codeforces.data}
              loading={codeforces.loading}
              failed={codeforces.error !== null}
            />
            <ProviderReadout
              tag="LC"
              status={leetcode.data}
              loading={leetcode.loading}
              failed={leetcode.error !== null}
            />
          </div>

          <div className="ml-auto flex items-baseline gap-4">
            <span className="t-data-xs text-quiet hidden sm:inline">{user?.email}</span>
            <button
              type="button"
              onClick={() => void signOut()}
              className="t-body-sm text-quiet hover:text-ink"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
