import React, { useState } from "react";
import Header from "../components/layout/Header";
import Hero from "../components/sections/Hero";
import Features from "../components/sections/Features";
import Contact from "../components/sections/Contact";
import Footer from "../components/layout/Footer";

const LandingPage = () => {
  const [activeSection, setActiveSection] = useState("home");

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-slate-50 to-slate-100 text-slate-900">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 md:pt-16">
        <Hero />
        <Features />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;