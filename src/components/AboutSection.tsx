import { motion } from 'motion/react';
import { Sparkles, Compass, Shield, Award } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="relative py-24 bg-[#0a0a0a] border-t border-[#c5a880]/10" id="about-section">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Split Layout Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Legacy Narrative (7 cols) */}
          <div className="lg:col-span-7">
            <div className="flex items-center space-x-2 mb-3">
              <span className="w-6 h-[1px] bg-[#c5a880]/40"></span>
              <span className="font-mono text-xs tracking-[0.5px] text-[#c5a880] uppercase">OUR LEGACY & PATH</span>
            </div>

            <h2 className="font-serif text-3xl md:text-5xl text-[#f3e7c4] tracking-wider mb-8">
              Constructing an Epicurean Monument
            </h2>

            <div className="space-y-6 font-sans text-xs md:text-sm text-[#f5f5f5]/60 leading-relaxed font-light">
              <p>
                Founded in 2012 by master-gastronomist Chef Antoine Blanc, <strong className="text-[#f3e7c4] font-medium">Maison Aurelia</strong> has evolved from a quiet 8-seat Tokyo experimental counter into a global culinary sanctuary. We seek to challenge standard culinary dogma by combining classical French culinary architecture with pioneering molecular research.
              </p>
              
              <p>
                We do not believe in masking ingredients with heavy reductions or unnecessary garnish. Instead, we use state-of-the-art thermal modeling, ultrasonic extraction, and হিমালয়ান dry-aging salt chambers to isolate and elevate the natural molecular properties of our proteins and local farm crops.
              </p>

              <p>
                Our organic produce is harvested daily at dawn from a private bio-dynamic greenhouse garden located precisely 14 miles east of our kitchen. By cultivating our own heirloom variants of baby vegetables, micro herbs, and edible orangerie orchids, we guarantee a level of purity that cannot be sourced on standard commercial fields.
              </p>
            </div>

            {/* Core Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/5">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-[#c5a880]">
                  <Award className="w-4 h-4" />
                  <span className="font-mono text-[13px] tracking-widest uppercase font-bold">THREE STARS</span>
                </div>
                <p className="font-sans text-[13px] text-white/40 leading-relaxed font-light">
                  Sustained Michelin Guide recognition for culinary purity.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-[#c5a880]">
                  <Compass className="w-4 h-4" />
                  <span className="font-mono text-[13px] tracking-widest uppercase font-bold">BIO-DYNAMIC</span>
                </div>
                <p className="font-sans text-[13px] text-white/40 leading-relaxed font-light">
                  100% of our botanicals are farmed in our private estate greenhouse.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-[#c5a880]">
                  <Shield className="w-4 h-4" />
                  <span className="font-mono text-[13px] tracking-widest uppercase font-bold">100% SECURE</span>
                </div>
                <p className="font-sans text-[13px] text-white/40 leading-relaxed font-light">
                  Strictly limited seating density for extreme acoustic and visual privacy.
                </p>
              </div>
            </div>

          </div>

          {/* Collage Images (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-[#c5a880]/20 luxury-glow-intense">
              <img
                src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800"
                alt="Dining Room Ambiance Collage"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
              
              {/* Overlay quote badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/90 border border-[#c5a880]/15 rounded-sm">
                <span className="font-serif text-sm italic text-[#f3e7c4] block">
                  "Symmetry is our god, temperature is our catalyst."
                </span>
                <span className="font-mono text-[8px] tracking-widest text-white/40 uppercase block mt-1">
                  — Maison Aurelia Manifesto
                </span>
              </div>
            </div>

            {/* Micro decorative coordinates */}
            <div className="absolute -bottom-8 -left-4 font-mono text-[8px] text-[#c5a880]/40 tracking-widest uppercase hidden md:block">
              LAT 35.6762° N / LON 139.6503° E
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
