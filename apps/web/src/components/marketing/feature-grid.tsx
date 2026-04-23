import { Badge, Card } from "@pubshare/ui";

const features = [
  {
    title: "Structured project discovery",
    body: "Search by specialty, project type, author role, and remote/on-site mode without digging through private networks."
  },
  {
    title: "Trust-first profiles",
    body: "Capture headline, interests, university context, LinkedIn, and verification status in one clear profile workflow."
  },
  {
    title: "Application tracking",
    body: "Students can apply with intent, and posters get a focused queue for shortlist, acceptance, and rejection decisions."
  },
  {
    title: "Admin moderation",
    body: "Moderation tools, manual reviews, and status updates are already part of the architecture from day one."
  }
];

export function FeatureGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="mb-10 flex max-w-2xl flex-col gap-4">
        <Badge>Product foundations</Badge>
        <h2 className="font-serif text-4xl text-ink">Built for a focused MVP, not a throwaway prototype.</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {features.map((feature) => (
          <Card key={feature.title} className="bg-white/90">
            <h3 className="text-xl font-semibold text-ink">{feature.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{feature.body}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

