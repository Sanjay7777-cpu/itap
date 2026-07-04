import { Zap, Instagram, Linkedin, Twitter, Youtube, ArrowRight } from "lucide-react";

const columns = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "How It Works", href: "#how" },
      { label: "Industries", href: "#industries" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "iTap Card", href: "#products" },
      { label: "iTap Band", href: "#products" },
      { label: "iTap Metal", href: "#products" },
      { label: "iTap PVC", href: "#products" },
      { label: "Corporate Kit", href: "#products" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#faq" },
      { label: "Shipping", href: "#contact" },
      { label: "Returns", href: "#contact" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-dark text-white pt-20 pb-8 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[900px] rounded-full bg-primary/30 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr_1.2fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-royal shadow-glow">
                <Zap className="h-5 w-5 text-white" strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-semibold">
                iTap<span className="text-accent">™</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-white/60 leading-relaxed max-w-xs">
              Premium NFC smart networking for the modern professional. A flagship brand of Dream Digital Technology Solutions, Dubai.
            </p>
            <div className="mt-5 flex gap-2">
              {[Instagram, Linkedin, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/70 hover:bg-white/10 hover:text-white transition"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            {columns.map((c) => (
              <div key={c.title}>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">
                  {c.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-sm text-white/70 hover:text-accent transition">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">Newsletter</h4>
            <p className="mt-4 text-sm text-white/70">Product launches, corporate insights, and networking tips — monthly.</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex rounded-full border border-white/15 bg-white/5 p-1"
            >
              <input
                type="email"
                required
                placeholder="you@company.com"
                className="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid h-9 w-9 place-items-center rounded-full bg-white text-primary-deep hover:scale-105 transition"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <div>© {new Date().getFullYear()} iTap™ — All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span>Powered by</span>
            <span className="font-semibold text-white/80">Dream Digital Technology Solutions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
