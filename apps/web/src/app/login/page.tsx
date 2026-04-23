import { AuthForm } from "@/components/forms/auth-form";

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
      <AuthForm mode="login" />
    </section>
  );
}

