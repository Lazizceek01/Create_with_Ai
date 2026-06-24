import React, { useState } from "react";
import { ArrowRight, Check, Sparkles, TrendingUp, ShieldCheck, Mail, ArrowLeft, Github, Slack, Database, Terminal, Layers, RefreshCw } from "lucide-react";
import { motion } from "motion/react";

interface AgencyViewProps {
  onBack: () => void;
  key?: string;
}

export default function AgencyView({ onBack }: AgencyViewProps) {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const partners = [
    { name: "Webflow", icon: <Layers className="w-4 h-4" /> },
    { name: "Slack", icon: <Slack className="w-4 h-4" /> },
    { name: "Notion", icon: <Database className="w-4 h-4" /> },
    { name: "GitHub", icon: <Github className="w-4 h-4" /> },
    { name: "Linear", icon: <Terminal className="w-4 h-4" /> },
    { name: "HubSpot", icon: <RefreshCw className="w-4 h-4" /> },
  ];

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail("");
      }, 3000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full max-w-6xl mx-auto px-4 py-8 relative z-10"
    >
      {/* Back Navigation Bar */}
      <div className="flex justify-between items-center mb-10">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-800/80 bg-neutral-900/40 text-neutral-300 hover:text-white hover:border-[#FF3E00]/30 transition-all duration-300 group cursor-pointer text-xs font-sans font-bold uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>

        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#FF3E00] rounded-full animate-ping" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF3E00]">
            Active Session
          </span>
        </div>
      </div>

      {/* Main Grid: Left copy, Right interactive panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
        
        {/* Left Column: 7 cols */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Label */}
          <div className="inline-flex items-center gap-2 mb-6" id="agency-label">
            <span className="text-[#FF3E00] uppercase text-xs font-black tracking-[0.3em] font-sans">
              Our Platform •
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-6xl md:text-[76px] font-display font-black tracking-tighter text-white leading-[0.88] uppercase mb-8">
            Building
            <br />
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#FF3E00] via-[#ff6a3d] to-yellow-500 drop-shadow-[0_0_15px_rgba(255,62,0,0.15)] pr-1 select-none lowercase mr-3">
              intelligence
            </span>
            that
            <br />
            stands out
          </h2>

          {/* Description */}
          <p className="text-neutral-400 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed font-sans font-medium tracking-normal mb-14">
            Elevate your team's workflow with strategic insights, creative AI analysis, and data-driven intelligence that delivers real growth.
          </p>

          {/* Partner Row */}
          <div>
            <span className="block text-[10px] text-neutral-500 font-sans font-bold uppercase tracking-[0.2em] mb-4">
              Our Partners
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-800/40 bg-neutral-900/10 hover:bg-neutral-900/40 hover:border-neutral-800 transition-colors"
                >
                  <div className="text-neutral-500">{partner.icon}</div>
                  <span className="text-xs font-sans font-bold text-neutral-400">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: 5 cols */}
        <div className="lg:col-span-5 grid grid-cols-1 gap-6">
          
          {/* Top Row: Two mini cards side-by-side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Card 1: Growth */}
            <div className="bg-[#0b0c0e]/80 border border-neutral-800/80 rounded-3xl p-5 card-glow-accent relative overflow-hidden group hover:border-[#FF3E00]/30 transition-all duration-500">
              <div className="absolute top-0 right-0 w-16 h-16 bg-[#FF3E00]/5 rounded-full blur-xl pointer-events-none" />
              <div className="flex justify-between items-start mb-3">
                <span className="text-2xl font-display font-black text-white">+40%</span>
                <span className="p-1 rounded bg-[#FF3E00]/10 text-[#FF3E00]">
                  <TrendingUp className="w-3.5 h-3.5" />
                </span>
              </div>
              <span className="block text-xs font-sans font-bold text-neutral-400 mb-4">
                Brand Growth
              </span>
              
              {/* Mini Sparkline */}
              <div className="h-8 w-full mb-4 opacity-75">
                <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <path
                    d="M0,25 Q15,20 30,10 T60,22 T90,5 L100,8"
                    fill="none"
                    stroke="#FF3E00"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <button className="w-full py-2 rounded-xl text-[10px] font-sans font-bold uppercase tracking-[0.15em] bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-[#FF3E00]/30 transition-all duration-300 cursor-pointer">
                View Case Study →
              </button>
            </div>

            {/* Card 2: Completed */}
            <div className="bg-[#0b0c0e]/80 border border-neutral-800/80 rounded-3xl p-5 card-glow-accent relative overflow-hidden group hover:border-[#FF3E00]/30 transition-all duration-500 flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-16 h-16 bg-[#FF3E00]/5 rounded-full blur-xl pointer-events-none" />
              <div>
                <span className="text-neutral-500 text-[10px] font-sans font-bold uppercase tracking-wider block mb-1">
                  Projects
                </span>
                <span className="text-2xl font-display font-black text-white block">
                  230+
                </span>
                <span className="text-[10px] text-neutral-400 block mt-1 font-mono">
                  Completed
                </span>
              </div>

              {/* Graphical Avatar Mask Grid */}
              <div className="mt-4 flex -space-x-2 overflow-hidden justify-start">
                <div className="inline-block h-7 w-7 rounded-full ring-2 ring-neutral-900 bg-neutral-800 flex items-center justify-center text-[10px] text-white font-bold">
                  AI
                </div>
                <div className="inline-block h-7 w-7 rounded-full ring-2 ring-neutral-900 bg-[#FF3E00]/20 border border-[#FF3E00]/30 flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF3E00]" />
                </div>
                <div className="inline-block h-7 w-7 rounded-full ring-2 ring-neutral-900 bg-neutral-800 flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-neutral-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Card: Contact by Email */}
          <div className="bg-[#0b0c0e]/80 border border-neutral-800/80 rounded-3xl p-6 card-glow-accent relative overflow-hidden group hover:border-[#FF3E00]/30 transition-all duration-500">
            <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-[#FF3E00]/5 rounded-full blur-2xl pointer-events-none" />
            
            <h4 className="text-white font-sans font-bold text-base mb-1.5 uppercase tracking-wider">
              Contact by Email
            </h4>
            <p className="text-neutral-400 text-xs font-sans leading-relaxed mb-6">
              We'll reply within 24 hours to discuss how we can help.
            </p>

            {/* Email form area mimicking the reference design */}
            <form onSubmit={handleEmailSubmit} className="flex items-center gap-3 relative">
              <div className="relative flex-grow">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-3 bg-neutral-900/60 border border-neutral-800 rounded-full text-xs font-sans text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF3E00]/50 focus:ring-1 focus:ring-[#FF3E00]/50 transition-all duration-300"
                />
              </div>

              {/* Round Glowing CTA Button */}
              <button
                type="submit"
                className="w-11 h-11 rounded-full bg-[#FF3E00] hover:bg-[#ff551f] text-white flex items-center justify-center shadow-[0_0_15px_rgba(255,62,0,0.4)] hover:shadow-[0_0_20px_rgba(255,62,0,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer shrink-0"
              >
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </form>

            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[10px] font-sans font-bold text-emerald-400 uppercase tracking-widest mt-3.5 flex items-center gap-1"
              >
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                Message received successfully!
              </motion.div>
            )}
          </div>

        </div>

      </div>

      {/* Middle Banner: Trusted worldwide with pagination */}
      <div className="border-t border-neutral-900/60 pt-16 pb-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-16">
        {/* Left Area: 4 columns */}
        <div className="md:col-span-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800/80 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#FF3E00]" />
            </div>
            <div>
              <span className="text-white text-xs font-sans font-bold block">
                Trusted by businesses
              </span>
              <span className="text-neutral-500 text-[10px] font-mono uppercase tracking-wider block">
                worldwide
              </span>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-[#FF3E00]/30 transition-all cursor-pointer">
              ←
            </button>
            <button className="w-8 h-8 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-[#FF3E00]/30 transition-all cursor-pointer">
              →
            </button>
            <button className="w-8 h-8 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-[#FF3E00]/30 transition-all cursor-pointer text-xs">
              »
            </button>
          </div>
        </div>

        {/* Right Area: 8 columns */}
        <div className="md:col-span-8">
          <p className="text-white text-lg sm:text-2xl leading-relaxed font-sans font-bold mb-12">
            We're a{" "}
            <span className="font-serif italic font-normal text-[#FF3E00]">
              results-driven
            </span>{" "}
            intelligence agency passionate about crafting impactful workflows that grow for our clients.
          </p>

          {/* Triple Monospace Stats block */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-neutral-900 pt-8">
            <div>
              <span className="text-4xl font-display font-black text-white block mb-2">
                86+
              </span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF3E00]" />
                <span className="text-[10px] text-neutral-400 font-sans font-bold uppercase tracking-wider">
                  Projects Done
                </span>
              </div>
            </div>

            <div>
              <span className="text-4xl font-display font-black text-white block mb-2">
                98%
              </span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF3E00]" />
                <span className="text-[10px] text-neutral-400 font-sans font-bold uppercase tracking-wider">
                  Customer Rating
                </span>
              </div>
            </div>

            <div>
              <span className="text-4xl font-display font-black text-white block mb-2">
                223m
              </span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF3E00]" />
                <span className="text-[10px] text-neutral-400 font-sans font-bold uppercase tracking-wider">
                  Structured Assets
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Integrations Showcase */}
      <div className="border-t border-neutral-900/60 pt-16 flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h3 className="text-2xl md:text-3xl font-display font-black uppercase text-white leading-tight">
            Over <span className="text-[#FF3E00] font-serif italic font-normal lowercase">12</span> years
          </h3>
          <span className="text-xs text-neutral-400 font-sans font-bold uppercase tracking-widest block mt-1">
            become of the partners
          </span>
        </div>

        {/* Floating circles of partners */}
        <div className="flex flex-wrap gap-3 justify-center">
          {["github", "notion", "archin", "webflow", "slack", "figma"].map((brand, i) => (
            <div
              key={brand}
              className="px-5 py-2.5 rounded-full border border-neutral-800/60 bg-neutral-900/20 text-xs font-sans font-bold uppercase tracking-wider text-neutral-400 hover:text-white hover:border-[#FF3E00]/40 transition-all duration-350 cursor-pointer"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>

    </motion.div>
  );
}
