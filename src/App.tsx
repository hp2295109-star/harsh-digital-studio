import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Results from "./components/Results";
import Pricing from "./components/Pricing";
import AuditForm from "./components/AuditForm";
import AIReadiness from "./components/AIReadiness";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Blog from "./components/Blog";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import { MessageCircle, ArrowUp } from "lucide-react";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true); // default to dark/sophisticated theme as requested!
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Synchronize HTML dark class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Handle scroll listeners for Back To Top triggers
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent("Hello Harsh Digital Studio! I am interested in building a premium website and launching my local digital growth plan.");
    window.open(`https://wa.me/917067363208?text=${text}`, "_blank");
  };

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#FAFBFD] dark:bg-[#0B1220] text-slate-800 dark:text-white selection:bg-blue-600 selection:text-white transition-colors duration-300">
      
      {/* Sticky Header Navigation bar */}
      <Header darkMode={darkMode} setDarkMode={setDarkMode} onNavigate={handleNavigate} />

      {/* Main Sections Body */}
      <main>
        {/* Hero Area */}
        <Hero onScrollTo={handleNavigate} />

        {/* About section & Stats counters */}
        <About />

        {/* Services & Capabilities Grid */}
        <Services onScrollTo={handleNavigate} />

        {/* Portfolio Case Studies Grid & Modals */}
        <Portfolio />

        {/* Results Counters & Technology stack metrics */}
        <Results />

        {/* Interactive Lead Magnet: Free Website Audit Tool */}
        <AuditForm />

        {/* Interactive Tool: AI Readiness Assessment Questionnaire */}
        <AIReadiness />

        {/* Direct Clear Honest Pricing Cards */}
        <Pricing onScrollTo={handleNavigate} />

        {/* Blog & Informational guides resource hub */}
        <Blog />

        {/* Frequently Asked Questions accordion */}
        <FAQ />

        {/* Contact info, forms, coordinates, social triggers */}
        <Contact />
      </main>

      {/* Premium Footer */}
      <Footer onScrollTo={handleNavigate} />

      {/* Floating Action Elements */}
      
      {/* Persistent Floating WhatsApp Icon */}
      <button
        onClick={handleWhatsAppChat}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-xl shadow-emerald-500/20 active:scale-95 hover:scale-115 transition-all duration-300 flex items-center justify-center cursor-pointer group"
        aria-label="Direct WhatsApp chat Support"
      >
        <MessageCircle size={24} className="group-hover:rotate-6 transition-transform" />
        {/* Mini indicator label */}
        <span className="absolute right-14 bg-emerald-950 border border-emerald-500/30 text-white font-semibold text-[10px] tracking-wide px-2.5 py-1 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase">
          Chat With Us
        </span>
      </button>

      {/* Elegant Back to Top arrow */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-22 right-6 z-40 p-3.5 rounded-xl bg-slate-900 hover:bg-blue-600 border border-white/10 text-slate-300 hover:text-white shadow-lg active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer"
          aria-label="Scroll back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}

    </div>
  );
}
