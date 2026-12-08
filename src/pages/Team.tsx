import React, { useState, useEffect } from 'react';
import { TEAM_MEMBERS, TeamMember } from '../data/team';
import { InteractiveTeamNetwork } from '../components/TeamNetwork/InteractiveTeamNetwork';
import {
  Github,
  Linkedin,
  Mail,
  X,
  Sparkles,
  Network,
  Users,
  Search,
  Filter,
  ArrowUpRight,
} from 'lucide-react';

export const Team: React.FC = () => {
  const [selectedDivision, setSelectedDivision] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeMember, setActiveMember] = useState<TeamMember | null>(null);

  const divisions = [
    'ALL',
    'Core Leadership',
    'Software Engineering',
    'Machine Learning',
    'Hardware & Robotics',
    'Design & Creative',
  ];

  // Close profile on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveMember(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredMembers = TEAM_MEMBERS.filter((m) => {
    const matchesDiv = selectedDivision === 'ALL' || m.team === selectedDivision;
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDiv && matchesSearch;
  });

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      {/* 01. Editorial Header */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-mono text-forest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>TECHNOVATION ARCHITECTURE // THE PEOPLE NETWORK</span>
        </div>
        <h1 className="font-display font-bold text-4xl sm:text-6xl text-forest tracking-tight">
          THE PEOPLE NETWORK
        </h1>
        <p className="font-serif italic text-lg sm:text-xl text-forest-light">
          An interconnected constellation of builders.
        </p>
        <p className="font-sans text-sm sm:text-base text-ink/75 leading-relaxed">
          Interact with the live spatial topology below. Nodes represent lead architects, ML researchers, and creative technologists connected through mutual repositories and project pods.
        </p>
      </div>

      {/* 02. Interactive Canvas Graph Centerpiece */}
      <section className="space-y-4">
        <InteractiveTeamNetwork
          onSelectMember={(member) => setActiveMember(member)}
          selectedMemberId={activeMember?.id}
        />
      </section>

      {/* 03. Accessible Directory & Division Filter */}
      <section className="pt-16 border-t border-clubBorder space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <span className="font-mono text-xs text-muted tracking-widest uppercase block">
              DIRECTORY SEARCH
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-forest">
              Student Directory ({filteredMembers.length})
            </h2>
          </div>

          {/* Search bar & filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search name, role, skill..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 text-xs px-3.5 py-2 pl-9 rounded-full bg-paper border border-clubBorder focus:outline-none focus:border-forest"
              />
              <Search className="w-3.5 h-3.5 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {divisions.map((div) => (
                <button
                  key={div}
                  onClick={() => setSelectedDivision(div)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                    selectedDivision === div
                      ? 'bg-forest text-paper font-semibold shadow-xs'
                      : 'bg-paper text-ink/70 hover:bg-forest/5 border border-clubBorder'
                  }`}
                >
                  {div}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              onClick={() => setActiveMember(member)}
              className="group cursor-pointer rounded-2xl bg-paper border border-clubBorder hover:border-forest/40 transition-all duration-300 p-6 flex flex-col justify-between hover:shadow-lg"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-forest/10 border border-clubBorder shrink-0">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-forest group-hover:text-forest-light transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xs font-serif italic text-muted">{member.role}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-mono bg-sage/30 text-forest">
                      {member.team}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-ink/70 line-clamp-2 leading-relaxed">
                  {member.bio}
                </p>

                <div className="flex flex-wrap gap-1">
                  {member.skills.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-canvas border border-clubBorder text-forest"
                    >
                      {s}
                    </span>
                  ))}
                  {member.skills.length > 3 && (
                    <span className="text-[10px] font-mono px-1 py-0.5 text-muted">
                      +{member.skills.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-clubBorder flex items-center justify-between text-xs">
                <span className="text-[10px] font-mono text-muted uppercase">
                  {member.branch}
                </span>
                <span className="font-semibold text-forest group-hover:underline flex items-center gap-1">
                  <span>Examine Node</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04. Floating Member Detail Panel / Bottom Sheet */}
      {activeMember && (
        <div
          onClick={() => setActiveMember(null)}
          className="fixed inset-0 z-50 bg-forest/35 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 transition-opacity"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-paper max-w-lg w-full rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 border border-clubBorder shadow-2xl relative space-y-6 max-h-[85vh] overflow-y-auto animate-fade-in"
          >
            <button
              onClick={() => setActiveMember(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-forest/5 text-muted hover:text-forest hover:bg-forest/10 transition-colors"
              aria-label="Close profile"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl overflow-hidden bg-forest/10 border border-clubBorder shrink-0">
                <img
                  src={activeMember.photo}
                  alt={activeMember.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-forest">
                  {activeMember.name}
                </h3>
                <p className="font-serif italic text-sm text-forest-light">
                  {activeMember.role}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sage/30 text-forest font-semibold">
                    {activeMember.team}
                  </span>
                  <span className="text-[10px] font-mono text-muted">
                    {activeMember.year}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <h4 className="font-display font-semibold text-xs text-forest uppercase tracking-wider">
                Biography
              </h4>
              <p className="text-xs sm:text-sm text-ink/80 leading-relaxed">
                {activeMember.bio}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-display font-semibold text-xs text-forest uppercase tracking-wider">
                Core Domains & Skillsets
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeMember.skills.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-canvas border border-clubBorder text-forest"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-display font-semibold text-xs text-forest uppercase tracking-wider">
                Pod Connections ({activeMember.connectedTo.length})
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeMember.connectedTo.map((id) => {
                  const peer = TEAM_MEMBERS.find((m) => m.id === id);
                  if (!peer) return null;
                  return (
                    <button
                      key={id}
                      onClick={() => setActiveMember(peer)}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-forest/5 hover:bg-forest/10 border border-clubBorder text-forest flex items-center gap-1"
                    >
                      <span>{peer.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-clubBorder flex items-center justify-between">
              <div className="flex items-center gap-2">
                {activeMember.github && (
                  <a
                    href={activeMember.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-full bg-forest/5 text-forest hover:bg-forest/10 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {activeMember.linkedin && (
                  <a
                    href={activeMember.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-full bg-forest/5 text-forest hover:bg-forest/10 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={`mailto:${activeMember.email}`}
                  className="p-2 rounded-full bg-forest/5 text-forest hover:bg-forest/10 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => setActiveMember(null)}
                className="px-5 py-2 rounded-full bg-forest text-paper text-xs font-semibold hover:bg-forest-light"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
