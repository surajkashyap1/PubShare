import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

import { Badge, Button, Card } from "@pubshare/ui";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(32,153,119,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.08),_transparent_30%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:px-10 lg:py-28">
        <div className="max-w-3xl">
          <Badge>UK medical research opportunities, rethought</Badge>
          <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-tight text-ink md:text-7xl">
            The calm, credible place to find research projects and collaborators.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
            PubShare helps medical students and supervisors move beyond cold emails and closed
            circles with a trusted marketplace for audits, reviews, and publication-ready teamwork.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/signup">
              <Button size="lg" className="gap-2">
                Create account
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/listings">
              <Button size="lg" variant="secondary">
                Explore live listings
              </Button>
            </Link>
          </div>
        </div>

        <Card className="relative overflow-hidden bg-ink text-white">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(32,153,119,0.4),_transparent_50%),radial-gradient(circle_at_top_right,_rgba(255,255,255,0.2),_transparent_25%)]" />
          <div className="relative space-y-5">
            <div className="flex items-center gap-3 text-brand-100">
              <Sparkles className="h-5 w-5" />
              <span className="text-sm uppercase tracking-[0.28em]">Launch focus</span>
            </div>
            <h2 className="font-serif text-3xl leading-tight">
              Start with the marketplace core, keep the architecture ready for more.
            </h2>
            <div className="grid gap-4">
              {[
                "Profiles with light verification",
                "Structured listing filters for specialty, format, and authorship",
                "Application workflow for posters and students",
                "Admin oversight plus notification foundations"
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-3xl bg-white/8 p-4 backdrop-blur">
                  <ShieldCheck className="mt-0.5 h-4 w-4 text-brand-200" />
                  <p className="text-sm text-slate-100">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

