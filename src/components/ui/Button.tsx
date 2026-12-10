import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline";

const styles: Record<Variant, string> = {
  solid: "bg-paper-50 text-ink-950 hover:bg-paper-200",
  outline: "border border-ink-700 text-paper-50 hover:border-ink-600 hover:bg-ink-800",
};

/** Link styled as a button. Press scales down slightly so a tap feels registered. */
export function Button({
  href,
  children,
  variant = "solid",
  external,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
}) {
  const cls = cn(
    "inline-flex h-11 items-center gap-2 rounded-md px-5 text-[12px] font-medium uppercase tracking-[0.12em]",
    "transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.97]",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400",
    styles[variant],
    className,
  );
  if (external || href.startsWith("mailto:") || href.endsWith(".pdf")) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
