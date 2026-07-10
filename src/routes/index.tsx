import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Loader } from "@/components/loader";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Logos } from "@/components/sections/logos";
import { Services } from "@/components/sections/services";
import { AISection } from "@/components/sections/ai-section";
import { Process } from "@/components/sections/process";
import { Benefits } from "@/components/sections/benefits";
import { CaseStudies } from "@/components/sections/case-studies";
import { Pricing } from "@/components/sections/pricing";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <div
        className="relative min-h-screen transition-opacity duration-700"
        style={{ opacity: ready ? 1 : 0 }}
      >
        <Navbar />
        <main>
          <Hero />
          <Logos />
          <Services />
          <AISection />
          <Process />
          <Benefits />
          <CaseStudies />
          <Pricing />
          <Testimonials />
          <FAQ />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  );
}
