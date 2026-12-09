import { Compass, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ABOUT_HISTORY } from "@/data/about";
import { BRAND_NAME } from "@/data/content";

export function AboutHistory() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="history" aria-labelledby="history-heading" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two-column narrative + neutral branded image placeholder */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#735911] uppercase">
              {ABOUT_HISTORY.eyebrow}
            </p>
            <h2
              id="history-heading"
              className="mt-3 font-heading text-3xl font-semibold text-racing-green-dark sm:text-4xl"
            >
              {ABOUT_HISTORY.heading}
            </h2>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-racing-green/20 bg-white px-4 py-1.5 text-xs font-semibold text-racing-green-dark shadow-2xs">
              <MapPin className="h-3.5 w-3.5 text-[#735911]" aria-hidden="true" />
              <span>{ABOUT_HISTORY.servingLine}</span>
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              {ABOUT_HISTORY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="text-sm font-medium text-racing-green-dark">
                {ABOUT_HISTORY.nearbyNote}
              </p>
            </div>
          </div>

          {/* Neutral branded image placeholder (no stock photos of identifiable people) */}
          <div
            role="img"
            aria-label={ABOUT_HISTORY.imagePlaceholder.altText}
            className="relative overflow-hidden rounded-3xl border border-gold/35 bg-racing-green p-8 text-cream shadow-xl sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gold/15 blur-2xl"
            />
            <div className="relative z-10 flex aspect-[4/3] flex-col justify-between rounded-2xl border border-gold/30 bg-racing-green-dark/70 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full border border-gold/40 bg-racing-green px-3 py-1 text-xs font-semibold tracking-wider text-gold uppercase">
                  {ABOUT_HISTORY.imagePlaceholder.badge}
                </span>
                <Compass className="h-6 w-6 text-gold" aria-hidden="true" />
              </div>

              <div className="space-y-3">
                <p className="font-heading text-2xl font-semibold text-cream sm:text-3xl">
                  {BRAND_NAME}
                </p>
                <p className="text-xs leading-relaxed text-cream/80">
                  {ABOUT_HISTORY.imagePlaceholder.caption}
                </p>
              </div>

              <div className="border-t border-gold/20 pt-4 text-xs text-cream/75">
                London Borough of Hillingdon · HA4
              </div>
            </div>
          </div>
        </div>

        {/* Vertical milestone timeline */}
        <div className="mt-16 border-t border-border pt-14">
          <h3 className="font-heading text-2xl font-semibold text-racing-green-dark">
            Key Milestones
          </h3>

          <ol className="relative mt-8 space-y-8 border-l-2 border-gold/50 pl-6 sm:pl-8">
            {ABOUT_HISTORY.milestones.map((milestone, index) => (
              <motion.li
                key={`${milestone.title}-${index}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: "easeOut",
                }}
                className="relative rounded-2xl border border-racing-green/15 bg-white p-6 shadow-xs"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[33px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-racing-green bg-gold sm:-left-[41px]"
                />
                <p className="text-xs font-semibold tracking-widest text-[#735911] uppercase">
                  {milestone.year}
                </p>
                <h4 className="mt-1 font-heading text-xl font-semibold text-racing-green-dark">
                  {milestone.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {milestone.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
