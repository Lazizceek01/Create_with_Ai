import { Database, Cloud, TableProperties, Code2, Leaf } from "lucide-react";
import { motion } from "motion/react";

export default function CardUnify() {
  const sources = [
    { icon: <Database className="w-4 h-4 text-neutral-400" />, label: "Database" },
    { icon: <Cloud className="w-4 h-4 text-neutral-400" />, label: "Cloud" },
    { icon: <TableProperties className="w-4 h-4 text-neutral-400" />, label: "Table" },
    { icon: <Code2 className="w-4 h-4 text-neutral-400" />, label: "Code" },
  ];

  return (
    <div className="bg-[#0b0c0e]/80 border border-neutral-800/80 rounded-3xl p-6 flex flex-col justify-between h-[380px] card-glow-accent relative overflow-hidden group hover:border-[#FF3E00]/30 transition-all duration-500">
      {/* Glow Effect on Hover */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#FF3E00]/10 rounded-full blur-2xl group-hover:bg-[#FF3E00]/20 transition-all duration-500 pointer-events-none" />

      <div>
        {/* Header Icon */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#FF3E00]/8 border border-[#FF3E00]/20 flex items-center justify-center shadow-[0_0_15px_rgba(255,62,0,0.1)]">
            <Leaf className="w-5 h-5 text-[#FF3E00] fill-[#FF3E00]/10" />
          </div>
          <h3 className="text-white font-sans font-semibold text-lg">Unify your data</h3>
        </div>

        {/* Description */}
        <p className="text-neutral-400 text-sm font-sans leading-relaxed">
          Connect all your sources and turn scattered data into a single source of truth.
        </p>
      </div>

      {/* Interactive Visual Area */}
      <div className="relative w-full h-[180px] bg-black/40 border border-neutral-800/40 rounded-2xl flex items-center justify-between px-6 overflow-hidden">
        {/* SVG background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:14px_14px]" />

        {/* Left column of sources */}
        <div className="flex flex-col gap-3.5 z-10">
          {sources.map((src, i) => (
            <motion.div
              key={i}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800/80 flex items-center justify-center hover:border-[#FF3E00]/30 hover:bg-neutral-850 transition-all duration-300"
            >
              {src.icon}
            </motion.div>
          ))}
        </div>

        {/* SVG flowing lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {/* Paths connecting sources to target */}
          {/* Top source to target */}
          <path
            d="M 52,38 C 110,38 110,90 188,90"
            fill="none"
            stroke="rgba(255, 62, 0, 0.12)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {/* Second source to target */}
          <path
            d="M 52,72 C 110,72 110,90 188,90"
            fill="none"
            stroke="rgba(255, 62, 0, 0.12)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {/* Third source to target */}
          <path
            d="M 52,108 C 110,108 110,90 188,90"
            fill="none"
            stroke="rgba(255, 62, 0, 0.12)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {/* Bottom source to target */}
          <path
            d="M 52,142 C 110,142 110,90 188,90"
            fill="none"
            stroke="rgba(255, 62, 0, 0.12)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Animated flowing data particles */}
          <path
            d="M 52,38 C 110,38 110,90 188,90"
            fill="none"
            stroke="url(#accentGradient)"
            strokeWidth="2"
            strokeDasharray="10 120"
            className="animate-[dash_3s_linear_infinite]"
          />
          <path
            d="M 52,72 C 110,72 110,90 188,90"
            fill="none"
            stroke="url(#accentGradient)"
            strokeWidth="2"
            strokeDasharray="10 120"
            className="animate-[dash_2.5s_linear_infinite_0.4s]"
          />
          <path
            d="M 52,108 C 110,108 110,90 188,90"
            fill="none"
            stroke="url(#accentGradient)"
            strokeWidth="2"
            strokeDasharray="10 120"
            className="animate-[dash_3.2s_linear_infinite_0.2s]"
          />
          <path
            d="M 52,142 C 110,142 110,90 188,90"
            fill="none"
            stroke="url(#accentGradient)"
            strokeWidth="2"
            strokeDasharray="10 120"
            className="animate-[dash_2.8s_linear_infinite_0.6s]"
          />

          <defs>
            <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF3E00" stopOpacity="0" />
              <stop offset="50%" stopColor="#FF3E00" stopOpacity="1" />
              <stop offset="100%" stopColor="#ff6a3d" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>

        {/* Right target destination */}
        <div className="z-10 mr-2 relative">
          {/* Ambient Glow behind target */}
          <div className="absolute inset-0 bg-[#FF3E00]/25 blur-xl rounded-full scale-150 animate-pulse" />
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF3E00] to-[#ff6a3d] border border-[#FF3E00]/40 p-0.5 flex items-center justify-center shadow-[0_0_25px_rgba(255,62,0,0.35)] relative z-10 cursor-pointer"
          >
            <div className="w-full h-full bg-[#0d0e11] rounded-[14px] flex items-center justify-center">
              <Leaf className="w-6 h-6 text-[#FF3E00] fill-[#FF3E00]/10 animate-pulse" />
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -130;
          }
        }
      `}</style>
    </div>
  );
}
