import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles, Compass, ArrowDown } from 'lucide-react';
import { ScrollChoreographedCore } from '../../components/InnovationCore/ScrollChoreographedCore';
import { FallbackCore } from '../../components/InnovationCore/FallbackCore';

gsap.registerPlugin(ScrollTrigger);

export const HeroScrollStage: React.FC = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const stateBRef = useRef<HTMLDivElement>(null);
  const stateCRef = useRef<HTMLDivElement>(null);
  const stateDRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);

  const [activeStateLabel, setActiveStateLabel] = useState<string>('01 // DISCOVERY');
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(isReduced);

    if (isReduced || !triggerRef.current || !stageRef.current) return;

    // Build the GSAP ScrollTrigger timeline
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: stageRef.current,
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;
          setScrollPercent(Math.round(p * 100));

          // Update active state indicator
          if (p < 0.25) {
            setActiveStateLabel('01 // DISCOVERY');
          } else if (p < 0.55) {
            setActiveStateLabel('02 // CONNECTION');
          } else if (p < 0.85) {
            setActiveStateLabel('03 // EXPLORATION');
          } else {
            setActiveStateLabel('04 // CREATION');
          }
        },
      });

      // Synchronized scrubbing animations for DOM overlays
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
        },
      });

      // State A -> B: Hero content fades and moves left
      tl.to(
        heroContentRef.current,
        {
          opacity: 0,
          x: -80,
          scale: 0.95,
          ease: 'power1.inOut',
          duration: 0.3,
        },
        0
      );

      // State B: Connection annotation appears
      tl.fromTo(
        stateBRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.15, ease: 'power2.out' },
        0.25
      );
      tl.to(
        stateBRef.current,
        { opacity: 0, y: -30, duration: 0.1, ease: 'power2.in' },
        0.45
      );

      // State C: Exploration annotation appears
      tl.fromTo(
        stateCRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.15, ease: 'power2.out' },
        0.55
      );
      tl.to(
        stateCRef.current,
        { opacity: 0, scale: 1.1, duration: 0.1, ease: 'power2.in' },
        0.75
      );

      // State D: Creation annotation appears
      tl.fromTo(
        stateDRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.15, ease: 'power2.out' },
        0.82
      );
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={triggerRef}
      className={`relative w-full ${reducedMotion ? 'min-h-screen' : 'h-[400vh]'}`}
    >
      {/* Pinned Viewport Container */}
      <div
        ref={stageRef}
        className="w-full h-screen overflow-hidden flex flex-col justify-between relative bg-canvas transition-colors duration-700"
      >
        {/* Dynamic Background Atmosphere */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{
            background:
              scrollPercent > 60
                ? 'radial-gradient(circle at 60% 40%, rgba(220, 233, 221, 0.8) 0%, rgba(245, 243, 235, 1) 70%)'
                : 'radial-gradient(circle at 65% 45%, rgba(169, 201, 178, 0.35) 0%, rgba(245, 243, 235, 1) 70%)',
          }}
        />

        {/* Ambient Glows */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-sage/20 via-mint/30 to-lilac/20 rounded-full blur-3xl pointer-events-none animate-pulse-subtle" />

        {/* 3D Canvas Scene */}
        <div className="absolute inset-0 z-0">
          <Suspense fallback={<FallbackCore className="w-full h-full" />}>
            <Canvas
              camera={{ position: [0, 0, 7.2], fov: 42 }}
              dpr={[1, typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 2]}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <ScrollChoreographedCore progressRef={progressRef} />
            </Canvas>
          </Suspense>
        </div>

        {/* Top Technical Metadata Bar */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 flex items-center justify-between text-[11px] font-mono text-muted select-none">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-forest font-semibold">
              <span className="w-2 h-2 rounded-full bg-forest animate-ping" />
              <span>SPATIAL STAGE</span>
            </span>
            <span className="hidden sm:inline">COORD: 28.5355° N, 77.3910° E</span>
            <span className="hidden md:inline">FREQ: 144.200 MHz</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-full bg-paper/80 border border-clubBorder text-forest font-bold">
              {activeStateLabel}
            </span>
            <span className="w-12 text-right font-mono font-bold text-forest">
              {scrollPercent}%
            </span>
          </div>
        </div>

        {/* State A: Primary Hero Copy (Center-Left) */}
        <div
          ref={heroContentRef}
          className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto pointer-events-auto"
        >
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-paper/80 backdrop-blur-md border border-forest/10 text-forest text-xs font-mono tracking-wider shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-forest" />
              <span>TECHNOVATION / A SPACE TO EXPLORE</span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-forest leading-[1.06]">
              Ideas don't build themselves.
            </h1>

            <div className="font-sans text-base sm:text-lg text-ink/80 space-y-1 leading-relaxed">
              <p className="font-medium text-forest">We experiment.</p>
              <p className="font-medium text-forest">We collaborate.</p>
              <p className="font-medium text-forest">We create what comes next.</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/events"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-paper font-display text-sm font-semibold hover:bg-forest-light transition-all shadow-md hover:shadow-lg"
              >
                <span>EXPLORE THE UNIVERSE</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/join"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-paper/80 backdrop-blur-sm border border-forest/15 text-forest font-display text-sm font-semibold hover:bg-paper transition-all"
              >
                <span>JOIN THE COMMUNITY</span>
              </Link>
            </div>
          </div>
        </div>

        {/* State B Overlay: Connection Narrative */}
        <div
          ref={stateBRef}
          className="absolute inset-0 z-10 flex items-center justify-center p-4 pointer-events-none opacity-0"
        >
          <div className="max-w-lg text-center space-y-3 bg-paper/70 backdrop-blur-xl p-8 rounded-3xl border border-clubBorder shadow-2xl">
            <span className="font-mono text-xs text-sage-dark tracking-widest uppercase font-bold">
              02 // Connection
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-forest">
              Ideas clustering into coherent structures.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-ink/75 leading-relaxed">
              Individual student nodes synchronizing through shared curiosity, software filaments, and collaborative engineering pods.
            </p>
          </div>
        </div>

        {/* State C Overlay: Exploration Narrative */}
        <div
          ref={stateCRef}
          className="absolute inset-0 z-10 flex items-center justify-center p-4 pointer-events-none opacity-0"
        >
          <div className="max-w-lg text-center space-y-3 bg-paper/70 backdrop-blur-xl p-8 rounded-3xl border border-clubBorder shadow-2xl">
            <span className="font-mono text-xs text-lilac-dark tracking-widest uppercase font-bold">
              03 // Exploration
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-forest">
              Journeying beyond the threshold.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-ink/75 leading-relaxed">
              Pushing deep through the translucent core—uncovering quantum algorithms, autonomous rovers, and generative creative code.
            </p>
          </div>
        </div>

        {/* State D Overlay: Creation Narrative */}
        <div
          ref={stateDRef}
          className="absolute inset-0 z-10 flex items-center justify-start max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 p-4 pointer-events-none opacity-0"
        >
          <div className="max-w-md space-y-3 bg-paper/85 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-clubBorder shadow-2xl pointer-events-auto">
            <span className="font-mono text-xs text-forest tracking-widest uppercase font-bold">
              04 // Creation
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-forest">
              Emergence into the Applied Lab.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-ink/75 leading-relaxed">
              Curiosity turns into tangible software and hardware. Scroll to explore our events, museum artifacts, and technical pods.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-forest">
                <span>SCROLL DOWN TO ENTER THE EXHIBITION</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Progress Bar & Track Indicator */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-6 flex items-center justify-between text-xs text-muted select-none">
          <div className="flex items-center gap-2">
            <div className="w-32 sm:w-48 h-1 bg-paper/80 border border-clubBorder rounded-full overflow-hidden">
              <div
                className="h-full bg-forest rounded-full transition-all duration-150"
                style={{ width: `${scrollPercent}%` }}
              />
            </div>
            <span className="font-mono text-[10px] text-forest font-semibold">
              SCROLL CHOREOGRAPHY
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[11px] text-forest">
            <span>SCROLL TO TRAVERSE UNIVERSE</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-forest" />
          </div>
        </div>
      </div>
    </div>
  );
};
