import { Badge, Card } from "@pubshare/ui";

import { NotificationsPanel } from "@/components/dashboard/notifications-panel";
import { AdPlaceholder } from "@/components/layout/ad-placeholder";

export default function DashboardPage() {
  return (
    <>
      <Card className="bg-ink text-white">
        <Badge className="bg-white/10 text-white">Workspace</Badge>
        <h1 className="mt-5 font-serif text-5xl">Keep listings, applications, and trust signals in one place.</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-200">
          The dashboard is set up for role-aware expansion: students can track applications, posters can manage listings, and admins can review trust signals from the same product foundation.
        </p>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <NotificationsPanel />
        <AdPlaceholder label="Dashboard ad inventory can be introduced later without changing page structure." />
      </div>
    </>
  );
}

