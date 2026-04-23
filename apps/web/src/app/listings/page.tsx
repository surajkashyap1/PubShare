import { Badge } from "@pubshare/ui";

import { ListingsExplorer } from "@/components/listings/listings-explorer";
import { getListings } from "@/lib/api";

export default async function ListingsPage() {
  const listings = await getListings();

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
      <Badge>Open opportunities</Badge>
      <div className="mb-10 mt-5 max-w-3xl">
        <h1 className="font-serif text-5xl text-ink">Browse the first PubShare marketplace surface.</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          This page is already shaped for searchable discovery and later ad insertion, while keeping the experience focused on quality project matching.
        </p>
      </div>

      <ListingsExplorer listings={listings} />
    </section>
  );
}

