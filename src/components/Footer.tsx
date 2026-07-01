import React from "react";
import { Phone, Mail, MapPin, Sparkles, MessageSquareHeart, Star, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";

interface FooterProps {
  onScrollTo: (id: string) => void;
}

export default function Footer({ onScrollTo }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#080D18] text-white pt-20 pb-10 border-t border-white/5 overflow-hidden">
      {/* Subtle bottom glowing blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[150px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Logo & Slogan block */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div className="flex items-center cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all" onClick={() => onScrollTo("home")}>
              <Logo height={42} mode="dark" className="h-10" />
            </div>

            <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
              Premium Awwwards-inspired digital agency engineered strictly to grow local Indian regional brands, clinics, gyms, and startups using responsive modern frameworks, Map Pack SEO, and custom AI automations.
            </p>

            {/* Quick credentials */}
            <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 max-w-sm text-xs">
              <Sparkles size={16} className="text-yellow-400 shrink-0" />
              <p className="text-slate-300 font-light">
                Ready to take your business to the next level? Get your free blueprint audit now!
              </p>
            </div>
          </div>

          {/* Quick Nav links */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              {["home", "about", "services", "portfolio"].map((id) => (
                <li key={id}>
                  <button
                    onClick={() => onScrollTo(id)}
                    className="hover:text-[#4F8CFF] transition-colors capitalize cursor-pointer text-left"
                  >
                    {id} Section
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Strategic Services */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Strategic Services</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <button onClick={() => onScrollTo("services")} className="hover:text-[#4F8CFF] transition-colors text-left cursor-pointer">
                  Website Design & React UI
                </button>
              </li>
              <li>
                <button onClick={() => onScrollTo("services")} className="hover:text-[#4F8CFF] transition-colors text-left cursor-pointer">
                  Google Maps SEO Dominance
                </button>
              </li>
              <li>
                <button onClick={() => onScrollTo("services")} className="hover:text-[#4F8CFF] transition-colors text-left cursor-pointer">
                  24/7 AI Reception Chatbots
                </button>
              </li>
              <li>
                <button onClick={() => onScrollTo("services")} className="hover:text-[#4F8CFF] transition-colors text-left cursor-pointer">
                  Meta Leads Ads Campaigns
                </button>
              </li>
            </ul>
          </div>

          {/* Direct credentials block */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Official Support</h4>
            <ul className="space-y-3.5 text-xs text-slate-400">
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="text-[#4F8CFF]" />
                <a href="tel:+917067363208" className="hover:text-white font-semibold transition-colors">
                  +91 70673 63208
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={14} className="text-[#4F8CFF]" />
                <a href="mailto:harshpatelyt1060@gmail.com" className="hover:text-white transition-colors break-all">
                  harshpatelyt1060@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="text-[#4F8CFF] shrink-0 mt-0.5" />
                <span>India (Serving regional growth businesses nationwide)</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright legal row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
          <p>© {currentYear} Harsh Digital Studio (HDS). All Rights Reserved.</p>
          <div className="flex items-center gap-2 text-slate-600">
            <span>Crafted with Pride in India</span>
            <span className="text-red-500 font-bold">♥</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
