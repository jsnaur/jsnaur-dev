import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { AboutStory } from "@/components/about/AboutStory";
import { MethodologySection } from "@/components/sections/MethodologySection";

export const metadata: Metadata = {
  title: "About · Jesnar Tindogan",
  description: "Jesnar Tindogan: Computer Engineering student at CIT-U, engineer today and law school tomorrow.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <main>
      <PageHeader id="about" />
      <AboutStory />
      <MethodologySection />
    </main>
  );
}
