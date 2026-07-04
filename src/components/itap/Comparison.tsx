import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const rows = [
  { feature: "Instant sharing", paper: false, itap: true },
  { feature: "Unlimited updates", paper: false, itap: true },
  { feature: "Eco-friendly", paper: false, itap: true },
  { feature: "Rich media (video, links)", paper: false, itap: true },
  { feature: "Native contact save", paper: false, itap: true },
  { feature: "Analytics on engagement", paper: false, itap: true },
  { feature: "Works without an app", paper: true, itap: true },
  { feature: "Runs out & needs reprinting", paper: true, itap: false },
  { feature: "Cost per new contact", paper: "High", itap: "Zero" },
  { feature: "Brand impression", paper: "Traditional", itap: "Premium" },
];

function Cell({ v }: { v: boolean | string }) {
  if (typeof v === "boolean") {
    return v ? (
      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-emerald-500/15 text-emerald-600">
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
    ) : (
      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-rose-500/10 text-rose-500">
        <X className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
    );
  }
  return <span className="text-sm font-medium">{v}</span>;
}

export function Comparison() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Paper vs iTap"
          title={<>The upgrade your <span className="text-gradient">wallet has been waiting for</span>.</>}
          subtitle="A side-by-side look at what changes when you leave paper business cards behind."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 overflow-hidden rounded-3xl border border-border bg-card shadow-card"
        >
          <div className="grid grid-cols-[1.5fr_1fr_1fr] bg-muted/60 px-4 sm:px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            <div>Feature</div>
            <div className="text-center">Paper Card</div>
            <div className="text-center text-primary">iTap™</div>
          </div>
          <ul className="divide-y divide-border">
            {rows.map((r) => (
              <li
                key={r.feature}
                className="grid grid-cols-[1.5fr_1fr_1fr] items-center px-4 sm:px-6 py-4 text-sm text-foreground hover:bg-primary/[0.02] transition"
              >
                <span className="font-medium">{r.feature}</span>
                <div className="flex justify-center text-muted-foreground"><Cell v={r.paper} /></div>
                <div className="flex justify-center text-primary"><Cell v={r.itap} /></div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
