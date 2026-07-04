import { motion } from "framer-motion";
import {
  Briefcase, Contact, Globe, MessageCircle, Share2, FileText, Building2, CalendarClock, CheckCircle2,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const items = [
  { icon: Briefcase, label: "Portfolio" },
  { icon: Contact, label: "Contact Info" },
  { icon: Globe, label: "Website" },
  { icon: MessageCircle, label: "WhatsApp" },
  { icon: Share2, label: "Social Media" },
  { icon: FileText, label: "Brochure" },
  { icon: Building2, label: "Company Profile" },
  { icon: CalendarClock, label: "Booking Links" },
];

export function WhatIsItap() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHeading
            align="left"
            eyebrow="What is iTap?"
            title={<>One smart card. <span className="text-gradient">Every way</span> to connect.</>}
            subtitle="iTap is a premium NFC-powered smart networking product that lets you share everything about you — instantly — with a single tap on any smartphone. No app downloads. No friction. Just connection."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {items.map((it) => (
              <div
                key={it.label}
                className="group flex items-center gap-2 rounded-xl border border-border bg-card p-3 shadow-soft hover:border-primary/30 hover:shadow-card transition"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
                  <it.icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-medium text-foreground">{it.label}</span>
              </div>
            ))}
          </motion.div>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 text-emerald-700 px-3 py-1.5 text-xs font-medium">
              <CheckCircle2 className="h-3.5 w-3.5" /> No app required
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1.5 text-xs font-medium">
              <CheckCircle2 className="h-3.5 w-3.5" /> iOS & Android
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 text-primary-deep px-3 py-1.5 text-xs font-medium">
              <CheckCircle2 className="h-3.5 w-3.5" /> QR backup included
            </span>
          </div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative aspect-square max-w-md mx-auto">
            <div className="absolute inset-0 rounded-[40px] bg-royal shadow-premium" />
            <div className="absolute inset-6 rounded-[32px] bg-white/95 backdrop-blur-md p-6 flex flex-col">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-royal" />
                <div>
                  <div className="text-sm font-semibold">Alexandra Reed</div>
                  <div className="text-xs text-muted-foreground">Head of Growth</div>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-4 gap-2 flex-1">
                {items.map((it, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-xl bg-primary/5 grid place-items-center text-primary hover:bg-primary hover:text-white transition"
                  >
                    <it.icon className="h-4 w-4" />
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl bg-royal py-3 text-center text-white text-sm font-medium">
                Save Contact
              </div>
            </div>
            {/* Floating tap indicator */}
            <div className="absolute -bottom-6 -left-4 glass-light rounded-2xl px-4 py-3 shadow-card">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Tap detected</div>
              <div className="text-sm font-semibold text-foreground">Profile opened in 0.3s</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
