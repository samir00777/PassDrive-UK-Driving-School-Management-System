import { About } from "@/components/sections/About";
import { CTA } from "@/components/sections/CTA";
import { FAQ } from "@/components/sections/FAQ";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";

export function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Stats />
      <About />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}

export default Home;
