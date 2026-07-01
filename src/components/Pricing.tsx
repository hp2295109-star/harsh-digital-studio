import React from "react";
import { motion } from "motion/react";
import { CheckCircle2, Star, Sparkles, HelpCircle } from "lucide-react";

interface PricingProps {
  onScrollTo: (id: string) => void;
}

export default function Pricing({ onScrollTo }: PricingProps) {
  const plans = [
    {
      name: "Starter Blueprint",
      price: "₹4,999",
      desc: "Perfect for local physical stores, physiotherapy centers, or individual portfolios wanting basic authority setup.",
      features: [
        "1-Page Premium Landing Hub",
        "Fully Responsive Web Layout",
        "Custom Google Maps Setup",
        "Direct WhatsApp Quick-Link Integration",
        "Standard Speed Index Optimization",
        "SSL Certificate & Hosting Ready"
      ],
      cta: "Launch Starter Setup",
      popular: false,
    },
    {
      name: "Business Engine",
      price: "₹12,999",
      desc: "Our most popular setup. Built to dominate local regional competition and generate patient/client bookings 24/7.",
      features: [
        "Up to 5 Pages Custom Design",
        "Local SEO Map Dominance Blueprint",
        "Automatic Review-Loop SMS/WhatsApp triggers",
        "Fully Interactive Scheduling Funnel",
        "Instant Lead Email & SMS Notifications",
        "High-Impact Graphics & Visuals Kit",
        "Lighthouse Score Guaranteed 95+"
      ],
      cta: "Activate Business Engine",
      popular: true,
    },
    {
      name: "Premium AI Hub",
      price: "₹29,999",
      desc: "Advanced tier for hospitals, schools, gym chains, or startups needing full scale automation and AI receivers.",
      features: [
        "Full Multipage High-Security Web Hub",
        "24/7 Custom AI Web & WhatsApp Receptionist",
        "Auto Lead Syncing (Google Sheets + Phone CRM)",
        "3 Cinematic Marketing Video reels edited",
        "Custom Automated Booking Pipelines",
        "6 Months HDS Core Maintenance & Support",
        "Ongoing Ad Campaign Strategies"
      ],
      cta: "Deploy AI Infrastructure",
      popular: false,
    }
  ];

  return (
    <section id="pricing" className="relative py-24 bg-white dark:bg-[#0B1220] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      {/* Glow backgrounds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[25%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] dark:block hidden" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 text-xs font-semibold text-blue-600 dark:text-[#4F8CFF] uppercase tracking-wider">
            Clear Honest Pricing
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Tailored Blueprint Plans <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-300">
              With Zero Hidden Fees
            </span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm font-light">
            No long-term locks. Standard pricing designed specifically to scale with the requirements of small-to-large business models.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                p.popular
                  ? "bg-slate-50 dark:bg-[#131B2E] border-2 border-blue-500 shadow-lg dark:shadow-xl dark:shadow-blue-500/10 scale-100 lg:scale-[1.03] z-10"
                  : "bg-slate-50/60 dark:bg-[#131B2E]/50 border border-slate-200 dark:border-white/5"
              }`}
            >
              {/* Recommended Ribbon */}
              {p.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white font-display text-[10px] uppercase font-extrabold px-4 py-1 rounded-full tracking-wider shadow flex items-center gap-1.5 whitespace-nowrap">
                  <Star size={12} className="fill-white" />
                  Most Recommended
                </div>
              )}

              <div className="space-y-6">
                {/* Plan Header */}
                <div className="space-y-2">
                  <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">{p.name}</h3>
                  <p className="text-slate-650 dark:text-slate-400 text-xs font-light leading-relaxed min-h-[48px]">{p.desc}</p>
                </div>

                {/* Plan Price */}
                <div className="pt-2">
                  <div className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">{p.price}</div>
                  <div className="text-[10px] text-blue-650 dark:text-[#4F8CFF] font-semibold tracking-wide uppercase mt-1">Starting cost / setup</div>
                </div>

                {/* Features list */}
                <div className="pt-6 border-t border-slate-200 dark:border-white/5 space-y-3.5">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Included Features</div>
                  <ul className="space-y-2.5">
                    {p.features.map((f, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-light">
                        <CheckCircle2 className="text-blue-500 shrink-0 mt-0.5" size={16} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action CTA */}
              <div className="pt-8">
                <button
                  onClick={() => onScrollTo("contact")}
                  className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm tracking-wide text-center cursor-pointer transition-all ${
                    p.popular
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500"
                      : "bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {p.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
