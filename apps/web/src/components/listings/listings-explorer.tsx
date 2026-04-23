"use client";

import type { Listing } from "@pubshare/contracts";
import { Search } from "lucide-react";
import { useDeferredValue, useState } from "react";

import { Input } from "@pubshare/ui";

import { ListingCard } from "./listing-card";

export function ListingsExplorer({ listings }: { listings: Listing[] }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const normalized = deferredQuery.trim().toLowerCase();

  const filteredListings = normalized
    ? listings.filter((listing) =>
        [listing.title, listing.summary, listing.specialty, listing.projectType]
          .join(" ")
          .toLowerCase()
          .includes(normalized)
      )
    : listings;

  return (
    <div className="space-y-8">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by specialty, project type, or title"
          className="pl-11"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredListings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
}
