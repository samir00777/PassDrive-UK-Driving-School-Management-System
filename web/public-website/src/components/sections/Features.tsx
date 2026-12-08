import type { ReactNode } from "react";
import { Award, Calendar, Car, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { HoverEffect, type HoverEffectItem } from "@/components/ui/card-hover-effect";
import { FEATURES_CONTENT, type FeatureItem } from "@/data/content";

const ICON_MAP: Record<FeatureItem["iconName"], ReactNode> = {
  shield: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
  calendar: <Calendar className="h-5 w-5" aria-hidden="true" />,
  award: <Award className="h-5 w-5" aria-hidden="true" />,
  car: <Car className="h-5 w-5" aria-hidden="true" />,
  compass: <Compass className="h-5 w-5" aria-hidden="true" />,
  sparkles: <Sparkles className="h-5 w-5" aria-hidden="true" />,
};

export function Features() {
  const hoverItems: HoverEffectItem[] = FEATURES_CONTENT.items.map((item) => ({
    title: item.title,
    description: item.description,
    icon: ICON_MAP[item.iconName],
  }));

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="bg-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
            {FEATURES_CONTENT.eyebrow}
          </p>
          <h2
            id="features-heading"
            className="mt-3 font-heading text-3xl font-semibold text-racing-green-dark sm:text-4xl"
          >
            {FEATURES_CONTENT.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {FEATURES_CONTENT.subheading}
          </p>
        </div>

        <HoverEffect items={hoverItems} className="mt-8" />
      </div>
    </section>
  );
}
