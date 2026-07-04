import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

export function ItapFamily() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Meet the iTap Family"
          title={<>One ecosystem. <span className="text-gradient">Infinite possibilities.</span></>}
          subtitle="Every iTap product is engineered to work together — a single, unified networking experience across cards, bands, and corporate kits."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-16 relative"
        >
          <div className="relative mx-auto max-w-4xl aspect-[16/9] rounded-3xl bg-royal shadow-premium overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.35),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.15),transparent_45%)]" />

            {/* layered mock products */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {[
                  { rotate: -18, x: -160, y: 10, w: 200, delay: 0 },
                  { rotate: -6, x: -70, y: -20, w: 220, delay: 0.1 },
                  { rotate: 6, x: 40, y: -10, w: 220, delay: 0.2 },
                  { rotate: 18, x: 150, y: 20, w: 200, delay: 0.3 },
                ].map((c, i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [c.y, c.y - 10, c.y] }}
                    transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: c.delay }}
                    style={{
                      transform: `translate(${c.x}px, ${c.y}px) rotate(${c.rotate}deg)`,
                      width: c.w,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 aspect-[1.586/1] rounded-2xl glass shadow-premium p-4"
                  >
                    <div className="flex h-full flex-col justify-between text-white">
                      <div className="text-[9px] uppercase tracking-widest text-white/60">iTap™</div>
                      <div className="text-sm font-semibold">Family</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-6 text-center">
              <span className="inline-flex items-center rounded-full glass px-4 py-1.5 text-xs font-medium text-white">
                Cards · Bands · Metal · PVC · Corporate Kits
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
