"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const linkBase = "text-sm transition-colors hover:text-ink";
  const linkActive = "text-ink font-medium";
  const linkInactive = "text-ink/60";

  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-paper/80 border-b border-ink/10">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-baseline gap-2 group">
          <span className="font-display text-2xl tracking-tight">Vidya</span>
          <span className="text-xs text-ink/50 hidden sm:inline">
            — discover your college
          </span>
        </Link>
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className={`${linkBase} ${pathname === "/" ? linkActive : linkInactive}`}
          >
            Browse
          </Link>
          <Link
            href="/compare"
            className={`${linkBase} ${pathname.startsWith("/compare") ? linkActive : linkInactive}`}
          >
            Compare
          </Link>
        </div>
      </nav>
    </header>
  );
}
