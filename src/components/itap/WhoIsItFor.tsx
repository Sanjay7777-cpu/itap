import { motion } from "framer-motion";
import {
  Building2, TrendingUp, Megaphone, UserCheck, Home, Shield,
  Stethoscope, Scale, Ruler, Sparkles, Lightbulb, GraduationCap,
  Video, Palette, Code,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const roles = [
  { icon: Building2, label: "Business Owners" },
  { icon: TrendingUp, label: "Sales Professionals" },
  { icon: Megaphone, label: "Marketing Teams" },
  { icon: UserCheck, label: "HR Professionals" },
  { icon: Home, label: "Real Estate Agents" },
  { icon: Shield, label: "Insurance Advisors" },
  { icon: Stethoscope, label: "Doctors" },
  { icon: Scale, label: "Lawyers" },
  { icon: Ruler, label: "Architects" },
  { icon: Sparkles, label: "Freelancers" },
  { icon: Lightbulb, label: "Consultants" },
  { icon: GraduationCap, label: "Students" },
  { icon: Video, label: "Content Creators" },
  { icon: Palette, label: "Designers" },
  { icon: Code, label: "Developers" },
];

export function WhoIsItFor() {
  return (
    <section id="industries" className="py-24 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Who Is It For"
          title={<>Built for <span className="text-gradient">everyone who networks</span>.</>}
          subtitle="Whether you close deals or create content, iTap turns every introduction into an opportunity."
        />

        <div className="mt-14 grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {roles.map((r, i) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="group relative rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:border-primary/40 hover:shadow-card hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-royal" />
              <div className="relative flex flex-col items-start gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary group-hover:bg-white/20 group-hover:text-white transition">
                  <r.icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium text-foreground group-hover:text-white transition">
                  {r.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
