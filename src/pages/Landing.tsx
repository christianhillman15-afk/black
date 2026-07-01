import { lazy, Suspense, useEffect } from "react";
import { Navbar } from "@/components/marketing/Navbar";
import { Hero } from "@/components/marketing/Hero";
import { LogoCloud } from "@/components/marketing/LogoCloud";
import { Features } from "@/components/marketing/Features";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { Stats } from "@/components/marketing/Stats";
import { Testimonials } from "@/components/marketing/Testimonials";
import { Pricing } from "@/components/marketing/Pricing";
import { CTA } from "@/components/marketing/CTA";
import { Footer } from "@/components/marketing/Footer";

// The showcase section renders charts (recharts); defer it so the initial
// landing paint doesn't wait on the charting library.
const Showcase = lazy(() =>
  import("@/components/marketing/Showcase").then((m) => ({ default: m.Showcase })),
);

export default function Landing() {
  useEffect(() => {
    document.title = "LaunchLeads — Local lead generation, on autopilot";
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <Features />
        <HowItWorks />
        <Suspense fallback={<div className="min-h-[520px]" aria-hidden="true" />}>
          <Showcase />
        </Suspense>
        <Stats />
        <Testimonials />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
