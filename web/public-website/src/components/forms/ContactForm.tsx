import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { ApiError, apiPost } from "@/lib/api";
import { contactSchema, type ContactFormValues } from "@/lib/validation";

type SubmitState = "idle" | "success" | "error";

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [feedback, setFeedback] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      privacyConsent: false,
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState("idle");
    setFeedback("");

    if (values.website && values.website.trim().length > 0) {
      setSubmitState("success");
      setFeedback("Thank you. Your message has been received.");
      reset();
      return;
    }

    try {
      await apiPost("/contact/", {
        name: values.name,
        email: values.email,
        phone: values.phone ?? "",
        subject: values.subject,
        message: values.message,
        privacy_consent: values.privacyConsent,
      });
      setSubmitState("success");
      setFeedback("Thank you for contacting PassDrive UK. We aim to reply within one working day.");
      reset();
    } catch (error) {
      setSubmitState("error");
      if (error instanceof ApiError) {
        setFeedback(
          `Contact endpoint returned status ${error.status}. Messages will deliver directly once the Django API is active.`
        );
      } else {
        setFeedback(
          "Our contact server is not connected yet. Please telephone or WhatsApp us using the buttons on screen."
        );
      }
    }
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-racing-green-dark placeholder:text-muted-foreground/70 focus:border-racing-green focus:bg-white focus:outline-2 focus:outline-offset-1 focus:outline-gold";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-racing-green-dark">
          Your Name *
        </label>
        <input
          id="contact-name"
          type="text"
          placeholder="e.g. Sophie Bennett"
          className={inputClass}
          aria-invalid={Boolean(errors.name)}
          {...register("name")}
        />
        {errors.name && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-racing-green-dark"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.co.uk"
            className={inputClass}
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-racing-green-dark"
          >
            UK Mobile (optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            placeholder="07700 900123"
            className={inputClass}
            aria-invalid={Boolean(errors.phone)}
            {...register("phone")}
          />
          {errors.phone && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-sm font-medium text-racing-green-dark"
        >
          Subject *
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="e.g. Intensive course enquiry"
          className={inputClass}
          aria-invalid={Boolean(errors.subject)}
          {...register("subject")}
        />
        {errors.subject && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-racing-green-dark"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="How can our team assist you?"
          className={inputClass}
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
        />
        {errors.message && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.message.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted-foreground">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 accent-racing-green"
            aria-invalid={Boolean(errors.privacyConsent)}
            {...register("privacyConsent")}
          />
          <span>
            I agree to PassDrive UK processing this message under the{" "}
            <Link to="/privacy" className="font-semibold text-racing-green underline">
              Privacy Policy
            </Link>
            . *
          </span>
        </label>
        {errors.privacyConsent && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.privacyConsent.message}
          </p>
        )}
      </div>

      {submitState !== "idle" && (
        <div
          role="status"
          className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
            submitState === "success"
              ? "border-racing-green/30 bg-racing-green/10 text-racing-green-dark"
              : "border-amber-600/30 bg-amber-50 text-amber-900"
          }`}
        >
          {submitState === "success" ? (
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-racing-green"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          )}
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-racing-green px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-racing-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{isSubmitting ? "Sending Message..." : "Send Message"}</span>
      </button>
    </form>
  );
}
