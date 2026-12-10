import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { EventsSection } from "@/components/sections/EventsSection";

export const metadata: Metadata = {
  title: "Events · Jesnar Tindogan",
  description: "Events Jesnar Tindogan attended and ran.",
  alternates: { canonical: "/events" },
};

export default function Page() {
  return (
    <main>
      <PageHeader id="events" />
      <EventsSection />
    </main>
  );
}
