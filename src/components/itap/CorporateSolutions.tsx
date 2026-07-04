import { motion } from "framer-motion";
import { ArrowRight, Building2, Users, LineChart, Lock, Palette, HeadphonesIcon } from "lucide-react";

const benefits = [
  { icon: Users, title: "Team Provisioning", desc: "Onboard hundreds of employees in minutes with bulk profile creation." },
  { icon: Palette, title: "Brand Consistency", desc: "Centrally managed templates keep every profile perfectly on-brand." },
  { icon: LineChart, title: "Analytics & Insights", desc: "Track taps, engagement, and lead performance across your entire team." },
  { icon: Lock, title: "Enterprise Security", desc: "SSO, role-based access, and encrypted data — built for regulated industries." },
  { icon: Building2, title: "Custom Design", desc: "Bespoke metal or PVC finishes, laser engraving, and custom packaging." },
  { icon: HeadphonesIcon, title: "Dedicated Success", desc: "Named account manager and Dubai-based support for every corporate account." },
];

export function CorporateSolutions() {
  return (
    <section className="py-24 sm:py-32 bg-dark text-white relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 -left-40 h-96 w-96 rounded-full bg-primary/40 blur-[120px]" />
        <div className="absolute bottom-1/4 -right-40 h-96 w-96 rounded-full bg-accent/30 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium tracking-wide uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Corporate Solutions
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
              Equip your entire team with{" "}
              <span className="bg-gradient-to-r from-white to-accent bg-clip-text text-transparent">
                smart networking
              </span>
              .
            </h2>
            <p className="mt-5 text-white/70 leading-relaxed max-w-md">
              iTap for Business gives your organization branded NFC products, centrally
              managed digital profiles, and enterprise-grade analytics — deployed globally, in days.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white text-primary-deep px-6 py-3 text-sm font-semibold shadow-glow hover:-translate-y-0.5 transition"
            >
              Request a Corporate Quote
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="glass rounded-2xl p-5"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-accent">
                  <b.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-white">{b.title}</h3>
                <p className="mt-1.5 text-xs text-white/60 leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
