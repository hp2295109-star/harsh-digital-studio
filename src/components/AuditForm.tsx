import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BarChart3, ArrowRight, ShieldCheck, HelpCircle, CheckCircle2, ChevronRight, Loader2, Sparkles, AlertTriangle } from "lucide-react";
import { AuditResult } from "../types";

export default function AuditForm() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [challenge, setChallenge] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !business || !email) {
      setError("Please fill in Name, Business name, and Email details.");
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, business, phone, email, websiteUrl, challenge })
      });
      if (!response.ok) {
        throw new Error("Failed to compile custom audit. Please verify your details.");
      }
      const data = await response.json();
      setAuditResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during report assembly.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "good":
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      case "fair":
        return "text-amber-400 bg-amber-500/10 border-amber-500/20";
      default:
        return "text-red-400 bg-red-500/10 border-red-500/20";
    }
  };

  return (
    <section id="audit" className="relative py-24 bg-white dark:bg-[#0B1220] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Description Column */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 text-xs font-semibold text-blue-600 dark:text-[#4F8CFF] uppercase tracking-wider">
              <BarChart3 size={14} />
              Instant Evaluation
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight leading-none">
              Get Your Free <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-300">
                Digital Blueprint Audit
              </span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 font-light leading-relaxed">
              Wondering where your competitors are eating your lunch? Enter your business details below. Our proprietary AI nodes analyze your local digital footprint, speed metrics, Maps ranking, and local SEO status.
            </p>

            <div className="space-y-4 pt-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3 text-slate-600 dark:text-slate-300 font-light">
                <CheckCircle2 className="text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" size={16} />
                <span>Deep structural speed & mobile performance analysis.</span>
              </div>
              <div className="flex items-start gap-3 text-slate-600 dark:text-slate-300 font-light">
                <CheckCircle2 className="text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" size={16} />
                <span>Google Maps Pack Rank visibility report.</span>
              </div>
              <div className="flex items-start gap-3 text-slate-600 dark:text-slate-300 font-light">
                <CheckCircle2 className="text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" size={16} />
                <span>24/7 AI Reception automation feasibility index.</span>
              </div>
            </div>
          </div>

          {/* Right Form & Interactive Audit Result Dashboard Column */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!auditResult ? (
                // Form UI State
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="bg-slate-50 dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/5 rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-xl relative"
                >
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Your Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Dr. Pradip Patel"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-inner dark:shadow-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Business Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Aarogya Physio Clinic"
                          value={business}
                          onChange={(e) => setBusiness(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-inner dark:shadow-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">WhatsApp / Phone</label>
                        <input
                          type="tel"
                          placeholder="e.g. +91 70673 63208"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-inner dark:shadow-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Contact Email *</label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. patientcare@aarogya.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-inner dark:shadow-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Existing Website URL (if any)</label>
                      <input
                        type="url"
                        placeholder="e.g. https://myclinic.com (leave empty if none)"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-inner dark:shadow-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Core Marketing Challenge</label>
                      <textarea
                        rows={3}
                        placeholder="e.g. Getting local visibility in regional searches, low walk-in patients..."
                        value={challenge}
                        onChange={(e) => setChallenge(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-inner dark:shadow-none resize-none"
                      />
                    </div>

                    {error && (
                      <div className="p-3.5 bg-red-500/5 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl text-xs text-red-500 dark:text-red-400 flex items-center gap-2">
                        <AlertTriangle size={16} />
                        <span>{error}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="animate-spin" size={18} />
                          Analyzing Digital Footprint...
                        </>
                      ) : (
                        <>
                          Request My Free Audit
                          <ArrowRight size={16} />
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                // Interactive Audit Dashboard Result State
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-slate-50 dark:bg-[#131B2E] border border-blue-200 dark:border-[#2563EB]/40 rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-2xl relative text-slate-900 dark:text-white"
                >
                  <div className="flex justify-between items-start mb-6 pb-6 border-b border-slate-200 dark:border-white/5">
                    <div>
                      <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Sparkles className="text-yellow-500 dark:text-yellow-400" size={18} />
                        Report Completed
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Audit blueprint compiled specifically for {business}.</p>
                    </div>
                    
                    {/* Score Ring */}
                    <div className="relative w-16 h-16 flex items-center justify-center rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-sm">
                      <div className="text-center">
                        <span className="text-xl font-extrabold text-blue-600 dark:text-[#4F8CFF]">{auditResult.score}</span>
                        <div className="text-[8px] uppercase text-slate-500 font-bold leading-none mt-0.5">SCORE</div>
                      </div>
                    </div>
                  </div>

                  {/* Findings items */}
                  <div className="space-y-4 mb-6">
                    <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Key Area Findings</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {auditResult.findings.map((finding, idx) => (
                        <div key={idx} className="bg-white dark:bg-[#0B1220] p-3.5 rounded-xl border border-slate-200 dark:border-white/5 space-y-1.5 shadow-sm">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-slate-800 dark:text-white">{finding.category}</span>
                            <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full border ${getStatusColor(finding.status)}`}>
                              {finding.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed font-light">{finding.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 5-Step Action Roadmap */}
                  <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-white/5">
                    <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Your Personalized 5-Step Roadmap</h4>
                    <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-2">
                      {auditResult.roadmap.map((item) => (
                        <div key={item.step} className="flex gap-3 text-xs">
                          <div className="w-6 h-6 rounded-lg bg-blue-100 dark:bg-[#2563EB]/20 border border-blue-200 dark:border-[#2563EB]/30 flex items-center justify-center font-bold text-blue-600 dark:text-[#4F8CFF] shrink-0">
                            {item.step}
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-800 dark:text-slate-200">{item.title}</span>
                              <span className="text-[9px] font-mono font-bold bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-400 px-1.5 rounded">
                                {item.impact} Impact
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed font-light">{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* offer offer */}
                  <div className="mt-6 pt-6 border-t border-slate-200 dark:border-white/5 bg-blue-500/5 dark:bg-blue-600/10 border-blue-500/10 dark:border-blue-500/20 p-4 rounded-xl text-xs space-y-3">
                    <div className="text-slate-900 dark:text-white font-semibold flex items-center gap-1.5">
                      <ShieldCheck size={16} className="text-blue-500 dark:text-blue-400" />
                      <span>Lead Strategist Verdict:</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 font-light leading-relaxed italic">
                      "{auditResult.consultationOffer}"
                    </p>
                  </div>

                  {/* Reset Audit and schedule call */}
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => {
                        const contactSec = document.getElementById("contact");
                        if (contactSec) contactSec.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="flex-1 py-3 px-4 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white font-bold text-center text-xs tracking-wide shadow cursor-pointer transition-all"
                    >
                      Schedule Strategic Review Call
                    </button>
                    <button
                      onClick={() => {
                        setAuditResult(null);
                        setName("");
                        setBusiness("");
                        setPhone("");
                        setEmail("");
                        setWebsiteUrl("");
                        setChallenge("");
                      }}
                      className="py-3 px-4 rounded-xl border border-slate-250 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 text-xs text-center font-semibold cursor-pointer transition-all"
                    >
                      Run Another Audit
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
