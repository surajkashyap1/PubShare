"use client";

import { useQuery } from "@tanstack/react-query";

import { Badge, Card } from "@pubshare/ui";

import { getNotifications } from "@/lib/api";

export function NotificationsPanel() {
  const { data } = useQuery({
    queryKey: ["notifications"],
    queryFn: getNotifications
  });

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Notifications</p>
          <h2 className="mt-2 font-serif text-3xl text-ink">Stay ahead of replies and changes.</h2>
        </div>
        <Badge>{data?.length ?? 0} items</Badge>
      </div>

      <div className="mt-6 space-y-4">
        {data?.map((notification) => (
          <div key={notification.id} className="rounded-3xl border border-slate-200 p-4">
            <p className="font-semibold text-ink">{notification.title}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{notification.body}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

