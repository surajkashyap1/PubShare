import { Card } from "@pubshare/ui";

import { ApplicationForm } from "@/components/forms/application-form";

export default function DashboardApplicationsPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <ApplicationForm listingId="0f7b71b7-4a39-4aa5-9fe1-bf4255aaf101" />
      <Card>
        <h2 className="font-serif text-3xl text-ink">Application workflow</h2>
        <div className="mt-6 space-y-4">
          {[
            "Submitted applications stay visible to students.",
            "Posters get a review queue with applicant context.",
            "Status changes automatically feed the notifications system."
          ].map((item) => (
            <div key={item} className="rounded-3xl border border-slate-200 p-4 text-sm text-slate-600">
              {item}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

