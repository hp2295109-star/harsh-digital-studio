import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, MessageSquare, MapPin, CheckCircle2, Loader2, Send, ExternalLink, ArrowRight, Star } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [challenge, setChallenge] = useState("");
  const [selectedService, setSelectedService] = useState("Website Design & SEO");

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      setError("Please fill in both Name and Email details.");
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          business,
          challenge,
          services: [selectedService]
        })
      });
      if (!response.ok) {
        throw new Error("Failed to register contact request. Please try again.");
      }
      const data = await response.json();
      setSuccessMsg(data.message);
      
      // Reset
      setName("");
      setEmail("");
      setPhone("");
      setBusiness("");
      setChallenge("");
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppRedirect = () => {
    // Lead details prefilled
    const text = encodeURIComponent(
      `Hello Harsh Digital Studio! I visited your website and would like to book a free digital growth consultation for my business.`
    );
    window.open(`https://wa.me/917067363208?text=${text}`, "_blank");
  };

  const servicesList = [
    "Website Design & SEO",
    "Web App Development",
    "Google Maps Pack Domination",
    "24/7 AI Receptionist & Chatbots",
    "Digital Marketing & Meta Ads",
    "Full-Scale Brand Bundle"
  ];

  return (
    <section id="contact" className="relative py-24 bg-[#FAFBFD] dark:bg-[#0B1220] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 text-xs font-semibold text-blue-600 dark:text-[#4F8CFF] uppercase tracking-wider">
            Let's Collaborate
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Initiate Your Growth Blueprints
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm font-light">
            Have questions or ready to launch your brand? Contact us using the form below, call us directly, or trigger an instant WhatsApp chat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct info, Quick triggers, Maps placeholder */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="bg-slate-50 dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/5 p-6 rounded-3xl space-y-6 shadow-sm">
              <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">Contact Credentials</h3>
              
              <div className="space-y-4 text-sm">
                <a
                  href="tel:+917067363208"
                  className="flex items-center gap-4 text-slate-755 dark:text-slate-300 hover:text-blue-600 dark:hover:text-[#4F8CFF] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 flex items-center justify-center text-blue-600 dark:text-[#4F8CFF] group-hover:scale-110 transition-transform shadow-sm dark:shadow-none">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-slate-500 font-bold">Call / Phone Support</div>
                    <div className="font-semibold text-slate-800 dark:text-white">+91 70673 63208</div>
                  </div>
                </a>

                <a
                  href="mailto:harshpatelyt1060@gmail.com"
                  className="flex items-center gap-4 text-slate-755 dark:text-slate-300 hover:text-blue-600 dark:hover:text-[#4F8CFF] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 flex items-center justify-center text-blue-600 dark:text-[#4F8CFF] group-hover:scale-110 transition-transform shadow-sm dark:shadow-none">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-slate-500 font-bold">Email Communications</div>
                    <div className="font-semibold text-slate-800 dark:text-white text-wrap break-all">harshpatelyt1060@gmail.com</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-slate-755 dark:text-slate-300">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 flex items-center justify-center text-blue-600 dark:text-[#4F8CFF] shadow-sm dark:shadow-none">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-slate-500 font-bold">Operational Region</div>
                    <div className="font-semibold text-slate-800 dark:text-white">India (Serving Brands Nationwide)</div>
                  </div>
                </div>
              </div>

              {/* Direct Click Action triggers */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200 dark:border-white/5">
                <button
                  onClick={handleWhatsAppRedirect}
                  className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow transition-all cursor-pointer"
                >
                  <MessageSquare size={14} />
                  WhatsApp Us
                </button>
                <a
                  href="tel:+917067363208"
                  className="py-3 px-4 rounded-xl border border-slate-250 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300 font-bold text-xs text-center flex items-center justify-center gap-1.5 transition-all"
                >
                  <Phone size={14} />
                  Call Directly
                </a>
              </div>
            </div>

            {/* Google Maps placeholder with luxury dark coordinate block */}
            <div className="bg-slate-50 dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/5 p-4 rounded-3xl relative overflow-hidden h-56 flex flex-col justify-between shadow-sm">
              {/* Grid overlay styled map vector */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-slate-500 dark:text-slate-500 font-bold uppercase tracking-wider">HDS HEADQUARTERS</span>
                  <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">Global Digital Node</div>
                </div>
                <span className="text-[10px] font-mono text-blue-600 dark:text-[#4F8CFF] font-semibold bg-blue-50 dark:bg-[#2563EB]/10 px-2 py-0.5 rounded border border-blue-100 dark:border-[#2563EB]/20">
                  LAT: 22.9734° N, LON: 78.6569° E
                </span>
              </div>

              {/* Centered Map Marker */}
              <div className="relative z-10 flex flex-col items-center justify-center flex-1">
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-600 rounded-full blur-sm animate-ping opacity-60" />
                  <div className="relative w-10 h-10 rounded-full bg-blue-600 border border-white/20 flex items-center justify-center text-white">
                    <MapPin size={18} className="animate-bounce" />
                  </div>
                </div>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-2">Serving local businesses across India</span>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {successMsg ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-slate-50 dark:bg-[#131B2E] border border-emerald-500/30 p-8 rounded-3xl text-center space-y-6 flex flex-col items-center justify-center min-h-[440px] shadow-sm"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 dark:text-emerald-400">
                    <CheckCircle2 size={32} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">Consultation Initiated</h3>
                    <p className="text-xs sm:text-sm text-slate-650 dark:text-slate-300 leading-relaxed max-w-sm mx-auto font-light">
                      {successMsg}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => setSuccessMsg(null)}
                    className="px-6 py-2.5 rounded-xl border border-slate-250 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Send Another message
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-slate-50 dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/5 rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-xl"
                >
                  <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white mb-6 text-left">Let's Discuss Your Growth Goals</h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5 text-left">
                        <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Dr. Pradip Patel"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-inner dark:shadow-none"
                        />
                      </div>
                      <div className="space-y-1.5 text-left">
                        <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider">Business / Clinic Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Pradip Aarogya Physio"
                          value={business}
                          onChange={(e) => setBusiness(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-inner dark:shadow-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5 text-left">
                        <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider">WhatsApp Contact No</label>
                        <input
                          type="tel"
                          placeholder="e.g. +91 70673 63208"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-inner dark:shadow-none"
                        />
                      </div>
                      <div className="space-y-1.5 text-left">
                        <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider">Your Email *</label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. contact@physioaarogya.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-inner dark:shadow-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider">Primary Target Service</label>
                      <select
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        {servicesList.map((service, sIdx) => (
                          <option key={sIdx} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider">Tell Us About Your Project & Challenges</label>
                      <textarea
                        rows={3}
                        placeholder="Detail any requirements: e.g., We need a patient scheduling app & Google maps rankings..."
                        value={challenge}
                        onChange={(e) => setChallenge(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1220] border border-slate-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-inner dark:shadow-none resize-none"
                      />
                    </div>

                    {error && (
                      <div className="p-3 bg-red-500/5 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-xs text-red-500 dark:text-red-400 rounded-xl text-left">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm tracking-wide shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="animate-spin" size={18} />
                          Logging Request...
                        </>
                      ) : (
                        <>
                          Submit Project Blueprint Briefing
                          <Send size={14} />
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
