import { motion } from 'motion/react';
import { ArrowRight, Flame, Leaf, Sparkles, Wine } from 'lucide-react';

const menuHighlights = [
  {
    title: 'Caviar & Pearl',
    description: 'Oscietra caviar, smoked potato pavé, and chilled champagne pearls.',
    icon: Sparkles,
  },
  {
    title: 'Fire-Kissed Venison',
    description: 'Black garlic glaze, charred leek confit, and wild mushroom jus.',
    icon: Flame,
  },
  {
    title: 'Verdant Reverie',
    description: 'Heirloom garden botanicals with citrus oil and basil espuma.',
    icon: Leaf,
  },
  {
    title: 'Cellar Reserve',
    description: 'A limited pour of aged Pinot Noir with truffle beurre blanc.',
    icon: Wine,
  },
];

export default function InteractiveMenu() {
  return (
    <section className="relative overflow-hidden bg-[#070707] py-24 px-6 sm:px-8 lg:px-12 border-t border-b border-[#c5a880]/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(197,168,128,0.12),_transparent_42%)]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[13px] uppercase tracking-[0.35em] text-[#c5a880]">
              Signature tasting experience
            </p>
            <h2 className="font-serif text-3xl text-[#f3e7c4] sm:text-4xl lg:text-5xl">
              A menu composed like a midnight symphony.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 self-start font-mono text-[13px] uppercase tracking-[0.5px] text-[#f3e7c4] transition hover:text-[#c5a880]"
          >
            Reserve a tasting
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {menuHighlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="rounded-sm border border-white/10 bg-[#0d0d0d] p-6 shadow-[0_0_40px_rgba(0,0,0,0.35)]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#c5a880]/30 bg-[#c5a880]/10 text-[#c5a880]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-3 font-serif text-xl text-[#f3e7c4]">{item.title}</h3>
                <p className="font-sans text-sm leading-7 text-white/65">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
