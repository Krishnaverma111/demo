import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchSearch from "./components/MatchSearch";
import StorySection from "./components/StorySection";
import WhatWeDo from "./components/WhatWeDo";
import EliteDivision from "./components/EliteDivision";
import PromiseBento from "./components/PromiseBento";
import CommunitiesSection from "./components/CommunitiesSection";
import WhyChooseUs from "./components/WhyChooseUs";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  const [selectedInterest, setSelectedInterest] = useState(
    "ELITE Private Consultation"
  );

  const handleOpenInquiry = (interestLabel) => {
    if (interestLabel) {
      setSelectedInterest(interestLabel);
    }
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-royal-900">
      <Navbar onOpenInquiry={handleOpenInquiry} />
      <main>
        <Hero onOpenInquiry={handleOpenInquiry} />
        <MatchSearch onSearch={handleOpenInquiry} />
        <StorySection />
        <WhatWeDo />
        <EliteDivision onOpenInquiry={handleOpenInquiry} />
        <PromiseBento />
        <CommunitiesSection onOpenInquiry={handleOpenInquiry} />
        <WhyChooseUs />
        <ContactSection
          key={selectedInterest}
          defaultInterest={selectedInterest}
        />
      </main>
      <Footer />
    </div>
  );
}
