import { useEffect } from "react";
import Navbar from "../Components/careerflow/Navbar";
import Hero from "../Components/careerflow/Hero";
import PartnersSection from "../Components/careerflow/PartnersSection";
import JobSection from "../Components/careerflow/JobSection";
import FreelanceSection from "../Components/careerflow/FreelanceSection";
import ProcessSection from "../Components/careerflow/ProcessSection";
import FeaturesSection from "../Components/careerflow/FeaturesSection";
import Footer from "../Components/careerflow/Footer";
import "../Components/lightningPage/lightning-landing.css";

export default function LightningPage() {
  useEffect(() => {
    document.documentElement.classList.add("scroll-smooth");
    return () => {
      document.documentElement.classList.remove("scroll-smooth");
    };
  }, []);

  return (
    <div
      id="lightning-landing"
      className="bg-white text-gray-900 antialiased min-h-screen font-inter selection:bg-brand/20 selection:text-gray-900"
    >
      <Navbar />
      <main>
        <Hero />
        <PartnersSection />
        <JobSection />
        <FreelanceSection />
        <ProcessSection />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}
