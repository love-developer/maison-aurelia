import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ShieldAlert, CheckCircle, Car, KeyRound, Compass, Sparkles } from 'lucide-react';

export default function ContactSection() {
  const [transportForm, setTransportForm] = useState({
    name: '',
    passcode: '',
    hotelAddress: '',
    vehicleType: 'maybach' as 'maybach' | 'rolls' | 'helicopter',
    flightNumber: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTransportForm(prev => ({ ...prev, [name]: value }));
  };

  const handleTransportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transportForm.name || !transportForm.hotelAddress) {
      alert('Please complete the transport coordinate registry details.');
      return;
    }

    setIsBooking(true);
    setTimeout(() => {
      setIsBooking(false);
      setFormSubmitted(true);
    }, 1600);
  };

  const resetForm = () => {
    setTransportForm({
      name: '',
      passcode: '',
      hotelAddress: '',
      vehicleType: 'maybach',
      flightNumber: ''
    });
    setFormSubmitted(false);
  };

  return (
    <section className="relative py-24 bg-[#0a0a0a] border-t border-[#c5a880]/10" id="contact-section">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <span className="w-8 h-[1px] bg-[#c5a880]/40"></span>
            <span className="font-mono text-xs tracking-[0.5px] text-[#c5a880] uppercase">The Concierge Desk</span>
            <span className="w-8 h-[1px] bg-[#c5a880]/40"></span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-[#f3e7c4] tracking-wider">
            Concierge & Location
          </h2>
          <p className="mt-4 font-sans text-xs md:text-sm text-[#f5f5f5]/60 max-w-lg mx-auto font-light leading-relaxed">
            Directly coordinates private landings, secure underground entry paths, hotel pickup, and dietary custom briefing pre-seating.
          </p>
        </div>

        {/* Split Layout: Contact Card Info (L) and Transport Form (R) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Contacts Details (5 cols) */}
          <div className="lg:col-span-5 space-y-8 bg-[#090909]/60 border border-white/5 p-8 rounded-sm luxury-glow">
            
            <div>
              <span className="font-mono text-[8px] tracking-[0.5px] text-[#c5a880] uppercase block mb-1">COORDINATE BRIEFING</span>
              <h3 className="font-serif text-xl text-[#f3e7c4] mb-4">Maison Aurelia Paris</h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4 text-xs font-light">
                  <MapPin className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white block font-medium">Underground Vault Salon</span>
                    <span className="text-white/50 block mt-0.5">14 Rue Aurelia, 75008 Paris, France</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4 text-xs font-light">
                  <Phone className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white block font-medium">Concierge Secure Dial</span>
                    <span className="text-[#c5a880] block mt-0.5 font-mono">+1 (555) 700-0808</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4 text-xs font-light">
                  <Mail className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white block font-medium">Concierge Private Box</span>
                    <span className="text-white/50 block mt-0.5 font-mono">concierge@maisonaurelia.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours Section */}
            <div className="pt-6 border-t border-white/5">
              <div className="flex items-center space-x-2 mb-3 text-[#c5a880]">
                <Clock className="w-4 h-4" />
                <span className="font-mono text-[13px] tracking-widest uppercase font-bold">OPERATIONAL HOURS</span>
              </div>
              
              <div className="space-y-2 font-mono text-[13px] text-white/50">
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span>TUESDAY — THURSDAY</span>
                  <span className="text-white">18:00 — 23:30</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span>FRIDAY — SATURDAY</span>
                  <span className="text-white">17:30 — 00:30</span>
                </div>
                <div className="flex justify-between">
                  <span>SUNDAY — MONDAY</span>
                  <span className="text-[#7d1e23] uppercase">CELLAR LOCKED</span>
                </div>
              </div>
            </div>

            {/* Custom Interactive Paris Map (Scenic styling block) */}
            <div className="pt-6 border-t border-white/5">
              <div className="aspect-[16/9] bg-black border border-white/10 rounded-sm relative overflow-hidden flex items-center justify-center">
                {/* Abstract graphic lines to simulate map radar */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#c5a880] via-transparent to-transparent"></div>
                <div className="absolute top-1/2 left-1/4 w-full h-[1px] bg-white/10"></div>
                <div className="absolute top-1/4 left-1/2 w-[1px] h-full bg-white/10"></div>
                <div className="absolute w-24 h-24 rounded-full border border-dashed border-[#c5a880]/15 animate-spin-slow"></div>
                
                {/* Center marker glowing */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-3 h-3 bg-[#c5a880] rounded-full animate-ping absolute"></div>
                  <div className="w-3 h-3 bg-[#c5a880] rounded-full relative border border-black"></div>
                  <span className="font-mono text-[7px] text-[#c5a880] tracking-widest uppercase mt-2 block bg-black/80 px-1.5 py-0.5 border border-[#c5a880]/20 rounded-sm">
                    Aurelia Vault
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Secure Transport Booking Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-[#0c0c0c] border border-[#c5a880]/20 rounded-sm p-6 md:p-8 luxury-glow-intense">
              
              {!formSubmitted ? (
                <form onSubmit={handleTransportSubmit} className="space-y-6">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <Car className="w-4 h-4 text-[#c5a880]" />
                      <span className="font-mono text-[8px] tracking-[0.4px] text-[#c5a880] uppercase">COMPLIMENTARY TRANSPORT</span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#f3e7c4]">
                      Chauffeur & Landing coordinates
                    </h3>
                    <p className="font-sans text-[13px] text-white/40 mt-1">
                      As an award-winning private service, Maison Aurelia offers complimentary armored pick-up from any Paris hotel or heli-landing pads.
                    </p>
                  </div>

                  {/* Form fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">PATRON NAME</label>
                      <input
                        required
                        type="text"
                        name="name"
                        value={transportForm.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Lady Genevieve"
                        className="w-full bg-[#050505] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                        id="transport-input-name"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">RESERVATION PASSCODE</label>
                      <input
                        type="text"
                        name="passcode"
                        value={transportForm.passcode}
                        onChange={handleInputChange}
                        placeholder="e.g. LET-4532-0715"
                        className="w-full bg-[#050505] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                        id="transport-input-passcode"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">VEHICLE CLASS</label>
                      <select
                        name="vehicleType"
                        value={transportForm.vehicleType}
                        onChange={handleInputChange}
                        className="w-full bg-[#050505] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2.5 text-xs text-white focus:outline-none cursor-pointer transition-colors"
                        id="transport-input-type"
                      >
                        <option value="maybach">Mercedes Maybach S680 Chauffeur</option>
                        <option value="rolls">Rolls-Royce Spectre Electric Phantom</option>
                        <option value="helicopter">Heli-Paris Landing Slot coordination</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">FLIGHT NUMBER (IF HELI)</label>
                      <input
                        type="text"
                        name="flightNumber"
                        value={transportForm.flightNumber}
                        onChange={handleInputChange}
                        placeholder="e.g. HPAR-708 (Helipaddy)"
                        className="w-full bg-[#050505] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                        id="transport-input-flight"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">PICKUP OR HOTEL ADDRESS</label>
                    <input
                      required
                      type="text"
                      name="hotelAddress"
                      value={transportForm.hotelAddress}
                      onChange={handleInputChange}
                      placeholder="e.g. Ritz Paris, 15 Place Vendôme"
                      className="w-full bg-[#050505] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                      id="transport-input-address"
                    />
                  </div>

                  {/* Warning detail */}
                  <div className="p-3 bg-[#110e0a] border border-[#c5a880]/15 rounded-sm flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                    <p className="font-sans text-[13px] text-white/50 leading-normal">
                      Chauffeur bookings must be submitted at least 2 hours prior to reservation seating time. Chauffeurs are fully background-vetted.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={isBooking}
                    className="w-full py-4 bg-gradient-to-r from-[#c5a880] to-[#9e7f56] text-black font-mono text-[13px] tracking-widest font-bold rounded-sm transition-all focus:outline-none cursor-pointer flex items-center justify-center gap-2"
                    id="submit-transport-btn"
                  >
                    {isBooking ? 'COORDINATING CODES...' : 'CONFIRM VEHICLE DEPLOYMENT'}
                  </button>
                </form>
              ) : (
                <div className="text-center py-8 flex flex-col items-center">
                  <CheckCircle className="w-14 h-14 text-[#c5a880] mb-4" />
                  <span className="font-mono text-[13px] tracking-[0.5px] text-[#c5a880] uppercase block mb-1">
                    CHAUFFEUR ASSIGNED SECURE
                  </span>
                  <h3 className="font-serif text-2xl text-white mb-3">Vehicle is Confirmed</h3>
                  <p className="font-sans text-xs text-white/50 leading-relaxed font-light mb-8 max-w-md mx-auto">
                    Thank you, <strong className="text-white">{transportForm.name}</strong>. Your chauffeur has been dispatched on the coordinates. A clean, sanitised <strong className="text-[#c5a880] uppercase">{transportForm.vehicleType}</strong> will arrive at <strong className="text-white">{transportForm.hotelAddress}</strong> exactly 45 minutes prior to your reservation time.
                  </p>

                  <div className="flex gap-4 w-full max-w-sm">
                    <button
                      onClick={resetForm}
                      className="w-1/2 py-3 border border-white/10 text-white font-mono text-[13px] tracking-widest rounded-sm focus:outline-none cursor-pointer"
                      id="change-transport-btn"
                    >
                      MODIFY DETAILS
                    </button>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="w-1/2 py-3 bg-[#c5a880] text-black font-mono text-[13px] tracking-widest font-bold rounded-sm focus:outline-none cursor-pointer"
                      id="done-transport-btn"
                    >
                      OK
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
