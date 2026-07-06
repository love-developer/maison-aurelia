import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY } from '../data';
import { GalleryItem } from '../types';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'dishes' | 'ambiance' | 'cellar' | 'kitchen'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = selectedCategory === 'all'
    ? GALLERY
    : GALLERY.filter((item) => item.category === selectedCategory);

  const openLightbox = (id: string) => {
    const idx = GALLERY.findIndex(item => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const nextImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % GALLERY.length);
  };

  const prevImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + GALLERY.length) % GALLERY.length);
  };

  return (
    <section className="relative py-24 bg-[#0a0a0a]" id="gallery-section">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <span className="w-8 h-[1px] bg-[#c5a880]/40"></span>
            <span className="font-mono text-xs tracking-[0.5px] text-[#c5a880] uppercase">Visual Artifacts</span>
            <span className="w-8 h-[1px] bg-[#c5a880]/40"></span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-[#f3e7c4] tracking-wider">
            Atmospheric Gallery
          </h2>
          <p className="mt-4 font-sans text-xs md:text-sm text-[#f5f5f5]/60 max-w-lg mx-auto font-light leading-relaxed">
            Walk with your eyes through our subterranean salon, candlelit vaults, precision line-prep, and molecular plated presentations.
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
          {([
            { id: 'all', label: 'ALL SIGHTS' },
            { id: 'ambiance', label: 'SALON AMBIANCE' },
            { id: 'dishes', label: 'PLATED GASTRONOMY' },
            { id: 'cellar', label: 'THE CELLAR VAULT' },
            { id: 'kitchen', label: 'THE HEARTH LINE' }
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-4 py-2 border rounded-sm font-mono text-[13px] md:text-[13px] tracking-widest transition-all duration-500 focus:outline-none cursor-pointer uppercase ${
                selectedCategory === tab.id
                  ? 'bg-transparent border-[#c5a880] text-[#c5a880] font-semibold'
                  : 'bg-transparent border-white/5 text-white/50 hover:text-white'
              }`}
              id={`gallery-filter-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Masonry/Bento Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[280px]">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              // Custom span based on layout item to make bento rhythm beautiful
              const isLarge = item.aspect === 'landscape' && idx % 3 === 0;
              const isTall = item.aspect === 'portrait';
              
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => openLightbox(item.id)}
                  className={`relative group rounded-sm overflow-hidden border border-[#c5a880]/10 hover:border-[#c5a880]/40 transition-all duration-700 cursor-pointer luxury-glow ${
                    isLarge ? 'sm:col-span-2' : ''
                  } ${isTall ? 'sm:row-span-2' : ''}`}
                  id={`gallery-item-${item.id}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4000ms] ease-out-sine"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle vignette hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6" />

                  {/* Item Text label revealed on hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="font-mono text-[8px] tracking-[0.5px] text-[#c5a880] uppercase block mb-1">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-base text-white font-medium">
                      {item.title}
                    </h4>
                  </div>

                  {/* Corner Expand Button */}
                  <div className="absolute top-4 right-4 p-2 bg-black/60 border border-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Maximize2 className="w-3.5 h-3.5 text-[#c5a880]" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Dynamic Lightbox popup gallery */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeLightbox}
                className="absolute inset-0 bg-black/98 backdrop-blur-md"
              />

              {/* Lightbox Wrapper */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative max-w-5xl w-full flex flex-col items-center z-10"
                id="gallery-lightbox"
              >
                {/* Upper Status controls */}
                <div className="w-full flex items-center justify-between text-white/50 font-mono text-[13px] mb-4 px-4">
                  <span>{GALLERY[lightboxIndex].title.toUpperCase()}</span>
                  <span>{lightboxIndex + 1} / {GALLERY.length}</span>
                </div>

                {/* Main Image viewport */}
                <div className="relative max-h-[72vh] md:max-h-[80vh] w-full flex items-center justify-center rounded-sm overflow-hidden border border-white/5 bg-black">
                  
                  {/* Left slide click trigger */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 z-20 p-3 bg-black/50 hover:bg-black border border-white/10 rounded-full text-white/70 hover:text-white transition-all focus:outline-none cursor-pointer"
                    id="lightbox-prev-btn"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <img
                    src={GALLERY[lightboxIndex].image}
                    alt={GALLERY[lightboxIndex].title}
                    className="max-h-[72vh] md:max-h-[80vh] max-w-full object-contain"
                    referrerPolicy="no-referrer"
                  />

                  {/* Right slide click trigger */}
                  <button
                    onClick={nextImage}
                    className="absolute right-4 z-20 p-3 bg-black/50 hover:bg-black border border-white/10 rounded-full text-white/70 hover:text-white transition-all focus:outline-none cursor-pointer"
                    id="lightbox-next-btn"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Close Button overlay */}
                <button
                  onClick={closeLightbox}
                  className="absolute -top-12 right-0 p-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full focus:outline-none cursor-pointer"
                  id="close-lightbox-btn"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
