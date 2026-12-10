import Image from "next/image";
import { cn } from "@/lib/cn";

type OpenFn = (img: { src: string; alt: string }) => void;

/** Captioned photo that opens in the lightbox. Size it with an aspect class from the caller. */
export function PhotoTile({
  src,
  alt,
  caption,
  className,
  sizes,
  objectPosition,
  onOpen,
}: {
  src: string;
  alt: string;
  caption: string;
  className?: string;
  sizes: string;
  objectPosition?: string;
  onOpen: OpenFn;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen({ src, alt })}
      aria-label={`Open photo: ${caption}`}
      className={cn(
        "group relative block w-full overflow-hidden rounded-lg border border-ink-700 bg-ink-800 transition-colors duration-300 hover:border-ink-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        style={objectPosition ? { objectPosition } : undefined}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      {/* Scrim stays dark in both themes: captions sit on photos, not on the page. */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
      <span className="absolute bottom-3 left-3 right-3 text-left text-[13px] leading-snug text-white sm:text-sm">{caption}</span>
    </button>
  );
}
