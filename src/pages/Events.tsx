import React, { useState } from 'react';
import { EVENTS_DATA, ClubEvent } from '../data/events';
import { CurvedEventCarousel } from '../components/EventCarousel/CurvedEventCarousel';
import { EventDetailModal } from '../components/EventCarousel/EventDetailModal';
import { Calendar, MapPin, ArrowUpRight, Filter, Sparkles, Layers } from 'lucide-react';

export const Events: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [modalEvent, setModalEvent] = useState<ClubEvent | null>(null);
  const [clickedRect, setClickedRect] = useState<DOMRect | undefined>(undefined);

  const categories = ['ALL', 'Hackathon', 'Workshop', 'Challenge', 'Symposium', 'Exhibition'];

  const filteredEvents =
    selectedCategory === 'ALL'
      ? EVENTS_DATA
      : EVENTS_DATA.filter((e) => e.category === selectedCategory);

  const handleOpenEvent = (event: ClubEvent, cardRect?: DOMRect) => {
    setClickedRect(cardRect);
    setModalEvent(event);
  };

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      {/* 01. Editorial Header */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-mono text-forest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>TECHNOVATION ARCHIVE // SPATIAL 3D SHELF</span>
        </div>
        <h1 className="font-display font-bold text-4xl sm:text-6xl text-forest tracking-tight">
          THE EVENT ARCHIVE
        </h1>
        <p className="font-serif italic text-lg sm:text-xl text-forest-light">
          Ideas become experiences.
        </p>
        <p className="font-sans text-sm sm:text-base text-ink/75 leading-relaxed">
          Explore workshops, hackathons, reverse-engineering challenges, and everything in between. Navigate the 3D perspective shelf using drag, mouse wheel, or arrow keys.
        </p>
      </div>

      {/* 02. Flagship Curved 3D Perspective Carousel */}
      <section className="relative w-full py-4">
        <CurvedEventCarousel
          events={filteredEvents}
          onOpenEvent={handleOpenEvent}
        />
      </section>

      {/* 03. Secondary Accessible Archive Directory */}
      <section className="pt-16 border-t border-clubBorder space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-1">
            <span className="font-mono text-xs text-muted tracking-widest uppercase block">
              CATALOG SEARCH
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-forest">
              Complete Event Directory ({filteredEvents.length})
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? 'bg-forest text-paper font-semibold shadow-xs'
                    : 'bg-paper text-ink/70 hover:bg-forest/5 border border-clubBorder'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => handleOpenEvent(event)}
              className="group cursor-pointer rounded-2xl bg-paper border border-clubBorder hover:border-forest/40 transition-all duration-300 p-6 flex flex-col justify-between hover:shadow-lg"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-sage/30 text-forest font-bold uppercase">
                    {event.category}
                  </span>
                  <span className="text-muted">INDEX #{event.number}</span>
                </div>

                <h3 className="font-display font-bold text-base text-forest group-hover:text-forest-light transition-colors">
                  {event.title}
                </h3>
                <p className="text-xs text-ink/70 line-clamp-2 leading-relaxed">
                  {event.description}
                </p>
              </div>

              <div className="pt-4 border-t border-clubBorder space-y-2 mt-4 text-xs text-muted">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-forest" />
                    <span>{event.date}</span>
                  </span>
                  <span className="font-mono text-[10px] text-forest font-semibold">
                    {event.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-forest font-semibold pt-1">
                  <span className="text-[11px] truncate max-w-[150px]">{event.venue}</span>
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform text-xs">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04. Expanding FLIP Detail Modal */}
      <EventDetailModal
        event={modalEvent}
        cardRect={clickedRect}
        onClose={() => setModalEvent(null)}
      />
    </div>
  );
};
