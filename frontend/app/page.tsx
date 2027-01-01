import Link from "next/link";
import { BrandLockup } from "@/components/brand";
import { LandingRays } from "@/components/landing-rays";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4">
      {diagonal ? <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" /> : <path d="M2.5 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" />}
    </svg>
  );
}

function DemoQueue() {
  const rows = [
    { no: "01", title: "Number of Islands", meta: "GRAPH TRAVERSAL · MEDIUM", reason: "Build a first signal in a topic with few recent solves." },
    { no: "02", title: "Longest Increasing Subsequence", meta: "DYNAMIC PROGRAMMING · MEDIUM", reason: "A spaced review is due based on your last attempt." },
    { no: "03", title: "Binary Search", meta: "SEARCH · EASY", reason: "A short warm-up before your timed session." },
  ];
  return (
    <div className="relative overflow-hidden rounded-md border border-rule/60 bg-surface text-ink shadow-2xl shadow-black/25">
      <div className="flex items-center justify-between border-b border-rule/40 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5"><span className="size-2 rounded-full bg-brand" /><span className="font-mono text-[11px] uppercase tracking-[.14em] text-quiet">Practice queue</span></div>
        <span className="font-mono text-[11px] text-quiet/70">SAMPLE ACCOUNT</span>
      </div>
      <div className="px-4 pt-4 sm:px-5">
        <div className="flex items-end justify-between gap-4">
          <div><p className="font-mono text-[11px] uppercase tracking-[.12em] text-quiet/80">Suggested next</p><h2 className="mt-1 text-2xl font-medium tracking-[-.04em]">A reason for every solve.</h2></div>
        </div>
      </div>
      <div className="mt-3 divide-y divide-rule/40">
        {rows.map((row) => (
          <div key={row.no} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 px-4 py-4 sm:grid-cols-[2rem_minmax(0,1fr)_auto] sm:items-center sm:px-5">
            <span className="font-mono text-xs text-quiet/60">{row.no}</span>
            <div className="min-w-0"><p className="truncate text-sm font-medium">{row.title}</p><p className="mt-1 font-mono text-[10px] tracking-[.08em] text-quiet/80">{row.meta}</p><p className="mt-2 max-w-md text-xs leading-5 text-quiet">{row.reason}</p></div>
            <span className="col-start-2 mt-1 h-fit justify-self-start rounded-sm border border-rule/60 px-2 py-1 font-mono text-[10px] text-quiet sm:col-auto sm:mt-0">Reason available</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-rule/40 px-4 py-3 font-mono text-[10px] uppercase tracking-[.12em] text-quiet/80 sm:px-5"><span>Mastery-aware · spaced review</span><span>DSA/CP</span></div>
    </div>
  );
}

function FlowMap() {
  const steps = ["Solve history", "Topic mastery", "Next problem"];
  return (
    <div className="grid gap-0 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
      {steps.map((step, index) => (
        <div className="contents" key={step}>
          <div className="border border-rule/60 bg-surface px-5 py-5">
            <span className="font-mono text-[10px] tracking-[.14em] text-[#f34e3f]">0{index + 1}</span>
            <p className="mt-4 text-base font-medium">{step}</p>
            <p className="mt-2 text-sm leading-6 text-quiet">{index === 0 ? "Import Codeforces and LeetCode activity." : index === 1 ? "See stronger, weaker and unmeasured topics." : "Get a queue with a specific reason for each pick."}</p>
          </div>
          {index < 2 && <span aria-hidden="true" className="grid h-10 place-items-center font-mono text-quiet/60 sm:w-12">→</span>}
        </div>
      ))}
    </div>
  );
}

function PricingCards() {
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
      <article className="flex flex-col border border-rule bg-surface p-6 sm:p-8">
        <p className="marketing-label">Start here</p>
        <h3 className="mt-4 text-2xl font-medium tracking-[-.04em]">AlgoVix Free</h3>
        <p className="mt-2 text-sm text-quiet">The current AlgoVix experience.</p>
        <p className="mt-7 font-mono text-4xl tracking-[-.06em]">₹0 <span className="font-sans text-sm tracking-normal text-quiet">/ forever</span></p>
        <ul className="mt-7 grid gap-3 border-t border-rule pt-6 text-sm">
          {["Codeforces and LeetCode sync", "Mastery insights and recommendations", "Practice sessions, timed hints and explanations", "Revision, similar-problem search and contest mode"].map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className="font-mono text-brand">+</span><span>{item}</span></li>)}
        </ul>
        <Link href="/register" className="mt-8 inline-flex min-h-11 items-center justify-center border border-rule px-4 text-sm font-medium transition-colors hover:bg-paper">Create a free account <span className="ml-2"><Arrow /></span></Link>
      </article>
      <article className="marketing-dark flex flex-col border border-rule bg-surface p-6 text-ink sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[.14em] text-brand">Annual · details coming later</p>
        <h3 className="mt-4 text-2xl font-medium tracking-[-.04em]">AlgoVix Premium</h3>
        <p className="mt-2 text-sm text-quiet">A plan foundation ready for future features.</p>
        <p className="mt-7 font-mono text-4xl tracking-[-.06em]">₹1,000 <span className="font-sans text-sm tracking-normal text-quiet">/ year</span></p>
        <ul className="mt-7 grid gap-3 border-t border-rule/60 pt-6 text-sm text-quiet">
          <li className="flex gap-3"><span aria-hidden="true" className="font-mono text-brand">+</span><span>Annual plan price is set.</span></li>
          <li className="flex gap-3"><span aria-hidden="true" className="font-mono text-brand">+</span><span>Premium feature details will be defined later.</span></li>
          <li className="flex gap-3"><span aria-hidden="true" className="font-mono text-brand">+</span><span>No payment or upgrade flow is active yet.</span></li>
        </ul>
        <Link href="/pricing" className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-5 text-sm font-medium text-paper transition-colors hover:brightness-110">Compare plans <span className="ml-2"><Arrow /></span></Link>
      </article>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="landing-page relative isolate">
      <LandingRays />
      <section className="marketing-dark relative overflow-hidden">
        <div className="marketing-grid pointer-events-none absolute inset-0" />
        <header className="relative z-30 border-b border-rule/40">
          <div className="site-container flex min-h-16 items-center justify-between gap-3 sm:gap-5">
            <BrandLockup />
            <nav aria-label="Main" className="hidden items-center gap-7 text-sm text-quiet md:flex">
              <a className="transition-colors hover:text-ink" href="#how-it-works">How it works</a>
              <a className="transition-colors hover:text-ink" href="#practice">Practice</a>
              <a className="transition-colors hover:text-ink" href="#plans">Plans</a>
            </nav>
            <details className="relative md:hidden">
              <summary className="flex min-h-11 list-none cursor-pointer items-center border border-rule/60 px-3 text-xs text-quiet [&::-webkit-details-marker]:hidden">Menu</summary>
              <nav aria-label="Mobile main" className="absolute right-0 top-full z-30 mt-2 grid w-48 border border-rule bg-surface p-2 shadow-xl">
                <a className="flex min-h-11 items-center px-3 text-sm text-ink hover:bg-paper" href="#how-it-works">How it works</a>
                <a className="flex min-h-11 items-center px-3 text-sm text-ink hover:bg-paper" href="#practice">Practice</a>
                <a className="flex min-h-11 items-center px-3 text-sm text-ink hover:bg-paper" href="#plans">Plans</a>
              </nav>
            </details>
            <div className="flex shrink-0 items-center gap-1 sm:gap-4"><Link className="inline-flex min-h-11 items-center justify-center whitespace-nowrap px-3 text-sm leading-none text-quiet transition-colors hover:text-ink" href="/login">Sign in</Link><Link aria-label="Start training" className="inline-flex min-h-11 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-brand px-4 text-sm font-medium leading-none text-paper transition-colors hover:brightness-110 sm:gap-2 sm:px-5" href="/register"><span className="sm:hidden">Start</span><span className="hidden sm:inline">Start training</span><Arrow /></Link></div>
          </div>
        </header>

        <div className="site-container relative z-10 grid items-center gap-12 pb-20 pt-16 sm:pb-28 sm:pt-24 lg:grid-cols-[.9fr_1.1fr] lg:gap-14 lg:py-28">
          <div className="rise-in">
            <p className="marketing-label">Navigate your way to mastery.</p>
            <h1 className="mt-6 max-w-[11ch] text-5xl font-medium leading-[.98] tracking-[-.065em] sm:text-6xl lg:text-[4.4rem]">Know what to solve next.</h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-quiet sm:text-lg sm:leading-8">AlgoVix is an AI-powered DSA and competitive programming platform. Turn your Codeforces and LeetCode history into a clear picture of your strengths, your gaps, and the next problem worth your time.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3"><Link href="/register" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-paper transition-colors hover:brightness-110">Build your practice loop <Arrow /></Link><a href="#how-it-works" className="inline-flex min-h-12 items-center gap-2 px-3 text-sm text-quiet transition-colors hover:text-ink">See how it works <Arrow diagonal /></a></div>
            <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-rule/40 pt-5 font-mono text-[10px] uppercase tracking-[.12em] text-quiet/80"><span>Codeforces + LeetCode</span><span>Mastery-aware queue</span><span>AI-assisted hints</span></div>
          </div>
          <div className="rise-in rise-in-delay"><DemoQueue /></div>
        </div>
        <div className="relative z-10 border-t border-rule/40"><div className="site-container flex min-h-14 items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[.12em] text-quiet/80"><span>Practice informed by your own history</span><span className="hidden sm:inline">No random grind</span></div></div>
      </section>

      <section id="how-it-works" className="marketing-dark border-t border-rule/40 py-20 sm:py-28">
        <div className="site-container grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
          <div><p className="marketing-label">The context problem</p><h2 className="mt-5 max-w-lg text-3xl font-medium leading-tight tracking-[-.045em] sm:text-4xl">Your solve history is a map. Most practice tools never read it.</h2><p className="mt-5 max-w-md text-sm leading-7 text-quiet">A long list of solved problems says what happened. AlgoVix turns that history into topic-level signals and a next step you can inspect.</p></div>
          <div className="border-y border-rule/60 py-7 sm:py-9"><FlowMap /></div>
        </div>
      </section>

      <section id="practice" className="marketing-light py-20 sm:py-28">
        <div className="site-container grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <div><p className="marketing-label">Understand · practice</p><h2 className="mt-5 max-w-lg text-3xl font-medium leading-tight tracking-[-.045em] sm:text-4xl">Every recommendation comes with a reason.</h2><p className="mt-5 max-w-md text-sm leading-7 text-quiet">Start from a topic you have not measured, revisit a problem when its review is due, or choose a focused practice session. The queue explains what signal each pick is meant to build.</p><Link href="/dashboard" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink underline decoration-brand underline-offset-4">Explore AlgoVix <Arrow /></Link></div>
          <div className="overflow-hidden border border-rule bg-surface">
            <div className="flex items-center justify-between border-b border-rule px-4 py-3"><span className="font-mono text-[10px] uppercase tracking-[.14em] text-quiet">Topic profile · sample account</span><span className="font-mono text-[10px] text-quiet">UPDATED AFTER SYNC</span></div>
            <div className="grid gap-0 sm:grid-cols-2">
              <div className="border-b border-rule p-5 sm:border-b-0 sm:border-r sm:p-6"><p className="font-mono text-[10px] uppercase tracking-[.14em] text-quiet">Needs a signal</p>{["Dynamic programming", "Trees", "Greedy"].map((name, i) => <div className="mt-5" key={name}><div className="flex justify-between gap-3 text-sm"><span>{name}</span><span className="font-mono text-xs text-quiet">{["0 solves", "2 solves", "4 solves"][i]}</span></div><div className="mt-2 h-1.5 bg-paper"><div className="h-full bg-deficit" style={{ width: `${[14, 32, 48][i]}%` }} /></div></div>)}</div>
              <div className="p-5 sm:p-6"><p className="font-mono text-[10px] uppercase tracking-[.14em] text-quiet">Building strength</p>{["Binary search", "Arrays", "Implementation"].map((name, i) => <div className="mt-5" key={name}><div className="flex justify-between gap-3 text-sm"><span>{name}</span><span className="font-mono text-xs text-quiet">{["0.82", "0.74", "0.68"][i]}</span></div><div className="mt-2 h-1.5 bg-paper"><div className="h-full bg-surplus" style={{ width: `${[82, 74, 68][i]}%` }} /></div></div>)}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="marketing-light section-rule py-20 sm:py-28">
        <div className="site-container grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-start lg:gap-16">
          <div className="border border-rule bg-surface">
            <div className="flex items-center justify-between border-b border-rule px-4 py-3"><span className="font-mono text-[10px] uppercase tracking-[.14em] text-quiet">Practice session · example</span><span className="font-mono text-[10px] text-quiet">24:18</span></div>
            <div className="p-5 sm:p-7"><div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.12em] text-quiet"><span className="size-2 rounded-full bg-median" /> Timed practice</div><h3 className="mt-4 text-2xl font-medium tracking-[-.035em]">Longest Increasing Subsequence</h3><p className="mt-2 text-sm text-quiet">Dynamic programming · Medium</p><div className="mt-6 border-l-2 border-brand pl-4"><p className="font-mono text-[10px] uppercase tracking-[.12em] text-quiet">Hint level 1</p><p className="mt-2 text-sm leading-6">Try defining the best answer that ends at each index. What smaller subproblems can extend it?</p></div><div className="mt-7 flex items-center justify-between border-t border-rule pt-4 font-mono text-xs text-quiet"><span>Hint cooldown: ready</span><span>01 / 03</span></div></div>
          </div>
          <div><p className="marketing-label">Oversee · evolve</p><h2 className="mt-5 max-w-lg text-3xl font-medium leading-tight tracking-[-.045em] sm:text-4xl">Practice, review, then see the trend.</h2><p className="mt-5 max-w-md text-sm leading-7 text-quiet">Timed sessions, progressive hints, spaced revision and contest mode are part of one loop. Follow your mastery history to see what has changed after each sync and solve.</p><div className="mt-8 grid gap-0 border-y border-rule sm:grid-cols-2"><div className="py-5 sm:pr-5"><p className="font-mono text-[10px] uppercase tracking-[.12em] text-quiet">01 / Practice</p><p className="mt-2 text-sm">Use a timer and request hints as needed.</p></div><div className="border-t border-rule py-5 sm:border-l sm:border-t-0 sm:pl-5"><p className="font-mono text-[10px] uppercase tracking-[.12em] text-quiet">02 / Review</p><p className="mt-2 text-sm">Return to due problems through the revision queue.</p></div></div><Link href="/practice" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline decoration-brand underline-offset-4">See practice mode <Arrow /></Link></div>
        </div>
      </section>

      <section className="marketing-dark py-20 sm:py-28">
        <div className="site-container">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><p className="marketing-label">Built for the long run</p><h2 className="mt-5 max-w-md text-3xl font-medium leading-tight tracking-[-.045em] sm:text-4xl">A training system shaped around how you solve.</h2></div><p className="max-w-xl text-sm leading-7 text-quiet">Connect your existing judges, inspect why a problem was selected, and use different modes when your goal changes. Each tool works from the same practice history.</p></div>
          <p className="mt-7 max-w-2xl border-l-2 border-brand pl-4 text-sm leading-6 text-quiet"><span className="font-medium text-ink">Vix · future assistant.</span> Vix is AlgoVix’s planned personal AI coding and problem-solving assistant. It is not available yet.</p>
          <div className="mt-10 grid border-l border-t border-rule/60 sm:grid-cols-2 lg:grid-cols-4">{[
            ["01", "Mastery map", "Compare topic strengths with topics that need a first signal."],
            ["02", "Explainable queue", "See the reason attached to every recommended problem."],
            ["03", "Focused modes", "Practice, revision, similar problems and timed contests."],
            ["04", "AI assistance", "Ask for staged hints and explanations during practice."],
          ].map(([number, title, copy]) => <article className="min-h-52 border-b border-r border-rule/60 p-5 sm:p-6" key={number}><span className="font-mono text-[10px] tracking-[.14em] text-[#f34e3f]">{number}</span><h3 className="mt-9 text-lg font-medium">{title}</h3><p className="mt-3 text-sm leading-6 text-quiet">{copy}</p></article>)}</div>
        </div>
      </section>

      <section id="plans" className="marketing-light py-20 sm:py-28">
        <div className="site-container"><div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between"><div><p className="marketing-label">Plans</p><h2 className="mt-4 text-3xl font-medium tracking-[-.045em] sm:text-4xl">Start free. Premium is defined by you.</h2></div><p className="max-w-md text-sm leading-6 text-quiet">One free plan and one annual plan. Premium capabilities will be announced later; no payment flow is active.</p></div><PricingCards /></div>
      </section>

      <section className="marketing-dark border-t border-rule/40 py-16 sm:py-20">
        <div className="site-container flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"><div><p className="marketing-label">Make the next session count</p><h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-[-.045em] sm:text-4xl">Build a practice loop you can explain.</h2></div><Link href="/register" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-paper transition-colors hover:brightness-110">Create a free account <Arrow /></Link></div>
      </section>

      <footer className="marketing-dark border-t border-rule/40 py-7">
        <div className="site-container flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><BrandLockup /><nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-quiet"><Link className="min-h-8 hover:text-ink" href="/login">Sign in</Link><Link className="min-h-8 hover:text-ink" href="/register">Create account</Link><Link className="min-h-8 hover:text-ink" href="/pricing">Plans</Link></nav><span className="font-mono text-[10px] uppercase tracking-[.12em] text-quiet/70">Navigate your way to mastery.</span></div>
      </footer>
    </main>
  );
}
