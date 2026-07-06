import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, CalendarDays, Sparkles, ChevronDown } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenReservations: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onOpenReservations }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'MAISON' },
    { id: 'menu', label: 'THE MENU' },
    { id: 'cellar', label: 'THE CELLAR' },
    { id: 'chef', label: 'THE CHEF' },
    { id: 'events', label: 'PRIVATE SALONS' },
    { id: 'gallery', label: 'GALLERY' },
    { id: 'about', label: 'HERITAGE' },
    { id: 'blog', label: 'JOURNAL' },
    { id: 'contact', label: 'CONCIERGE' },
  ];

  const primaryNavItems = navItems.filter((item) =>
    ['home', 'menu', 'cellar', 'events'].includes(item.id)
  );
  const secondaryNavItems = navItems.filter((item) =>
    ['chef', 'gallery', 'about', 'blog', 'contact'].includes(item.id)
  );
  const isSecondaryActive = secondaryNavItems.some((item) => item.id === activeTab);

  const handleNavigation = (tab: string) => {
    setActiveTab(tab);
    setIsSubMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-[#050505]/95 backdrop-blur-md border-b border-[#c5a880]/15 py-4 shadow-xl shadow-black/40' 
            : 'bg-gradient-to-b from-black/80 to-transparent py-6'
        }`}
        id="luxury-navbar"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo / Brand */}
          <button
            onClick={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center space-x-2 group focus:outline-none"
            id="nav-logo-btn"
          >
            <div className="relative flex items-center justify-center w-9 h-9 border border-[#c5a880]/30 rounded-full group-hover:border-[#c5a880] transition-colors duration-500">
              <Sparkles className="w-4 h-4 text-[#c5a880] group-hover:rotate-12 transition-transform duration-500" />
              <div className="absolute inset-0 rounded-full border border-dashed border-[#c5a880]/10 animate-spin-slow"></div>
            </div>
            <div className="flex flex-col items-start leading-none">
              <span className="font-serif text-lg tracking-[0.25em] text-[#f3e7c4] group-hover:text-[#c5a880] transition-colors duration-500">
                MAISON AURELIA
              </span>
              <span className="font-mono text-[8px] tracking-[0.4px] text-[#c5a880]/60 mt-1">
                MICHELIN STARRED
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {primaryNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className="relative py-2 font-mono text-[13px] tracking-[0.25em] text-[#f5f5f5]/80 hover:text-[#c5a880] transition-colors duration-300 focus:outline-none cursor-pointer group"
                id={`nav-item-${item.id}`}
              >
                <span>{item.label}</span>
                {activeTab === item.id && (
                  <motion.div
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a880] to-transparent"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-[#c5a880] group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
              </button>
            ))}

            <div
              className="relative"
              onMouseEnter={() => setIsSubMenuOpen(true)}
              onMouseLeave={() => setIsSubMenuOpen(false)}
            >
              <button
                onClick={() => setIsSubMenuOpen((isOpen) => !isOpen)}
                onFocus={() => setIsSubMenuOpen(true)}
                className={`relative py-2 font-mono text-[13px] tracking-[0.25em] transition-colors duration-300 focus:outline-none cursor-pointer group flex items-center gap-2 ${
                  isSecondaryActive ? 'text-[#c5a880]' : 'text-[#f5f5f5]/80 hover:text-[#c5a880]'
                }`}
                aria-expanded={isSubMenuOpen}
                aria-haspopup="menu"
                id="nav-submenu-trigger"
              >
                <span>EXPLORE</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    isSubMenuOpen ? 'rotate-180 text-[#c5a880]' : ''
                  }`}
                />
                {isSecondaryActive && (
                  <motion.div
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a880] to-transparent"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-[#c5a880] group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
              </button>

              <AnimatePresence>
                {isSubMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="absolute right-0 top-full mt-4 w-64 overflow-hidden rounded-sm border border-[#c5a880]/20 bg-[#050505]/95 shadow-2xl shadow-black/70 backdrop-blur-xl"
                    role="menu"
                    id="desktop-nav-submenu"
                  >
                    <div className="border-b border-[#c5a880]/10 px-4 py-3">
                      <span className="font-serif text-xs italic tracking-widest text-[#c5a880]">
                        The House
                      </span>
                    </div>
                    <div className="py-2">
                      {secondaryNavItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => handleNavigation(item.id)}
                          className={`flex w-full items-center justify-between px-4 py-3 text-left font-mono text-[13px] tracking-[0.22em] transition-colors duration-300 focus:outline-none ${
                            activeTab === item.id
                              ? 'bg-[#c5a880]/10 text-[#f3e7c4]'
                              : 'text-white/70 hover:bg-white/[0.04] hover:text-[#c5a880]'
                          }`}
                          role="menuitem"
                          id={`nav-submenu-item-${item.id}`}
                        >
                          <span>{item.label}</span>
                          {activeTab === item.id && <span className="h-1 w-1 rounded-full bg-[#c5a880]" />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Call to Action Reservation Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={onOpenReservations}
              className="relative px-6 py-2.5 overflow-hidden group border border-[#c5a880]/30 hover:border-[#c5a880] transition-all duration-500 rounded-sm bg-gradient-to-r from-[#110e0a] to-[#1e170f] shadow-lg shadow-black/50"
              id="nav-reserve-btn"
            >
              <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white/10 rotate-12 group-hover:-translate-x-40 ease"></span>
              <span className="relative font-mono text-[14px] tracking-[0.3px] text-[#f3e7c4] group-hover:text-white transition-colors duration-300 flex items-center gap-2">
                <CalendarDays className="w-3.5 h-3.5 text-[#c5a880]" />
                RESERVE A TABLE
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center space-x-3">
            <button
              onClick={onOpenReservations}
              className="p-2 border border-[#c5a880]/20 rounded-sm text-[#c5a880]"
              title="Quick Reserve"
              id="mobile-quick-reserve"
            >
              <CalendarDays className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 border border-white/10 rounded-sm text-white focus:outline-none"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 text-[#c5a880]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Slide-Over */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/95 z-40 lg:hidden flex flex-col justify-center items-center"
            id="mobile-navigation-overlay"
          >
            <div className="absolute top-24 left-6 right-6 border-t border-b border-[#c5a880]/15 py-4 text-center">
              <span className="font-serif text-[#c5a880] tracking-widest text-xs italic">
                Symphony of Culinary Alchemy
              </span>
            </div>

            <div className="flex flex-col space-y-6 text-center">
              {navItems.map((item, idx) => (
                <motion.button
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ delay: idx * 0.05, ease: 'easeOut' }}
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`font-serif text-2xl tracking-widest focus:outline-none ${
                    activeTab === item.id ? 'text-[#c5a880] italic' : 'text-white/80'
                  }`}
                  id={`mobile-nav-item-${item.id}`}
                >
                  {item.label}
                </motion.button>
              ))}

              <motion.button
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenReservations();
                }}
                className="mt-6 px-8 py-3 bg-[#c5a880] text-black font-mono text-xs tracking-[0.25em] font-bold rounded-sm shadow-xl shadow-black/80"
                id="mobile-nav-reserve-btn"
              >
                BOOK THE EXPERIENCE
              </motion.button>
            </div>

            <div className="absolute bottom-8 text-center font-mono text-[13px] text-[#c5a880]/50 tracking-[0.3em]">
              TO PLACE A RE-ENGAGEMENT: +1 (555) 700-0808
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
