"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, signUpSchema } from "@pubshare/contracts";
import { Button, Card, Input } from "@pubshare/ui";
import { startTransition, useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";

type SignInFormValues = z.infer<typeof signInSchema>;
type SignUpFormValues = z.infer<typeof signUpSchema>;

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [message, setMessage] = useState("Use the API routes once dependencies are installed.");

  const signInForm = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const signUpForm = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      password: "",
      firstName: "",
      lastName: "",
      role: "student"
    }
  });

  if (mode === "signup") {
    return (
      <Card className="max-w-xl">
        <form
          className="space-y-4"
          onSubmit={signUpForm.handleSubmit(() => {
            startTransition(() => {
              setMessage("Signup flow scaffolded. Connect this form to POST /auth/signup.");
            });
          })}
        >
          <div>
            <h1 className="font-serif text-4xl text-ink">Create your PubShare account</h1>
            <p className="mt-2 text-sm text-slate-600">
              Students and posters use the same auth foundation, with role-based workflows after login.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input placeholder="First name" {...signUpForm.register("firstName")} />
            <Input placeholder="Last name" {...signUpForm.register("lastName")} />
          </div>
          <Input placeholder="Email address" type="email" {...signUpForm.register("email")} />
          <Input placeholder="Password" type="password" {...signUpForm.register("password")} />
          <select
            {...signUpForm.register("role")}
            className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-ink outline-none"
          >
            <option value="student">Student</option>
            <option value="poster">Poster</option>
            <option value="admin">Admin</option>
          </select>

          <Button type="submit" className="w-full">
            Create account
          </Button>

          <p className="text-sm text-slate-500">{message}</p>
        </form>
      </Card>
    );
  }

  return (
    <Card className="max-w-xl">
      <form
        className="space-y-4"
        onSubmit={signInForm.handleSubmit(() => {
          startTransition(() => {
            setMessage("Login flow scaffolded. Connect this form to POST /auth/login.");
          });
        })}
      >
        <div>
          <h1 className="font-serif text-4xl text-ink">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-600">
            Cookie-based sessions are handled by the API.
          </p>
        </div>

        <Input placeholder="Email address" type="email" {...signInForm.register("email")} />
        <Input placeholder="Password" type="password" {...signInForm.register("password")} />

        <Button type="submit" className="w-full">
          Log in
        </Button>

        <p className="text-sm text-slate-500">{message}</p>
      </form>
    </Card>
  );
}
