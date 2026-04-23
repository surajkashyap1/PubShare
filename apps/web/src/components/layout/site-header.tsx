import Link from "next/link";
import { FlaskConical, LayoutDashboard } from "lucide-react";

import { Button } from "@pubshare/ui";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-sand/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="flex items-center gap-3 text-ink">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-white">
            <FlaskConical className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-serif text-xl leading-none">PubShare</span>
            <span className="block text-xs uppercase tracking-[0.35em] text-slate-500">
              Research Marketplace
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
          <Link href="/listings">Browse projects</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/admin">Admin</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" className="hidden md:inline-flex">
              Log in
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button className="gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Open workspace
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

