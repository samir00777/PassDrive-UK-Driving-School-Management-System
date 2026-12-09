import { cn } from "@/lib/utils";

type SpotlightProps = {
  className?: string;
  fill?: string;
};

export const Spotlight = ({ className, fill = "#D4AF37" }: SpotlightProps) => {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-spotlight pointer-events-none absolute z-[1] h-[140%] w-[120%] opacity-0 lg:w-[80%]",
        className
      )}
      style={{
        background: `radial-gradient(ellipse 46% 24% at 46% 36%, ${fill}36 0%, ${fill}12 45%, transparent 75%)`,
      }}
    />
  );
};
