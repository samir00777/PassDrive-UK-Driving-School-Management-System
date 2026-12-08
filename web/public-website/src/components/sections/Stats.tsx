import { NumberTicker } from "@/components/ui/number-ticker";
import { STATS_CONTENT } from "@/data/content";

export function Stats() {
  return (
    <section
      id="stats"
      aria-labelledby="stats-heading"
      className="border-y border-gold/25 bg-racing-green-dark py-16 text-cream sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            {STATS_CONTENT.eyebrow}
          </p>
          <h2
            id="stats-heading"
            className="mt-2 font-heading text-2xl font-semibold text-cream sm:text-3xl"
          >
            {STATS_CONTENT.heading}
          </h2>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS_CONTENT.items.map((stat, index) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-gold/20 bg-racing-green/70 p-6 text-center shadow-xs"
            >
              <dt className="text-sm font-medium text-cream/80">{stat.label}</dt>
              <dd className="mt-3 flex items-baseline justify-center gap-0.5 font-heading text-4xl font-semibold text-gold sm:text-5xl">
                <NumberTicker
                  value={stat.value}
                  delay={index * 0.12}
                  decimalPlaces={stat.decimalPlaces ?? 0}
                  className="text-gold"
                />
                {stat.suffix && <span className="text-gold-light">{stat.suffix}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
