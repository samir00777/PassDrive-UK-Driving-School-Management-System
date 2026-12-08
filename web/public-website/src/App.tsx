import { MotionConfig } from "motion/react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Home } from "@/pages/Home";

export function App() {
  return (
    // MotionConfig reducedMotion="user" respects the visitor's OS reduced-motion preference globally
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-cream text-racing-green-dark">
        <Navbar currentPath="/" />
        <main className="flex-1">
          <Home />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
