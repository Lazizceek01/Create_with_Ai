import { Shield, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function CardAct() {
  return (
    <div className="bg-[#0b0c0e]/80 border border-neutral-800/80 rounded-3xl p-6 flex flex-col justify-between h-[380px] card-glow-accent relative overflow-hidden group hover:border-[#FF3E00]/30 transition-all duration-500">
      {/* Glow Effect on Hover */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#FF3E00]/10 rounded-full blur-2xl group-hover:bg-[#FF3E00]/20 transition-all duration-500 pointer-events-none" />

      <div>
        {/* Header Icon */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#FF3E00]/8 border border-[#FF3E00]/20 flex items-center justify-center shadow-[0_0_15px_rgba(255,62,0,0.1)]">
            <Shield className="w-5 h-5 text-[#FF3E00]" />
          </div>
          <h3 className="text-white font-sans font-semibold text-lg">Act with confidence</h3>
        </div>

        {/* Description */}
        <p className="text-neutral-400 text-sm font-sans leading-relaxed">
          Built-in governance and privacy so your team can move fast, without risk.
        </p>
      </div>

      {/* Interactive Visual Area */}
      <div className="relative w-full h-[180px] bg-black/40 border border-neutral-800/40 rounded-2xl flex items-center justify-center overflow-hidden">
        {/* SVG background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:14px_14px] z-0" />

        {/* Radar Rings Container */}
        <div className="relative w-40 h-40 flex items-center justify-center z-10">
          {/* Sweeping line */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF3E00]/15 to-transparent origin-center animate-[spin_6s_linear_infinite] pointer-events-none" />

          {/* Concentric Circle 1 (Outer) */}
          <div className="absolute w-36 h-36 rounded-full border border-[#FF3E00]/10 flex items-center justify-center">
            {/* Outer Ring Dot */}
            <div className="absolute top-[20px] left-[20px] w-1.5 h-1.5 bg-[#FF3E00] rounded-full shadow-[0_0_8px_rgba(255,62,0,0.8)] animate-pulse" />
            <div className="absolute bottom-[20px] right-[25px] w-1.5 h-1.5 bg-[#FF3E00] rounded-full shadow-[0_0_8px_rgba(255,62,0,0.8)] animate-pulse" />

            {/* Concentric Circle 2 */}
            <div className="absolute w-26 h-26 rounded-full border border-[#FF3E00]/15 flex items-center justify-center">
              {/* Mid Ring Dot */}
              <div className="absolute top-[8px] right-[32px] w-1.5 h-1.5 bg-[#FF3E00]/80 rounded-full shadow-[0_0_6px_rgba(255,62,0,0.6)]" />
              <div className="absolute bottom-[44px] left-[4px] w-1.5 h-1.5 bg-[#ff6a3d]/80 rounded-full shadow-[0_0_6px_rgba(255,106,61,0.6)]" />

              {/* Concentric Circle 3 (Inner) */}
              <div className="absolute w-16 h-16 rounded-full border border-[#FF3E00]/25 flex items-center justify-center" />
            </div>
          </div>

          {/* Central Protected Shield Node */}
          <div className="relative z-20">
            {/* Ambient pulse glow behind the shield */}
            <div className="absolute inset-0 bg-[#FF3E00]/20 blur-lg rounded-full scale-150 animate-pulse" />
            
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              className="w-11 h-11 rounded-full bg-[#FF3E00]/20 border border-[#FF3E00]/40 flex items-center justify-center shadow-[0_0_20px_rgba(255,62,0,0.25)] cursor-pointer"
            >
              <ShieldCheck className="w-5.5 h-5.5 text-[#FF3E00] fill-[#FF3E00]/10" />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
