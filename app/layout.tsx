import type { Metadata } from "next";
import "@/app/globals.css";
import { LivePreviewInitializer } from "@/components/LivePreviewInitializer";

export const metadata: Metadata = {
  title: "PFE — Contentstack + Next.js",
  description: "Socle technique Next.js 16 + Contentstack",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        {/* Initialisation Live Preview côté client */}
        <LivePreviewInitializer />
        {children}
      </body>
    </html>
  );
}
