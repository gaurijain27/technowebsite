import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Calendar,
  FolderGit2,
  Users,
  BookOpen,
  Hammer,
  Share2,
  Clock,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { EVENTS_DATA } from '../data/events';
import { PROJECTS_DATA } from '../data/projects';
import { TEAM_MEMBERS } from '../data/team';
import { HeroScrollStage } from '../sections/Hero/HeroScrollStage';

export const Home: React.FC = () => {
  const featuredEvents = EVENTS_DATA.slice(0, 3);
  const featuredProjects = PROJECTS_DATA.slice(0, 2);

  return (
    <div className="relative overflow-hidden">
      {/* 01. The Cinematic Pinned Scroll Stage (State A -> B -> C -> D) */}
      <HeroScrollStage />

      {/* 02. The Three Pillars // The Learning Lab */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 border-t border-clubBorder">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl space-y-3">
            <span className="font-mono text-xs text-muted tracking-widest uppercase block">
              01 — The Learning Lab
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-forest tracking-tight">
              A studio for experimental thinking.
            </h2>
          </div>
          <p className="font-serif italic text-base sm:text-lg text-forest-light max-w-md">
            "Curiosity is the beginning. Creation is the process. Innovation is the outcome."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-paper border border-clubBorder flex flex-col justify-between hover:shadow-xl transition-all duration-300">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xl font-bold text-sage-dark">01</span>
                <div className="w-10 h-10 rounded-full bg-forest/5 flex items-center justify-center text-forest">
                  <BookOpen className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-display font-bold text-2xl text-forest">LEARN</h3>
              <p className="font-sans text-xs sm:text-sm text-ink/75 leading-relaxed">
                Deconstruct fundamental computing—from transformer attention mechanisms and compiler internals to consensus protocols.
              </p>
            </div>
            <div className="pt-6 border-t border-clubBorder text-xs text-forest font-mono">
              WEEKLY TEARDOWNS & BENCHMARKS
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-paper border border-clubBorder flex flex-col justify-between hover:shadow-xl transition-all duration-300">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xl font-bold text-sage-dark">02</span>
                <div className="w-10 h-10 rounded-full bg-forest/5 flex items-center justify-center text-forest">
                  <Hammer className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-display font-bold text-2xl text-forest">BUILD</h3>
              <p className="font-sans text-xs sm:text-sm text-ink/75 leading-relaxed">
                Deploy production-grade systems, autonomous rovers, distributed ARM clusters, and tactile spatial web applications.
              </p>
            </div>
            <div className="pt-6 border-t border-clubBorder text-xs text-forest font-mono">
              48-HR SPRINT PROTOTYPES
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-paper border border-clubBorder flex flex-col justify-between hover:shadow-xl transition-all duration-300">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xl font-bold text-sage-dark">03</span>
                <div className="w-10 h-10 rounded-full bg-forest/5 flex items-center justify-center text-forest">
                  <Share2 className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-display font-bold text-2xl text-forest">COLLABORATE</h3>
              <p className="font-sans text-xs sm:text-sm text-ink/75 leading-relaxed">
                Break silos between design and engineering. Work in pods uniting developers, researchers, and interface designers.
              </p>
            </div>
            <div className="pt-6 border-t border-clubBorder text-xs text-forest font-mono">
              CROSS-FUNCTIONAL PODS
            </div>
          </div>
        </div>
      </section>

      {/* 03. Curated Event Spotlight */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-clubBorder">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <span className="font-mono text-xs text-muted tracking-widest uppercase block">
              02 — The Event Archive
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-forest">
              Upcoming Gatherings & Masterclasses
            </h2>
          </div>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 font-display font-semibold text-xs text-forest hover:text-forest-light tracking-wider"
          >
            <span>ENTER 3D EVENT ARCHIVE ({EVENTS_DATA.length} EVENTS)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredEvents.map((evt) => (
            <Link
              key={evt.id}
              to={`/events/${evt.id}`}
              className="group rounded-3xl bg-paper border border-clubBorder hover:border-forest/40 transition-all duration-300 overflow-hidden flex flex-col justify-between hover:shadow-xl"
            >
              <div className="relative h-48 w-full overflow-hidden bg-forest/10">
                <img
                  src={evt.coverImage}
                  alt={evt.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-forest/85 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono text-mint font-bold uppercase">
                  {evt.category}
                </div>
                <div className="absolute top-3 right-3 bg-paper/90 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono font-bold text-forest">
                  #{evt.number}
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-forest group-hover:text-forest-light transition-colors">
                    {evt.title}
                  </h3>
                  <p className="font-serif italic text-xs text-muted mb-2">{evt.subtitle}</p>
                  <p className="text-xs text-ink/70 line-clamp-2 leading-relaxed">
                    {evt.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-clubBorder">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-forest" />
                      {evt.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-forest" />
                      <span className="truncate max-w-[110px]">{evt.venue}</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-forest">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sage/30">
                      {evt.status}
                    </span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>RSVP Pass</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 04. Featured Project Museum Teaser */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-clubBorder">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <span className="font-mono text-xs text-muted tracking-widest uppercase block">
              03 — The Project Museum
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-forest">
              Student-Architected Artifacts
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-display font-semibold text-xs text-forest hover:text-forest-light tracking-wider"
          >
            <span>VIEW DIGITAL EXHIBITION</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((p) => (
            <Link
              key={p.id}
              to={`/projects/${p.id}`}
              className="group rounded-3xl bg-paper border border-clubBorder hover:border-forest/40 transition-all duration-300 overflow-hidden flex flex-col justify-between hover:shadow-xl"
            >
              <div className="relative h-64 w-full overflow-hidden bg-forest/10">
                <img
                  src={p.coverImage}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-forest/85 backdrop-blur-md px-3 py-1 rounded text-[10px] font-mono text-mint font-bold uppercase">
                  {p.category}
                </div>
                <div className="absolute top-4 right-4 bg-paper/90 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono font-bold text-forest">
                  #{p.number}
                </div>
              </div>

              <div className="p-8 space-y-4">
                <div>
                  <h3 className="font-display font-bold text-2xl text-forest group-hover:text-forest-light transition-colors mb-1">
                    {p.title}
                  </h3>
                  <p className="font-serif italic text-xs text-muted mb-3">{p.tagline}</p>
                  <p className="text-xs sm:text-sm text-ink/75 leading-relaxed line-clamp-2">
                    {p.problem}
                  </p>
                </div>

                <div className="pt-4 border-t border-clubBorder flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {p.technologies.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-canvas border border-clubBorder text-forest"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest">
                    <span>Examine Artifact</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 05. The People Network Callout */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-clubBorder">
        <div className="p-8 sm:p-12 rounded-3xl bg-forest text-paper border border-forest-light relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-sage/15 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-4 max-w-xl relative z-10">
            <span className="font-mono text-xs text-sage tracking-widest uppercase block">
              04 — The People Network
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-paper tracking-tight">
              An interconnected network of builders & researchers.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-mint/80 leading-relaxed">
              Explore our spatial team topology. Learn about the people behind the algorithms, hardware schematics, and design systems.
            </p>
            <div className="pt-2">
              <Link
                to="/team"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-forest font-display font-semibold text-xs hover:bg-mint transition-colors"
              >
                <span>OPEN INTERACTIVE GRAPH ({TEAM_MEMBERS.length} LEADS)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full lg:max-w-md relative z-10">
            <div className="p-5 rounded-2xl bg-paper/10 backdrop-blur-md border border-paper/10">
              <p className="font-mono text-xs text-sage">RESEARCH PODS</p>
              <p className="font-display font-bold text-3xl text-paper mt-1">5</p>
              <p className="text-[11px] text-paper/60 mt-1">Cross-disciplinary domains</p>
            </div>
            <div className="p-5 rounded-2xl bg-paper/10 backdrop-blur-md border border-paper/10">
              <p className="font-mono text-xs text-sage">MEMBERS</p>
              <p className="font-display font-bold text-3xl text-paper mt-1">120+</p>
              <p className="text-[11px] text-paper/60 mt-1">Active student creators</p>
            </div>
            <div className="p-5 rounded-2xl bg-paper/10 backdrop-blur-md border border-paper/10">
              <p className="font-mono text-xs text-sage">OPEN SOURCE</p>
              <p className="font-display font-bold text-3xl text-paper mt-1">18</p>
              <p className="text-[11px] text-paper/60 mt-1">Repositories deployed</p>
            </div>
            <div className="p-5 rounded-2xl bg-paper/10 backdrop-blur-md border border-paper/10">
              <p className="font-mono text-xs text-sage">LAB HARDWARE</p>
              <p className="font-display font-bold text-3xl text-paper mt-1">4090s</p>
              <p className="text-[11px] text-paper/60 mt-1">Pulsar compute rack</p>
            </div>
          </div>
        </div>
      </section>

      {/* 06. Join the Community Bridge */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-6">
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-forest tracking-tight">
          Ready to step into the universe?
        </h2>
        <p className="font-serif italic text-base sm:text-xl text-forest-light max-w-xl mx-auto">
          "Curiosity is the beginning. Creation is the process. Innovation is the outcome."
        </p>
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/join"
            className="px-8 py-3.5 rounded-full bg-forest text-paper font-display text-sm font-semibold hover:bg-forest-light transition-all shadow-md hover:shadow-lg"
          >
            BECOME A MEMBER
          </Link>
          <Link
            to="/events"
            className="px-8 py-3.5 rounded-full bg-paper border border-clubBorder text-forest font-display text-sm font-semibold hover:bg-canvas transition-all"
          >
            EXPLORE WORKSHOPS
          </Link>
        </div>
      </section>
    </div>
  );
};
