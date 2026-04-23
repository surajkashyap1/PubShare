import type { Listing } from "@pubshare/contracts";
import { Clock3, MapPin, Microscope, UserRound } from "lucide-react";

import { Badge, Button, Card } from "@pubshare/ui";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Card className="flex h-full flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{listing.specialty}</Badge>
          <Badge className="bg-slate-100 text-slate-700">{listing.projectType}</Badge>
        </div>
        <h3 className="mt-4 text-xl font-semibold text-ink">{listing.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">{listing.summary}</p>
        <div className="mt-6 grid gap-3 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-brand-600" />
            <span>{listing.locationMode}</span>
          </div>
          <div className="flex items-center gap-2">
            <Microscope className="h-4 w-4 text-brand-600" />
            <span>{listing.authorRole}</span>
          </div>
          <div className="flex items-center gap-2">
            <UserRound className="h-4 w-4 text-brand-600" />
            <span>{listing.posterType}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock3 className="h-4 w-4 text-brand-600" />
            <span>Status: {listing.status}</span>
          </div>
        </div>
      </div>
      <Button className="mt-6 w-full">View opportunity</Button>
    </Card>
  );
}

