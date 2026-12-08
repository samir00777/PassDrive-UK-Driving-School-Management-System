import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export function App() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-racing-green-dark">
      <Navbar currentPath="/" />
      <main className="flex-1 bg-racing-green pt-28 pb-20 text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-semibold text-cream">
            PassDrive UK
          </h1>
          <p className="mt-3 text-cream/80">Layout shell ready.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
