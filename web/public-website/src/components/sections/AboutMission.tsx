import type { ReactNode } from "react";
import { Clock, Gauge, HeartHandshake, MessageSquareText, Quote } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { BlurFade } from "@/components/ui/blur-fade";
import { ABOUT_MISSION, type MissionPrinciple } from "@/data/about";

const PRINCIPLE_ICONS: Record<MissionPrinciple["iconName"], ReactNode> = {
  clock: <Clock className="h-5 w-5" aria-hidden="true" />,
  heart: <HeartHandshake className="h-5 w-5" aria-hidden="true" />,
  message: <MessageSquareText className="h-5 w-5" aria-hidden="true" />,
  gauge: <Gauge className="h-5 w-5" aria-hidden="true" />,
};

export function AboutMission() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="mission" aria-labelledby="mission-heading" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BlurFade inView delay={0.04} className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#735911] uppercase">
            {ABOUT_MISSION.eyebrow}
          </p>
          <h2
            id="mission-heading"
            className="mt-3 font-heading text-3xl font-semibold text-racing-green-dark sm:text-4xl"
          >
            {ABOUT_MISSION.heading}
          </h2>
        </BlurFade>

        {/* Gold-accented quote-style mission statement */}
        <motion.figure
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto mt-10 max-w-4xl rounded-2xl border border-gold/40 border-l-4 border-l-gold bg-cream/70 p-7 shadow-xs sm:p-10"
        >
          <Quote className="h-7 w-7 text-[#735911]" aria-hidden="true" />
          <blockquote className="mt-4 font-heading text-xl leading-relaxed font-medium text-racing-green-dark sm:text-2xl">
            &ldquo;{ABOUT_MISSION.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-5 text-xs font-semibold tracking-wider text-[#735911] uppercase">
            {ABOUT_MISSION.quoteAttribution}
          </figcaption>
        </motion.figure>

        {/* 4 staggered patient-tuition cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_MISSION.principles.map((principle, index) => (
            <motion.article
              key={principle.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: shouldReduceMotion ? 0 : index * 0.08,
                ease: "easeOut",
              }}
              className="group rounded-2xl border border-racing-green/15 bg-cream/40 p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-white hover:shadow-md"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-racing-green text-gold transition-transform duration-200 group-hover:scale-105">
                {PRINCIPLE_ICONS[principle.iconName]}
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold text-racing-green-dark">
                {principle.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {principle.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
