import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InteractiveMenu from './components/InteractiveMenu';
import ChefSection from './components/ChefSection';
import WineCollection from './components/WineCollection';
import Reservations from './components/Reservations';
import GallerySection from './components/GallerySection';
import EventsSection from './components/EventsSection';
import AboutSection from './components/AboutSection';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';
import { TESTIMONIALS } from './data';
import { Star, ArrowRight, Quote, Sparkles, MapPin, Phone, Award } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isReservationsOpen, setIsReservationsOpen] = useState(false);
  
  // Custom mouse follower coordinates state
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorHovered, setCursorHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#f5f5f5] overflow-x-hidden selection:bg-[#c5a880]/30 selection:text-white">
      {/* Cinematic Custom Luxury Cursor (Visible on desktop screens) */}
      <div className="hidden md:block pointer-events-none z-50">
        {/* Core trailing gold dot */}
        <div
          className="fixed w-2 h-2 bg-[#c5a880] rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
          style={{ left: `${mousePosition.x}px`, top: `${mousePosition.y}px` }}
        />
        {/* Outer tracking circle */}
        <div
          className="fixed w-10 h-10 border border-[#c5a880]/40 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
          style={{ 
            left: `${mousePosition.x}px`, 
            top: `${mousePosition.y}px`,
            transform: `translate(-50%, -50%) scale(${cursorHovered ? 1.5 : 1})`,
            borderColor: cursorHovered ? '#f3e7c4' : 'rgba(197, 168, 128, 0.4)'
          }}
        />
      </div>

      {/* Floating Transparent Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenReservations={() => setIsReservationsOpen(true)} 
      />

      {/* Main Content Area with Animated Page Transition */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Cinematic Hero */}
              <Hero 
                onExploreMenu={() => setActiveTab('menu')} 
                onOpenReservations={() => setIsReservationsOpen(true)} 
              />

              {/* Home Highlights Flow */}
              {/* Curated Introductory Philosophy story */}
              <section className="relative py-24 bg-[#0a0a0a] border-t border-[#c5a880]/10">
                <div className="max-w-4xl mx-auto px-6 text-center">
                  <div className="flex items-center justify-center space-x-2 mb-3">
                    <span className="w-6 h-[1px] bg-[#c5a880]/40"></span>
                    <span className="font-mono text-xs tracking-[0.5px] text-[#c5a880] uppercase">The Gastronomic Symphony</span>
                    <span className="w-6 h-[1px] bg-[#c5a880]/40"></span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-5xl text-[#f3e7c4] tracking-wider leading-tight">
                    Where Dark Atmosphere <br />
                    <span className="italic text-white">Meets Golden Radiance</span>
                  </h2>
                  <p className="mt-8 font-sans text-sm md:text-base text-white/60 leading-relaxed font-light max-w-2xl mx-auto">
                    At Maison Aurelia, dining is not merely the consumption of food—it is an ethereal ritual of temperature, texture, and time. Under the guidance of Chef Antoine Blanc, our culinary theater acts as a sanctuary for collectors of rare sensations.
                  </p>
                  <button
                    onClick={() => setActiveTab('about')}
                    className="mt-10 font-mono text-[13px] tracking-[0.35em] text-[#c5a880] hover:text-white uppercase border-b border-[#c5a880] pb-1 hover:border-white transition-all cursor-pointer focus:outline-none"
                    id="explore-heritage-btn"
                  >
                    LEARN OUR LEGACY
                  </button>
                </div>
              </section>

              {/* Immersive menu preview highlight block */}
              <InteractiveMenu />

              {/* Chef Highlight teaser section */}
              <ChefSection />

              {/* Wine Cellar Vault Showcase teaser */}
              <WineCollection />

              {/* Immersive Testimonial Carousel Section */}
              <section className="relative py-24 bg-[#0a0a0a] overflow-hidden border-t border-b border-[#c5a880]/10" id="testimonials-section">
                {/* Floating graphic gold crown */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03] select-none text-[#c5a880] text-[200px] font-serif font-bold">
                  99
                </div>

                <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
                  <div className="flex items-center justify-center space-x-2 mb-4">
                    <span className="w-6 h-[1px] bg-[#c5a880]/40"></span>
                    <span className="font-mono text-xs tracking-[0.5px] text-[#c5a880] uppercase">CONNOISSEUR BRIEFINGS</span>
                    <span className="w-6 h-[1px] bg-[#c5a880]/40"></span>
                  </div>
                  
                  <h2 className="font-serif text-3xl md:text-5xl text-[#f3e7c4] tracking-wider mb-16">
                    What the Guides Whisper
                  </h2>

                  {/* Horizontal scrolling testimonial list */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((testimonial) => (
                      <div
                        key={testimonial.id}
                        className="bg-[#050505] border border-white/5 p-6 rounded-sm text-left flex flex-col justify-between relative luxury-glow"
                        id={`testimonial-card-${testimonial.id}`}
                      >
                        <Quote className="w-8 h-8 text-[#c5a880]/10 absolute -top-3 -right-3" />
                        <div>
                          {/* Stars */}
                          <div className="flex items-center space-x-1 mb-4 text-[#c5a880]">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-[#c5a880]" />
                            ))}
                          </div>
                          
                          <p className="font-serif text-xs italic text-[#f3e7c4]/80 leading-relaxed mb-6">
                            "{testimonial.comment}"
                          </p>
                        </div>

                        <div className="pt-4 border-t border-white/5">
                          <span className="font-serif text-sm text-white font-medium block">
                            {testimonial.name}
                          </span>
                          <span className="font-mono text-[13px] text-[#c5a880]/60 tracking-wider block mt-0.5">
                            {testimonial.role} — {testimonial.date}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Grand michelin award display */}
                  <div className="mt-16 pt-12 border-t border-white/5 flex flex-col items-center">
                    <Award className="w-10 h-10 text-[#c5a880] animate-pulse mb-3" />
                    <span className="font-serif text-lg text-white font-medium">Three Michelin Stars Since 2023</span>
                    <span className="font-mono text-[13px] text-white/40 tracking-[0.5px] uppercase mt-1">THE ABSOLUTE PINNACLE OF GASTRONOMY</span>
                  </div>

                </div>
              </section>

              {/* Private events highlight card block */}
              <EventsSection />

              {/* Quick booking CTA footer bar */}
              <section className="relative py-20 bg-black text-center border-t border-[#c5a880]/15">
                <div className="max-w-3xl mx-auto px-6">
                  <span className="font-mono text-[13px] tracking-[0.5px] text-[#c5a880] uppercase block mb-1">
                    Begin the Chronicle
                  </span>
                  <h3 className="font-serif text-3xl md:text-5xl text-[#f3e7c4] mb-8 leading-tight">
                    Securing an Evening <br />
                    <span className="italic text-white">Under the Spotlight</span>
                  </h3>
                  <button
                    onClick={() => setIsReservationsOpen(true)}
                    className="px-10 py-4 bg-[#c5a880] hover:bg-[#d1b790] text-black font-mono text-[13px] tracking-[0.5px] font-bold rounded-sm shadow-xl shadow-black transition-colors focus:outline-none cursor-pointer"
                    id="home-footer-reserve-btn"
                  >
                    BOOK SEATING EXPERIENCE
                  </button>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <InteractiveMenu />
            </motion.div>
          )}

          {activeTab === 'cellar' && (
            <motion.div
              key="cellar"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <WineCollection />
            </motion.div>
          )}

          {activeTab === 'chef' && (
            <motion.div
              key="chef"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <ChefSection />
            </motion.div>
          )}

          {activeTab === 'events' && (
            <motion.div
              key="events"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <EventsSection />
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <GallerySection />
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <AboutSection />
            </motion.div>
          )}

          {activeTab === 'blog' && (
            <motion.div
              key="blog"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <BlogSection />
            </motion.div>
          )}

          {activeTab === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <ContactSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Persistent Footer with location/links */}
      <footer className="relative z-10 bg-[#050505] border-t border-white/5 py-12 text-center text-white/40 text-[13px] font-mono tracking-widest uppercase">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-[#f3e7c4] text-sm tracking-[0.25em] font-serif">MAISON AURELIA</span>
            <span className="text-[8px] text-[#c5a880]/60 tracking-[0.5px] mt-1">MICHELIN STARRED FINE DINING</span>
          </div>
          
          <div className="flex gap-6">
            <button onClick={() => setActiveTab('menu')} className="hover:text-[#c5a880] transition-colors focus:outline-none">Tasting Menu</button>
            <button onClick={() => setActiveTab('cellar')} className="hover:text-[#c5a880] transition-colors focus:outline-none">Wine Cellar</button>
            <button onClick={() => setActiveTab('contact')} className="hover:text-[#c5a880] transition-colors focus:outline-none">Concierge</button>
          </div>

          <div className="text-center md:text-right">
            <span>© 2026 MAISON AURELIA. All rights reserved.</span>
          </div>
        </div>
      </footer>

      {/* Immersive Reservation Form Slider Overlay Modal */}
      <AnimatePresence>
        {isReservationsOpen && (
          <Reservations 
            isOpen={isReservationsOpen} 
            onClose={() => setIsReservationsOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
