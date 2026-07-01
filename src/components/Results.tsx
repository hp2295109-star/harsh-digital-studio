import React from "react";
import { motion } from "motion/react";
import { TrendingUp, ArrowUpRight, Zap, Target, Search, BarChart3, Star } from "lucide-react";

export default function Results() {
  const growthMetrics = [
    {
      title: "Google Local Visibility",
      growth: "+312%",
      before: "Invisible to 85% of regional search queries",
      after: "Top 3 Local Map Pack results on crucial services",
      icon: <Search className="text-blue-400" size={18} />
    },
    {
      title: "Inbound Lead Volume",
      growth: "+240%",
      before: "10-15 inconsistent walk-ins / manual inquiries",
      after: "45-60 pre-qualified patient & client bookings",
      icon: <TrendingUp className="text-emerald-400" size={18} />
    },
    {
      title: "Core Web Vitals Speed",
      growth: "0.8s",
      before: "4.2s slow, uncompressed legacy web template",
      after: "Instant hydration on modern React & Vite",
      icon: <Zap className="text-amber-400" size={18} />
    },
    {
      title: "Direct Conversion Rate",
      growth: "18.4%",
      before: "Below 2% conversions on static inquiry pages",
      after: "High-converting WhatsApp and AI-booking funnels",
      icon: <Target className="text-pink-400" size={18} />
    }
  ];

  const technologies = [
    { name: "React 19", category: "Framework", desc: "Ultra-fast state hydration" },
    { name: "Vite 6", category: "Bundler", desc: "Premium lightweight packaging" },
    { name: "Tailwind CSS v4", category: "Styling", desc: "Modern custom layouts" },
    { name: "Gemini 3.5 AI", category: "Intelligence", desc: "Automated business audits" },
    { name: "TypeScript", category: "Core", desc: "Zero runtime faults" },
    { name: "Node.js / Express", category: "Backend", desc: "High-concurrency servers" }
  ];

  return (
    <section id="results" className="relative py-24 bg-white dark:bg-[#0B1220] text-slate-800 dark:text-white border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 text-left space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 text-xs font-semibold text-blue-600 dark:text-[#4F8CFF] uppercase tracking-wider">
              <BarChart3 size={14} />
              Performance Statistics
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold leading-tight text-slate-900 dark:text-white">
              Average Client Growth <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-300">
                Driven by HDS Core Engines
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 text-left lg:text-right">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-light max-w-sm ml-auto">
              We monitor direct revenue metrics. No fluffy counts or meaningless click parameters. Real commercial leads.
            </p>
          </div>
        </div>

        {/* Growth Statistics List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          {growthMetrics.map((g, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="bg-slate-50 dark:bg-[#131B2E] border border-slate-200/60 dark:border-white/5 p-6 rounded-2xl flex flex-col justify-between hover:border-blue-500/25 transition-all duration-300 shadow-sm dark:shadow-none"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5">
                    {g.icon}
                  </div>
                  <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-white">{g.title}</h3>
                </div>
                <span className="text-2xl sm:text-3xl font-display font-extrabold text-blue-600 dark:text-[#4F8CFF]">{g.growth}</span>
              </div>

              {/* Before and After Visual Comparer */}
              <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-200 dark:border-white/5 text-xs">
                <div className="space-y-1.5">
                  <div className="text-slate-500 uppercase tracking-wider font-bold">Standard Setup</div>
                  <p className="text-slate-600 dark:text-slate-400 font-light leading-relaxed">{g.before}</p>
                </div>
                <div className="space-y-1.5 border-l border-slate-200 dark:border-white/5 pl-4">
                  <div className="text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-bold flex items-center gap-1">
                    HDS Optimized <Star size={10} className="fill-emerald-600 dark:fill-emerald-400" />
                  </div>
                  <p className="text-slate-800 dark:text-slate-200 font-semibold leading-relaxed">{g.after}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Core Technology Stack */}
        <div className="pt-16 border-t border-slate-200 dark:border-white/5 text-center">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-10">
            Engineered for Maximum Speed, Zero Lag & Flawless Core Web Vitals
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {technologies.map((t, idx) => (
              <div
                key={idx}
                className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 p-4 rounded-xl text-center space-y-1 hover:border-blue-500/20 transition-all duration-300"
              >
                <div className="text-xs text-blue-600 dark:text-[#4F8CFF] font-semibold tracking-wider uppercase">{t.category}</div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white font-display">{t.name}</div>
                <div className="text-[10px] text-slate-550 dark:text-slate-500 leading-none pt-1">{t.desc}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
