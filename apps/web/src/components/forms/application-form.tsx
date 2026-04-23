"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { createApplicationSchema, type CreateApplicationInput } from "@pubshare/contracts";
import { Button, Card, Textarea } from "@pubshare/ui";
import { startTransition, useState } from "react";
import { useForm } from "react-hook-form";

export function ApplicationForm({ listingId }: { listingId: string }) {
  const [message, setMessage] = useState("Application submission is scaffolded for the API.");
  const form = useForm<CreateApplicationInput>({
    resolver: zodResolver(createApplicationSchema),
    defaultValues: {
      listingId,
      statement: ""
    }
  });

  return (
    <Card>
      <form
        className="space-y-4"
        onSubmit={form.handleSubmit(() => {
          startTransition(() => {
            setMessage("Connect this to POST /applications when the backend is installed and running.");
          });
        })}
      >
        <h2 className="font-serif text-3xl text-ink">Apply with intent</h2>
        <Textarea
          placeholder="Why are you a strong fit for this opportunity?"
          {...form.register("statement")}
        />
        <Button type="submit">Submit application</Button>
        <p className="text-sm text-slate-500">{message}</p>
      </form>
    </Card>
  );
}
