"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/status-pill";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { absoluteTime } from "@/lib/format";
import type { AccountPlan, IntegrationStatus } from "@/lib/types";
import { useResource } from "@/lib/use-resource";

type ProviderKey = "codeforces" | "leetcode";

async function readProviderStatus(provider: ProviderKey): Promise<IntegrationStatus | null> {
  try {
    return await api<IntegrationStatus>(`/api/integrations/${provider}/status`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

function ConnectedAccount({ provider, title }: { provider: ProviderKey; title: string }) {
  const account = useResource(() => readProviderStatus(provider));

  return (
    <article className="border border-rule bg-surface p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-base font-medium">{title}</h3>
        {account.data && <StatusPill status={account.data.syncStatus} />}
      </div>
      {account.loading ? (
        <p className="mt-4 text-sm text-quiet">Checking connection…</p>
      ) : account.error ? (
        <div className="mt-4 text-sm text-quiet">
          <p>Couldn’t load this connection.</p>
          <button type="button" onClick={account.reload} className="mt-2 min-h-10 underline underline-offset-4">Try again</button>
        </div>
      ) : account.data ? (
        <>
          <p className="mt-4 font-mono text-lg tracking-[-.02em]">{account.data.handle}</p>
          <p className="mt-3 text-sm text-quiet">Automatic sync every 12 hours.</p>
          <dl className="mt-4 grid gap-2 border-t border-rule pt-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-quiet">Last synced</dt>
              <dd className="mt-1">{account.data.lastSyncedAt ? absoluteTime(account.data.lastSyncedAt) : account.data.syncStatus === "SYNCING" ? "Sync in progress" : account.data.syncStatus === "FAILED" ? "No successful sync yet" : "First sync pending"}</dd>
            </div>
            <div>
              <dt className="text-xs text-quiet">Next scheduled sync</dt>
              <dd className="mt-1">{account.data.syncStatus === "SYNCING" ? "In progress" : account.data.nextAutoSyncAt ? absoluteTime(account.data.nextAutoSyncAt) : "Will be scheduled after this sync"}</dd>
            </div>
          </dl>
        </>
      ) : (
        <div className="mt-4">
          <p className="text-sm text-quiet">No account linked.</p>
          <Link href="/integrations" className="mt-3 inline-flex min-h-10 items-center text-sm font-medium underline decoration-brand underline-offset-4">Connect {title}</Link>
        </div>
      )}
    </article>
  );
}

export default function AccountPage() {
  const { user, signOut } = useAuth();
  const plan = useResource(() => api<{ accountPlan: AccountPlan }>("/api/account/plan"));
  const currentPlan = plan.data?.accountPlan;
  const planName = currentPlan?.tier === "PREMIUM" ? "AlgoVix Premium" : "AlgoVix Free";
  const planPrice = currentPlan?.tier === "PREMIUM" ? "₹1,000 / year" : "₹0 / forever";

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-9 sm:px-6 sm:py-12">
      <header className="max-w-2xl">
        <p className="marketing-label">Your AlgoVix account</p>
        <h1 className="mt-3 text-4xl font-medium leading-tight tracking-[-.05em] sm:text-5xl">Account overview</h1>
        <p className="mt-4 text-sm leading-6 text-quiet">Your profile, connected coding accounts, and current plan.</p>
      </header>

      <section aria-labelledby="profile-heading" className="mt-8 border border-rule bg-surface p-5 sm:p-6">
        <h2 id="profile-heading" className="t-eyebrow">Profile</h2>
        <dl className="mt-5 grid gap-5 sm:grid-cols-2">
          <div><dt className="text-xs text-quiet">Name</dt><dd className="mt-1 text-base font-medium">{user?.name ?? "—"}</dd></div>
          <div><dt className="text-xs text-quiet">Email</dt><dd className="mt-1 break-all text-base font-medium">{user?.email ?? "—"}</dd></div>
        </dl>
      </section>

      <section aria-labelledby="linked-heading" className="mt-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div><h2 id="linked-heading" className="text-xl font-medium tracking-[-.03em]">Linked coding accounts</h2><p className="mt-1 text-sm text-quiet">Linked handles sync automatically every 12 hours. You can also sync at any time from Accounts.</p></div>
          <Link href="/integrations" className="inline-flex min-h-10 items-center text-sm font-medium underline decoration-brand underline-offset-4">Manage connections</Link>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <ConnectedAccount provider="codeforces" title="Codeforces" />
          <ConnectedAccount provider="leetcode" title="LeetCode" />
        </div>
      </section>

      <section aria-labelledby="plan-heading" className="mt-8 border border-rule bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="plan-heading" className="t-eyebrow">Current plan</h2>
            {plan.loading ? <p className="mt-3 text-sm text-quiet">Loading plan…</p> : plan.error ? <p className="mt-3 text-sm text-quiet">Plan details are unavailable. <button type="button" onClick={plan.reload} className="underline underline-offset-4">Try again</button></p> : <><p className="mt-3 text-xl font-medium">{planName}</p><p className="mt-1 text-sm text-quiet">{planPrice}</p></>}
          </div>
          <Link href="/pricing" className="inline-flex min-h-11 items-center justify-center rounded-full border border-rule px-5 text-sm font-medium transition-colors hover:bg-paper">View plan details</Link>
        </div>
      </section>

      <section aria-label="Sign out" className="mt-10 border-t border-rule pt-6">
        <Button type="button" variant="outline" onClick={() => void signOut()} className="min-h-11 rounded-full px-6">Sign out</Button>
      </section>
    </main>
  );
}
