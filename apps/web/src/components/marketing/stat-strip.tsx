const stats = [
  { label: "Launch market", value: "UK medical students" },
  { label: "Core path", value: "Discover, apply, match" },
  { label: "Monetisation now", value: "Ad-ready layout" },
  { label: "Mobile readiness", value: "API-first backend" }
];

export function StatStrip() {
  return (
    <section className="border-y border-black/5 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 md:grid-cols-4 lg:px-10">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{stat.label}</p>
            <p className="mt-2 text-lg font-semibold text-ink">{stat.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

