import Link from "next/link";
import { BellRing, BriefcaseMedical, LayoutDashboard, Shield, UserCircle2 } from "lucide-react";

const items = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/profile", label: "Profile", icon: UserCircle2 },
  { href: "/dashboard/listings", label: "Listings", icon: BriefcaseMedical },
  { href: "/dashboard/applications", label: "Applications", icon: BellRing },
  { href: "/admin", label: "Admin", icon: Shield }
];

export function DashboardSidebar() {
  return (
    <aside className="rounded-[28px] border border-black/5 bg-white p-4 shadow-soft">
      <nav className="grid gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-50 hover:text-ink"
            >
              <Icon className="h-4 w-4 text-brand-600" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

