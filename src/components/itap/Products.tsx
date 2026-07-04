import { motion } from "framer-motion";
import { ArrowUpRight, CreditCard, Watch, Gem, IdCard, Briefcase, Ticket, Package } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const products = [
  { icon: CreditCard, name: "iTap Card", tag: "Signature", desc: "Our flagship NFC smart card. Sleek, durable, endlessly customizable.",
    gradient: "linear-gradient(135deg, #1E3A8A, #2563EB)" },
  { icon: Watch, name: "iTap Band", tag: "Wearable", desc: "Wear your identity on your wrist. Perfect for events and hands-free networking.",
    gradient: "linear-gradient(135deg, #2563EB, #38BDF8)" },
  { icon: Gem, name: "iTap Metal Card", tag: "Premium", desc: "Aerospace-grade metal with laser-etched detail. A statement of intent.",
    gradient: "linear-gradient(135deg, #0F172A, #1E3A8A)" },
  { icon: IdCard, name: "iTap PVC Card", tag: "Essential", desc: "Lightweight, affordable, and beautifully printed for teams of any size.",
    gradient: "linear-gradient(135deg, #1D4ED8, #38BDF8)" },
  { icon: Briefcase, name: "iTap Business Card", tag: "Classic", desc: "Traditional card format, extraordinary smart capability.",
    gradient: "linear-gradient(135deg, #1E3A8A, #1D4ED8)" },
  { icon: Ticket, name: "iTap Event Band", tag: "Events", desc: "Custom-branded bands for conferences, expos, and activations.",
    gradient: "linear-gradient(135deg, #38BDF8, #2563EB)" },
  { icon: Package, name: "iTap Corporate Kit", tag: "Enterprise", desc: "Everything your team needs — provisioned, branded, and centrally managed.",
    gradient: "linear-gradient(135deg, #0F172A, #2563EB)" },
];

export function Products() {
  return (
    <section id="products" className="py-24 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Products"
          title={<>A product for <span className="text-gradient">every professional</span>.</>}
          subtitle="From metal masterpieces to enterprise-scale kits — pick the format that matches your ambition."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="hover-lift group relative rounded-3xl border border-border bg-card overflow-hidden shadow-soft"
            >
              {/* Visual */}
              <div
                className="relative h-56 overflow-hidden"
                style={{ background: p.gradient }}
              >
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_20%,white,transparent_60%)]" />
                <div className="absolute inset-0 grid place-items-center">
                  <motion.div
                    animate={{ y: [0, -8, 0], rotate: [-6, -4, -6] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                    className="relative w-40 aspect-[1.586/1] rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-3 shadow-premium"
                  >
                    <div className="flex h-full flex-col justify-between text-white">
                      <p.icon className="h-5 w-5 text-white/90" />
                      <div>
                        <div className="text-[9px] uppercase tracking-widest text-white/60">{p.tag}</div>
                        <div className="text-sm font-semibold">{p.name}</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
                <span className="absolute top-4 left-4 rounded-full glass px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-white">
                  {p.tag}
                </span>
              </div>
              {/* Info */}
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                <button className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-deep transition">
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
