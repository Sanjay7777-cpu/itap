import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const testimonials = [
  {
    quote:
      "iTap completely changed the way our sales team networks at events. Every tap becomes a saved contact — no follow-up chaos, no lost cards.",
    name: "Fatima Al-Mansouri",
    role: "VP Sales, Meridian Group",
    initials: "FM",
  },
  {
    quote:
      "The metal card is a piece of art. Clients notice it every single time. It's the best branding investment we've made this year.",
    name: "James Whitfield",
    role: "Founder, Whitfield & Co.",
    initials: "JW",
  },
  {
    quote:
      "We rolled out iTap Corporate Kits across 3 offices in one week. The analytics dashboard alone paid for the entire rollout.",
    name: "Priya Anand",
    role: "Head of People, Northwind",
    initials: "PA",
  },
  {
    quote:
      "Elegant, fast, and premium — exactly what a Dubai brand should feel like. Our clients love it.",
    name: "Omar Rashid",
    role: "Real Estate Advisor",
    initials: "OR",
  },
  {
    quote:
      "As a doctor, I hand my card to dozens of people a week. iTap keeps my details always current — patients never lose my contact.",
    name: "Dr. Lena Cho",
    role: "Consultant Cardiologist",
    initials: "LC",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 6500);
    return () => clearInterval(t);
  }, []);

  const t = testimonials[i];
  return (
    <section className="py-24 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title={<>Loved by <span className="text-gradient">professionals worldwide</span>.</>}
        />
        <div className="mt-14 relative rounded-3xl border border-border bg-card p-8 sm:p-12 shadow-card overflow-hidden">
          <Quote className="absolute top-6 right-6 h-16 w-16 text-primary/10" />
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 font-display text-xl sm:text-2xl text-foreground leading-relaxed">
                "{t.quote}"
              </p>
              <div className="mt-8 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-royal text-white text-sm font-semibold">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-1.5">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`Testimonial ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === i ? "w-8 bg-primary" : "w-1.5 bg-border"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                aria-label="Previous"
                onClick={() => setI((v) => (v - 1 + testimonials.length) % testimonials.length)}
                className="grid h-9 w-9 place-items-center rounded-full border border-border hover:bg-primary hover:text-white hover:border-primary transition"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                aria-label="Next"
                onClick={() => setI((v) => (v + 1) % testimonials.length)}
                className="grid h-9 w-9 place-items-center rounded-full border border-border hover:bg-primary hover:text-white hover:border-primary transition"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
