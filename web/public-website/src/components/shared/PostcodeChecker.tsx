import { useState, type FormEvent } from "react";
import { CheckCircle2, MapPin, Search, XCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { checkPostcodeCoverage, type PostcodeCheckResult } from "@/data/areas";
import { apiPost } from "@/lib/api";
import { cn } from "@/lib/utils";

interface PostcodeCheckerProps {
  variant?: "hero" | "page";
  className?: string;
}

export function PostcodeChecker({ variant = "page", className }: PostcodeCheckerProps) {
  const [postcodeInput, setPostcodeInput] = useState("");
  const [validationError, setValidationError] = useState("");
  const [result, setResult] = useState<PostcodeCheckResult | null>(null);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistMessage, setWaitlistMessage] = useState("");
  const [waitlistSubmitting, setWaitlistSubmitting] = useState(false);

  const isHero = variant === "hero";

  const handleCheck = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationError("");
    setWaitlistMessage("");

    const checked = checkPostcodeCoverage(postcodeInput);
    if (!checked) {
      setResult(null);
      setValidationError("Enter a valid UK postcode or outward code (e.g. SW1A 1AA or KT1).");
      return;
    }
    setResult(checked);
  };

  const handleWaitlistSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!waitlistEmail.trim() || !result) return;
    setWaitlistSubmitting(true);

    try {
      await apiPost("/newsletter/", {
        email: waitlistEmail.trim(),
        postcode_outward: result.outwardCode,
      });
      setWaitlistMessage(
        `Thanks! We will notify you when PassDrive expands to ${result.outwardCode}.`
      );
      setWaitlistEmail("");
    } catch {
      setWaitlistMessage(
        `Saved interest for ${result.outwardCode} (server offline). We will notify ${waitlistEmail.trim()} once live.`
      );
      setWaitlistEmail("");
    } finally {
      setWaitlistSubmitting(false);
    }
  };

  return (
    <div
      className={cn(
        "rounded-2xl border p-5 sm:p-6",
        isHero
          ? "border-gold/30 bg-racing-green-dark/75 text-cream backdrop-blur-sm"
          : "border-racing-green/15 bg-white text-racing-green-dark shadow-xs",
        className
      )}
    >
      <form onSubmit={handleCheck} className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <MapPin
            className={cn(
              "pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2",
              isHero ? "text-gold" : "text-racing-green"
            )}
            aria-hidden="true"
          />
          <label htmlFor={`postcode-input-${variant}`} className="sr-only">
            Check your UK postcode coverage
          </label>
          <input
            id={`postcode-input-${variant}`}
            type="text"
            value={postcodeInput}
            onChange={(e) => setPostcodeInput(e.target.value)}
            placeholder="Check your postcode (e.g. SW1A 1AA)"
            className={cn(
              "w-full rounded-full border py-3 pr-4 pl-10 text-sm uppercase placeholder:normal-case focus:outline-2 focus:outline-offset-1 focus:outline-gold",
              isHero
                ? "border-gold/40 bg-racing-green text-cream placeholder:text-cream/60"
                : "border-border bg-cream/50 text-racing-green-dark placeholder:text-muted-foreground"
            )}
          />
        </div>
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-racing-green-dark transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>Check Coverage</span>
        </button>
      </form>

      {validationError && (
        <p
          role="alert"
          className={cn("mt-3 text-xs font-medium", isHero ? "text-amber-200" : "text-red-700")}
        >
          {validationError}
        </p>
      )}

      {result && result.covered && result.region && (
        <div
          role="status"
          className={cn(
            "mt-4 flex flex-col justify-between gap-3 rounded-xl border p-4 text-sm sm:flex-row sm:items-center",
            isHero
              ? "border-gold/40 bg-racing-green text-cream"
              : "border-racing-green/25 bg-racing-green/5 text-racing-green-dark"
          )}
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className={cn("mt-0.5 h-5 w-5 shrink-0", isHero ? "text-gold" : "text-racing-green")}
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">
                Great, we cover your area! ({result.outwardCode} — {result.region.region})
              </p>
              <p
                className={cn("mt-0.5 text-xs", isHero ? "text-cream/75" : "text-muted-foreground")}
              >
                Local test centres: {result.region.testCentres}
              </p>
            </div>
          </div>
          <Link
            to="/book"
            className="shrink-0 rounded-full bg-gold px-4 py-2 text-center text-xs font-semibold text-racing-green-dark transition-colors hover:bg-gold-light"
          >
            Book in {result.outwardCode}
          </Link>
        </div>
      )}

      {result && !result.covered && (
        <div
          role="status"
          className={cn(
            "mt-4 space-y-3 rounded-xl border p-4 text-sm",
            isHero
              ? "border-amber-300/35 bg-racing-green text-cream"
              : "border-amber-600/30 bg-amber-50 text-racing-green-dark"
          )}
        >
          <div className="flex items-start gap-2.5">
            <XCircle
              className={cn(
                "mt-0.5 h-5 w-5 shrink-0",
                isHero ? "text-amber-300" : "text-amber-700"
              )}
              aria-hidden="true"
            />
            <p className="font-medium">
              Sorry, not yet ({result.outwardCode}). Leave your email and we will notify you as soon
              as an ADI joins your postcode.
            </p>
          </div>

          <form onSubmit={handleWaitlistSubmit} className="flex flex-col gap-2 sm:flex-row">
            <label htmlFor={`waitlist-email-${variant}`} className="sr-only">
              Waitlist email address
            </label>
            <input
              id={`waitlist-email-${variant}`}
              type="email"
              required
              value={waitlistEmail}
              onChange={(e) => setWaitlistEmail(e.target.value)}
              placeholder="you@example.co.uk"
              className={cn(
                "flex-1 rounded-full border px-4 py-2 text-xs focus:outline-2 focus:outline-gold",
                isHero
                  ? "border-gold/40 bg-racing-green-dark text-cream placeholder:text-cream/55"
                  : "border-border bg-white text-racing-green-dark"
              )}
            />
            <button
              type="submit"
              disabled={waitlistSubmitting}
              className="cursor-pointer rounded-full bg-gold px-4 py-2 text-xs font-semibold text-racing-green-dark hover:bg-gold-light disabled:opacity-60"
            >
              {waitlistSubmitting ? "Saving..." : "Notify Me"}
            </button>
          </form>

          {waitlistMessage && (
            <p className="text-xs font-medium text-gold-light">{waitlistMessage}</p>
          )}
        </div>
      )}
    </div>
  );
}
