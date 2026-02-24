"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LoadingScreen } from "@/components/loading-screen";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { EventsSection } from "@/components/events-section";
import { HighlightsSection } from "@/components/highlights-section";
import { ContactSection } from "@/components/contact-section";
import { RegisterSection } from "@/components/register-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <main className="relative overflow-x-hidden">
          <Navbar />
          <HeroSection />
          <AboutSection />
          <EventsSection />
          <HighlightsSection />
          <ContactSection />
          <RegisterSection />
          <Footer />
        </main>
      )}
    </>
  );
}
