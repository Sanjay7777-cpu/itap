const brands = [
  "AURELIA", "NORTHWIND", "LUMEN", "VERTEX", "HELIOS",
  "MERIDIAN", "OASIS", "ATLAS", "PRISM", "NOVA",
];

export function TrustedBy() {
  const row = [...brands, ...brands];
  return (
    <section className="border-y border-border bg-muted/30 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by forward-thinking teams worldwide
        </p>
        <div className="mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="flex gap-14 w-max animate-[marquee_38s_linear_infinite]">
            {row.map((b, i) => (
              <span
                key={i}
                className="font-display text-xl sm:text-2xl font-semibold text-foreground/40 tracking-[0.15em] whitespace-nowrap"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
