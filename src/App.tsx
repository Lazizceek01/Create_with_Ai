/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import CardUnify from "./components/CardUnify";
import CardSurface from "./components/CardSurface";
import CardAct from "./components/CardAct";
import AgencyView from "./components/AgencyView";

export default function App() {
  const [activeView, setActiveView] = useState<"hero" | "agency">("hero");

  return (
    <div className="min-h-screen text-white relative overflow-hidden flex flex-col justify-between selection:bg-[#FF3E00]/30 selection:text-[#FF3E00]">
      
      {/* Background Video Layer */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <video
          className="w-full h-full object-cover"
          src="https://ik.imagekit.io/vcp1njttu/Sh_rasimni_menga_5_soniyalik_videoga_aylantirip_ner_seed2783322495.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Subtle dark overlay to ensure readability of typography */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Dynamic Ambient Background Glows */}
      <div className="absolute top-[-10%] left-[50%] -translate-x-[50%] w-[500px] h-[500px] rounded-full bg-[#FF3E00]/[0.05] blur-[140px] pointer-events-none z-10" />
      <div className="absolute top-[40%] left-[50%] -translate-x-[50%] w-[600px] h-[600px] rounded-full bg-[#ff6a3d]/[0.03] blur-[160px] pointer-events-none z-10" />
      <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] rounded-full bg-[#ff551f]/[0.02] blur-[130px] pointer-events-none z-10" />
      <div className="absolute bottom-[-10%] right-[20%] w-[400px] h-[400px] rounded-full bg-[#FF3E00]/[0.02] blur-[130px] pointer-events-none z-10" />

      {/* Header / Navbar */}
      {activeView === "hero" && (
        <header className="relative z-50 w-full">
          <Navbar
            onGetStarted={() => setActiveView("agency")}
            onGoHome={() => setActiveView("hero")}
          />
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col justify-center items-center relative z-10 w-full">
        <AnimatePresence mode="wait">
          {activeView === "hero" ? (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex-grow flex flex-col justify-center items-center px-4 pt-14 pb-20 max-w-6xl mx-auto w-full"
            >
              {/* Announcement Pill */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="mb-8"
                id="announcement-pill"
              >
                <div
                  onClick={() => setActiveView("agency")}
                  className="inline-flex items-center gap-2.5 px-3.5 py-1 bg-[#0b0c0e]/80 hover:bg-[#121316]/90 border border-neutral-800/80 hover:border-[#FF3E00]/20 rounded-full text-[11px] font-sans font-bold uppercase tracking-[0.15em] text-neutral-300 transition-all duration-300 cursor-pointer shadow-lg group"
                >
                  <span className="flex items-center gap-1.5 text-[#FF3E00] font-black bg-[#FF3E00]/8 border border-[#FF3E00]/20 px-2 py-0.5 rounded-full text-[9px] uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 bg-[#FF3E00] rounded-full animate-pulse" />
                    New
                  </span>
                  <span className="text-neutral-400 group-hover:text-neutral-200 transition-colors duration-200">
                    Verdant 2.0 is now available
                  </span>
                  <span className="text-neutral-500 group-hover:text-neutral-300 transition-transform group-hover:translate-x-0.5 duration-200">
                    &gt;
                  </span>
                </div>
              </motion.div>

              {/* Hero Headline */}
              <div className="text-center max-w-4xl mx-auto mb-6" id="hero-headline">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="text-[42px] sm:text-6xl md:text-[88px] font-display font-black tracking-tighter text-white leading-[0.88] uppercase flex flex-col items-center"
                >
                  <span>Intelligence that</span>
                  <span className="flex items-center gap-2 flex-wrap justify-center mt-1 sm:mt-2">
                    <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#FF3E00] via-[#ff6a3d] to-yellow-500 drop-shadow-[0_0_15px_rgba(255,62,0,0.15)] pr-1 select-none lowercase">
                      grows
                    </span>
                    <span>with you.</span>
                  </span>
                </motion.h1>
              </div>

              {/* Sub-headline Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.8 }}
                className="text-neutral-400 text-sm sm:text-base md:text-lg max-w-xl text-center leading-relaxed font-sans font-medium tracking-normal mb-8"
                id="hero-subtitle"
              >
                The all-in-one platform for teams who want clarity, speed, and sustainable growth.
              </motion.p>

              {/* CTA Button with Glow */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="mb-6 relative group"
                id="cta-container"
              >
                {/* Button Outer Pulsing Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF3E00] to-[#ff9f68] rounded-full blur-xl opacity-20 group-hover:opacity-35 transition-opacity duration-500 scale-105 pointer-events-none" />

                <button
                  onClick={() => setActiveView("agency")}
                  className="relative px-8 py-4 rounded-full text-xs font-sans font-black uppercase tracking-[0.2em] bg-[#FF3E00] hover:bg-[#ff551f] text-white flex items-center gap-2 shadow-[0_0_30px_rgba(255,62,0,0.35)] hover:shadow-[0_0_40px_rgba(255,62,0,0.55)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer z-10"
                >
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </motion.div>

              {/* Trust Badges list */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="flex items-center justify-center flex-wrap gap-x-6 gap-y-3.5 mb-16 text-neutral-400 font-sans text-xs md:text-xs font-bold uppercase tracking-[0.18em]"
                id="trust-list"
              >
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-[#FF3E00]/12 flex items-center justify-center border border-[#FF3E00]/20">
                    <Check className="w-3 h-3 text-[#FF3E00] stroke-[3]" />
                  </div>
                  <span>No credit card</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-[#FF3E00]/12 flex items-center justify-center border border-[#FF3E00]/20">
                    <Check className="w-3 h-3 text-[#FF3E00] stroke-[3]" />
                  </div>
                  <span>14-day free trial</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-[#FF3E00]/12 flex items-center justify-center border border-[#FF3E00]/20">
                    <Check className="w-3 h-3 text-[#FF3E00] stroke-[3]" />
                  </div>
                  <span>Cancel anytime</span>
                </div>
              </motion.div>

              {/* 3-Column Features Grid */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.8 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
                id="features-grid"
              >
                <CardUnify />
                <CardSurface />
                <CardAct />
              </motion.div>
            </motion.div>
          ) : (
            <AgencyView key="agency" onBack={() => setActiveView("hero")} />
          )}
        </AnimatePresence>
      </main>

      {/* Humble Elegant Footer (Unobtrusive & Clean) */}
      <footer className="w-full text-center py-6 text-neutral-600 font-mono text-[11px] uppercase tracking-widest relative z-10 mt-auto border-t border-neutral-900/40">
        <span>© {new Date().getFullYear()} Verdant Technologies. All rights reserved.</span>
      </footer>
    </div>
  );
}
