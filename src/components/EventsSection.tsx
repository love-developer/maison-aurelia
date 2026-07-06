import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EVENTS } from '../data';
import { EventItem } from '../types';
import { Sparkles, CalendarDays, Clock, Users, ArrowUpRight, CheckCircle, Info, X } from 'lucide-react';

export default function EventsSection() {
  const [activeEvent, setActiveEvent] = useState<EventItem | null>(null);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [isInquiring, setIsInquiring] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) {
      alert('Please complete the inquiry details.');
      return;
    }

    setIsInquiring(true);
    setTimeout(() => {
      setIsInquiring(false);
      setInquirySubmitted(true);
    }, 1500);
  };

  const closeInquiry = () => {
    setActiveEvent(null);
    setInquiryName('');
    setInquiryEmail('');
    setInquirySubmitted(false);
  };

  return (
    <section className="relative py-24 bg-[#050505] border-t border-[#c5a880]/10" id="events-section">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <span className="w-8 h-[1px] bg-[#c5a880]/40"></span>
            <span className="font-mono text-xs tracking-[0.5px] text-[#c5a880] uppercase">EXCLUSIVITY IN SALONS</span>
            <span className="w-8 h-[1px] bg-[#c5a880]/40"></span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-[#f3e7c4] tracking-wider">
            Private Dining & Galas
          </h2>
          <p className="mt-4 font-sans text-xs md:text-sm text-[#f5f5f5]/60 max-w-lg mx-auto font-light leading-relaxed">
            From candlelit subterranean vintage wine banquets to full sensory solstices, we construct custom experiences for the elite collector.
          </p>
        </div>

        {/* Events Layout Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {EVENTS.map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="bg-[#090909]/40 border border-[#c5a880]/10 hover:border-[#c5a880]/30 transition-all duration-500 rounded-sm overflow-hidden flex flex-col h-full luxury-glow"
              id={`event-card-${event.id}`}
            >
              {/* Event Image Banner */}
              <div className="h-64 relative overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-transparent" />
                
                {/* Event Pricing Tag */}
                <div className="absolute bottom-4 left-6 bg-black/80 backdrop-blur-md px-3 py-1 border border-[#c5a880]/20 rounded-sm">
                  <span className="font-mono text-xs text-[#c5a880] font-bold">${event.price}</span>
                  <span className="font-mono text-[8px] text-white/50 tracking-wider ml-1 uppercase">ALL INCLUSIVE</span>
                </div>
              </div>

              {/* Event Details Content */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-4 font-mono text-[13px] text-white/40 tracking-wider mb-4">
                    <span className="flex items-center gap-1.5 uppercase">
                      <CalendarDays className="w-3.5 h-3.5 text-[#c5a880]" />
                      {event.date}
                    </span>
                    <span className="flex items-center gap-1.5 uppercase">
                      <Clock className="w-3.5 h-3.5 text-[#c5a880]" />
                      {event.time}
                    </span>
                    <span className="flex items-center gap-1.5 uppercase">
                      <Users className="w-3.5 h-3.5 text-[#c5a880]" />
                      {event.capacity}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl md:text-2xl text-[#f3e7c4] mb-3">
                    {event.title}
                  </h3>

                  <p className="font-sans text-xs md:text-sm text-white/60 leading-relaxed font-light mb-6">
                    {event.description}
                  </p>

                  {/* Highlights section with checks */}
                  <div className="space-y-2 mb-8">
                    <span className="font-mono text-[8px] tracking-[0.3px] text-[#c5a880]/80 uppercase block font-bold">
                      INCLUDED IN YOUR SEATING:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {event.highlights.map((highlight, index) => (
                        <div key={index} className="flex items-center space-x-2 text-xs text-[#f5f5f5]/80 font-light">
                          <CheckCircle className="w-3.5 h-3.5 text-[#c5a880]" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Inquiry CTA */}
                <button
                  onClick={() => setActiveEvent(event)}
                  className="w-full py-3.5 border border-[#c5a880]/30 hover:border-[#c5a880] text-[#c5a880] hover:text-white font-mono text-[13px] tracking-[0.5px] transition-all duration-500 rounded-sm focus:outline-none cursor-pointer flex items-center justify-center gap-2"
                  id={`event-inquire-trigger-${event.id}`}
                >
                  REQUEST PRIVATE INVITATION
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Inquiry Modal */}
        <AnimatePresence>
          {activeEvent && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeInquiry}
                className="absolute inset-0 bg-black/95 backdrop-blur-sm"
              />

              {/* Inquiry details window */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative bg-[#090909] border border-[#c5a880]/30 rounded-md p-8 max-w-md w-full z-10 shadow-2xl shadow-black"
                id="event-inquiry-modal"
              >
                {/* Close Button */}
                <button
                  onClick={closeInquiry}
                  className="absolute top-4 right-4 p-2 bg-black/50 border border-white/10 rounded-full text-white/50 hover:text-white focus:outline-none cursor-pointer"
                  id="close-event-inquiry-btn"
                >
                  <X className="w-4 h-4" />
                </button>

                {!inquirySubmitted ? (
                  <form onSubmit={handleInquirySubmit} className="space-y-6">
                    <div>
                      <span className="font-mono text-[8px] tracking-[0.5px] text-[#c5a880] uppercase block mb-1">
                        PRIVATE SALON RESERVATION
                      </span>
                      <h3 className="font-serif text-xl text-[#f3e7c4]">
                        Inquire: {activeEvent.title.slice(0, 30)}...
                      </h3>
                      <p className="font-sans text-[13px] text-white/40 font-light mt-1">
                        Due to extreme capacity limits, invitation credentials will be issued manually after concierge vetting.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">YOUR FULL NAME</label>
                      <input
                        required
                        type="text"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="e.g. Lady Genevieve Sterling"
                        className="w-full bg-[#050505] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                        id="inquiry-input-name"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">SECURE TELEPHONE OR EMAIL</label>
                      <input
                        required
                        type="email"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        placeholder="e.g. genevieve@sterling.com"
                        className="w-full bg-[#050505] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                        id="inquiry-input-email"
                      />
                    </div>

                    <div className="p-3 bg-[#110e0a] border border-[#c5a880]/15 rounded-sm flex items-start gap-2.5">
                      <Info className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                      <p className="font-sans text-[13px] text-white/50 leading-normal">
                        Pre-payment of ${activeEvent.price} per seat is captured only once your private credentials are confirmed by the Sommelier.
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={isInquiring}
                      className="w-full py-3.5 bg-gradient-to-r from-[#c5a880] to-[#9e7f56] text-black font-mono text-[13px] tracking-widest font-bold rounded-sm transition-all focus:outline-none cursor-pointer flex items-center justify-center gap-2"
                      id="submit-event-inquiry-btn"
                    >
                      {isInquiring ? 'TRANSMITTING REQUEST...' : 'SUBMIT INTEREST REQUEST'}
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-6 flex flex-col items-center">
                    <CheckCircle className="w-12 h-12 text-[#c5a880] mb-4" />
                    <span className="font-mono text-[13px] tracking-[0.5px] text-[#c5a880] uppercase block mb-1">INQUIRY LOGGED</span>
                    <h4 className="font-serif text-lg text-white mb-2">Interest Form Received</h4>
                    <p className="font-sans text-xs text-white/50 leading-relaxed font-light mb-6">
                      Thank you, {inquiryName}. Our Guest Relations department will review your credentials and contact you directly in under 4 hours.
                    </p>
                    <button
                      onClick={closeInquiry}
                      className="px-6 py-2 bg-white/5 hover:bg-white/10 text-white font-mono text-[13px] tracking-widest rounded-sm focus:outline-none cursor-pointer"
                      id="close-inquiry-success-btn"
                    >
                      DONE
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
