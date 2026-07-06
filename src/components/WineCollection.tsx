import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WINE_ITEMS } from '../data';
import { WineItem } from '../types';
import { Wine, Sparkles, Award, ArrowUpRight, HelpCircle, Compass } from 'lucide-react';

export default function WineCollection() {
  const [selectedType, setSelectedType] = useState<'all' | 'red' | 'white' | 'champagne'>('all');
  const [activeWine, setActiveWine] = useState<WineItem | null>(WINE_ITEMS[0]);

  const filteredWines = selectedType === 'all'
    ? WINE_ITEMS
    : WINE_ITEMS.filter((wine) => wine.type === selectedType);

  return (
    <section className="relative py-24 bg-[#050505] overflow-hidden border-t border-[#c5a880]/10" id="wine-cellar-section">
      {/* Decorative Cellar Background overlay */}
      <div className="absolute inset-0 z-0 opacity-15">
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&q=80&w=1200')` }}
        />
        <div className="absolute inset-0 bg-[#050505] via-[#050505]/90 to-[#050505]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <span className="w-8 h-[1px] bg-[#c5a880]/40"></span>
            <span className="font-mono text-xs tracking-[0.5px] text-[#c5a880] uppercase">The Subterranean Vault</span>
            <span className="w-8 h-[1px] bg-[#c5a880]/40"></span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-[#f3e7c4] tracking-wider">
            Our Curated Wine Collection
          </h2>
          <p className="mt-4 font-sans text-xs md:text-sm text-[#f5f5f5]/60 max-w-lg mx-auto font-light leading-relaxed">
            Over 400 vintages protected at a constant 14°C and 70% humidity inside our cast-iron gated cellar sanctuary.
          </p>
        </div>

        {/* Vintage Filters */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
          {([
            { id: 'all', label: 'ALL VINTAGES' },
            { id: 'champagne', label: 'CHAMPAGNE & SPARKLING' },
            { id: 'white', label: 'WHITE RESERVE' },
            { id: 'red', label: 'RED GRAND CRU' }
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setSelectedType(tab.id);
                // Auto-set first item of the new filter as active
                const filtered = tab.id === 'all' ? WINE_ITEMS : WINE_ITEMS.filter(w => w.type === tab.id);
                if (filtered.length > 0) setActiveWine(filtered[0]);
              }}
              className={`px-4 py-2 border rounded-full font-mono text-[13px] md:text-[13px] tracking-widest transition-all duration-500 focus:outline-none cursor-pointer uppercase ${
                selectedType === tab.id
                  ? 'bg-[#c5a880] border-[#c5a880] text-black font-semibold shadow-lg shadow-[#c5a880]/10'
                  : 'bg-transparent border-white/5 text-white/50 hover:text-[#c5a880] hover:border-[#c5a880]/40'
              }`}
              id={`wine-filter-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Split Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Wine Picker List (L: 5 cols) */}
          <div className="lg:col-span-5 space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence mode="popLayout">
              {filteredWines.map((wine) => (
                <motion.button
                  key={wine.id}
                  layout
                  onClick={() => setActiveWine(wine)}
                  className={`w-full text-left p-5 border rounded-sm transition-all duration-500 flex justify-between items-center focus:outline-none cursor-pointer ${
                    activeWine?.id === wine.id
                      ? 'bg-[#110e0a]/90 border-[#c5a880] shadow-md shadow-[#c5a880]/5'
                      : 'bg-[#090909]/40 border-white/5 hover:border-[#c5a880]/30'
                  }`}
                  id={`wine-picker-item-${wine.id}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-2.5 rounded-full ${activeWine?.id === wine.id ? 'bg-[#c5a880]/10 text-[#c5a880]' : 'bg-white/5 text-white/40'}`}>
                      <Wine className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block mb-1">
                        {wine.vintage} — {wine.region.split(',')[0]}
                      </span>
                      <span className="font-serif text-sm text-white font-medium block leading-tight">
                        {wine.name}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right flex flex-col items-end">
                    <span className="bg-black border border-[#c5a880]/20 px-2 py-0.5 rounded-sm font-mono text-[8px] text-[#c5a880] mb-1 font-bold">
                      {wine.rating}
                    </span>
                    <span className="font-mono text-[13px] text-white/50">${wine.price}</span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          {/* Interactive Sommelier Narrative (R: 7 cols) */}
          <div className="lg:col-span-7 flex">
            <AnimatePresence mode="wait">
              {activeWine && (
                <motion.div
                  key={activeWine.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full bg-[#0a0a0a] border border-[#c5a880]/20 rounded-sm p-8 flex flex-col justify-between relative luxury-glow-intense"
                  id="wine-active-showcase"
                >
                  {/* Decorative gold background stamp */}
                  <div className="absolute top-8 right-8 pointer-events-none opacity-5 font-serif text-[120px] font-bold leading-none select-none text-[#c5a880]">
                    {activeWine.vintage}
                  </div>

                  <div>
                    {/* Header Spec Tags */}
                    <div className="flex flex-wrap items-center gap-3 mb-6">
                      <span className="px-3 py-1 bg-[#c5a880]/10 border border-[#c5a880]/30 rounded-full font-mono text-[13px] text-[#c5a880] tracking-widest uppercase">
                        {activeWine.type} Reserve
                      </span>
                      <span className="font-mono text-[13px] text-white/50 tracking-widest uppercase">
                        Origin: {activeWine.region}
                      </span>
                    </div>

                    {/* Wine Title */}
                    <h3 className="font-serif text-2xl md:text-3xl text-[#f3e7c4] mb-4 leading-tight max-w-md">
                      {activeWine.name}
                    </h3>

                    {/* Wine Description */}
                    <p className="font-sans text-xs md:text-sm text-[#f5f5f5]/70 leading-relaxed font-light mb-8 max-w-xl">
                      {activeWine.description}
                    </p>

                    {/* Rating and Sommelier Pairing recommendation */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/5">
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Award className="w-4 h-4 text-[#c5a880]" />
                          <span className="font-mono text-[13px] tracking-[0.3px] text-white/50 uppercase font-bold">
                            CRITIC EVALUATION
                          </span>
                        </div>
                        <p className="font-serif text-lg text-[#f3e7c4] font-medium">
                          {activeWine.rating}
                        </p>
                        <p className="font-mono text-[8px] text-white/30 tracking-widest uppercase mt-1">
                          Parker / Wine Spectator
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Wine className="w-4 h-4 text-[#c5a880]" />
                          <span className="font-mono text-[13px] tracking-[0.3px] text-white/50 uppercase font-bold">
                            SOMMELIER SUGGESTION
                          </span>
                        </div>
                        <p className="font-sans text-xs text-white/80 leading-relaxed font-light">
                          {activeWine.pairingNotes}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Sommelier Dialogue quote line */}
                  <div className="mt-8 pt-6 border-t border-white/5 flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-cover bg-center border border-[#c5a880]/30" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=100')` }} />
                    <div>
                      <span className="font-mono text-[8px] tracking-widest text-[#c5a880] uppercase block">Jean-Louis Dupoint, Sommelier</span>
                      <span className="font-serif text-xs italic text-[#f3e7c4]/80">"This vintage is showing incredible secondary complexity right now. We decant under pristine crystal parameters."</span>
                    </div>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
