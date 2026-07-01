import React from "react";
import { motion } from "motion/react";
import { Sparkles, Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { BlogPost } from "../types";

export default function Blog() {
  const posts: BlogPost[] = [
    {
      id: "local-needs-website",
      title: "Why Every Local Business Needs a Fast Custom Website in 2026",
      excerpt: "Relying purely on offline walk-ins is leaving money on the table. Discover how Dr. Pradip Patel secured +340% bookings with a custom React booking hub.",
      category: "Growth Strategy",
      readTime: "5 min read",
      date: "Jun 24, 2026",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      slug: "#"
    },
    {
      id: "ai-digital-marketing",
      title: "AI in Digital Marketing: Boosting ROI without Clunky Ad Spend",
      excerpt: "Stop burning budget on standard social media templates. Learn how automated triggers and AI conversational responders keep costs low and conversions high.",
      category: "AI & Automation",
      readTime: "6 min read",
      date: "Jun 18, 2026",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
      slug: "#"
    },
    {
      id: "google-business-optimization",
      title: "Google Business Profile: Skyrocket Your Local Maps rankings",
      excerpt: "A complete step-by-step masterclass on claiming Google Map Pack dominance. How consistent reviews and geocentric indexing push local clincs and gyms to #1.",
      category: "Local SEO",
      readTime: "4 min read",
      date: "May 29, 2026",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80",
      slug: "#"
    }
  ];

  return (
    <section id="blog" className="relative py-24 bg-white dark:bg-[#0B1220] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="text-left max-w-xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 text-xs font-semibold text-blue-600 dark:text-[#4F8CFF] uppercase tracking-wider">
              <BookOpen size={14} />
              Educational Insights
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight leading-none">
              HDS Resource Hub
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm font-light">
              Practical digital blueprints and insights to help you scale regional clinics, stores, and gyms.
            </p>
          </div>
          
          <button className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer bg-white dark:bg-transparent shadow-sm dark:shadow-none">
            View All Guides
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ y: 25, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group bg-slate-50 dark:bg-[#131B2E] border border-slate-200/60 dark:border-white/5 rounded-2xl overflow-hidden hover:border-blue-500/20 dark:hover:border-blue-500/20 transition-all duration-300 flex flex-col h-[440px] shadow-sm dark:shadow-lg"
            >
              {/* Post Cover image */}
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent dark:from-[#131B2E] z-10" />
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-4 left-4 bg-[#2563EB]/95 text-white text-[10px] uppercase font-bold px-3 py-1.5 rounded-xl z-15 shadow">
                  {post.category}
                </span>
              </div>

              {/* Text Area */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  {/* Meta indices */}
                  <div className="flex items-center gap-4 text-[10px] text-slate-500 font-semibold uppercase">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-[#4F8CFF] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-light leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                {/* Read More Trigger */}
                <div className="pt-4 border-t border-slate-200 dark:border-white/5 text-xs text-blue-600 dark:text-[#4F8CFF] font-semibold flex items-center justify-between group-hover:text-blue-800 dark:group-hover:text-white transition-colors">
                  <span>Read Guide</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
