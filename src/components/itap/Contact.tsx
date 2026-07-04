import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, Clock, MapPin, Send, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const info = [
    { icon: Phone, label: "Phone", value: "+971 5X XXX XXXX" },
    { icon: Mail, label: "Email", value: "hello@dreamdts.com" },
    { icon: MessageCircle, label: "WhatsApp", value: "+971 5X XXX XXXX" },
    { icon: Clock, label: "Business Hours", value: "Sun – Thu, 9:00 – 18:00 GST" },
    { icon: MapPin, label: "Location", value: "Business Bay, Dubai, UAE" },
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title={<>Let's build your <span className="text-gradient">smart networking</span> story.</>}
          subtitle="Tell us about your team and goals. We'll get back within one business day."
        />

        <div className="mt-14 grid lg:grid-cols-[1.2fr_1fr] gap-8">
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-border bg-card p-8 shadow-card"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full name" name="name" placeholder="Your name" required />
              <Field label="Work email" name="email" type="email" placeholder="you@company.com" required />
              <Field label="Company" name="company" placeholder="Company (optional)" />
              <Field label="Phone" name="phone" placeholder="+971…" />
            </div>
            <div className="mt-4">
              <label className="text-xs font-medium text-foreground/80">How can we help?</label>
              <textarea
                required
                rows={5}
                placeholder="Tell us about your team size, use case, and timeline…"
                className="mt-1.5 w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition"
              />
            </div>
            <button
              type="submit"
              className="btn-royal mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              {submitted ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Message sent
                </>
              ) : (
                <>
                  Send message <Send className="h-4 w-4" />
                </>
              )}
            </button>
            <p className="mt-3 text-xs text-muted-foreground">
              By submitting, you agree to our privacy policy. No spam, ever.
            </p>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl bg-dark text-white p-8 shadow-premium relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-primary/40 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-accent/30 blur-3xl" />
            <div className="relative">
              <h3 className="font-display text-2xl font-semibold">Contact information</h3>
              <p className="mt-2 text-sm text-white/60">
                Prefer a direct line? We're here across every channel.
              </p>
              <ul className="mt-8 space-y-5">
                {info.map((i) => (
                  <li key={i.label} className="flex items-start gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-accent">
                      <i.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-white/50">{i.label}</div>
                      <div className="text-sm font-medium text-white">{i.value}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label, name, type = "text", placeholder, required,
}: { label: string; name: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-medium text-foreground/80">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition"
      />
    </div>
  );
}
