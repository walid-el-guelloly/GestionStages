import React, { useState, useEffect } from "react";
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

  // Logique de détection de section active lors du défilement
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "features", "contact"];
      const scrollPosition = window.scrollY + 100; // Offset pour une meilleure détection

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Vérification initiale

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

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