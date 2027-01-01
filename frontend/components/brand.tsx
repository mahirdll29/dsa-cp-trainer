import Link from "next/link";

export function BrandMark({ className = "size-8" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-sm bg-brand text-paper ${className}`}
    >
      <svg viewBox="0 0 32 32" fill="none" className="size-[72%]">
        <path d="M7.5 7.5 16 24.5l8.5-17" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
        <circle cx="7.5" cy="7.5" r="2.5" fill="currentColor" />
        <circle cx="16" cy="24.5" r="2.5" fill="currentColor" />
        <circle cx="24.5" cy="7.5" r="2.5" fill="currentColor" />
      </svg>
    </span>
  );
}

export function BrandLockup({
  href = "/",
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="AlgoVix home"
      className={`inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-[-.025em] text-ink ${className}`}
    >
      <BrandMark />
      <span>AlgoVix</span>
    </Link>
  );
}
