import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Hammer, Share2, ArrowRight } from 'lucide-react';

export const About: React.FC = () => {
  const pillars = [
    {
      number: '01',
      title: 'LEARN',
      icon: BookOpen,
      tagline: 'Deep first-principles understanding over superficial tutorials.',
      description:
        'We demystify computing from the silicon up—deconstructing compiler pipelines, transformer attention mathematics, cryptographic primitives, and Linux kernel internals through weekly student-led teardowns.',
      activities: ['Paper Reading Circles', 'Algorithmic Workshops', 'Architecture Teardowns'],
    },
    {
      number: '02',
      title: 'BUILD',
      icon: Hammer,
      tagline: 'Theory is only tested when compiled and deployed.',
      description:
        'We do not stop at slide decks. Every member contributes to real, production-grade repositories—from autonomous LiDAR rovers and high-speed web apps to bare-metal compute clusters and generative design suites.',
      activities: ['48-Hour Hackathons', 'Open Source Fellowships', 'Hardware Lab Prototyping'],
    },
    {
      number: '03',
      title: 'COLLABORATE',
      icon: Share2,
      tagline: 'Break siloes between software, hardware, and creative arts.',
      description:
        'True innovation thrives at the intersection. Technovation unites engineers, designers, mathematicians, and researchers into cross-functional pods where ideas transform into impactful digital universes.',
      activities: ['Multi-disciplinary Pods', 'Industry Mentorship Sessions', 'Annual Innovation Expo'],
    },
  ];

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24">
      {/* Editorial Header */}
      <div className="max-w-3xl space-y-6">
        <span className="font-mono text-xs text-muted tracking-widest uppercase block">
          About Technovation // The Learning Lab
        </span>
        <h1 className="font-display font-bold text-4xl sm:text-6xl text-forest tracking-tight">
          A culture of relentless curiosity and craft.
        </h1>
        <p className="font-serif italic text-xl text-forest-light leading-relaxed">
          We are the college technical club reimagined as an experimental studio and collaborative proving ground.
        </p>
        <p className="font-sans text-sm sm:text-base text-ink/80 leading-relaxed">
          Founded on the principle that the best way to understand the future of computing is to construct it, Technovation serves as a launchpad for ambitious student engineers, researchers, and designers.
        </p>
      </div>

      {/* The Three Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.number}
              className="p-8 rounded-2xl bg-paper/80 border border-clubBorder flex flex-col justify-between hover:shadow-lg transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold text-sage-dark">
                    {pillar.number}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-forest/5 flex items-center justify-center text-forest">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <h2 className="font-display font-bold text-2xl text-forest tracking-tight">
                  {pillar.title}
                </h2>
                <p className="font-sans font-medium text-xs text-forest-light">
                  {pillar.tagline}
                </p>
                <p className="font-sans text-xs sm:text-sm text-ink/70 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-forest/10">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted mb-2">
                  Key Formats
                </p>
                <ul className="space-y-1 text-xs text-forest font-medium">
                  {pillar.activities.map((act) => (
                    <li key={act} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-forest" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* Community Callout */}
      <div className="p-8 sm:p-12 rounded-3xl bg-forest text-paper flex flex-col sm:flex-row items-center justify-between gap-8">
        <div className="space-y-2 max-w-xl">
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-paper">
            Ready to build with us?
          </h3>
          <p className="font-sans text-xs sm:text-sm text-mint/80">
            Applications are evaluated holistically. We prioritize curious minds with genuine enthusiasm over pre-existing credentials.
          </p>
        </div>
        <Link
          to="/join"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-forest font-display font-semibold text-sm hover:bg-mint transition-colors"
        >
          <span>Apply for Membership</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
