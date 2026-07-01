import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, CheckCircle2, ShieldAlert, Sparkles, X, Filter } from "lucide-react";
import { Project } from "../types";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ["All", "Websites", "Branding & SEO", "AI Automation"];

  const projects: Project[] = [
    {
      id: "pradip",
      title: "Pradip Aarogya Physio Clinic",
      category: "Websites",
      client: "Dr. Pradip Patel (MPT, Physio)",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
      metrics: [
        { label: "Patient Bookings", value: "+340% overall Increase" },
        { label: "Google Local Search rank", value: "#1 in physiotherapists" },
        { label: "Initial load-time", value: "0.8 seconds total" }
      ],
      challenge: "The clinic relied entirely on passing offline referrals. Their static business directory card was empty, invisible on local maps searches, and lacked direct digital scheduling channels.",
      solution: "We engineered a gorgeous high-contrast React SPA for Pradip Physio, integrated Google Schema Local Markups, and optimized their Maps profile with automatic review loops. We linked a fast booking flow directly to Dr. Patel's WhatsApp and phone CRM.",
      result: "Over 45 organic, high-value new patient leads per month, transforming physical storefront discovery and establishing undisputed regional sector dominance."
    },
    {
      id: "lifeline",
      title: "Lifeline Regional Hospital Hub",
      category: "Websites",
      client: "Lifeline Multispeciality Healthcare",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
      metrics: [
        { label: "Call Center Load", value: "40% reduction via self-portal" },
        { label: "Digital Registrations", value: "2,400+ monthly patients" },
        { label: "Lighthouse Performance", value: "98 Score" }
      ],
      challenge: "The hospital's legacy portal was slow, cluttered, and impossible to navigate on mobile devices, forcing thousands of patients to queue or clog call centers for simple appointments.",
      solution: "Developed an elegant, high-density Web App with responsive patient booking funnels, automatic doctor availability schedules, and localized Hindi/English support guides.",
      result: "Empowered over 10,000 regional families to manage admissions, access digital medical records, and reserve physical beds from their phones on autopilot."
    },
    {
      id: "aura",
      title: "Aura Elite Fitness Gym",
      category: "Branding & SEO",
      client: "Aura Gym & Fitness",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
      metrics: [
        { label: "Active Memberships", value: "+180 new gym signs in 90 days" },
        { label: "Google Business reach", value: "Top 3 Local Pack ranking" },
        { label: "Lead acquisition cost", value: "Reduced by 60%" }
      ],
      challenge: "Struggling with aggressive local competitors, Aura Gym was losing community mindshare and lacked unified pricing details, logo consistency, or maps optimization.",
      solution: "Engineered a stunning dark-themed athletic website and branded video shorts that highlighted premium gym machinery. Completed a targeted Local SEO boost that skyrocketed maps discovery.",
      result: "Aura Gym is now ranked #1 on local gym search tags, consistently operating near maximum studio capacity on automated client intakes."
    },
    {
      id: "royal",
      title: "Royal Flavours Restaurant",
      category: "AI Automation",
      client: "Royal Flavours Fine Dining",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
      metrics: [
        { label: "Off-Hours Lead intake", value: "100% automated replies" },
        { label: "Table Reservations", value: "+120 tables booked/mo" },
        { label: "Staff admin hours", value: "Saved 18 hours per week" }
      ],
      challenge: "No reservation system on their webpage meant missing late-night table booking requests, while staff spent hours manually taking order reservations via phone.",
      solution: "Integrated a custom HDS AI conversational WhatsApp Receptionist. Customers can text, check menu availability, reserve tables, and receive automated follow-ups instantly.",
      result: "Secured over ₹80,000 in monthly high-margin reservation sales with zero staff intervention needed."
    },
    {
      id: "devi",
      title: "Devi Builders & Developers",
      category: "AI Automation",
      client: "Devi Real Estate Group",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
      metrics: [
        { label: "Qualified Leads", value: "+145 leads per month" },
        { label: "Lead response speed", value: "Under 2 minutes avg." },
        { label: "ROI on Ad spend", value: "5.4x verified return" }
      ],
      challenge: "High ad spend on social media generated low-quality leads, which then went cold because salespeople took over 24 hours to respond manually.",
      solution: "Deployed a clean, single-screen real estate presentation deck page, connected meta lead hooks directly to an instant WhatsApp responder, and integrated automated follow-ups.",
      result: "Accelerated lead response speed into minutes, enabling sales agents to close property deals with highly qualified buyers while they are hot."
    }
  ];

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-24 bg-[#FAFBFD] dark:bg-[#0B1220] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="text-left max-w-xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 text-xs font-semibold text-blue-600 dark:text-[#4F8CFF] uppercase tracking-wider">
              <Sparkles size={14} />
              Featured Case Studies
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight leading-none">
              Proof in Numbers
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-light">
              We focus on absolute outcomes. Explore how our custom digital framework boosts regional brands.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#2563EB] text-white shadow-md shadow-blue-500/20"
                    : "bg-slate-200/50 text-slate-700 dark:bg-white/5 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-inspired Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(p)}
                className="group relative bg-white dark:bg-[#131B2E] border border-slate-200/60 dark:border-white/5 rounded-2xl overflow-hidden cursor-pointer hover:border-blue-500/30 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-[380px]"
              >
                {/* Project Image Panel */}
                <div className="h-52 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#131B2E] via-transparent to-transparent z-10" />
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 right-4 bg-[#2563EB]/90 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-full z-15 backdrop-blur-sm shadow">
                    {p.category}
                  </span>
                </div>

                {/* Content Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-[#4F8CFF] transition-colors">
                      {p.title}
                    </h3>
                    <div className="text-xs text-blue-600 dark:text-[#4F8CFF] font-semibold">{p.client}</div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-white/5 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
                      <span>✓ {p.metrics[0].value}</span>
                    </div>
                    <span className="flex items-center gap-1 text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                      Case Study <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Detailed Case Study Modal Overlay */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="relative bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-white/10 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl text-slate-900 dark:text-white max-h-[90vh] overflow-y-auto"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-slate-100/90 dark:bg-slate-900/90 border border-slate-250 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-[#2563EB] transition-colors"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>

                {/* Cover Image */}
                <div className="h-60 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#131B2E] via-black/40 to-transparent z-10" />
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-6 left-6 z-20 space-y-1">
                    <span className="bg-[#2563EB] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 dark:text-white mt-1">
                      {selectedProject.title}
                    </h2>
                  </div>
                </div>

                {/* Case Study Content */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Performance metrics dashboard box */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 p-4 rounded-2xl">
                    {selectedProject.metrics.map((m, idx) => (
                      <div key={idx} className="space-y-1 text-center sm:text-left">
                        <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">{m.label}</div>
                        <div className="text-base font-extrabold text-blue-600 dark:text-[#4F8CFF]">{m.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Challenge vs Solution */}
                  <div className="space-y-4 text-xs sm:text-sm">
                    <div className="space-y-2">
                      <h4 className="text-sm font-display font-bold text-red-500 dark:text-red-400 uppercase tracking-wider">The Challenge</h4>
                      <p className="text-slate-650 dark:text-slate-300 font-light leading-relaxed">{selectedProject.challenge}</p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-display font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">The HDS Blueprint Solution</h4>
                      <p className="text-slate-650 dark:text-slate-300 font-light leading-relaxed">{selectedProject.solution}</p>
                    </div>

                    <div className="space-y-2 pt-4 border-t border-slate-200 dark:border-white/5">
                      <h4 className="text-sm font-display font-bold text-blue-600 dark:text-[#4F8CFF] uppercase tracking-wider">Measurable Growth Result</h4>
                      <div className="flex items-start gap-2.5 text-slate-800 dark:text-slate-200">
                        <CheckCircle2 className="text-emerald-500 dark:text-emerald-400 mt-0.5 shrink-0" size={16} />
                        <p className="font-medium leading-relaxed">{selectedProject.result}</p>
                      </div>
                    </div>
                  </div>

                  {/* Quick CTAs */}
                  <div className="pt-6 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => {
                        setSelectedProject(null);
                        const contactSec = document.getElementById("contact");
                        if (contactSec) contactSec.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="flex-1 py-3 px-4 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white font-bold text-center text-xs sm:text-sm shadow cursor-pointer transition-all"
                    >
                      Configure Similar Funnel
                    </button>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="py-3 px-4 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 text-slate-500 dark:text-slate-300 font-bold text-center text-xs sm:text-sm cursor-pointer transition-all"
                    >
                      Return to Grid
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
