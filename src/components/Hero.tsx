import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, TrendingUp, Cpu, Monitor, ShieldCheck } from "lucide-react";

interface HeroProps {
  onScrollTo: (id: string) => void;
}

export default function Hero({ onScrollTo }: HeroProps) {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden py-16 sm:py-24 bg-white dark:bg-[#0B1220] transition-colors duration-300">
      {/* Visual background layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Glow Spheres */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#2563EB]/10 dark:bg-[#2563EB]/25 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDuration: "12s" }} />
        <div className="absolute bottom-[-10%] left-[-10%] w-[450px] h-[450px] bg-[#4F8CFF]/8 dark:bg-[#4F8CFF]/15 rounded-full blur-[110px] animate-pulse-glow" style={{ animationDuration: "16s" }} />
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div
              initial={{ y: -15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 dark:border-[#2563EB]/30 bg-blue-500/5 dark:bg-[#2563EB]/10 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-[#4F8CFF]"
            >
              <Sparkles size={14} className="animate-spin text-blue-500 dark:text-cyan-300" style={{ animationDuration: "4s" }} />
              <span>Next-Gen Agency Platform</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
                className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight"
              >
                Grow Faster with <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 dark:from-blue-400 dark:via-blue-500 dark:to-indigo-400 animate-pulse">
                  AI-Powered
                </span>{" "}
                Digital Marketing
              </motion.h1>

              <motion.p
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed font-light"
              >
                Helping local businesses and startups build premium brands, ultra-fast websites, AI automated booking systems, and measurable revenue growth.
              </motion.p>
            </div>

            {/* Quick value props */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium"
            >
              <div className="flex items-center gap-2">
                <TrendingUp size={16} className="text-blue-600 dark:text-[#4F8CFF]" />
                <span>3x Inbound Lead Conversion</span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu size={16} className="text-blue-500 dark:text-cyan-400" />
                <span>24/7 AI Reception Automations</span>
              </div>
            </motion.div>

            {/* Action CTAs */}
            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={() => onScrollTo("contact")}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 group cursor-pointer"
              >
                Book Free Consultation
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              
              <button
                onClick={() => onScrollTo("portfolio")}
                className="px-8 py-4 rounded-xl border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25 bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 text-slate-800 dark:text-white font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                View Selected Portfolio
              </button>
            </motion.div>
          </div>

          {/* Right Column: Premium Realistic Device Mockup Hub */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, rotateY: 5 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
              className="relative mx-auto max-w-[440px] lg:max-w-none"
            >
              {/* Outer Decorative Rings */}
              <div className="absolute top-[-25px] right-[-25px] w-72 h-72 border-2 border-blue-500/5 dark:border-blue-500/10 rounded-full animate-float-slow pointer-events-none" />
              <div className="absolute bottom-[-30px] left-[-30px] w-96 h-96 border border-slate-200 dark:border-white/5 rounded-full animate-float-medium pointer-events-none" />

              {/* Floating Badge */}
              <div className="absolute -top-6 -left-6 bg-white dark:bg-slate-900/95 border border-slate-200 dark:border-white/10 rounded-xl p-3.5 shadow-xl dark:shadow-2xl z-25 flex items-center gap-3 animate-float-slow backdrop-blur-md">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">Conversion</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">+18.4% Average</div>
                </div>
              </div>

              {/* Responsive Dashboard Mockup Frame */}
              <div className="relative bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-white/10 p-4 shadow-xl dark:shadow-2xl backdrop-blur-md transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500 group">
                {/* Header Dots */}
                <div className="flex items-center gap-1.5 mb-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
                  <div className="ml-4 text-[10px] text-slate-400 dark:text-slate-500 font-mono tracking-tighter">hds-analytics-dashboard.v2</div>
                </div>

                {/* Dashboard UI Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-[#0B1220]/80 p-4 rounded-xl border border-slate-150 dark:border-white/5 shadow-sm">
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold mb-1 tracking-wider">ROAS Ratio</div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">4.8x</div>
                    <div className="h-1 bg-blue-500/20 mt-3 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 w-[84%]" />
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#0B1220]/80 p-4 rounded-xl border border-slate-150 dark:border-white/5 shadow-sm">
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold mb-1 tracking-wider">GBP Visibility</div>
                    <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">+312%</div>
                    <div className="flex gap-1.5 mt-3 items-end h-6">
                      <div className="flex-1 h-[40%] bg-emerald-500/20 rounded-sm" />
                      <div className="flex-1 h-[60%] bg-emerald-500/40 rounded-sm" />
                      <div className="flex-1 h-[50%] bg-emerald-500/60 rounded-sm" />
                      <div className="flex-1 h-[95%] bg-emerald-500 rounded-sm" />
                    </div>
                  </div>

                  {/* Wide Section: Lead Activity Flow */}
                  <div className="col-span-2 bg-white dark:bg-[#0B1220]/80 p-4 rounded-xl border border-slate-150 dark:border-white/5 shadow-sm space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">Live Conversions</div>
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between items-center text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-white/5 p-2 rounded-lg">
                        <span className="font-semibold text-slate-950 dark:text-white">Pradip Aarogya Physio</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-mono font-medium">+15 Leads</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-white/5 p-2 rounded-lg">
                        <span className="font-semibold text-slate-950 dark:text-white">Metro Dental Care</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-mono font-medium">+8 Appointments</span>
                      </div>
                    </div>
                  </div>

                  {/* Tech stack status */}
                  <div className="col-span-2 bg-white dark:bg-[#0B1220]/80 p-3 rounded-xl border border-slate-150 dark:border-white/5 shadow-sm flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      <Cpu size={14} className="text-blue-500 dark:text-cyan-400 animate-pulse" />
                      <span>AI Automations Node Enabled</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      ACTIVE
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
