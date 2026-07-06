import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarDays, Clock, Users, Sofa, Check, Info, ShieldAlert, FileText, Compass, Sparkles } from 'lucide-react';

interface ReservationsProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Reservations({ isOpen, onClose }: ReservationsProps) {
  // Booking inputs state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: 2,
    date: '2026-07-05',
    time: '19:30',
    seatingArea: 'salon' as 'salon' | 'garden' | 'chef-table' | 'cellar',
    dietaryRequests: '',
    specialOccasion: ''
  });

  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingId, setBookingId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Time slots list
  const timeSlots = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'];

  // Seating areas metadata
  const seatingAreas = [
    { id: 'salon', label: 'Grand Imperial Salon', desc: 'Elegant central spotlighting, rich leather & live harp acoustics.', tables: [1, 2, 3, 4, 5, 6] },
    { id: 'garden', label: 'Greenhouse Orangerie', desc: 'Glass roof starry view, natural trailing orchids, and soft jasmine breeze.', tables: [7, 8, 9, 10] },
    { id: 'chef-table', label: 'Chef Antoine\'s Counter', desc: 'Direct view of molecular plating, culinary commentary & exclusive cuts.', tables: [11, 12] },
    { id: 'cellar', label: 'Subterranean Wine Vault', desc: 'Candlelit ancient brick surrounding, surrounded by historic DRC bottles.', tables: [13, 14, 15] }
  ];

  // Custom seat layout generator
  const currentArea = seatingAreas.find(area => area.id === formData.seatingArea);
  // Simulated busy tables
  const busyTables = [2, 5, 8, 12, 14];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const selectGuests = (count: number) => {
    setFormData(prev => ({ ...prev, guests: count }));
  };

  const handleTableClick = (tableNum: number) => {
    if (busyTables.includes(tableNum)) return; // Table is booked
    setSelectedTable(tableNum);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please complete the concierge registry details.');
      return;
    }
    if (!selectedTable) {
      alert('Please select a specific table on the visual salon map.');
      return;
    }

    setIsSubmitting(true);
    // Simulate high-end server confirmation delay
    setTimeout(() => {
      const generatedId = `LET-${Math.floor(1000 + Math.random() * 9000)}-${formData.date.split('-')[1]}${formData.date.split('-')[2]}`;
      setBookingId(generatedId);
      setIsSubmitting(false);
      setBookingConfirmed(true);
    }, 1800);
  };

  const resetBookingForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      guests: 2,
      date: '2026-07-05',
      time: '19:30',
      seatingArea: 'salon',
      dietaryRequests: '',
      specialOccasion: ''
    });
    setSelectedTable(null);
    setBookingConfirmed(false);
    setBookingId('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark blur overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/95 backdrop-blur-md"
      />

      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 30 }}
        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
        className="relative bg-[#050505] border border-[#c5a880]/30 rounded-md overflow-hidden max-w-4xl w-full max-h-[92vh] overflow-y-auto z-10 text-left flex flex-col shadow-2xl shadow-black/90"
        id="reservation-modal-container"
      >
        {/* Modal Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 p-2 border border-white/10 hover:border-[#c5a880] rounded-full text-white/50 hover:text-white transition-all cursor-pointer focus:outline-none"
          id="close-reservations-btn"
        >
          <span className="font-mono text-[13px] tracking-widest px-1">CLOSE</span>
        </button>

        {!bookingConfirmed ? (
          <form onSubmit={handleSubmitBooking} className="flex flex-col">
            {/* Split Layout: Inputs (L) and Seat Map Selector (R) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8">
              
              {/* Form Input fields (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Sparkles className="w-4 h-4 text-[#c5a880] animate-pulse" />
                    <span className="font-mono text-[8px] tracking-[0.4px] text-[#c5a880] uppercase">CONCIERGE REGISTRY</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#f3e7c4] tracking-wide">
                    Request an Seating
                  </h3>
                  <p className="font-sans text-[13px] text-white/50 mt-1">
                    Please provide your details below. Each request is hand-reviewed by our Guest Relations Sommelier.
                  </p>
                </div>

                {/* Name, Email, Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">GUEST FULL NAME</label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Sterling Archer"
                      className="w-full bg-[#090909] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none transition-colors"
                      id="reserve-input-name"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">EMAIL FOR TICKETING</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. sterling@agency.org"
                      className="w-full bg-[#090909] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none transition-colors"
                      id="reserve-input-email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">SECURE TELEPHONE</label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +1 (555) 700-0808"
                      className="w-full bg-[#090909] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none transition-colors"
                      id="reserve-input-phone"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">SPECIAL OCCASION</label>
                    <select
                      name="specialOccasion"
                      value={formData.specialOccasion}
                      onChange={handleInputChange}
                      className="w-full bg-[#090909] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2.5 text-xs text-white focus:outline-none cursor-pointer transition-colors"
                      id="reserve-input-occasion"
                    >
                      <option value="">None specified</option>
                      <option value="Anniversary">Anniversary</option>
                      <option value="Birthday">Birthday Milestone</option>
                      <option value="Business Engagement">Business Engagement</option>
                      <option value="Proposal">Sensory Proposal</option>
                    </select>
                  </div>
                </div>

                {/* Date & Time selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">TARGET DATE</label>
                    <div className="relative">
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full bg-[#090909] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2.5 text-xs text-white focus:outline-none cursor-pointer transition-colors"
                        id="reserve-input-date"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">DINING TIME SLOT</label>
                    <div className="flex gap-2 overflow-x-auto pb-1 max-w-full custom-scrollbar">
                      {timeSlots.map((time) => (
                        <button
                          type="button"
                          key={time}
                          onClick={() => setFormData(prev => ({ ...prev, time }))}
                          className={`px-3 py-2 border font-mono text-[13px] tracking-wider rounded-sm transition-all focus:outline-none cursor-pointer shrink-0 ${
                            formData.time === time
                              ? 'bg-[#c5a880] border-[#c5a880] text-black font-bold'
                              : 'bg-transparent border-white/5 text-white/50 hover:text-white hover:border-[#c5a880]/40'
                          }`}
                          id={`time-slot-btn-${time.replace(':', '')}`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Guest counter selection buttons */}
                <div className="space-y-2">
                  <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">PARTY CAPACITY</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5, 6, 8].map((num) => (
                      <button
                        type="button"
                        key={num}
                        onClick={() => selectGuests(num)}
                        className={`w-9 h-9 border font-mono text-xs rounded-sm transition-all focus:outline-none cursor-pointer flex items-center justify-center ${
                          formData.guests === num
                            ? 'bg-[#c5a880] border-[#c5a880] text-black font-bold'
                            : 'bg-transparent border-white/5 text-white/50 hover:text-white'
                        }`}
                        id={`guest-btn-${num}`}
                      >
                        {num}
                      </button>
                    ))}
                    <span className="font-mono text-[8px] text-white/30 self-center ml-2 uppercase">GUESTS</span>
                  </div>
                </div>

                {/* Salon area selection buttons */}
                <div className="space-y-2">
                  <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">CHOOSE SALON ATMOSPHERE</label>
                  <div className="grid grid-cols-2 gap-3">
                    {seatingAreas.map((area) => (
                      <button
                        type="button"
                        key={area.id}
                        onClick={() => {
                          setFormData(prev => ({ ...prev, seatingArea: area.id as any }));
                          setSelectedTable(null); // Reset table choice
                        }}
                        className={`p-3 border rounded-sm transition-all focus:outline-none text-left cursor-pointer ${
                          formData.seatingArea === area.id
                            ? 'bg-[#110e0a] border-[#c5a880] shadow-md shadow-[#c5a880]/5'
                            : 'bg-transparent border-white/5 text-white/50 hover:border-white/10 hover:text-white'
                        }`}
                        id={`area-selection-${area.id}`}
                      >
                        <span className={`font-serif text-xs font-semibold block ${formData.seatingArea === area.id ? 'text-[#c5a880]' : 'text-white'}`}>
                          {area.label}
                        </span>
                        <span className="font-sans text-[13px] text-white/40 leading-normal font-light mt-1 block">
                          {area.desc.slice(0, 52)}...
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dietary Notes */}
                <div className="space-y-1.5">
                  <label className="font-mono text-[13px] text-[#c5a880] tracking-widest uppercase block">DIETARY CONSTRAINTS / ALLERGENS</label>
                  <textarea
                    name="dietaryRequests"
                    value={formData.dietaryRequests}
                    onChange={handleInputChange}
                    placeholder="e.g. Celery allergy, vegetarian options requested"
                    className="w-full bg-[#090909] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2 text-xs text-white placeholder-white/20 h-16 focus:outline-none resize-none transition-colors"
                    id="reserve-input-dietary"
                  />
                </div>
              </div>

              {/* Interactive Seat map selector (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/5 pt-6 lg:pt-0 lg:pl-8">
                
                <div className="space-y-4">
                  <div>
                    <span className="font-mono text-[8px] tracking-[0.5px] text-[#c5a880] uppercase block mb-1">VISUAL CHOREOGRAPHY</span>
                    <h4 className="font-serif text-lg text-[#f3e7c4]">Select Your Table</h4>
                    <p className="font-sans text-[13px] text-white/40 font-light mt-1">
                      Click an open table on the layout below to claim your space for the evening.
                    </p>
                  </div>

                  {/* Seat Map Visual Canvas wrapper */}
                  <div className="bg-black border border-white/5 p-6 rounded-sm flex flex-col items-center">
                    
                    {/* Chef Counter or Stage line */}
                    <div className="w-2/3 h-1.5 bg-gradient-to-r from-transparent via-[#c5a880]/30 to-transparent mb-12 relative">
                      <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 font-mono text-[7px] text-[#c5a880]/60 tracking-[0.5px] uppercase">
                        {formData.seatingArea === 'chef-table' ? "CHEF'S PREP HEARTH" : "LIVE MUSICAL HARP STAGE"}
                      </span>
                    </div>

                    {/* Table grid */}
                    <div className="grid grid-cols-3 gap-6 w-full max-w-[280px]">
                      {currentArea?.tables.map((tableNum) => {
                        const isBusy = busyTables.includes(tableNum);
                        const isSelected = selectedTable === tableNum;
                        
                        return (
                          <button
                            type="button"
                            key={tableNum}
                            onClick={() => handleTableClick(tableNum)}
                            className={`aspect-square rounded-full border transition-all flex flex-col items-center justify-center relative focus:outline-none cursor-pointer ${
                              isBusy
                                ? 'bg-[#1a0a0d] border-[#7d1e23]/30 text-[#7d1e23]/50 cursor-not-allowed'
                                : isSelected
                                  ? 'bg-[#c5a880] border-[#c5a880] text-black shadow-lg shadow-[#c5a880]/20'
                                  : 'bg-[#110e0a] border-[#c5a880]/30 text-[#f3e7c4] hover:border-[#c5a880]'
                            }`}
                            disabled={isBusy}
                            title={isBusy ? "Reserved" : `Select Table ${tableNum}`}
                            id={`seat-map-table-${tableNum}`}
                          >
                            <span className="font-mono text-[13px] font-bold">T-{tableNum}</span>
                            <span className="font-mono text-[7px] opacity-75 mt-0.5">2p</span>
                            
                            {/* Selected micro indicator */}
                            {isSelected && (
                              <div className="absolute -top-1 -right-1 bg-[#22c55e] text-white p-0.5 rounded-full">
                                <Check className="w-2 h-2" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Legend */}
                    <div className="flex gap-4 mt-10 font-mono text-[8px] tracking-wider text-white/50">
                      <div className="flex items-center gap-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#110e0a] border border-[#c5a880]/30"></div>
                        <span>Available</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#1a0a0d] border border-[#7d1e23]/30"></div>
                        <span>Booked</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#c5a880]"></div>
                        <span>Selected</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Submit area */}
                <div className="space-y-3 mt-6 lg:mt-0">
                  {/* Wardrobe reminder warning banner */}
                  <div className="p-3 bg-[#110e0a] border border-[#c5a880]/15 rounded-sm flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                    <p className="font-sans text-[13px] text-white/60 leading-normal font-light">
                      <strong className="text-[#c5a880] font-medium uppercase">Concierge Policy:</strong> Smart elegant evening dress requested. High heels or closed leather shoes are mandatory.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gradient-to-r from-[#c5a880] to-[#9e7f56] hover:from-[#d1b790] hover:to-[#c5a880] text-black font-mono text-[13px] tracking-[0.5px] font-bold rounded-sm shadow-xl shadow-black transition-all cursor-pointer focus:outline-none flex items-center justify-center gap-2"
                    id="submit-reservation-request"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                        <span>TRANSMITTING REGISTRY SECURELY...</span>
                      </>
                    ) : (
                      <span>TRANSMIT BOOKING REQUEST</span>
                    )}
                  </button>
                </div>

              </div>

            </div>
          </form>
        ) : (
          /* Confirmation Ticket Showcase page */
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 text-center flex flex-col items-center justify-center max-w-xl mx-auto"
            id="booking-confirmation-ticket"
          >
            {/* Animated gold star burst */}
            <div className="relative w-16 h-16 border border-[#c5a880]/40 rounded-full flex items-center justify-center mb-6">
              <Check className="w-6 h-6 text-[#c5a880] animate-bounce" />
              <div className="absolute inset-0 rounded-full border border-dashed border-[#c5a880]/20 animate-spin-slow"></div>
            </div>

            <span className="font-mono text-[13px] tracking-[0.5px] text-[#c5a880] uppercase block mb-1">
              REGISTRY TRANSMISSION COMPLETE
            </span>
            <h3 className="font-serif text-3xl text-[#f3e7c4] mb-3">
              Your Seat is Secured
            </h3>
            <p className="font-sans text-xs text-white/60 leading-relaxed font-light mb-8">
              Welcome to the family. Your booking has been verified by the automated system. A private confirmation containing dietary summaries has been dispatched to <strong className="text-white">{formData.email}</strong>.
            </p>

            {/* Ticket Graphic detail */}
            <div className="w-full bg-[#0a0a0a] border border-[#c5a880]/30 rounded-sm p-6 text-left relative overflow-hidden mb-8">
              {/* Ticket Jagged top/bottom edge decorations */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#c5a880]/20 to-transparent"></div>
              
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="font-mono text-[8px] text-white/30 uppercase block">RESTAURANT</span>
                  <span className="font-serif text-lg text-white font-medium">Maison Aurelia</span>
                </div>
                <div className="text-right">
                  <span className="font-mono text-[8px] text-white/30 uppercase block">PASSCODE ID</span>
                  <span className="font-mono text-xs text-[#c5a880] font-bold">{bookingId}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-y-4 gap-x-6 border-t border-b border-white/5 py-4 my-4">
                <div>
                  <span className="font-mono text-[8px] text-white/40 uppercase block mb-0.5">PATRON NAME</span>
                  <span className="font-sans text-xs text-white font-medium">{formData.name}</span>
                </div>
                <div>
                  <span className="font-mono text-[8px] text-white/40 uppercase block mb-0.5">PARTY SIZE</span>
                  <span className="font-sans text-xs text-white font-medium">{formData.guests} diners</span>
                </div>
                <div>
                  <span className="font-mono text-[8px] text-white/40 uppercase block mb-0.5">DATE & TIME</span>
                  <span className="font-sans text-xs text-white font-medium">{formData.date} at {formData.time}</span>
                </div>
                <div>
                  <span className="font-mono text-[8px] text-white/40 uppercase block mb-0.5">SEATING AREA</span>
                  <span className="font-sans text-xs text-[#c5a880] font-medium">
                    {seatingAreas.find(a => a.id === formData.seatingArea)?.label} (Table T-{selectedTable})
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center text-[13px] font-mono text-white/40">
                <span>DRESS: STRICT ELEGANT</span>
                <span>STATUS: RESERVED SECURE</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-4 w-full">
              <button
                onClick={resetBookingForm}
                className="w-1/2 py-3 border border-white/10 hover:border-white text-white font-mono text-[13px] tracking-widest rounded-sm focus:outline-none cursor-pointer transition-colors"
                id="book-another-table-btn"
              >
                BOOK ANOTHER
              </button>
              
              <button
                onClick={onClose}
                className="w-1/2 py-3 bg-[#c5a880] text-black font-mono text-[13px] tracking-widest font-bold rounded-sm focus:outline-none cursor-pointer hover:bg-[#d1b790] transition-colors"
                id="confirmation-done-btn"
              >
                RETURN TO LOBBY
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
