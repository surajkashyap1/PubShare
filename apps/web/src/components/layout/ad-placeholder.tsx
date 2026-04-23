import { Badge, Card } from "@pubshare/ui";

export function AdPlaceholder({ label = "Ad slot reserved" }: { label?: string }) {
  return (
    <Card className="border-dashed bg-slate-50">
      <Badge className="mb-4">Monetisation-ready layout</Badge>
      <p className="text-sm text-slate-600">{label}</p>
      <div className="mt-4 h-32 rounded-[20px] border border-dashed border-slate-200 bg-white" />
    </Card>
  );
}

