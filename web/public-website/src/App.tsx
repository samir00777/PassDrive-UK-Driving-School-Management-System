import { lazy, Suspense } from "react";
import { MotionConfig } from "motion/react";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { CookieConsentBanner } from "@/components/shared/CookieConsentBanner";
import { FloatingContactButtons } from "@/components/shared/FloatingContactButtons";
import Home from "@/pages/Home";

// Lazy-load secondary routes so initial load of Home has zero route-chunk waterfall
const Lessons = lazy(() => import("@/pages/Lessons"));
const Instructors = lazy(() => import("@/pages/Instructors"));
const Areas = lazy(() => import("@/pages/Areas"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const Contact = lazy(() => import("@/pages/Contact"));
const Book = lazy(() => import("@/pages/Book"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const Cookies = lazy(() => import("@/pages/Cookies"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function PageLoader() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-[60vh] items-center justify-center bg-cream pt-24 text-sm font-medium text-racing-green"
    >
      Loading PassDrive UK...
    </div>
  );
}

export function App() {
  return (
    <HelmetProvider>
      {/* MotionConfig reducedMotion="user" respects the visitor's OS reduced-motion preference globally */}
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col bg-cream text-racing-green-dark">
            <Navbar />
            <main className="flex-1">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/lessons" element={<Lessons />} />
                  <Route path="/instructors" element={<Instructors />} />
                  <Route path="/areas" element={<Areas />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/book" element={<Book />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/cookies" element={<Cookies />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
            <FloatingContactButtons />
            <CookieConsentBanner />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}

export default App;
