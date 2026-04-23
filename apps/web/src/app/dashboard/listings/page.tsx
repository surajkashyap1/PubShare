import { Card } from "@pubshare/ui";

import { CreateListingForm } from "@/components/forms/create-listing-form";
import { getListings } from "@/lib/api";

export default async function DashboardListingsPage() {
  const listings = await getListings();

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
      <CreateListingForm />
      <Card>
        <h2 className="font-serif text-3xl text-ink">Current marketplace pulse</h2>
        <div className="mt-6 space-y-4">
          {listings.map((listing) => (
            <div key={listing.id} className="rounded-3xl border border-slate-200 p-4">
              <p className="font-semibold text-ink">{listing.title}</p>
              <p className="mt-2 text-sm text-slate-600">
                {listing.specialty} · {listing.projectType} · {listing.locationMode}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

