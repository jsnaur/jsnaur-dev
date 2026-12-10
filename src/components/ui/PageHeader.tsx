import Link from "next/link";
import { pages, type PageId } from "@/data/portfolio";

/** Top of every inner page: position in the site, the page name, one line on what is here. */
export function PageHeader({ id, children }: { id: PageId; children?: React.ReactNode }) {
  const page = pages.find((p) => p.id === id)!;
  return (
    <header className="border-b border-ink-700 px-6 pb-12 pt-12 sm:px-10 sm:pt-16 lg:px-14 lg:pb-16 lg:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="anim-fade-in flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-paper-600">
          <span>
            {page.num} / {page.label}
          </span>
          <Link
            href="/"
            className="-my-3 inline-flex min-h-11 items-center text-paper-400 transition-colors hover:text-paper-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400"
          >
            Back to overview
          </Link>
        </div>
        <h1
          className="anim-fade-up mt-8 font-display text-5xl tracking-[-0.035em] text-paper-50 sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "0.05s" }}
        >
          {page.label}
        </h1>
        <p
          className="anim-fade-up mt-5 max-w-xl text-base leading-relaxed text-paper-400 sm:text-lg"
          style={{ animationDelay: "0.12s" }}
        >
          {page.summary}
        </p>
        {children}
      </div>
    </header>
  );
}
