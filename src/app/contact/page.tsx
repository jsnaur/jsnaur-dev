import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ClosingSection } from "@/components/sections/ClosingSection";

export const metadata: Metadata = {
  title: "Contact · Jesnar Tindogan",
  description: "Email, LinkedIn, GitHub, and where Jesnar Tindogan posts the build.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <main>
      <PageHeader id="contact" />
      <ClosingSection />
    </main>
  );
}
