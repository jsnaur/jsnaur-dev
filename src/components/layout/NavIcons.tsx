import type { PageId } from "@/data/portfolio";

type IconProps = { className?: string };

const base = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

// One glyph per tab, each drawn for what the tab holds (a trophy for awards,
// a calendar for events) so the collapsed rail stays readable without labels.
const paths: Record<PageId, React.ReactNode> = {
  home: (
    <>
      <path d="M4 11l8-6.5 8 6.5" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  about: (
    <>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20c1.2-3.6 4-5.5 7-5.5s5.8 1.9 7 5.5" />
    </>
  ),
  projects: (
    <>
      <path d="M3.5 7.5a1.5 1.5 0 0 1 1.5-1.5h4.2l2 2.2H19a1.5 1.5 0 0 1 1.5 1.5v8.8A1.5 1.5 0 0 1 19 20H5a1.5 1.5 0 0 1-1.5-1.5z" />
    </>
  ),
  awards: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
      <path d="M8 6H5.5a2.5 2.5 0 0 0 2.6 3.5M16 6h2.5a2.5 2.5 0 0 1-2.6 3.5" />
      <path d="M12 13v3.5M9 20h6M10 20l.5-3.5h3L14 20" />
    </>
  ),
  leadership: (
    <>
      <circle cx="9" cy="9" r="3" />
      <path d="M3.5 19c.9-2.9 3-4.5 5.5-4.5s4.6 1.6 5.5 4.5" />
      <path d="M15.5 6.3a3 3 0 0 1 0 5.4M17 14.8c1.6.6 2.8 2 3.5 4.2" />
    </>
  ),
  events: (
    <>
      <rect x="4" y="5.5" width="16" height="14.5" rx="1.5" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
    </>
  ),
  contact: (
    <>
      <rect x="3.5" y="6" width="17" height="12.5" rx="1.5" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
};

export function NavIcon({ id, className }: { id: PageId } & IconProps) {
  return (
    <svg {...base} className={className}>
      {paths[id]}
    </svg>
  );
}

export function PanelIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" />
      <path d="M9.5 4.5v15" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function SunIcon({ className }: IconProps) {
  return (
    <svg {...base} width={15} height={15} className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
    </svg>
  );
}

export function MoonIcon({ className }: IconProps) {
  return (
    <svg {...base} width={15} height={15} className={className}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

export function MonitorIcon({ className }: IconProps) {
  return (
    <svg {...base} width={15} height={15} className={className}>
      <rect x="3" y="4.5" width="18" height="12" rx="1.5" />
      <path d="M9 20h6M12 16.5V20" />
    </svg>
  );
}

/** Outline of the cursor jet, for the toggle that turns it on and off. */
export function JetIcon({ className }: IconProps) {
  return (
    <svg {...base} width={15} height={15} className={className}>
      <path d="M12 2.5 4 20.5l6.8-2.6L12 21.5l1.2-3.6 6.8 2.6Z" />
      <path d="M12 2.5v15.4" />
    </svg>
  );
}
