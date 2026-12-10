import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectIndex } from "@/components/projects/ProjectIndex";
import { ExhibitTaraCSE } from "@/components/sections/ExhibitTaraCSE";
import { GetsmoSection } from "@/components/sections/GetsmoSection";
import { TagumpaiSection } from "@/components/sections/TagumpaiSection";
import { ExhibitDiptych } from "@/components/sections/ExhibitDiptych";
import { ArchiveSection } from "@/components/sections/ArchiveSection";

export const metadata: Metadata = {
  title: "Projects · Jesnar Tindogan",
  description: "TaraCSE, Getsmo, Tagumpai and earlier mobile and web projects by Jesnar Tindogan.",
  alternates: { canonical: "/projects" },
};

export default function Page() {
  return (
    <main>
      <PageHeader id="projects">
        <ProjectIndex />
      </PageHeader>
      <ExhibitTaraCSE />
      <GetsmoSection />
      <TagumpaiSection />
      <ExhibitDiptych />
      <ArchiveSection />
    </main>
  );
}
