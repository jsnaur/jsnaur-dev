import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { RecognitionSection } from "@/components/sections/RecognitionSection";

export const metadata: Metadata = {
  title: "Awards · Jesnar Tindogan",
  description: "2nd place at IBPAP Can You HackIT? 2026 and Outstanding Project Manager at Alliance Software Summer Bridge 2026.",
  alternates: { canonical: "/awards" },
};

export default function Page() {
  return (
    <main>
      <PageHeader id="awards" />
      <RecognitionSection />
    </main>
  );
}
