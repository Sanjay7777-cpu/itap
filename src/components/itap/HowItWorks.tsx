import { motion } from "framer-motion";
import { Nfc, Smartphone, Users } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const steps = [
  { n: "01", icon: Nfc, title: "Tap", desc: "Bring your iTap card or band close to any modern smartphone. NFC does the rest — instantly." },
  { n: "02", icon: Smartphone, title: "Open Profile", desc: "Your recipient's phone opens your beautifully designed digital profile — no app required." },
  { n: "03", icon: Users, title: "Connect", desc: "They save your contact, visit your links, book a call, or send a WhatsApp. All in one place." },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title={<>Three seconds from <span className="text-gradient">handshake to connection</span>.</>}
          subtitle="A frictionless process built for real-world networking — events, meetings, and everywhere in between."
        />

        <div className="relative mt-16">
          {/* connector */}
          <div className="hidden md:block absolute top-16 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.12 }}
                className="relative text-center"
              >
                <div className="relative mx-auto grid h-32 w-32 place-items-center">
                  <div className="absolute inset-0 rounded-full bg-royal opacity-90" />
                  <div className="absolute inset-2 rounded-full bg-white grid place-items-center shadow-premium">
                    <s.icon className="h-10 w-10 text-primary" strokeWidth={1.7} />
                  </div>
                  <span className="absolute -top-2 -right-2 grid h-9 w-9 place-items-center rounded-full bg-accent text-primary-deep text-xs font-bold shadow-card">
                    {s.n}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">{s.title}</h3>
                <p className="mt-3 mx-auto max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
