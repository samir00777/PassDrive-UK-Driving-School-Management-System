import type { ReactNode } from "react";
import {
  Briefcase,
  Compass,
  ExternalLink,
  Handshake,
  Info,
  Lock,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ABOUT_CODE_OF_CONDUCT, type ConductPoint } from "@/data/about";

// TODO: Legal/management to verify wording against the current DVSA ADI Code of Practice and add the official GOV.UK link.

const CONDUCT_ICONS: Record<ConductPoint["iconName"], ReactNode> = {
  briefcase: <Briefcase className="h-5 w-5" aria-hidden="true" />,
  handshake: <Handshake className="h-5 w-5" aria-hidden="true" />,
  shield: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
  receipt: <Receipt className="h-5 w-5" aria-hidden="true" />,
  lock: <Lock className="h-5 w-5" aria-hidden="true" />,
  compass: <Compass className="h-5 w-5" aria-hidden="true" />,
};

export function AboutConduct() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="conduct" aria-labelledby="conduct-heading" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#735911] uppercase">
            {ABOUT_CODE_OF_CONDUCT.eyebrow}
          </p>
          <h2
            id="conduct-heading"
            className="mt-3 font-heading text-3xl font-semibold text-racing-green-dark sm:text-4xl"
          >
            {ABOUT_CODE_OF_CONDUCT.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {ABOUT_CODE_OF_CONDUCT.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ABOUT_CODE_OF_CONDUCT.points.map((point, index) => (
            <motion.article
              key={point.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : index * 0.06,
                ease: "easeOut",
              }}
              className="rounded-2xl border border-racing-green/15 bg-white p-6 shadow-xs transition-colors hover:border-gold"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-racing-green/10 text-racing-green ring-1 ring-gold/40">
                {CONDUCT_ICONS[point.iconName]}
              </div>
              <h3 className="mt-4 font-heading text-xl font-semibold text-racing-green-dark">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.summary}</p>
            </motion.article>
          ))}
        </div>

        {/* Informational note on Approved Driving Instructor (ADI) status */}
        <aside
          aria-labelledby="adi-info-heading"
          className="mx-auto mt-12 max-w-4xl rounded-2xl border border-gold/40 bg-racing-green-dark p-6 text-cream shadow-lg sm:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-racing-green text-gold">
              <Info className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-widest text-gold uppercase">
                {ABOUT_CODE_OF_CONDUCT.adiNote.badge}
              </p>
              <h3 id="adi-info-heading" className="font-heading text-xl font-semibold text-cream">
                {ABOUT_CODE_OF_CONDUCT.adiNote.title}
              </h3>
              <p className="text-sm leading-relaxed text-cream/85">
                {ABOUT_CODE_OF_CONDUCT.adiNote.body}
              </p>
              <div className="pt-2">
                <a
                  href={ABOUT_CODE_OF_CONDUCT.adiNote.linkHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold-light focus-visible:rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <span>{ABOUT_CODE_OF_CONDUCT.adiNote.linkLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
