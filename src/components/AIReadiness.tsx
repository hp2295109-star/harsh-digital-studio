import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, ArrowRight, CheckCircle2, AlertCircle, HelpCircle, Loader2, Sparkles, ChevronRight } from "lucide-react";
import { AIReadinessResult } from "../types";

export default function AIReadiness() {
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [currentStep, setCurrentStep] = useState(0); // 0 = Intro, 1 = Q1, 2 = Q2, 3 = Q3, 4 = Q4, 5 = Submitting/Result

  // Quiz values
  const [q1, setQ1] = useState<string>("");
  const [q2, setQ2] = useState<string>("");
  const [q3, setQ3] = useState<string>("");
  const [q4, setQ4] = useState<string>("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIReadinessResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const questions = [
    {
      id: "q1",
      question: "1. How do you respond to leads arriving outside standard business hours?",
      options: [
        { label: "Fully automated AI / instant auto-reply responder", value: "automated" },
        { label: "Manually response the following business day", value: "manual" },
        { label: "No system in place, some leads go completely unanswered", value: "none" }
      ],
      state: q1,
      setter: setQ1
    },
    {
      id: "q2",
      question: "2. How are appointments, reservations, or client consults scheduled?",
      options: [
        { label: "Customers call us directly on phone or walk-in", value: "phone_only" },
        { label: "Through a standard online contact form with manual email back-and-forth", value: "form_manual" },
        { label: "Fully automated live scheduling link that syncs to active calendars", value: "automated_calendar" }
      ],
      state: q2,
      setter: setQ2
    },
    {
      id: "q3",
      question: "3. Where are incoming customer details, phone logs, and history stored?",
      options: [
        { label: "Paper registers, physical notebooks, or diaries", value: "paper" },
        { label: "Inside standard email boxes or unstructured messaging logs", value: "unstructured" },
        { label: "Unified Google Sheet or customized automated CRM system", value: "structured_crm" }
      ],
      state: q3,
      setter: setQ3
    },
    {
      id: "q4",
      question: "4. What is your process for gathering Google or local community reviews?",
      options: [
        { label: "We ask clients verbally if they seem exceptionally satisfied", value: "verbal" },
        { label: "Automatic SMS or WhatsApp triggers sent immediately post-service", value: "auto_sms" },
        { label: "No structured review gathering framework currently active", value: "none" }
      ],
      state: q4,
      setter: setQ4
    }
  ];

  const handleNext = () => {
    if (currentStep === 0 && !businessName) {
      setError("Please input your business name to continue.");
      return;
    }
    setError(null);
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setError(null);
    setCurrentStep((prev) => prev - 1);
  };

  const handleOptionSelect = (optionValue: string, setter: (val: string) => void) => {
    setter(optionValue);
    setTimeout(() => {
      handleNext();
    }, 250); // slight delay for visual feedback
  };

  const calculateAssessment = async () => {
    setLoading(true);
    setError(null);
    try {
      const answers = [
        { question: "24/7 lead intake", answer: q1 },
        { question: "Appointment scheduling", answer: q2 },
        { question: "Data management", answer: q3 },
        { question: "Review collection", answer: q4 }
      ];

      const response = await fetch("/api/ai-readiness", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ businessName, industry, answers })
      });

      if (!response.ok) {
        throw new Error("Unable to parse answers. Please verify details.");
      }
      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred compiling AI score.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-readiness" className="relative py-24 bg-[#FAFBFD] dark:bg-[#0B1220] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Description */}
          <div className="lg:col-span-5 text-left space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 text-xs font-semibold text-blue-600 dark:text-[#4F8CFF] uppercase tracking-wider">
              <Cpu size={14} className="text-blue-500 dark:text-cyan-400" />
              Automations Blueprint
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight leading-none">
              Calculate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-300">
                AI Readiness Score
              </span>
            </h2>
            <p className="text-slate-650 dark:text-slate-300 font-light leading-relaxed">
              Find out if your regional business is ready to integrate AI agents, auto-schedulers, and review loops. Take this 1-minute interactive quiz to receive customized opportunities and recommendations.
            </p>
            <div className="bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-white/5 p-4 rounded-xl text-xs text-slate-600 dark:text-slate-400 leading-relaxed shadow-sm">
              💡 <strong className="text-slate-900 dark:text-white">AI Automation Fact:</strong> Indian businesses employing automated WhatsApp and web receivers secure up to 80% higher appointment bookings during weekend off-hours.
            </div>
          </div>

          {/* Right Column Interactive Applet Card */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 dark:bg-[#131B2E] border border-slate-200 dark:border-white/5 rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-xl min-h-[440px] flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                {/* RESULT STATE */}
                {result ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6 text-left"
                  >
                    <div className="flex justify-between items-center pb-4 border-b border-slate-200 dark:border-white/5">
                      <div>
                        <span className="text-xs font-semibold text-blue-600 dark:text-[#4F8CFF] uppercase tracking-wider">Your Score Dashboard</span>
                        <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white mt-1">{result.tier} Niche</h3>
                      </div>
                      
                      {/* Interactive Score circle */}
                      <div className="w-14 h-14 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-blue-500/30 flex items-center justify-center font-display font-extrabold text-blue-600 dark:text-blue-400 shadow-sm">
                        {result.readinessScore}%
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Summary */}
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed italic">
                        "{result.summary}"
                      </p>

                      {/* Opportunities */}
                      <div className="space-y-2.5">
                        <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Recommended Tools</div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {result.opportunities.map((opp, i) => (
                            <div key={i} className="bg-white dark:bg-[#0B1220] p-3 rounded-xl border border-slate-200 dark:border-white/5 text-xs space-y-1 shadow-sm">
                              <div className="flex justify-between">
                                <span className="font-bold text-blue-600 dark:text-[#4F8CFF]">{opp.tool}</span>
                                <span className="text-[8px] uppercase bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400 px-1 rounded font-bold">{opp.priority}</span>
                              </div>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-light">{opp.benefit}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Next Steps */}
                      <div className="space-y-2">
                        <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Recommended Actions</div>
                        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 font-light">
                          {result.nextSteps.map((step, i) => (
                            <li key={i} className="flex gap-2 items-start">
                              <CheckCircle2 size={14} className="text-blue-500 dark:text-[#4F8CFF] shrink-0 mt-0.5" />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Footer buttons */}
                    <div className="pt-6 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => {
                          const contactSec = document.getElementById("contact");
                          if (contactSec) contactSec.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="flex-1 py-3 px-4 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white font-bold text-center text-xs tracking-wide shadow cursor-pointer transition-all"
                      >
                        Book Free AI Consultation
                      </button>
                      <button
                        onClick={() => {
                          setResult(null);
                          setCurrentStep(0);
                          setBusinessName("");
                          setIndustry("");
                          setQ1("");
                          setQ2("");
                          setQ3("");
                          setQ4("");
                        }}
                        className="py-3 px-4 rounded-xl border border-slate-250 dark:border-white/10 text-slate-550 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 text-xs text-center font-semibold cursor-pointer transition-all"
                      >
                        Retake Assessment
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* STEPS */
                  <div className="flex-1 flex flex-col justify-between">
                    
                    {/* step header indicator */}
                    <div className="flex justify-between items-center text-xs text-slate-500 font-semibold mb-6">
                      <span>Step {currentStep} of 5</span>
                      <div className="w-24 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-[#2563EB]" style={{ width: `${currentStep * 20}%` }} />
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center">
                      <AnimatePresence mode="wait">
                        {currentStep === 0 && (
                          <motion.div
                            key="step0"
                            initial={{ opacity: 0, x: 15 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -15 }}
                            className="space-y-5 text-left"
                          >
                            <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                              <Sparkles size={18} className="text-blue-600 dark:text-[#4F8CFF]" />
                              Configure Your Core Profile
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-light">
                              Enter your organizational details. We utilize these parameters to contextualize recommendations.
                            </p>
                            
                            <div className="space-y-4">
                              <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Business Name</label>
                                <input
                                  type="text"
                                  required
                                  placeholder="e.g. Metro Orthopedic Clinic"
                                  value={businessName}
                                  onChange={(e) => setBusinessName(e.target.value)}
                                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-inner dark:shadow-none"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Industry / Niche</label>
                                <select
                                  value={industry}
                                  onChange={(e) => setIndustry(e.target.value)}
                                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                >
                                  <option value="">Choose Industry...</option>
                                  <option value="Healthcare / Clinic">Healthcare / Clinic</option>
                                  <option value="Gym & Wellness">Gym & Wellness</option>
                                  <option value="Restaurant & Hospitality">Restaurant / Cafe</option>
                                  <option value="Real Estate">Real Estate</option>
                                  <option value="Education">Education</option>
                                  <option value="Retail SMB">Retail / local shop</option>
                                </select>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {questions.map((q, idx) => {
                          const stepIdx = idx + 1;
                          if (currentStep === stepIdx) {
                            return (
                              <motion.div
                                key={`step${stepIdx}`}
                                initial={{ opacity: 0, x: 15 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -15 }}
                                className="space-y-5 text-left"
                              >
                                <h3 className="text-sm sm:text-base font-display font-bold text-slate-800 dark:text-slate-100 leading-relaxed">
                                  {q.question}
                                </h3>

                                <div className="space-y-3">
                                  {q.options.map((opt, oIdx) => (
                                    <button
                                      key={oIdx}
                                      onClick={() => handleOptionSelect(opt.value, q.setter)}
                                      className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                                        q.state === opt.value
                                          ? "bg-blue-500/10 dark:bg-[#2563EB]/15 border-blue-500 text-blue-700 dark:text-white"
                                          : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300"
                                      }`}
                                    >
                                      {opt.label}
                                    </button>
                                  ))}
                                </div>
                              </motion.div>
                            );
                          }
                          return null;
                        })}

                        {currentStep === 5 && (
                          <motion.div
                            key="step5"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-4 text-center py-6"
                          >
                            <Loader2 className="animate-spin text-blue-600 dark:text-[#4F8CFF] mx-auto" size={40} />
                            <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">Compiling AI Blueprint...</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-light max-w-sm mx-auto">
                              Calculating custom score metrics, evaluation strengths, gaps, and targeted software opportunities.
                            </p>

                            <button
                              onClick={calculateAssessment}
                              className="mt-4 px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm rounded-xl cursor-pointer shadow-md"
                            >
                              Generate Report Now
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* step navigation footer buttons */}
                    {currentStep < 5 && (
                      <div className="pt-6 border-t border-slate-200 dark:border-white/5 flex justify-between items-center mt-6">
                        {currentStep > 0 ? (
                          <button
                            onClick={handleBack}
                            className="px-4 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
                          >
                            Back
                          </button>
                        ) : (
                          <div />
                        )}

                        <button
                          onClick={handleNext}
                          disabled={currentStep === 0 && !businessName}
                          className="px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                        >
                          {currentStep === 4 ? "Calculate AI Score" : "Continue"}
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    )}

                  </div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
