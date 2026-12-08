import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ClubEvent } from '../../data/events';
import { ChevronLeft, ChevronRight, Calendar, MapPin, ArrowUpRight, Sparkles } from 'lucide-react';

interface CurvedEventCarouselProps {
  events: ClubEvent[];
  onOpenEvent: (event: ClubEvent, cardRect?: DOMRect) => void;
}

export const CurvedEventCarousel: React.FC<CurvedEventCarouselProps> = ({
  events,
  onOpenEvent,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Position state (interpolated floating position vs target snapped index)
  const [targetIndex, setTargetIndex] = useState<number>(0);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Drag tracking refs
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const currentDragDeltaRef = useRef(0);
  const lastTimeRef = useRef<number>(performance.now());
  const activeCardRef = useRef<HTMLDivElement>(null);

  const totalEvents = events.length;

  // Spring physics interpolation loop
  useEffect(() => {
    let animId: number;

    const updatePhysics = (time: number) => {
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = time;

      // Spring damping constant: stiffer when dragging, softer when released
      const k = isDraggingRef.current ? 16 : 8;

      setCurrentIndex((prev) => {
        const diff = targetIndex - prev;
        if (Math.abs(diff) < 0.001) return targetIndex;
        // Exponential spring formula per PROJECT_BRIEF section 6.1:
        // position += (targetPosition - position) * (1 - Math.exp(-k * deltaTime))
        return prev + diff * (1 - Math.exp(-k * dt));
      });

      animId = requestAnimationFrame(updatePhysics);
    };

    animId = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animId);
  }, [targetIndex]);

  // Pointer drag event handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    currentDragDeltaRef.current = 0;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - startXRef.current;
    currentDragDeltaRef.current = deltaX;

    // Shift target proportionally to horizontal drag
    const sensitivity = window.innerWidth < 768 ? 220 : 340;
    const dragOffset = -deltaX / sensitivity;
    setTargetIndex((prev) => Math.max(0, Math.min(totalEvents - 1, Math.round(prev + dragOffset))));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);

    // Snap to nearest integer
    setTargetIndex((prev) => Math.max(0, Math.min(totalEvents - 1, Math.round(prev))));
  };

  // Mouse Wheel navigation
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        if (Math.abs(e.deltaX) > 20) {
          const dir = Math.sign(e.deltaX);
          setTargetIndex((prev) => Math.max(0, Math.min(totalEvents - 1, prev + dir)));
        }
      }
    },
    [totalEvents]
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setTargetIndex((prev) => Math.max(0, Math.min(totalEvents - 1, prev + 1)));
      } else if (e.key === 'ArrowLeft') {
        setTargetIndex((prev) => Math.max(0, Math.min(totalEvents - 1, prev - 1)));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalEvents]);

  // Active event snapshot
  const activeEventIndex = Math.max(0, Math.min(totalEvents - 1, Math.round(currentIndex)));
  const activeEvent = events[activeEventIndex] || events[0];

  return (
    <div className="w-full space-y-10 select-none">
      {/* 3D Perspective Stage */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onWheel={handleWheel}
        tabIndex={0}
        aria-label="Interactive 3D Curved Event Carousel. Use drag, mouse wheel, or arrow keys to navigate."
        className="relative w-full h-[380px] sm:h-[450px] flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing focus:outline-none"
        style={{ perspective: '1100px', perspectiveOrigin: '50% 50%' }}
      >
        {/* Background glow behind active card */}
        <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-sage/30 via-mint/20 to-lilac/30 blur-3xl pointer-events-none" />

        {/* Render Virtual Curved Shelf of Cards */}
        {events.map((evt, itemIndex) => {
          // Centered index difference r
          const r = itemIndex - currentIndex;

          // Only render cards within active view window (-4 to +4)
          if (Math.abs(r) > 4.2) return null;

          // Geometry formulas from PROJECT_BRIEF.md section 6.1:
          const depth = 2.4;
          const perspectiveVal = 550;
          const scale = 1 / (1 + Math.pow(Math.abs(r) / depth, 1.6));
          const rotateY = Math.sign(r) * Math.min(1, Math.abs(r) / depth) * 24;
          const translateZ = perspectiveVal * (1 - 1 / scale);
          const translateX = r * (window.innerWidth < 768 ? 160 : 250);
          const opacity = Math.max(0.15, 1 - Math.pow(Math.abs(r) / 3.5, 1.2));
          const zIndex = Math.round(100 - Math.abs(r) * 10);
          const isCenter = Math.abs(r) < 0.4;

          return (
            <div
              key={evt.id}
              ref={isCenter ? activeCardRef : undefined}
              onClick={(e) => {
                e.stopPropagation();
                if (!isCenter) {
                  // Bring peripheral card to center
                  setTargetIndex(itemIndex);
                } else {
                  // Click active card opens detail
                  const rect = activeCardRef.current?.getBoundingClientRect();
                  onOpenEvent(evt, rect);
                }
              }}
              style={{
                position: 'absolute',
                transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                zIndex,
                opacity,
                transformStyle: 'preserve-3d',
                transition: isDraggingRef.current ? 'none' : 'box-shadow 0.3s ease',
              }}
              className={`w-[260px] sm:w-[320px] h-[350px] sm:h-[400px] rounded-3xl bg-paper border border-clubBorder shadow-2xl overflow-hidden flex flex-col justify-between cursor-pointer transition-colors duration-200 ${
                isCenter
                  ? 'ring-2 ring-forest/30 shadow-[0_20px_50px_rgba(23,45,41,0.18)]'
                  : 'hover:border-forest/40'
              }`}
            >
              {/* Card Artwork Cover */}
              <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-forest/10">
                <img
                  src={evt.coverImage}
                  alt={evt.title}
                  className="w-full h-full object-cover pointer-events-none"
                />
                <div className="absolute top-3 left-3 bg-forest/85 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono text-mint font-bold uppercase">
                  {evt.category}
                </div>
                <div className="absolute top-3 right-3 bg-paper/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono font-bold text-forest">
                  #{evt.number}
                </div>

                {isCenter && (
                  <div className="absolute bottom-3 right-3 bg-forest text-paper px-2.5 py-1 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 shadow-md">
                    <span>EXPLORE BRIEF</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-forest leading-tight line-clamp-1">
                    {evt.title}
                  </h3>
                  <p className="font-serif italic text-xs text-muted mt-0.5 line-clamp-1">
                    {evt.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-clubBorder flex items-center justify-between text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-forest" />
                    <span>{evt.date}</span>
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sage/30 text-forest font-semibold">
                    {evt.status}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Synchronous Information Reveal Under Carousel */}
      <div className="max-w-3xl mx-auto bg-paper/80 backdrop-blur-md border border-clubBorder rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-clubBorder">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-forest text-mint font-bold uppercase">
                ACTIVE SELECTION // {activeEvent.category}
              </span>
              <span className="text-xs font-mono text-muted">
                EVENT {activeEvent.number} OF {totalEvents}
              </span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-forest mt-1">
              {activeEvent.title}
            </h2>
            <p className="font-serif italic text-sm text-forest-light">
              {activeEvent.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const rect = activeCardRef.current?.getBoundingClientRect();
              onOpenEvent(activeEvent, rect);
            }}
            className="px-5 py-2.5 rounded-full bg-forest text-paper text-xs font-display font-semibold hover:bg-forest-light transition-all flex items-center gap-2 shrink-0 shadow-sm"
          >
            <span>Reserve Seat</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Details snippet */}
        <p className="font-sans text-xs sm:text-sm text-ink/80 leading-relaxed">
          {activeEvent.description}
        </p>

        {/* Carousel Navigation Controls & Meta */}
        <div className="pt-2 flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-forest" />
              <span>{activeEvent.date}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-forest" />
              <span>{activeEvent.venue}</span>
            </span>
          </div>

          {/* Previous / Next buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={activeEventIndex === 0}
              onClick={() => setTargetIndex((prev) => Math.max(0, prev - 1))}
              className="p-2 rounded-full border border-clubBorder bg-canvas hover:bg-paper text-forest disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous event"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs text-muted px-1">
              {activeEventIndex + 1} / {totalEvents}
            </span>
            <button
              type="button"
              disabled={activeEventIndex === totalEvents - 1}
              onClick={() => setTargetIndex((prev) => Math.min(totalEvents - 1, prev + 1))}
              className="p-2 rounded-full border border-clubBorder bg-canvas hover:bg-paper text-forest disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Next event"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
