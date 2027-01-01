"use client";

import { api } from "@/lib/api";
import { useResource } from "@/lib/use-resource";
import { useAuth } from "@/lib/auth-context";
import { ReadoutBar } from "@/components/readout-bar";
import type { AccountPlan } from "@/lib/types";
import Link from "next/link";

const rows = [
  { label: "Codeforces and LeetCode sync", free: true, premium: "Included in current product" },
  { label: "Mastery insights and recommendations", free: true, premium: "Included in current product" },
  { label: "Practice sessions, timed hints and explanations", free: true, premium: "Included in current product" },
  { label: "Revision, similar-problem search and contest mode", free: true, premium: "Included in current product" },
];

function Included({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="font-mono text-brand">✓</span>{children}</span>;
}

export default function PricingPage() {
  const { status } = useAuth();
  const plan = useResource<{ accountPlan: AccountPlan | null }>(
    () => status === "authed"
      ? api<{ accountPlan: AccountPlan }>("/api/account/plan")
      : Promise.resolve({ accountPlan: null }),
    status === "authed" ? 1 : 0
  );
  const activePlan = plan.data?.accountPlan ?? null;
  const activeTier = activePlan?.tier ?? null;

  return (
    <>
      {status === "authed" ? <ReadoutBar /> : (
        <header className="border-b border-rule bg-surface">
          <div className="mx-auto flex min-h-16 max-w-[100rem] items-center justify-between gap-4 px-4 sm:px-6">
            <Link href="/" className="flex min-h-11 items-center gap-2.5 whitespace-nowrap text-sm font-semibold"><span aria-hidden="true" className="grid size-8 place-items-center rounded-sm bg-brand font-mono text-paper">D</span>DSA/CP Trainer</Link>
            <nav aria-label="Main" className="flex items-center gap-2 sm:gap-4"><Link href="/" className="hidden min-h-11 items-center px-2 text-sm text-quiet hover:text-ink sm:inline-flex">Home</Link><Link href="/login" className="inline-flex min-h-11 items-center px-2 text-sm text-quiet hover:text-ink">Sign in</Link><Link href="/register" className="inline-flex min-h-11 items-center rounded-sm bg-brand px-3 text-sm font-medium text-paper hover:brightness-110 sm:px-4">Start free</Link></nav>
          </div>
        </header>
      )}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-3xl">
        <p className="marketing-label">Plans</p>
        <h1 className="mt-4 text-4xl font-medium leading-tight tracking-[-.05em] sm:text-5xl">A clear plan for your practice.</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-quiet">Every account starts on Free. Premium is an annual plan with its price set; feature details and payment will come later.</p>
      </div>

      <div className="mt-8 border-y border-rule py-3 text-sm" aria-live="polite">
        {plan.loading ? <span className="text-quiet">Loading your current plan…</span> : plan.error ? <span className="text-quiet">Your current plan is unavailable. <button type="button" onClick={plan.reload} className="underline underline-offset-4">Try again</button></span> : activePlan ? <span>Current plan: <strong className="font-medium">{activeTier === "PREMIUM" ? "Premium" : "Free"}</strong>{activePlan.status === "ACTIVE" ? " · Active" : ""}</span> : <span className="text-quiet">Your account starts on Free. <Link href="/login" className="text-ink underline underline-offset-4">Sign in</Link> to view your plan status.</span>}
      </div>

      <section aria-label="Plan choices" className="mt-6 grid gap-4 lg:grid-cols-2 lg:gap-5">
        <article className={`flex flex-col border bg-surface p-6 sm:p-8 ${activeTier === "FREE" ? "border-brand" : "border-rule"}`}>
          <div className="flex items-start justify-between gap-4"><div><p className="t-eyebrow">Current product</p><h2 className="mt-3 text-2xl font-medium tracking-[-.04em]">Free</h2></div>{activeTier === "FREE" && <span className="border border-brand px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-brand">Your plan</span>}</div>
          <p className="mt-5 font-mono text-4xl tracking-[-.06em]">₹0 <span className="font-sans text-sm tracking-normal text-quiet">/ forever</span></p>
          <p className="mt-3 text-sm text-quiet">Everything currently available in DSA/CP Trainer.</p>
          <ul className="mt-7 grid gap-4 border-t border-rule pt-6 text-sm">{rows.map((row) => <li key={row.label}><Included>{row.label}</Included></li>)}</ul>
          <span className="mt-8 inline-flex min-h-11 items-center justify-center border border-rule px-4 text-sm font-medium">{activeTier === "FREE" ? "Current plan" : "Included plan"}</span>
        </article>

        <article className={`flex flex-col border bg-surface p-6 sm:p-8 ${activeTier === "PREMIUM" ? "border-brand" : "border-rule"}`}>
          <div className="flex items-start justify-between gap-4"><div><p className="t-eyebrow">Annual subscription</p><h2 className="mt-3 text-2xl font-medium tracking-[-.04em]">Premium</h2></div>{activeTier === "PREMIUM" && <span className="border border-brand px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-brand">Your plan</span>}</div>
          <p className="mt-5 font-mono text-4xl tracking-[-.06em]">₹1,000 <span className="font-sans text-sm tracking-normal text-quiet">/ year</span></p>
          <p className="mt-3 text-sm text-quiet">A single annual option. No monthly or lifetime tier.</p>
          <div className="mt-7 border-t border-rule pt-6">
            <p className="text-sm font-medium">Premium features are not defined yet.</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-quiet">This plan is listed for pricing clarity. Feature access and upgrade actions will be configured after the included capabilities are decided.</p>
          </div>
          <button type="button" disabled aria-describedby="upgrade-note" className="mt-8 inline-flex min-h-11 cursor-not-allowed items-center justify-center bg-ink px-4 text-sm font-medium text-paper opacity-60">Upgrade unavailable</button>
          <p id="upgrade-note" className="mt-3 text-center text-xs text-quiet">Payment processing is not active.</p>
        </article>
      </section>

      <section className="mt-10 border-t border-rule pt-7">
        <h2 className="text-lg font-medium">Feature comparison</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead><tr className="border-y border-rule"><th scope="col" className="py-3 pr-4 font-medium">What’s included today</th><th scope="col" className="px-4 py-3 font-medium">Free</th><th scope="col" className="px-4 py-3 font-medium">Premium</th></tr></thead>
            <tbody>{rows.map((row) => <tr key={row.label} className="border-b border-rule"><th scope="row" className="py-4 pr-4 font-normal">{row.label}</th><td className="px-4 py-4"><Included>Included</Included></td><td className="px-4 py-4 text-quiet">{row.premium}</td></tr>)}</tbody>
            <tfoot><tr className="border-b border-rule"><th scope="row" className="py-4 pr-4 font-normal">Additional Premium features</th><td className="px-4 py-4 text-quiet">—</td><td className="px-4 py-4 text-quiet">To be defined</td></tr></tfoot>
          </table>
        </div>
      </section>
      </main>
    </>
  );
}
