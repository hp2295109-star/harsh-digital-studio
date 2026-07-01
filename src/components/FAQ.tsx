import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ChevronDown, Plus, Minus } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What makes Harsh Digital Studio different from standard freelance web developers?",
      a: "Standard freelancers build off standard static templates which load slowly, lack Local SEO markup, and contain zero conversion mechanics. At HDS, we customize premium React engines from scratch, guarantee a 95+ Lighthouse speed performance score, and design automated CRM syncing or AI receptionist loops that translate web visits directly into paying customers."
    },
    {
      q: "How does the Google Maps Pack Booster system work?",
      a: "78% of local mobile searches result in offline store visits. We optimize your Google Business Profile (GBP) category tags, inject geocentric local keywords, and deploy automated triggers that prompt your satisfied customers to submit five-star reviews on auto-pilot. This pushes your profile into the coveted Google Top 3 map pack rankings."
    },
    {
      q: "Can you build specialized portals for Clinics, Gyms, and Schools?",
      a: "Absolutely! We specialize in regional business verticals. Whether it is patient scheduling with clinical WhatsApp notification logs (like Pradip Physio), member intake grids for athletic studios, or structured course registration tools for schools, we design the database pipelines and screens to handle it flawlessly."
    },
    {
      q: "What are AI chatbots and does my business need one?",
      a: "HDS AI chatbots are intelligent virtual receptionists trained on your specific business rules, services, prices, and FAQ listings. Deployed on your website or WhatsApp, they qualify inbound leads, answer customer questions, and lock in bookings 24/7—even at 3 AM while your physical store is locked up."
    },
    {
      q: "How long does it take to deploy a premium website?",
      a: "Our standard Starter setups are launched within 5-7 business days. Fully customized Business and Premium AI hubs with interactive scheduling and database integrations are deployed and live in 12-18 business days."
    },
    {
      q: "How does the free website audit and consultation work?",
      a: "Our proprietary evaluation tools scan your live website (if any) or local digital footprint. We then compile an objective report tracking your visibility scores, slow image payloads, and conversion gaps. During our free 15-minute consultation, we detail an exact step-by-step roadmap tailored specifically to double your leads."
    }
  ];

  return (
    <section id="faq" className="relative py-24 bg-white dark:bg-[#0B1220] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 text-xs font-semibold text-blue-600 dark:text-[#4F8CFF] uppercase tracking-wider">
            <HelpCircle size={14} />
            Common Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm font-light">
            Everything you need to know about our modern development frameworks, Local SEO strategies, and custom AI systems.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-slate-50 dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/5 rounded-2xl overflow-hidden transition-all duration-300 hover:border-blue-500/20 dark:hover:border-blue-500/20 shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center p-5 text-left text-slate-900 dark:text-white text-sm sm:text-base font-semibold focus:outline-none select-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <div className="p-1.5 rounded-lg bg-white/40 border border-slate-200 dark:bg-white/5 dark:border-white/5 text-blue-600 dark:text-[#4F8CFF] shrink-0 ml-4">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-650 dark:text-slate-400 leading-relaxed font-light border-t border-slate-200 dark:border-white/5 bg-slate-100/30 dark:bg-slate-900/20">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
