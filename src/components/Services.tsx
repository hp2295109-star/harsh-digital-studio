import React from "react";
import { motion } from "motion/react";
import { 
  Laptop, Code, LineChart, Search, MapPin, Palette, Video, Megaphone, Cpu, MessageSquareHeart, HeartHandshake, ArrowUpRight 
} from "lucide-react";

interface ServicesProps {
  onScrollTo: (id: string) => void;
}

export default function Services({ onScrollTo }: ServicesProps) {
  const serviceItems = [
    {
      icon: <Laptop className="text-blue-400" size={24} />,
      title: "Website Design",
      desc: "Ultra-premium, elegant interfaces crafted strictly with UX/UI research, optimized layouts, and high-performance React frames.",
      gradient: "from-blue-500/20 to-indigo-500/10",
    },
    {
      icon: <Code className="text-cyan-400" size={24} />,
      title: "Web App Development",
      desc: "Dynamic web apps built for seamless appointment booking, medical profiles, student intake, or service reservations.",
      gradient: "from-cyan-500/20 to-blue-500/10",
    },
    {
      icon: <LineChart className="text-emerald-400" size={24} />,
      title: "Digital Marketing",
      desc: "Result-driven Meta, Google, and local search ads tuned to maximize lead volume while shrinking high ad acquisition costs.",
      gradient: "from-emerald-500/20 to-teal-500/10",
    },
    {
      icon: <Search className="text-amber-400" size={24} />,
      title: "SEO",
      desc: "Advanced search engine optimization tailored to claim top authority on critical regional search keywords.",
      gradient: "from-amber-500/20 to-orange-500/10",
    },
    {
      icon: <MapPin className="text-red-400" size={24} />,
      title: "Google Business Profile Optimization",
      desc: "Dominate Google Local Maps 3-Pack. Automated triggers for organic 5-star customer reviews and visibility.",
      gradient: "from-red-500/20 to-rose-500/10",
    },
    {
      icon: <Palette className="text-pink-400" size={24} />,
      title: "Branding",
      desc: "Distinctive logo design, cohesive color palettes, high-contrast typography, and brand kits engineered to stand out.",
      gradient: "from-pink-500/20 to-rose-500/10",
    },
    {
      icon: <Video className="text-purple-400" size={24} />,
      title: "Video Editing & Ads",
      desc: "High-impact vertical reels and marketing video edits designed to maximize hooks, retentions, and rapid click-throughs.",
      gradient: "from-purple-500/20 to-indigo-500/10",
    },
    {
      icon: <Megaphone className="text-yellow-400" size={24} />,
      title: "Content Strategy",
      desc: "Structured content blueprints detailing daily hooks, visual ideas, script drafts, and multi-channel publication loops.",
      gradient: "from-yellow-500/20 to-amber-500/10",
    },
    {
      icon: <Cpu className="text-cyan-400" size={24} />,
      title: "AI Automation",
      desc: "Automate manual lead management pipelines. Sync new prospects to your phone CRM and Google Sheets instantly.",
      gradient: "from-cyan-500/20 to-purple-500/10",
    },
    {
      icon: <MessageSquareHeart className="text-[#4F8CFF]" size={24} />,
      title: "AI Chatbots",
      desc: "Custom intelligent chatbot receivers responding to Facebook, WhatsApp, and websites 24/7 on autopilot.",
      gradient: "from-[#2563EB]/20 to-[#4F8CFF]/10",
    },
    {
      icon: <HeartHandshake className="text-emerald-400" size={24} />,
      title: "Social Media Management",
      desc: "Full-scale platform maintenance, graphic designs, direct viewer engagements, and growth monitoring on autopilot.",
      gradient: "from-emerald-500/20 to-green-500/10",
    },
  ];

  return (
    <section id="services" className="relative py-24 bg-white dark:bg-[#0B1220] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      {/* Decorative Radial glow background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-[10%] right-[-5%] w-[450px] h-[450px] bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-[110px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 text-xs font-semibold text-blue-600 dark:text-[#4F8CFF] uppercase tracking-wider">
            Our Capabilities
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Comprehensive Growth <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-300">
              Services for Local Domination
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base font-light">
            We deliver the full digital value stack. From stunning interfaces to 24/7 AI-led conversational auto-booking channels.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 25, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              className="group relative bg-slate-50 dark:bg-[#131B2E] border border-slate-200/60 dark:border-white/5 rounded-2xl p-6 hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm dark:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-1.5"
            >
              {/* Subtle visual gradient background flow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

              <div className="space-y-4 relative z-10">
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-slate-100 dark:group-hover:bg-white/10 shadow-sm transition-all duration-300">
                  {item.icon}
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-[#4F8CFF] transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 relative z-10 flex items-center justify-between text-xs text-blue-600 dark:text-[#4F8CFF] font-semibold tracking-wider uppercase">
                <button 
                  onClick={() => onScrollTo("contact")}
                  className="flex items-center gap-1 hover:text-blue-700 dark:hover:text-white transition-colors cursor-pointer group/btn"
                >
                  Configure Service
                  <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
                <span className="text-[10px] text-slate-450 dark:text-slate-600 font-mono">HDS.V2</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why Choose HDS Highlight banner */}
        <div className="mt-16 bg-blue-50/50 dark:bg-gradient-to-r dark:from-blue-900/40 dark:to-indigo-900/40 border border-blue-500/10 dark:border-blue-500/20 p-8 rounded-3xl relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#2563EB]/5 dark:bg-[#2563EB]/10 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3 text-left">
              <span className="text-xs font-semibold text-blue-600 dark:text-[#4F8CFF] uppercase tracking-wider">Unbeatable Value</span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                Not sure which service is right for your physical storefront or startup?
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-light">
                Get a completely free website speed, local SEO, and AI automation potential audit generated in real-time by our proprietary tools.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <button
                onClick={() => onScrollTo("audit")}
                className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-blue-500/20 transition-all cursor-pointer whitespace-nowrap"
              >
                Run Free Website Audit
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
