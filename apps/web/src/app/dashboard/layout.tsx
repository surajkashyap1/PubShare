import type { ReactNode } from "react";

import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-6 py-12 lg:grid-cols-[280px_1fr] lg:px-10">
      <DashboardSidebar />
      <div className="space-y-6">{children}</div>
    </section>
  );
}

