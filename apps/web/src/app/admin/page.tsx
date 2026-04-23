import { Badge, Card } from "@pubshare/ui";

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
      <Badge>Admin foundation</Badge>
      <h1 className="mt-5 font-serif text-5xl text-ink">Moderation and verification are part of the product, not an afterthought.</h1>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Pending profile reviews",
            body: "Manual verification statuses can be updated through the admin API."
          },
          {
            title: "Listing moderation",
            body: "Suspicious or low-quality project posts can be flagged and reviewed."
          },
          {
            title: "Audit trail",
            body: "Admin review notes are modeled in the backend from the first version."
          }
        ].map((card) => (
          <Card key={card.title}>
            <h2 className="text-xl font-semibold text-ink">{card.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{card.body}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
