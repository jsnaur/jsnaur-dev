import { cn } from "@/lib/cn";

export type ProjectLink = { label: string; href: string; primary?: boolean };

/**
 * Same opening for every project, so a skimmer learns the pattern once:
 * index and kind, name, one line, who I was on it, then where to see it.
 */
export function ProjectIntro({
  index,
  kind,
  name,
  nameNode,
  line,
  role,
  period,
  links = [],
  size = "lg",
  as: Heading = "h2",
}: {
  index: string;
  kind: string;
  name: string;
  /** Brand-colored wordmark, when the product has one. */
  nameNode?: React.ReactNode;
  line: string;
  role: string;
  period?: string;
  links?: ProjectLink[];
  size?: "lg" | "md";
  as?: "h2" | "h3";
}) {
  return (
    <div>
      <p className="flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600">
        <span className="font-mono tabular-nums tracking-normal">{index}</span>
        <span aria-hidden className="h-px w-6 bg-ink-600" />
        <span>{kind}</span>
      </p>
      <Heading
        className={cn(
          "mt-4 font-display leading-[1.02] text-paper-50",
          size === "lg" ? "text-5xl tracking-[-0.04em] sm:text-6xl" : "text-4xl tracking-[-0.035em] sm:text-5xl",
        )}
      >
        {nameNode ?? name}
      </Heading>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-paper-200 sm:text-lg">{line}</p>
      <p className="mt-3 text-sm text-paper-400">
        {role}
        {period && <span className="text-paper-600"> · {period}</span>}
      </p>
      {links.length > 0 && (
        <div className="mt-7 flex flex-wrap gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group inline-flex h-11 items-center gap-2 rounded-md px-5 text-[12px] font-medium uppercase tracking-[0.12em]",
                "transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.97]",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400",
                l.primary
                  ? "bg-paper-50 text-ink-950 hover:bg-paper-200"
                  : "border border-ink-700 text-paper-50 hover:border-ink-600 hover:bg-ink-800",
              )}
            >
              {l.label}
              {/* Diagonal arrow marks a link that leaves this site; it lifts on hover. */}
              <span
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover:-translate-y-px group-hover:translate-x-px"
              >
                ↗
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

/** Short plain list of what I did; a hairline marker instead of bullets keeps it quiet. */
export function FactList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-ink-700 border-y border-ink-700", className)}>
      {items.map((f) => (
        <li key={f} className="py-3.5 text-[15px] leading-relaxed text-paper-200">
          {f}
        </li>
      ))}
    </ul>
  );
}

export function StackList({ stack, className }: { stack: readonly string[]; className?: string }) {
  return (
    <div className={className}>
      <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600">Built with</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {stack.map((t) => (
          <li
            key={t}
            className="rounded-md border border-ink-700 bg-ink-900 px-2.5 py-1 font-mono text-[12px] text-paper-200"
          >
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ListBlock({ title, items, className }: { title: string; items: readonly string[]; className?: string }) {
  return (
    <div className={className}>
      <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600">{title}</p>
      <FactList items={items} className="mt-3" />
    </div>
  );
}
