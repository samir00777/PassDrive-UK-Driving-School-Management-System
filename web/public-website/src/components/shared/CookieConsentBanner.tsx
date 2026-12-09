import { useEffect, useState } from "react";
import { Cookie, Settings2, X } from "lucide-react";
import { Link } from "react-router-dom";

export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  updatedAt: string;
}

const STORAGE_KEY = "passdrive_cookie_consent";

function readStoredConsent(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (typeof parsed.analytics === "boolean") {
      return {
        essential: true,
        analytics: parsed.analytics,
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function saveConsent(preferences: CookiePreferences): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  } catch {
    // Ignore storage quota or private-browsing errors gracefully
  }

  // Analytics gate: only initialise optional analytics scripts if preferences.analytics === true.
  // Keeping this hook explicit prevents non-essential scripts from loading before UK GDPR consent.
}

export function CookieConsentBanner() {
  const [consent, setConsent] = useState<CookiePreferences | null>(() => readStoredConsent());
  const [ready, setReady] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  // Wait until web fonts settle (or max 500ms) so the fixed banner never triggers a CLS font-swap shift
  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      if (active) setReady(true);
    }, 500);

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        if (active) {
          window.clearTimeout(timer);
          setReady(true);
        }
      });
    }

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  if (consent !== null || !ready) {
    return null;
  }

  const handleChoice = (analytics: boolean) => {
    const next: CookiePreferences = {
      essential: true,
      analytics,
      updatedAt: new Date().toISOString(),
    };
    saveConsent(next);
    setConsent(next);
  };

  return (
    <aside
      aria-label="Cookie consent"
      role="dialog"
      className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-2xl rounded-2xl border border-gold/40 bg-racing-green-dark p-5 text-cream shadow-2xl sm:right-auto sm:left-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-racing-green text-gold">
            <Cookie className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-heading text-base font-semibold text-gold">
              Your UK GDPR Cookie Preferences
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-cream/85">
              We use strictly necessary cookies for site security and CSRF protection. Optional
              analytics cookies remain disabled unless you choose Accept. Read our{" "}
              <Link to="/cookies" className="text-gold underline hover:text-gold-light">
                Cookie Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleChoice(false)}
          aria-label="Reject optional cookies and close banner"
          className="cursor-pointer rounded-lg p-1 text-cream/70 hover:bg-racing-green hover:text-cream"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {showSettings && (
        <div className="mt-4 space-y-2.5 rounded-xl border border-gold/25 bg-racing-green/70 p-3.5 text-xs">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-cream">Strictly Necessary Cookies</p>
              <p className="text-cream/70">Required for navigation and Django CSRF protection.</p>
            </div>
            <span className="rounded-full bg-gold/20 px-2.5 py-0.5 font-semibold text-gold">
              Always On
            </span>
          </div>

          <label className="flex cursor-pointer items-center justify-between gap-3 border-t border-gold/15 pt-2.5">
            <div>
              <span className="block font-semibold text-cream">Analytics &amp; Performance</span>
              <span className="text-cream/70">
                Helps us understand anonymised page visits across the UK.
              </span>
            </div>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="h-4 w-4 accent-gold"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={() => setShowSettings((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold/35 px-4 py-2 text-xs font-medium text-cream transition-colors hover:border-gold hover:text-gold"
        >
          <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showSettings ? "Hide Settings" : "Settings"}</span>
        </button>

        <button
          type="button"
          onClick={() => handleChoice(false)}
          className="cursor-pointer rounded-full border border-cream/30 px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-racing-green"
        >
          Reject
        </button>

        {showSettings ? (
          <button
            type="button"
            onClick={() => handleChoice(analyticsEnabled)}
            className="cursor-pointer rounded-full bg-gold px-5 py-2 text-xs font-semibold text-racing-green-dark transition-colors hover:bg-gold-light"
          >
            Save Preferences
          </button>
        ) : (
          <button
            type="button"
            onClick={() => handleChoice(true)}
            className="cursor-pointer rounded-full bg-gold px-5 py-2 text-xs font-semibold text-racing-green-dark transition-colors hover:bg-gold-light"
          >
            Accept
          </button>
        )}
      </div>
    </aside>
  );
}
