import type { ReactNode } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  GraduationCap,
  RotateCcw,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { SeoHead } from "@/components/shared/SeoHead";
import { BorderBeam } from "@/components/ui/border-beam";
import {
  COURSE_CATEGORIES,
  COURSE_MILESTONES,
  COURSES_CTA,
  COURSES_HERO,
  COURSES_META,
  type CourseCategory,
} from "@/data/courses";

const CATEGORY_ICONS: Record<CourseCategory["iconName"], ReactNode> = {
  graduation: <GraduationCap className="h-5 w-5" aria-hidden="true" />,
  rotate: <RotateCcw className="h-5 w-5" aria-hidden="true" />,
  zap: <Zap className="h-5 w-5" aria-hidden="true" />,
  shield: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
};

// Public Course Overview page (/courses). Reuses Header (Navbar) and Footer via App.tsx.
export function Courses() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <SeoHead title={COURSES_META.title} description={COURSES_META.description} path="/courses" />

      {/* Page Hero */}
      <section
        aria-labelledby="courses-hero-heading"
        className="border-b border-gold/25 bg-racing-green pt-32 pb-16 text-cream"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-1.5 text-xs font-medium text-cream/80">
              <li>
                <Link
                  to={COURSES_HERO.breadcrumbs[0].href}
                  className="transition-colors hover:text-gold focus-visible:rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {COURSES_HERO.breadcrumbs[0].label}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-gold/70" />
              </li>
              <li aria-current="page" className="text-gold">
                {COURSES_HERO.breadcrumbs[1].label}
              </li>
            </ol>
          </nav>

          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            {COURSES_HERO.eyebrow}
          </p>
          <h1
            id="courses-hero-heading"
            className="mt-3 font-heading text-3xl font-semibold text-cream sm:text-5xl"
          >
            {COURSES_HERO.heading}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream/85">
            {COURSES_HERO.subtitle}
          </p>
        </div>
      </section>

      {/* Course Category Cards: Beginner, Refresher, Intensive, Pass Plus */}
      <section
        id="course-categories"
        aria-labelledby="categories-heading"
        className="bg-cream py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#735911] uppercase">
              Tuition Pathways
            </p>
            <h2
              id="categories-heading"
              className="mt-3 font-heading text-3xl font-semibold text-racing-green-dark sm:text-4xl"
            >
              Course Categories
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Choose the driving pathway that matches your experience level and learning pace.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {COURSE_CATEGORIES.map((category, index) => (
              <motion.article
                key={category.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: "easeOut",
                }}
                className="flex flex-col justify-between rounded-2xl border border-racing-green/15 bg-white p-7 shadow-xs transition-colors hover:border-gold"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-racing-green text-gold">
                      {CATEGORY_ICONS[category.iconName]}
                    </span>
                    <span className="rounded-full border border-racing-green/20 bg-cream px-3 py-1 text-xs font-semibold text-racing-green-dark">
                      {category.transmission}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-2xl font-semibold text-racing-green-dark">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#735911]">{category.tagline}</p>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>

                  <div className="mt-4 rounded-xl border border-border bg-cream/60 px-4 py-3 text-xs">
                    <p className="font-semibold text-racing-green-dark">Ideal for:</p>
                    <p className="mt-0.5 text-muted-foreground">{category.audience}</p>
                    <p className="mt-2 font-medium text-[#735911]">{category.durationNote}</p>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {category.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-racing-green-dark"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#735911]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-border pt-5">
                  <Link
                    to="/book"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-racing-green transition-colors hover:text-[#735911] focus-visible:rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <span>Enquire for {category.title} Tuition</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Key Milestone Summary */}
      <section
        id="milestones"
        aria-labelledby="milestones-heading"
        className="bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#735911] uppercase">
              {COURSE_MILESTONES.eyebrow}
            </p>
            <h2
              id="milestones-heading"
              className="mt-3 font-heading text-3xl font-semibold text-racing-green-dark sm:text-4xl"
            >
              {COURSE_MILESTONES.heading}
            </h2>
            <p className="mt-3 text-base text-muted-foreground">{COURSE_MILESTONES.subtitle}</p>
          </div>

          <ol className="mt-12 space-y-5">
            {COURSE_MILESTONES.items.map((milestone, index) => (
              <motion.li
                key={milestone.step}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: "easeOut",
                }}
                className="rounded-2xl border border-racing-green/15 bg-cream/40 p-6 shadow-xs"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold tracking-widest text-[#735911] uppercase">
                      {milestone.step}
                    </span>
                    <h3 className="font-heading text-xl font-semibold text-racing-green-dark">
                      {milestone.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {milestone.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {milestone.focusAreas.map((focus) => (
                    <span
                      key={focus}
                      className="rounded-full border border-gold/40 bg-white px-3 py-1 text-xs font-medium text-racing-green-dark"
                    >
                      {focus}
                    </span>
                  ))}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* 'Find Your Course' CTA Banner */}
      <section aria-labelledby="courses-cta-heading" className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-racing-green p-8 text-center text-cream shadow-2xl sm:p-12">
            <BorderBeam
              size={180}
              duration={10}
              colorFrom="#D4AF37"
              colorTo="#E8C964"
              borderWidth={2}
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                {COURSES_CTA.eyebrow}
              </p>
              <h2
                id="courses-cta-heading"
                className="mt-3 font-heading text-3xl font-semibold text-cream sm:text-4xl"
              >
                {COURSES_CTA.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-cream/85 sm:text-base">
                {COURSES_CTA.description}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to={COURSES_CTA.buttonHref}
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-racing-green-dark shadow-md transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span>{COURSES_CTA.buttonLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={COURSES_CTA.secondaryHref}
                  className="inline-flex items-center justify-center rounded-full border border-gold/50 bg-racing-green-dark/50 px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-gold hover:bg-racing-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {COURSES_CTA.secondaryLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Courses;
