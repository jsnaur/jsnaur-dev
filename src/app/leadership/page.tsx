import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { TeamsSection } from "@/components/leadership/TeamsSection";

export const metadata: Metadata = {
  title: "Leadership · Jesnar Tindogan",
  description: "Teams Jesnar Tindogan managed as project manager.",
  alternates: { canonical: "/leadership" },
};

export default function Page() {
  return (
    <main>
      <PageHeader id="leadership" />
      <TeamsSection />
    </main>
  );
}
