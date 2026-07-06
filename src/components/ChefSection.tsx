import { motion } from 'motion/react';
import { Sparkles, Trophy, Quote, Feather } from 'lucide-react';

export default function ChefSection() {
  const milestones = [
    { year: '2016', event: 'Awarded Young Chef of the Year in Paris' },
    { year: '2019', event: 'Opened Maison Aurelia in Tokyo, earning first Michelin Star' },
    { year: '2023', event: 'Unveiled Maison Aurelia Paris with three instant Stars' },
  ];

  return (
    <section className="relative py-24 bg-[#0a0a0a] overflow-hidden" id="chef-section">
      {/* Background soft lighting and abstract glowing elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#c5a880]/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Chef Image Column with artistic frame and float animation */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[3/4] rounded-sm overflow-hidden border border-[#c5a880]/30 luxury-glow-intense group"
              id="chef-portrait-container"
            >
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800"
                alt="Executive Chef Antoine Blanc"
                className="w-full h-full object-cover transition-transform duration-[4000ms] ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Elegant Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              
              {/* Bottom tag overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/80 backdrop-blur-md border border-[#c5a880]/25 rounded-sm">
                <span className="font-mono text-[8px] tracking-[0.5px] text-[#c5a880] uppercase block mb-1">
                  EXECUTIVE CHEF & FOUNDER
                </span>
                <span className="font-serif text-lg text-white font-medium">
                  Antoine Blanc
                </span>
              </div>
            </motion.div>
          </div>

          {/* Chef Philosophy & Details Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Subtle Label */}
            <div className="flex items-center space-x-2 mb-3">
              <span className="w-6 h-[1px] bg-[#c5a880]/40"></span>
              <span className="font-mono text-xs tracking-[0.5px] text-[#c5a880] uppercase">The Visionary</span>
            </div>

            <h2 className="font-serif text-3xl md:text-5xl text-[#f3e7c4] tracking-wider mb-6">
              Our Culinary Alchemist
            </h2>

            {/* Quote Block with absolute elegant decoration */}
            <div className="relative mb-8 bg-[#110e0a] p-6 border-l border-[#c5a880] rounded-r-sm">
              <Quote className="absolute -top-3 -right-3 w-12 h-12 text-[#c5a880]/5" />
              <p className="font-serif text-base italic text-[#f3e7c4]/90 leading-relaxed">
                "I do not view cooking as a technique, but as a translation. We translate the cold wind of the Chilean channels, the volcanic depth of Miyazaki soils, and the ancient wisdom of Bordeaux cellars into a single bite of perfect presence."
              </p>
              <span className="font-mono text-[13px] tracking-widest text-[#c5a880]/70 uppercase mt-4 block">
                — CHEF ANTOINE BLANC
              </span>
            </div>

            {/* Philosophy description */}
            <p className="font-sans text-xs md:text-sm text-[#f5f5f5]/60 leading-relaxed font-light mb-8">
              Chef Antoine's philosophy revolves around dry-aging processes using solid pink Himalayan salt chambers, natural cell structural expansion using cryogenic shock freezing, and flavor mapping that respects both raw heritage and modern molecular physics.
            </p>

            {/* Culinary Milestones Timeline */}
            <div>
              <h3 className="font-mono text-[13px] tracking-[0.5px] text-white/50 uppercase mb-4 flex items-center gap-2">
                <Trophy className="w-3.5 h-3.5 text-[#c5a880]" />
                HONOURS & CHRONICLES
              </h3>
              
              <div className="space-y-4">
                {milestones.map((milestone, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.8 }}
                    className="flex items-start space-x-4 border-b border-white/5 pb-3"
                    id={`chef-milestone-${idx}`}
                  >
                    <span className="font-mono text-xs text-[#c5a880] font-bold tracking-widest w-12 pt-0.5">
                      {milestone.year}
                    </span>
                    <span className="font-sans text-xs text-[#f5f5f5]/80 leading-relaxed font-light">
                      {milestone.event}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
