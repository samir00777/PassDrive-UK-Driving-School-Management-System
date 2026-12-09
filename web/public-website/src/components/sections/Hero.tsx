import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { PostcodeChecker } from "@/components/shared/PostcodeChecker";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import BlurText from "@/components/ui/blur-text";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Spotlight } from "@/components/ui/spotlight";
import { HERO_CONTENT } from "@/data/content";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center overflow-hidden bg-racing-green pt-24 pb-20 text-cream"
    >
      {/* Subtle racing-green heritage radial & spotlight glow */}
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#D4AF37" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12),transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="max-w-3xl"
        >
          {/* Heritage pill badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-racing-green-dark/70 px-4 py-1.5 backdrop-blur-xs">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            <AnimatedGradientText
              colorFrom="#D4AF37"
              colorTo="#E8C964"
              className="text-xs font-semibold tracking-widest uppercase"
            >
              {HERO_CONTENT.badge}
            </AnimatedGradientText>
          </div>

          {/* Animated serif headline (renders h1 for semantics & accessibility) */}
          <h1
            id="hero-heading"
            className="font-heading text-4xl leading-[1.12] font-semibold tracking-tight text-cream sm:text-5xl lg:text-6xl"
          >
            <BlurText
              text={HERO_CONTENT.headline}
              delay={25}
              stepDuration={0.18}
              blur={0}
              distance={12}
              animateBy="words"
              direction="bottom"
              trigger="load"
              className="font-heading text-cream"
            />
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
            {HERO_CONTENT.subtitle}
          </p>

          {/* Dual CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/book" className="inline-block">
              <ShimmerButton
                shimmerColor="#FAF8F2"
                background="#D4AF37"
                className="px-7 py-3.5 text-sm font-semibold text-racing-green-dark shadow-lg"
              >
                <span className="flex items-center gap-2">
                  {HERO_CONTENT.primaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </ShimmerButton>
            </Link>

            <Link
              to="/lessons"
              className="inline-flex items-center justify-center rounded-full border border-gold/50 bg-racing-green-dark/50 px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-gold hover:bg-racing-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {HERO_CONTENT.secondaryCta}
            </Link>
          </div>

          {/* Trust micro-signals */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-cream/80 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-gold" aria-hidden="true" />
              Grade A &amp; B DVSA Instructors
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-gold" aria-hidden="true" />
              Manual &amp; Automatic Dual-Control Cars
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-gold" aria-hidden="true" />
              No Hidden Booking Fees
            </span>
          </div>

          {/* Inline UK postcode coverage checker */}
          <div className="mt-8 max-w-xl">
            <PostcodeChecker variant="hero" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
