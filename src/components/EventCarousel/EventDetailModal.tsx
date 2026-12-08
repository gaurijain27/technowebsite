import React, { useState, useEffect } from 'react';
import { ClubEvent } from '../../data/events';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';

interface EventDetailModalProps {
  event: ClubEvent | null;
  cardRect?: DOMRect;
  onClose: () => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  cardRect,
  onClose,
}) => {
  const [animating, setAnimating] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (event) {
      // Trigger expand transition
      setAnimating(true);
      document.body.style.overflow = 'hidden';

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleEscape);
      return () => {
        window.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = 'auto';
      };
    }
  }, [event, onClose]);

  if (!event) return null;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !rollNo.trim()) {
      setError('Please provide all registration fields.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setRegistered(true);
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-forest/40 backdrop-blur-md transition-opacity duration-300 overflow-y-auto"
      onClick={onClose}
    >
      {/* Modal Dialog Container with Expand FLIP feel */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-4xl bg-paper rounded-3xl border border-clubBorder shadow-2xl overflow-hidden my-auto transition-all duration-400 transform ${
          animating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-paper/90 backdrop-blur-md text-forest hover:bg-forest hover:text-paper shadow-md transition-colors"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Hero Banner */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-forest/20">
          <img
            src={event.coverImage}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/30 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 text-paper space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-sage text-forest font-bold uppercase">
                {event.category}
              </span>
              <span className="text-xs font-mono text-mint">
                INDEX #{event.number} // STATUS: {event.status}
              </span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-paper tracking-tight">
              {event.title}
            </h2>
            <p className="font-serif italic text-xs sm:text-sm text-mint/90">
              {event.subtitle}
            </p>
          </div>
        </div>

        {/* Modal Body & Registration Grid */}
        <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Details on Left */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="font-display font-bold text-base text-forest uppercase tracking-wider mb-2">
                Event Overview
              </h3>
              <p className="font-sans text-xs sm:text-sm text-ink/80 leading-relaxed">
                {event.fullOverview}
              </p>
            </div>

            <div>
              <h3 className="font-display font-bold text-base text-forest uppercase tracking-wider mb-2">
                Key Takeaways
              </h3>
              <ul className="space-y-2">
                {event.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-ink/80">
                    <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <h3 className="font-display font-bold text-base text-forest uppercase tracking-wider mb-2">
                Prerequisites
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {event.prerequisites.map((p, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-canvas border border-clubBorder text-forest"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Registration Column on Right */}
          <div className="lg:col-span-5 space-y-5 bg-canvas/40 p-6 rounded-2xl border border-clubBorder">
            <h3 className="font-display font-bold text-sm text-forest uppercase tracking-wider border-b border-clubBorder pb-2">
              Schedule & Logistics
            </h3>

            <div className="space-y-2.5 text-xs text-ink/80">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-forest" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-forest" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-forest" />
                <span>{event.venue}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4 text-forest" />
                <span>
                  {event.registeredCount} / {event.capacity} seats reserved
                </span>
              </div>
            </div>

            {/* Registration Form / Status */}
            <div className="pt-3 border-t border-clubBorder">
              {registered ? (
                <div className="p-4 rounded-xl bg-sage/30 border border-sage text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-forest mx-auto" />
                  <p className="font-display font-bold text-sm text-forest">
                    RSVP Confirmed!
                  </p>
                  <p className="text-[11px] text-ink/70">
                    A confirmation pass has been dispatched to {email}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegister} className="space-y-3">
                  <p className="font-display font-semibold text-xs text-forest">
                    Instant RSVP Reservation
                  </p>
                  {error && <p className="text-[11px] text-red-600 font-medium">{error}</p>}

                  <div>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-lg bg-paper border border-clubBorder focus:outline-none focus:border-forest"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="College Email (.edu)"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-lg bg-paper border border-clubBorder focus:outline-none focus:border-forest"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Student ID / Roll No"
                      value={rollNo}
                      onChange={(e) => setRollNo(e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-lg bg-paper border border-clubBorder focus:outline-none focus:border-forest"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading || event.status === 'Closed'}
                    className="w-full py-2.5 rounded-xl bg-forest text-paper font-display font-semibold text-xs hover:bg-forest-light transition-colors disabled:opacity-50 shadow-sm"
                  >
                    {loading ? 'Securing Pass...' : 'Confirm Free Registration'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
