import { motion } from "framer-motion";
import {
  Zap, RefreshCw, Leaf, Ban, Sparkles, Shield, Send, QrCode,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const features = [
  { icon: Zap, title: "One Tap Sharing", desc: "Share your entire profile in less than a second — no app, no friction." },
  { icon: RefreshCw, title: "Unlimited Updates", desc: "Change your details anytime. Every card automatically stays current." },
  { icon: Leaf, title: "Eco Friendly", desc: "One iTap replaces hundreds of paper cards. Better networking, lower footprint." },
  { icon: Ban, title: "No Paper Cards", desc: "Never run out again. One card, unlimited connections." },
  { icon: Sparkles, title: "Professional Branding", desc: "Premium finishes and custom design that reflect your brand." },
  { icon: Shield, title: "Secure Technology", desc: "Enterprise-grade encryption and privacy-first architecture." },
  { icon: Send, title: "Instant Contact Sharing", desc: "Save contacts directly into any phone with a single confirm." },
  { icon: QrCode, title: "QR Backup", desc: "Every iTap includes a fallback QR for older devices and screens." },
];

export function WhyChoose() {
  return (
    <section className="py-24 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose iTap"
          title={<>Designed for the way <span className="text-gradient">modern professionals</span> connect.</>}
          subtitle="Eight reasons the world's most ambitious teams are moving on from paper business cards."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="hover-lift group relative rounded-2xl border border-border bg-card p-6 shadow-soft overflow-hidden"
            >
              <div className="absolute -top-16 -right-16 h-32 w-32 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition" />
              <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-royal text-white shadow-card">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="relative mt-5 font-display text-lg font-semibold text-foreground">
                {f.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
