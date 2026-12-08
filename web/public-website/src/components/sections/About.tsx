import { ArrowRight, Check, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { BlurFade } from "@/components/ui/blur-fade";
import { ABOUT_CONTENT } from "@/data/content";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Left column: editorial heritage narrative */}
        <BlurFade inView delay={0.05}>
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-heading text-3xl font-semibold text-racing-green-dark sm:text-4xl"
            >
              {ABOUT_CONTENT.heading}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-7 space-y-3">
              {ABOUT_CONTENT.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-medium text-racing-green-dark"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-racing-green text-gold">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                to="/instructors"
                className="inline-flex items-center gap-2 font-semibold text-racing-green transition-colors hover:text-gold-dark focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <span>{ABOUT_CONTENT.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </BlurFade>

        {/* Right column: editorial image placeholder frame */}
        <BlurFade inView delay={0.18}>
          <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-racing-green p-8 text-cream shadow-xl sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold/15 blur-3xl"
            />
            <div className="relative z-10 flex aspect-[4/3] flex-col justify-between rounded-2xl border border-gold/30 bg-racing-green-dark/60 p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-gold/40 bg-racing-green px-3 py-1 text-xs font-medium tracking-wider text-gold uppercase">
                  Est. London
                </span>
                <Award className="h-6 w-6 text-gold" aria-hidden="true" />
              </div>

              <div className="space-y-3">
                <p className="font-heading text-2xl font-medium text-cream sm:text-3xl">
                  “Composure behind the wheel begins with unhurried guidance.”
                </p>
                <p className="text-xs tracking-wide text-cream/70 uppercase">
                  Photography Placeholder — Replace with fleet &amp; instructor portrait
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-gold/20 pt-5 text-xs">
                <div>
                  <p className="text-cream/70">Tuition Vehicles</p>
                  <p className="mt-0.5 font-semibold text-gold">Dual-Control Hybrid</p>
                </div>
                <div>
                  <p className="text-cream/70">Accreditation</p>
                  <p className="mt-0.5 font-semibold text-gold">DVSA ADI Registered</p>
                </div>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
