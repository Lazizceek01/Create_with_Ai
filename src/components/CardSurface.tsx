import { TrendingUp, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function CardSurface() {
  return (
    <div className="bg-[#0b0c0e]/80 border border-neutral-800/80 rounded-3xl p-6 flex flex-col justify-between h-[380px] card-glow-accent relative overflow-hidden group hover:border-[#FF3E00]/30 transition-all duration-500">
      {/* Glow Effect on Hover */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#FF3E00]/10 rounded-full blur-2xl group-hover:bg-[#FF3E00]/20 transition-all duration-500 pointer-events-none" />

      <div>
        {/* Header Icon */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#FF3E00]/8 border border-[#FF3E00]/20 flex items-center justify-center shadow-[0_0_15px_rgba(255,62,0,0.1)]">
            <TrendingUp className="w-5 h-5 text-[#FF3E00]" />
          </div>
          <h3 className="text-white font-sans font-semibold text-lg">Surface what matters</h3>
        </div>

        {/* Description */}
        <p className="text-neutral-400 text-sm font-sans leading-relaxed">
          AI that cuts through noise and highlights the insights that drive impact.
        </p>
      </div>

      {/* Interactive Visual Area */}
      <div className="relative w-full h-[180px] bg-black/40 border border-neutral-800/40 rounded-2xl flex items-end justify-center overflow-hidden">
        {/* SVG background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:14px_14px] z-0" />

        {/* Dynamic Sparkle */}
        <div className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#141519] border border-neutral-800 text-[10px] text-[#FF3E00] font-mono tracking-wider shadow-inner">
          <Sparkles className="w-3 h-3 text-[#FF3E00] animate-pulse" />
          <span>REALTIME AI</span>
        </div>

        {/* SVG Area Chart */}
        <svg className="w-full h-[130px] z-10 block" viewBox="0 0 300 130" preserveAspectRatio="none">
          <defs>
            {/* Chart Gradient */}
            <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF3E00" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FF3E00" stopOpacity="0.0" />
            </linearGradient>
            {/* Line Gradient */}
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FF3E00" />
              <stop offset="50%" stopColor="#ff551f" />
              <stop offset="100%" stopColor="#ff6a3d" />
            </linearGradient>
          </defs>

          {/* Filled Area */}
          <path
            d="M 0 130 
               Q 40 85, 75 95 
               T 150 75 
               Q 185 45, 215 35 
               T 275 80
               Q 290 85, 300 130 Z"
            fill="url(#chartGlow)"
          />

          {/* Line Path */}
          <path
            d="M 0 110 
               Q 40 85, 75 95 
               T 150 75 
               Q 185 45, 215 35 
               T 275 80
               Q 290 85, 300 60"
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Vertical Grid Indicators at Key Milestones */}
          <line x1="75" y1="95" x2="75" y2="130" stroke="rgba(255, 62, 0, 0.15)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="150" y1="75" x2="150" y2="130" stroke="rgba(255, 62, 0, 0.15)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="215" y1="35" x2="215" y2="130" stroke="rgba(255, 62, 0, 0.25)" strokeWidth="1.5" strokeDasharray="2 2" />
        </svg>

        {/* Dynamic Peak Node & Tooltip (at point 215, 35) */}
        <div
          className="absolute z-20"
          style={{
            left: "calc(71.6% - 25px)", // 215/300 = 71.6%
            bottom: "calc(130px - 35px - 5px)", // 130 - 35
          }}
        >
          {/* Tooltip Badge */}
          <motion.div
            initial={{ y: 5, opacity: 0 }}
            animate={{ y: -10, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="bg-[#FF3E00] text-white font-sans font-bold text-[10px] px-2 py-0.5 rounded-md shadow-[0_0_15px_rgba(255,62,0,0.5)] flex items-center gap-0.5 whitespace-nowrap"
          >
            <span>↑ 32%</span>
          </motion.div>

          {/* Pulsing Dot */}
          <div className="absolute left-[21px] top-[14px]">
            <span className="absolute inline-flex h-3 w-3 rounded-full bg-[#FF3E00] opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF3E00] shadow-[0_0_8px_rgba(255,62,0,0.9)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
