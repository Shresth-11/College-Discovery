import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { CompareProvider } from "@/components/CompareContext";
import CompareTray from "@/components/CompareTray";

export const metadata: Metadata = {
  title: "Vidya — Discover Your College",
  description:
    "Compare Indian colleges, browse courses, placements, and reviews. Make your higher education choice with clarity.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CompareProvider>
          <Navbar />
          <main className="min-h-[calc(100vh-4rem)]">{children}</main>
          <CompareTray />
          <footer className="border-t border-ink/10 mt-24 py-10 text-center text-sm text-ink/60">
            <p className="font-display italic">Vidya</p>
            <p className="mt-2">Built as a demo project. Data shown is illustrative.</p>
          </footer>
        </CompareProvider>
      </body>
    </html>
  );
}
