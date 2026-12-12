import type { Metadata } from "next";
import { Caveat, Inter } from "next/font/google";
import { siteUrl } from "@/lib/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { themeInitScript } from "@/lib/theme-script";
import { introInitScript } from "@/lib/intro-script";
import "./globals.css";

// Inter carries every heading and paragraph; one family keeps the dark theme calm.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Caveat is reserved for rare handwritten notes, never for body copy or headings.
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jesnar Tindogan | Architecting Systems Today, Justice Tomorrow",
  description:
    "Portfolio of Jesnar Tindogan, a full-stack engineer specializing in backend architecture, AI integration, and project leadership. Building scalable software today, preparing for law school tomorrow.",
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Jesnar Tindogan | Portfolio",
    description:
      "Architecting scalable systems today. Preparing for the justice system tomorrow.",
    url: siteUrl,
    siteName: "jsnaur-dev",
    locale: "en_PH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jesnar Tindogan | Portfolio",
    description:
      "Architecting scalable systems today. Preparing for the justice system tomorrow.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The init script sets the theme class before paint, so the server and
    // client class lists differ on purpose.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${caveat.variable} dark h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: introInitScript }} />
      </head>
      <body className="min-h-full bg-ink-950 text-paper-50 font-sans">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
