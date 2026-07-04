import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Nfc, Wifi } from "lucide-react";
import { FloatingCubes } from "./FloatingCubes";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-royal-animated text-white pt-24 pb-16 lg:pt-32"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-accent/25 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-primary/40 blur-[140px]" />
      </div>

      <FloatingCubes />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium tracking-wide text-white/90">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Next generation of smart networking
            </span>

            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.05] tracking-tight">
              The Future of{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-white via-accent to-white bg-clip-text text-transparent">
                  Business Networking
                </span>
              </span>{" "}
              Starts with One Tap.
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
              iTap™ replaces traditional paper business cards with premium NFC smart cards and bands.
              Share your portfolio, contacts, socials, and brochure instantly — no app required.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#products"
                className="group inline-flex items-center gap-2 rounded-full bg-white text-primary-deep px-6 py-3 text-sm font-semibold shadow-premium transition hover:-translate-y-0.5 hover:shadow-glow"
              >
                Get Your iTap
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
              >
                Learn More
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 max-w-lg">
              {[
                { k: "50k+", v: "Cards shipped" },
                { k: "120+", v: "Countries" },
                { k: "4.9★", v: "Client rating" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="font-display text-2xl sm:text-3xl font-semibold text-white">{s.k}</dt>
                  <dd className="text-xs sm:text-sm text-white/60 mt-1">{s.v}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right — Card & Band mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[420px] sm:h-[520px] lg:h-[600px]"
          >
            {/* Halo */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
            </div>

            {/* Card */}
            <motion.div
              animate={{ y: [0, -18, 0], rotateZ: [-6, -4, -6] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-1/2 -translate-x-[65%] -translate-y-1/2 w-[280px] sm:w-[340px] aspect-[1.586/1] rounded-2xl p-6 shadow-premium"
              style={{
                background:
                  "linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #1D4ED8 100%)",
              }}
            >
              <div className="flex h-full flex-col justify-between text-white">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-white/50">iTap™ Metal</div>
                    <div className="mt-1 font-display text-xl font-semibold">Alexandra Reed</div>
                    <div className="text-xs text-white/60">Head of Growth · DreamDTS</div>
                  </div>
                  <Nfc className="h-6 w-6 text-accent" />
                </div>
                <div className="flex items-end justify-between">
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span className="h-1.5 w-8 rounded-full bg-white/40" />
                    <span className="h-1.5 w-4 rounded-full bg-white/20" />
                  </div>
                  <Wifi className="h-5 w-5 text-white/60 rotate-90" />
                </div>
              </div>
            </motion.div>

            {/* Band */}
            <motion.div
              animate={{ y: [0, 14, 0], rotateZ: [10, 12, 10] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="absolute left-1/2 top-1/2 -translate-x-[10%] -translate-y-[20%] w-[220px] sm:w-[260px]"
            >
              <div
                className="relative h-[140px] rounded-[70px] shadow-premium overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, #2563EB 0%, #38BDF8 50%, #1D4ED8 100%)",
                }}
              >
                <div className="absolute inset-2 rounded-[64px] border border-white/20" />
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center">
                  <div className="grid place-items-center h-14 w-14 rounded-full glass">
                    <Nfc className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-3 left-0 right-0 text-center text-[9px] font-medium uppercase tracking-[0.3em] text-white/70">
                  iTap Band
                </div>
              </div>
            </motion.div>

            {/* Floating chip */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-4 top-10 glass rounded-2xl px-4 py-3 text-xs text-white"
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Tap detected
              </div>
              <div className="mt-1 text-white/60">Opening profile…</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white/5" />
    </section>
  );
}
