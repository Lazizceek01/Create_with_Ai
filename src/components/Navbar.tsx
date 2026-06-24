import { useState } from "react";
import { Leaf, Menu, X, ArrowRight } from "lucide-react";

interface NavbarProps {
  onGetStarted?: () => void;
  onGoHome?: () => void;
}

export default function Navbar({ onGetStarted, onGoHome }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Product");

  const navItems = ["Product", "Solutions", "Pricing", "Resources", "Company"];

  return (
    <nav className="w-full max-w-6xl mx-auto px-4 pt-6 relative z-50">
      <div className="bg-[#0b0c0e]/85 backdrop-blur-xl border border-neutral-800/80 rounded-full py-2.5 pl-6 pr-3 flex items-center justify-between shadow-2xl transition-all duration-300">
        {/* Logo */}
        <div onClick={onGoHome} className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF3E00] to-[#ff6a3d] flex items-center justify-center shadow-[0_0_15px_rgba(255,62,0,0.3)] group-hover:shadow-[0_0_20px_rgba(255,62,0,0.5)] transition-all duration-300">
            <Leaf className="w-4.5 h-4.5 text-white fill-white/10 group-hover:rotate-12 transition-transform duration-300" />
          </div>
          <span className="text-white font-display font-black tracking-[0.25em] text-sm md:text-base ml-1">
            VERDANT
          </span>
        </div>

        {/* Center Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className="relative py-2 text-[11px] font-sans font-bold uppercase tracking-[0.18em] transition-colors duration-300 cursor-pointer focus:outline-none"
              style={{ color: activeTab === item ? "#FF3E00" : "#a3a3a3" }}
            >
              <span className="hover:text-white transition-colors duration-200">
                {item}
              </span>
              {activeTab === item && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#FF3E00] rounded-full shadow-[0_0_8px_rgba(255,62,0,0.8)]" />
              )}
            </button>
          ))}
        </div>

        {/* Right CTA / Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="px-5 py-2 rounded-full text-[11px] font-sans font-bold uppercase tracking-[0.18em] text-neutral-300 hover:text-white hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-neutral-800/60 cursor-pointer">
            Log in
          </button>
          <button onClick={onGetStarted} className="px-5 py-2.5 rounded-full text-[11px] font-sans font-black uppercase tracking-[0.18em] bg-[#FF3E00] hover:bg-[#ff551f] text-white flex items-center gap-1.5 shadow-[0_0_20px_rgba(255,62,0,0.25)] hover:shadow-[0_0_25px_rgba(255,62,0,0.45)] active:scale-98 transition-all duration-300 cursor-pointer">
            Get Started
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-neutral-400 hover:text-white focus:outline-none cursor-pointer"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-[calc(100%+12px)] left-4 right-4 bg-[#0a0b0d]/95 backdrop-blur-2xl border border-neutral-800 rounded-2xl p-5 flex flex-col gap-4 shadow-3xl z-50">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActiveTab(item);
                  setIsOpen(false);
                }}
                className="w-full text-left py-2.5 px-4 rounded-xl text-xs font-sans font-bold uppercase tracking-[0.18em] flex items-center justify-between transition-colors cursor-pointer"
                style={{
                  backgroundColor: activeTab === item ? "rgba(255, 62, 0, 0.08)" : "transparent",
                  color: activeTab === item ? "#FF3E00" : "#d4d4d4",
                }}
              >
                {item}
                {activeTab === item && <span className="w-2 h-2 bg-[#FF3E00] rounded-full" />}
              </button>
            ))}
          </div>
          <div className="h-[1px] bg-neutral-800/80 my-1" />
          <div className="flex flex-col gap-3">
            <button className="w-full py-3 rounded-xl text-center text-xs font-sans font-bold uppercase tracking-[0.18em] text-neutral-300 border border-neutral-800 bg-[#0f1115] hover:bg-neutral-850 transition-colors cursor-pointer">
              Log in
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                onGetStarted?.();
              }}
              className="w-full py-3.5 rounded-xl text-center text-xs font-sans font-black uppercase tracking-[0.18em] bg-[#FF3E00] text-white flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(255,62,0,0.15)] cursor-pointer"
            >
              Get Started
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
