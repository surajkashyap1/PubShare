import type {
  Listing,
  ListingFilters,
  Notification,
  Profile,
  UpsertProfileInput
} from "@pubshare/contracts";

import { demoListings, demoNotifications } from "./mock-data";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

async function fetchJson<T>(path: string, init?: RequestInit, fallback?: T): Promise<T> {
  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...init,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...init?.headers
      },
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return (await response.json()) as T;
  } catch {
    if (fallback !== undefined) {
      return fallback;
    }

    throw new Error(`Unable to reach API for ${path}`);
  }
}

export function toListingQuery(filters: Partial<ListingFilters>) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value) {
      params.set(key, String(value));
    }
  });

  const query = params.toString();
  return query ? `?${query}` : "";
}

export async function getListings(filters: Partial<ListingFilters> = {}) {
  return fetchJson<Listing[]>(
    `/listings${toListingQuery(filters)}`,
    undefined,
    demoListings
  );
}

export async function getNotifications() {
  return fetchJson<Notification[]>("/notifications", undefined, demoNotifications);
}

export async function getMyProfile() {
  return fetchJson<Profile>(
    "/profiles/me",
    undefined,
    {
      id: "d485df79-f2a7-4e49-ab53-0f95fdab0104",
      userId: "181e8d2f-39df-4ad7-9454-c470f69e2b95",
      headline: "Medical student interested in surgery and evidence synthesis",
      bio: "Focused on structured reviews, project delivery, and publication-quality writing.",
      university: "University of Leeds",
      linkedInUrl: "https://www.linkedin.com/in/demo-profile",
      specialties: ["Surgery", "ENT"],
      researchInterests: ["Systematic reviews", "Outcomes research"],
      verificationStatus: "pending"
    }
  );
}

export async function updateMyProfile(payload: UpsertProfileInput) {
  return fetchJson<Profile>("/profiles/me", {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}
