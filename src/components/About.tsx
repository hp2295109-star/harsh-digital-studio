import React from "react";
import { motion } from "motion/react";
import { Users, Award, ShieldAlert, Sparkles, Building2, Dumbbell, Heart, GraduationCap, UtensilsCrossed, Landmark } from "lucide-react";

export default function About() {
  const stats = [
    { value: "12,540+", label: "Leads Generated", desc: "For local tier-2 & tier-3 businesses" },
    { value: "+240%", label: "Average Growth Rate", desc: "Organic maps visibility increase" },
    { value: "85+", label: "Active Regional Clients", desc: "Hospitals, gyms, schools, physiotherapists" },
    { value: "99.9%", label: "AI System Uptime", desc: "Automated booking & chat response hubs" },
  ];

  const niches = [
    { icon: <Heart className="text-red-400" size={18} />, name: "Hospitals & Clinics" },
    { icon: <Dumbbell className="text-emerald-400" size={18} />, name: "Gyms & Wellness" },
    { icon: <UtensilsCrossed className="text-amber-400" size={18} />, name: "Restaurants" },
    { icon: <Building2 className="text-blue-400" size={18} />, name: "Real Estate" },
    { icon: <GraduationCap className="text-indigo-400" size={18} />, name: "Schools & Academies" },
    { icon: <Landmark className="text-purple-400" size={18} />, name: "Startups & Local SMBs" },
  ];

  return (
    <section id="about" className="relative py-24 bg-[#FAFBFD] dark:bg-[#0B1220] text-slate-800 dark:text-white overflow-hidden border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      {/* Decorative Blur elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-indigo-600/5 dark:bg-indigo-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Statistics Block */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/5 rounded-2xl p-6 hover:border-blue-500/30 shadow-sm dark:shadow-none transition-all duration-300"
            >
              <div className="text-3xl sm:text-4xl font-display font-extrabold text-blue-600 dark:text-[#4F8CFF] mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-slate-850 dark:text-white mb-2">{stat.label}</div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{stat.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Core Description + Nico / Brand Identity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 text-xs font-semibold text-blue-600 dark:text-[#4F8CFF] uppercase tracking-wider">
              <Users size={14} />
              About Harsh Digital Studio
            </div>

            <h2 className="text-3xl sm:text-4xl font-display font-bold leading-tight text-slate-900 dark:text-white">
              We Engineer Digital Success, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-300">
                Not Just Elegant Websites.
              </span>
            </h2>

            <p className="text-slate-600 dark:text-slate-300 font-light leading-relaxed">
              At Harsh Digital Studio (HDS), we merge high-end visual design with deep AI automations and robust marketing mechanics. We reject cookie-cutter approaches. Instead, we architect tailored digital blueprints for local businesses, clinics, gyms, and startups to convert attention into actual commercial growth.
            </p>

            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Our mission is clear: to bridge the gap between regional brands and world-class digital standards, optimizing everything from direct Google local map discovery to lightning-fast, high-converting customer experiences.
            </p>

            <div className="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-white/5">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center font-bold text-white font-display">
                H
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">Harsh Patel</div>
                <div className="text-xs text-blue-600 dark:text-[#4F8CFF] font-semibold">Founder & Lead Creative Director</div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Niches We Serve */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-100/50 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-white/10 p-6 shadow-sm dark:shadow-xl backdrop-blur-md">
              <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Sparkles size={18} className="text-blue-600 dark:text-[#4F8CFF]" />
                Who We Grow For
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {niches.map((n, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-white dark:bg-white/5 p-3 rounded-xl border border-slate-200 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/10 shadow-sm transition-all duration-300 group"
                  >
                    <div className="p-2 rounded-lg bg-slate-50 dark:bg-white/5 group-hover:scale-110 transition-transform duration-300">
                      {n.icon}
                    </div>
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">{n.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick trust snippet */}
            <div className="bg-blue-50/50 dark:bg-gradient-to-r dark:from-blue-600/10 dark:to-indigo-600/10 border border-blue-500/10 dark:border-blue-500/20 p-4 rounded-xl text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              👉 <strong className="text-slate-900 dark:text-white">Did you know?</strong> 78% of consumers search local businesses on maps before walking through their doors. Our GBP boost framework ensures you show up #1.
            </div>
          </div>
        </div>

        {/* Industry Infinite Logo Marquee */}
        <div className="mt-20 pt-10 border-t border-slate-200 dark:border-white/5 relative">
          <div className="text-center text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">
            Trusted Frameworks built for regional growth sectors
          </div>
          
          <div className="w-full overflow-hidden relative py-4">
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#FAFBFD] dark:from-[#0B1220] to-transparent z-10 animate-colors" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#FAFBFD] dark:from-[#0B1220] to-transparent z-10 animate-colors" />
            
            <div className="flex w-[200%] gap-12 animate-infinite-scroll">
              {[1, 2].map((loopIdx) => (
                <div key={loopIdx} className="flex justify-around items-center min-w-full gap-8">
                  <span className="text-sm sm:text-base font-display font-semibold tracking-wider text-slate-400 dark:text-slate-600">PRADIP PHYSIOTHERAPY CLINIC</span>
                  <span className="text-sm sm:text-base font-display font-semibold tracking-wider text-slate-400 dark:text-slate-600">METRO ORTHO HOSPITAL</span>
                  <span className="text-sm sm:text-base font-display font-semibold tracking-wider text-slate-400 dark:text-slate-600">ROYAL FLAVOURS CAFE</span>
                  <span className="text-sm sm:text-base font-display font-semibold tracking-wider text-slate-400 dark:text-slate-600">AURA ELITE GYM</span>
                  <span className="text-sm sm:text-base font-display font-semibold tracking-wider text-slate-400 dark:text-slate-600">ST. JOSEPH SCHOOLS</span>
                  <span className="text-sm sm:text-base font-display font-semibold tracking-wider text-slate-400 dark:text-slate-600">DEVI DEVELOPERS</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
