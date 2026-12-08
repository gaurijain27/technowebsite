import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EVENTS_DATA } from '../../data/events';
import { Calendar, Clock, MapPin, CheckCircle, QrCode, ArrowUpRight } from 'lucide-react';

export const MemberEvents: React.FC = () => {
  const [filter, setFilter] = useState<'registered' | 'all'>('registered');

  const myRegisteredEvents = EVENTS_DATA.slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-forest tracking-tight">
            Member Event Passes & RSVPs
          </h1>
          <p className="font-sans text-xs sm:text-sm text-ink/70">
            Manage your registered masterclasses, hackathon team checkpoints, and badge passes.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-paper border border-clubBorder p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setFilter('registered')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filter === 'registered'
                ? 'bg-forest text-paper shadow-sm'
                : 'text-ink/70 hover:text-forest'
            }`}
          >
            My Passes ({myRegisteredEvents.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filter === 'all'
                ? 'bg-forest text-paper shadow-sm'
                : 'text-ink/70 hover:text-forest'
            }`}
          >
            All Club Events
          </button>
        </div>
      </div>

      {/* Grid of passes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {(filter === 'registered' ? myRegisteredEvents : EVENTS_DATA).map((evt) => (
          <div
            key={evt.id}
            className="p-6 rounded-2xl bg-paper border border-clubBorder shadow-sm flex flex-col justify-between space-y-4 hover:border-forest/30 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-sage/30 text-forest font-bold uppercase">
                  {evt.category}
                </span>
                <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Confirmed Pass</span>
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-base text-forest">{evt.title}</h3>
                <p className="font-serif italic text-xs text-muted">{evt.subtitle}</p>
              </div>

              <div className="space-y-1.5 text-xs text-ink/80 pt-2 border-t border-clubBorder">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-forest" />
                  <span>{evt.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-forest" />
                  <span>{evt.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-forest" />
                  <span>{evt.venue}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-clubBorder flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <QrCode className="w-4 h-4 text-forest" />
                <span className="font-mono text-[10px]">PASS-ID: #{evt.number}-TN</span>
              </div>

              <Link
                to={`/events/${evt.id}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-forest-light"
              >
                <span>View Full Brief</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
