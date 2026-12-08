interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageBanner({ eyebrow, title, description }: PageBannerProps) {
  return (
    <section className="border-b border-gold/25 bg-racing-green pt-32 pb-16 text-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">{eyebrow}</p>
        <h1 className="mt-3 font-heading text-3xl font-semibold text-cream sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream/85">{description}</p>
      </div>
    </section>
  );
}
