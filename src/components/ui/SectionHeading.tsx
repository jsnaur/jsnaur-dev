import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  titleNode,
  caption,
  align = "left",
  className,
}: {
  /** Kept for call sites written for the old numbered layout; no longer shown. */
  num?: string;
  eyebrow: string;
  title?: string;
  /** Optional JSX override for the title, for brand-colored app names. */
  titleNode?: React.ReactNode;
  caption?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl leading-[1.1] text-paper-50 sm:text-4xl md:text-[2.75rem]">
        {titleNode ?? title}
      </h2>
      {caption && (
        <p
          className={cn(
            "max-w-xl text-sm leading-relaxed text-paper-400",
            align === "center" && "mx-auto",
          )}
        >
          {caption}
        </p>
      )}
    </div>
  );
}
