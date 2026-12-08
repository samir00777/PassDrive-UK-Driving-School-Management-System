import { useState, type FormEvent } from "react";
import { AlertCircle, MailCheck } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";
import { CTA_CONTENT } from "@/data/content";
import { ApiError, apiPost } from "@/lib/api";

type SubmitStatus = "idle" | "loading" | "success" | "error";

export function CTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setFeedback("");

    try {
      await apiPost("/newsletter/", { email: email.trim() });
      setStatus("success");
      setFeedback("Thank you. You are subscribed for PassDrive UK updates.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      if (error instanceof ApiError) {
        setFeedback(
          `Subscription service returned ${error.status}. Please try again once the Django endpoint is active.`
        );
      } else {
        setFeedback(
          "Our newsletter server is not connected yet. Please try again shortly or contact us directly."
        );
      }
    }
  };

  return (
    <section id="newsletter" aria-labelledby="cta-heading" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-linear-to-br from-racing-green via-racing-green-dark to-racing-green p-8 text-cream shadow-2xl sm:p-12 lg:p-14">
          <BorderBeam
            size={180}
            duration={10}
            colorFrom="#D4AF37"
            colorTo="#E8C964"
            borderWidth={2}
          />

          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              {CTA_CONTENT.eyebrow}
            </p>
            <h2
              id="cta-heading"
              className="mt-3 font-heading text-3xl font-semibold text-cream sm:text-4xl"
            >
              {CTA_CONTENT.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-cream/85 sm:text-base">
              {CTA_CONTENT.subtitle}
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={CTA_CONTENT.placeholder}
                className="w-full rounded-full border border-gold/40 bg-racing-green-dark/80 px-5 py-3.5 text-sm text-cream placeholder:text-cream/55 focus:border-gold focus:outline-2 focus:outline-offset-2 focus:outline-gold sm:max-w-xs"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-racing-green-dark transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? "Subscribing..." : CTA_CONTENT.buttonLabel}
              </button>
            </form>

            {feedback && (
              <p
                role="status"
                className={`mt-4 inline-flex items-center gap-2 text-sm font-medium ${
                  status === "success" ? "text-gold-light" : "text-amber-200"
                }`}
              >
                {status === "success" ? (
                  <MailCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{feedback}</span>
              </p>
            )}

            <p className="mt-4 text-xs text-cream/65">{CTA_CONTENT.privacyNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
