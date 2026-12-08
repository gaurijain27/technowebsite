import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { EVENTS_DATA } from '../data/events';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  ArrowLeft,
  Share2,
  AlertCircle,
} from 'lucide-react';

export const EventDetail: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const event = EVENTS_DATA.find((e) => e.id === eventId);

  const [registered, setRegistered] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!event) {
    return (
      <div className="py-32 px-4 text-center max-w-lg mx-auto">
        <AlertCircle className="w-12 h-12 text-forest mx-auto mb-4" />
        <h1 className="font-display font-bold text-2xl text-forest mb-2">Event Not Found</h1>
        <p className="text-sm text-muted mb-6">
          The event you are looking for may have concluded or the URL is incorrect.
        </p>
        <Link
          to="/events"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-forest text-paper text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Event Archive</span>
        </Link>
      </div>
    );
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !rollNo.trim()) {
      setError('Please fill in all registration fields.');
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
    <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
      {/* Back Button */}
      <Link
        to="/events"
        className="inline-flex items-center gap-2 text-xs font-mono text-muted hover:text-forest transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>BACK TO EVENT ARCHIVE</span>
      </Link>

      {/* Hero Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs px-3 py-1 rounded-full bg-forest text-mint font-bold uppercase">
            {event.category}
          </span>
          <span className="font-mono text-xs px-3 py-1 rounded-full bg-paper border border-clubBorder text-forest">
            INDEX {event.number}
          </span>
          <span
            className={`font-mono text-xs px-3 py-1 rounded-full ${
              event.status === 'Open' ? 'bg-sage/40 text-forest' : 'bg-peach/40 text-forest'
            }`}
          >
            STATUS: {event.status}
          </span>
        </div>

        <h1 className="font-display font-bold text-3xl sm:text-5xl text-forest tracking-tight">
          {event.title}
        </h1>
        <p className="font-serif italic text-lg sm:text-xl text-forest-light">
          {event.subtitle}
        </p>
      </div>

      {/* Event Cover Image */}
      <div className="w-full h-72 sm:h-96 rounded-3xl overflow-hidden border border-clubBorder shadow-xl relative bg-forest/10">
        <img
          src={event.coverImage}
          alt={event.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content & Registration Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Details */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <h2 className="font-display font-bold text-xl text-forest mb-3">Overview</h2>
            <p className="font-sans text-sm sm:text-base text-ink/80 leading-relaxed">
              {event.fullOverview}
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-forest mb-3">Key Takeaways</h2>
            <ul className="space-y-2.5">
              {event.keyTakeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/80">
                  <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-forest mb-3">Prerequisites</h2>
            <ul className="space-y-2">
              {event.prerequisites.map((req, idx) => (
                <li key={idx} className="text-xs sm:text-sm text-ink/70 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Meta & Registration Box */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-paper border border-clubBorder shadow-sm space-y-4">
            <h3 className="font-display font-bold text-base text-forest border-b border-clubBorder pb-3">
              Event Details
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-3 text-ink/80">
                <Calendar className="w-4 h-4 text-forest" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-3 text-ink/80">
                <Clock className="w-4 h-4 text-forest" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-3 text-ink/80">
                <MapPin className="w-4 h-4 text-forest" />
                <span>{event.venue}</span>
              </div>
              <div className="flex items-center gap-3 text-ink/80">
                <Users className="w-4 h-4 text-forest" />
                <span>
                  {event.registeredCount} / {event.capacity} seats filled
                </span>
              </div>
            </div>

            {/* Registration Form / Status */}
            <div className="pt-4 border-t border-clubBorder">
              {registered ? (
                <div className="p-4 rounded-xl bg-sage/20 border border-sage text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-forest mx-auto" />
                  <p className="font-display font-bold text-sm text-forest">
                    Registration Confirmed!
                  </p>
                  <p className="text-[11px] text-ink/70">
                    A confirmation pass has been dispatched to {email}. See you at {event.venue}!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegister} className="space-y-3">
                  <p className="font-display font-semibold text-xs text-forest">
                    Reserve Your Spot
                  </p>

                  {error && <p className="text-[11px] text-red-600 font-medium">{error}</p>}

                  <div>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-lg bg-canvas/60 border border-clubBorder focus:outline-none focus:border-forest"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="College Email (.edu)"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-lg bg-canvas/60 border border-clubBorder focus:outline-none focus:border-forest"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Student Roll / ID Number"
                      value={rollNo}
                      onChange={(e) => setRollNo(e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-lg bg-canvas/60 border border-clubBorder focus:outline-none focus:border-forest"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading || event.status === 'Closed'}
                    className="w-full py-2.5 rounded-lg bg-forest text-paper text-xs font-display font-semibold hover:bg-forest-light transition-colors disabled:opacity-50"
                  >
                    {loading ? 'Processing...' : 'Complete Free Registration'}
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
