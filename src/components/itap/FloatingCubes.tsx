import { motion } from "framer-motion";

type Cube = {
  size: number;
  top: string;
  left: string;
  delay: number;
  duration: number;
  rotate: number;
  opacity: number;
};

const cubes: Cube[] = [
  { size: 120, top: "8%",  left: "6%",  delay: 0,   duration: 9,  rotate: 12, opacity: 0.18 },
  { size: 80,  top: "22%", left: "82%", delay: 1.2, duration: 11, rotate: -8, opacity: 0.14 },
  { size: 60,  top: "68%", left: "12%", delay: 0.6, duration: 8,  rotate: 20, opacity: 0.16 },
  { size: 160, top: "72%", left: "72%", delay: 2,   duration: 13, rotate: -14, opacity: 0.12 },
  { size: 44,  top: "44%", left: "48%", delay: 1.6, duration: 7,  rotate: 30, opacity: 0.2 },
  { size: 100, top: "12%", left: "58%", delay: 0.9, duration: 10, rotate: -20, opacity: 0.1 },
  { size: 70,  top: "82%", left: "40%", delay: 1.4, duration: 12, rotate: 10, opacity: 0.14 },
];

export function FloatingCubes({ variant = "hero" }: { variant?: "hero" | "subtle" }) {
  const base = variant === "hero" ? 1 : 0.5;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {cubes.map((c, i) => (
        <motion.div
          key={i}
          initial={{ y: 0, rotate: c.rotate, opacity: 0 }}
          animate={{
            y: [0, -24, 0],
            rotate: [c.rotate, c.rotate + 6, c.rotate],
            opacity: c.opacity * base,
          }}
          transition={{
            duration: c.duration,
            delay: c.delay,
            repeat: Infinity,
            ease: "easeInOut",
            opacity: { duration: 1.2, delay: c.delay, repeat: 0 },
          }}
          className="absolute rounded-2xl border border-white/30 bg-white/10 backdrop-blur-md"
          style={{
            width: c.size,
            height: c.size,
            top: c.top,
            left: c.left,
            boxShadow: "0 20px 60px -20px rgba(255,255,255,0.25), inset 0 1px 0 rgba(255,255,255,0.4)",
          }}
        />
      ))}
    </div>
  );
}
