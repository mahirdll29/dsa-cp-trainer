import Link from "next/link";

function Wordmark() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[-.02em]">
      <span aria-hidden="true" className="grid size-8 place-items-center rounded-sm bg-brand font-mono text-sm font-semibold text-paper">D</span>
      DSA/CP Trainer
    </Link>
  );
}

export function AuthShell({
  title,
  intro,
  children,
  footer,
}: {
  title: string;
  intro: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <main className="grid min-h-svh grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(24rem,.92fr)]">
      <section className="marketing-dark relative hidden min-h-svh overflow-hidden lg:flex lg:flex-col lg:justify-between lg:p-10 xl:p-14" aria-label="How DSA/CP Trainer works">
        <div className="marketing-grid pointer-events-none absolute inset-0" />
        <div className="relative z-10"><Wordmark /></div>
        <div className="relative z-10 max-w-2xl py-16">
          <p className="marketing-label">Practice with context</p>
          <h2 className="mt-5 max-w-xl text-5xl font-medium leading-[1.02] tracking-[-.06em] xl:text-6xl">Your next problem should have a reason.</h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-quiet">Bring your judge history into one training loop. Understand your topic signals, work through a focused session, and come back when review is due.</p>
          <div className="mt-10 grid max-w-xl grid-cols-3 border-y border-rule/60">
            {[["01", "Sync"], ["02", "Understand"], ["03", "Practice"]].map(([number, label]) => <div key={number} className="border-r border-rule/60 py-4 last:border-r-0"><span className="font-mono text-[10px] tracking-[.12em] text-brand">{number}</span><p className="mt-2 text-sm text-quiet">{label}</p></div>)}
          </div>
        </div>
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[.12em] text-quiet/80"><span>Free plan · ₹0</span><Link href="/pricing" className="min-h-11 inline-flex items-center hover:text-ink">Compare plans <span aria-hidden="true" className="ml-2">↗</span></Link></div>
      </section>

      <section className="flex min-h-svh flex-col justify-center px-5 py-8 sm:px-10 lg:px-12 xl:px-16">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-10 flex items-center justify-between gap-4 lg:hidden"><Wordmark /><Link href="/pricing" className="min-h-11 inline-flex items-center text-sm text-quiet underline underline-offset-4">Plans</Link></div>
          <div className="hidden lg:block"><Link href="/" className="min-h-11 inline-flex items-center text-sm text-quiet transition-colors hover:text-ink">← Back to home</Link></div>
          <p className="marketing-label mt-5 lg:mt-4">Your practice, in context</p>
          <h1 className="mt-4 text-4xl font-medium leading-tight tracking-[-.055em] sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-md text-base leading-7 text-quiet">{intro}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-sm leading-6 text-quiet">{footer}</p>
          <p className="mt-8 border-t border-rule pt-5 font-mono text-[10px] uppercase tracking-[.12em] text-quiet">Free forever to get started</p>
        </div>
      </section>
    </main>
  );
}

export function AuthLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="font-medium text-brand underline decoration-brand/50 underline-offset-4 hover:decoration-brand">{children}</Link>;
}
