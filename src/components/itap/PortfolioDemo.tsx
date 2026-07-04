import { motion } from "framer-motion";
import {
  Globe, Phone, Mail, MessageCircle, Instagram, Linkedin, Twitter,
  Youtube, FileText, Briefcase, CalendarClock, Building2, MapPin, Download,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const links = [
  { icon: Building2, label: "DreamDTS · Dubai" },
  { icon: Globe, label: "dreamdts.com" },
  { icon: Phone, label: "+971 5X XXX XXXX" },
  { icon: Mail, label: "hello@dreamdts.com" },
  { icon: MessageCircle, label: "WhatsApp" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Instagram, label: "Instagram" },
  { icon: Twitter, label: "X (Twitter)" },
  { icon: Youtube, label: "YouTube Channel" },
  { icon: FileText, label: "Company Brochure" },
  { icon: Briefcase, label: "Portfolio" },
  { icon: CalendarClock, label: "Book a Meeting" },
];

export function PortfolioDemo() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Digital Portfolio"
            title={<>Everything about you — <span className="text-gradient">in one beautiful page</span>.</>}
            subtitle="Your iTap profile is a modern, mobile-first landing page for your professional life. Fully customizable, always up to date, accessible from a single tap."
          />
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-md">
            {[
              "Custom colors, logo, and cover",
              "Rich media & video sections",
              "Native contact save (vCard)",
              "Real-time analytics dashboard",
              "Multi-language support",
              "Team & role provisioning",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2 text-sm text-foreground/80">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Phone mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto"
        >
          <div className="absolute -inset-10 bg-royal opacity-20 blur-3xl rounded-full" />
          <div className="relative w-[300px] sm:w-[340px] h-[640px] rounded-[46px] bg-dark p-3 shadow-premium border-[3px] border-neutral-800">
            <div className="absolute top-3 left-1/2 -translate-x-1/2 h-6 w-24 rounded-b-2xl bg-dark z-10" />
            <div className="relative h-full w-full rounded-[36px] overflow-hidden bg-white">
              {/* header */}
              <div className="relative h-40 bg-royal">
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_50%,white,transparent_60%)]" />
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
                  <div className="h-20 w-20 rounded-full bg-white p-1 shadow-card">
                    <div className="h-full w-full rounded-full bg-royal grid place-items-center text-white font-display font-semibold text-xl">
                      AR
                    </div>
                  </div>
                </div>
              </div>
              <div className="pt-12 text-center px-5">
                <div className="font-display text-lg font-semibold">Alexandra Reed</div>
                <div className="text-xs text-muted-foreground">Head of Growth · DreamDTS</div>
                <div className="mt-1 flex items-center justify-center gap-1 text-[10px] text-muted-foreground">
                  <MapPin className="h-3 w-3" /> Dubai, UAE
                </div>
                <button className="btn-royal mt-4 w-full inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-medium">
                  <Download className="h-3.5 w-3.5" /> Save Contact
                </button>
              </div>
              <div className="mt-4 px-4 pb-6 space-y-2 max-h-[290px] overflow-hidden">
                {links.map((l) => (
                  <div
                    key={l.label}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
                      <l.icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-medium text-foreground">{l.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
