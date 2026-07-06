import { motion } from 'motion/react';
import { Compass, Sparkles, MapPin, ChevronDown, Award } from 'lucide-react';

interface HeroProps {
  onExploreMenu: () => void;
  onOpenReservations: () => void;
}

export default function Hero({ onExploreMenu, onOpenReservations }: HeroProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black" id="hero-section">
      {/* Background Image with parallax motion & dark overlays */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 scale-105 transition-all duration-[10000ms] ease-out-sine transform scale-100"
          style={{ 
            backgroundImage: `url('/src/assets/images/luxury_hero_plating_1783236569641.jpg')`,
            backgroundAttachment: 'fixed',
          }}
        />
        {/* Soft elegant vignette gradient overlays to keep contrast crisp */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]/80" />
      </div>

      {/* Floating subtle ambient gold orbs for cinematic luxury feel */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-[#c5a880]/5 blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-[#9e7f56]/5 blur-[150px] pointer-events-none animate-pulse-slow"></div>

      {/* Hero content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-32 pb-12 flex flex-col items-center">
        {/* Subtle Luxury Badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.1 }}
          className="flex items-center space-x-3 mb-3 bg-black/60 backdrop-blur-md px-4 py-2 border border-[#c5a880]/15 rounded-full"
        >
          <Award className="w-3.5 h-3.5 text-[#c5a880] animate-pulse" />
          <span className="font-mono text-[13px] tracking-[0.4px] text-[#f3e7c4] uppercase">
            BEST OF Gastronomy 2026 Winner
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#c5a880]"></span>
          <span className="font-mono text-[13px] tracking-[0.4px] text-[#c5a880]/80">
            THREE MICHELIN STARS
          </span>
        </motion.div>

        {/* Cinematic Main Heading with Elegant Typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="relative"
        >
          {/* Decorative flourish line */}
          <div className="w-12 h-[1px] bg-[#c5a880]/40 mx-auto mb-2" />
          
          <h1 className="font-serif text-5xl md:text-8xl tracking-[0.2px] text-[#f3e7c4] leading-none font-bold">
            An Symphony <br />
            <span className="font-serif italic text-white font-semibold mt-2 block">
              of Dark Alchemy
            </span>
          </h1>

          <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#c5a880]/40 to-transparent mx-auto mt-3" />
        </motion.div>

        {/* Description & Ambience setting */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.6 }}
          className="mt-3 font-sans text-sm md:text-base text-[#f5f5f5]/70 max-w-xl leading-relaxed tracking-wide font-light"
        >
          Welcome to Maison Aurelia. A subterranean sanctuary where ultra-premium local ingredients, advanced molecular techniques, and rare vintages converge into a profound sensory ritual.
        </motion.p>

        {/* Live Reservation Indicator / Micro detail */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-4 flex items-center gap-1.5 text-[#c5a880]/80 font-mono text-[13px] tracking-widest"
        >
          <span className="inline-block w-1.5 h-1.5 bg-[#49c470] rounded-full animate-ping"></span>
          <span>TONIGHT'S SERVICE: SELECT SEATING STILL AVAILABLE</span>
        </motion.div>

        {/* Interactive Luxury Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5 w-full max-w-md"
        >
          <button
            onClick={onExploreMenu}
            className="w-full sm:w-auto px-3 min-w-[200px] py-4 border border-[#c5a880]/60 hover:border-[#c5a880] text-[#c5a880] hover:text-white font-mono text-[14px] tracking-[0.3px]  transition-all duration-500 rounded-sm hover:shadow-lg hover:shadow-[#c5a880]/10 focus:outline-none bg-black/40 hover:bg-[#c5a880]/5 cursor-pointer"
            id="hero-menu-btn"
          >
            DISCOVER THE MENU
          </button>
          
          <button
            onClick={onOpenReservations}
            className="w-full sm:w-auto px-3 min-w-[200px] py-4 bg-gradient-to-r from-[#c5a880] to-[#b19163] hover:from-[#d1b790] hover:to-[#c5a880] text-black font-mono text-[14px] tracking-[0.3px] font-semibold transition-all duration-500 rounded-sm shadow-xl shadow-black hover:shadow-[#c5a880]/15 focus:outline-none cursor-pointer"
            id="hero-reserve-btn"
          >
            BOOK THE EXPERIENCE
          </button>
        </motion.div>
      </div>

      {/* Exquisite Corner Frameworks */}
      <div className="absolute top-8 left-8 border-t border-l border-[#c5a880]/10 w-8 h-8 pointer-events-none hidden md:block"></div>
      <div className="absolute top-8 right-8 border-t border-r border-[#c5a880]/10 w-8 h-8 pointer-events-none hidden md:block"></div>
      <div className="absolute bottom-8 left-8 border-b border-l border-[#c5a880]/10 w-8 h-8 pointer-events-none hidden md:block"></div>
      <div className="absolute bottom-8 right-8 border-b border-r border-[#c5a880]/10 w-8 h-8 pointer-events-none hidden md:block"></div>
    </div>
  );
}
