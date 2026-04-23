"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { createListingSchema, type CreateListingInput } from "@pubshare/contracts";
import { Button, Card, Input, Textarea } from "@pubshare/ui";
import { startTransition, type ChangeEvent, useState } from "react";
import { useForm } from "react-hook-form";

export function CreateListingForm() {
  const [message, setMessage] = useState("Listing creation is ready to connect to POST /listings.");
  const form = useForm<CreateListingInput>({
    resolver: zodResolver(createListingSchema),
    defaultValues: {
      title: "",
      summary: "",
      description: "",
      specialty: "",
      projectType: "",
      authorRole: "",
      locationMode: "remote",
      posterType: "doctor",
      closesAt: undefined
    }
  });

  return (
    <Card>
      <form
        className="space-y-4"
        onSubmit={form.handleSubmit(() => {
          startTransition(() => {
            setMessage("The listing form is scaffolded and ready for production mutations.");
          });
        })}
      >
        <div>
          <h2 className="font-serif text-3xl text-ink">Post a research opportunity</h2>
          <p className="mt-2 text-sm text-slate-600">
            Posters can create structured opportunities with the exact filters the marketplace needs from launch.
          </p>
        </div>

        <Input placeholder="Listing title" {...form.register("title")} />
        <Input placeholder="Short summary" {...form.register("summary")} />
        <Textarea placeholder="Detailed description" {...form.register("description")} />
        <div className="grid gap-4 md:grid-cols-2">
          <Input placeholder="Specialty" {...form.register("specialty")} />
          <Input placeholder="Project type" {...form.register("projectType")} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Input placeholder="Author role" {...form.register("authorRole")} />
          <Input
            type="datetime-local"
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              form.setValue(
                "closesAt",
                event.target.value ? new Date(event.target.value).toISOString() : null
              )
            }
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <select
            {...form.register("locationMode")}
            className="h-11 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-ink outline-none"
          >
            <option value="remote">Remote</option>
            <option value="on-site">On-site</option>
            <option value="hybrid">Hybrid</option>
          </select>
          <select
            {...form.register("posterType")}
            className="h-11 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-ink outline-none"
          >
            <option value="doctor">Doctor</option>
            <option value="student">Student</option>
            <option value="society">Society</option>
          </select>
        </div>

        <Button type="submit">Create listing</Button>
        <p className="text-sm text-slate-500">{message}</p>
      </form>
    </Card>
  );
}
