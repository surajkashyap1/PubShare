"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { upsertProfileSchema, type Profile, type UpsertProfileInput } from "@pubshare/contracts";
import { Button, Card, Input, Textarea } from "@pubshare/ui";
import { startTransition, type ChangeEvent, useState } from "react";
import { useForm } from "react-hook-form";

export function ProfileForm({ profile }: { profile: Profile }) {
  const [message, setMessage] = useState("Changes will be saved to /profiles/me when the API is running.");
  const form = useForm<UpsertProfileInput>({
    resolver: zodResolver(upsertProfileSchema),
    defaultValues: {
      headline: profile.headline,
      bio: profile.bio,
      university: profile.university ?? undefined,
      linkedInUrl: profile.linkedInUrl ?? undefined,
      specialties: profile.specialties,
      researchInterests: profile.researchInterests
    }
  });

  return (
    <Card>
      <form
        className="space-y-4"
        onSubmit={form.handleSubmit(() => {
          startTransition(() => {
            setMessage("Profile form is wired and ready for the PUT /profiles/me integration.");
          });
        })}
      >
        <div>
          <h2 className="font-serif text-3xl text-ink">Profile</h2>
          <p className="mt-2 text-sm text-slate-600">
            Verification remains light in v1, but the profile data model is already structured for future trust signals.
          </p>
        </div>

        <Input placeholder="Headline" {...form.register("headline")} />
        <Textarea placeholder="Bio" {...form.register("bio")} />
        <div className="grid gap-4 md:grid-cols-2">
          <Input placeholder="University" {...form.register("university")} />
          <Input placeholder="LinkedIn URL" {...form.register("linkedInUrl")} />
        </div>
        <Input
          placeholder="Specialties (comma separated)"
          defaultValue={profile.specialties.join(", ")}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            form.setValue(
              "specialties",
              event.target.value
                .split(",")
                .map((value: string) => value.trim())
                .filter(Boolean)
            )
          }
        />
        <Input
          placeholder="Research interests (comma separated)"
          defaultValue={profile.researchInterests.join(", ")}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            form.setValue(
              "researchInterests",
              event.target.value
                .split(",")
                .map((value: string) => value.trim())
                .filter(Boolean)
            )
          }
        />

        <Button type="submit">Save profile</Button>
        <p className="text-sm text-slate-500">{message}</p>
      </form>
    </Card>
  );
}
