const entries = [
  { id: "taracse", num: "01", name: "TaraCSE", kind: "Live product" },
  { id: "getsmo", num: "02", name: "Getsmo", kind: "Startup" },
  { id: "tagumpai", num: "03", name: "Tagumpai", kind: "Class project" },
  { id: "gesturix", num: "04", name: "GesturiX", kind: "Mobile app" },
  { id: "lynk", num: "05", name: "LYNK", kind: "Mobile app" },
  { id: "campusee", num: "06", name: "CampuSee", kind: "Earlier work" },
];

/** Jump list under the page title, so a visitor can go straight to one project. */
export function ProjectIndex() {
  return (
    <nav aria-label="Projects on this page" className="mt-12">
      <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-ink-700 bg-ink-700 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((e) => (
          <li key={e.id} className="bg-ink-950">
            <a
              href={`#${e.id}`}
              className="group flex min-h-14 items-center gap-4 px-5 py-3 transition-colors hover:bg-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-400"
            >
              <span className="font-mono text-[12px] tabular-nums text-paper-600">{e.num}</span>
              <span className="text-[15px] font-medium text-paper-50">{e.name}</span>
              <span className="ml-auto text-[12px] text-paper-600 transition-colors group-hover:text-paper-400">
                {e.kind}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
