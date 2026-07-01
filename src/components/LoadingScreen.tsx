import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // extra breathing room
          return 100;
        }
        return prev + 2.5;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#0B1220] z-[9999] flex flex-col items-center justify-center text-white select-none">
      {/* Glow background effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="relative flex flex-col items-center max-w-sm px-6 text-center">
        {/* Elite Glowing Logo Mark */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-8"
        >
          {/* Animated Outer Gradient Ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 blur-md animate-spin" style={{ animationDuration: "6s" }} />
          
          <div className="relative w-24 h-24 rounded-full bg-[#111827] border border-white/10 flex items-center justify-center overflow-hidden">
            <span className="font-display font-bold text-3xl tracking-widest bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-300 bg-clip-text text-transparent">
              HDS
            </span>
            {/* Ambient scanning light */}
            <div className="absolute inset-x-0 h-0.5 bg-cyan-400/30 top-0 animate-bounce" style={{ animationDuration: "4s" }} />
          </div>
        </motion.div>

        {/* Agency Title */}
        <motion.h1
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-display text-2xl font-bold tracking-tight mb-2 text-white"
        >
          Harsh Digital Studio
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 0.7 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-xs font-light text-slate-400 tracking-wider mb-8"
        >
          AI-POWERED DIGITAL GROWTH ENGINE
        </motion.p>

        {/* Elegant Minimal Progress Bar */}
        <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-[10px] font-mono text-slate-500 mt-2 tracking-widest uppercase">
          Initializing Systems... {Math.round(progress)}%
        </div>
      </div>
    </div>
  );
}
