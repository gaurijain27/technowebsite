import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PROJECTS_DATA } from '../data/projects';
import { ArrowLeft, Github, ExternalLink, Users, Cpu, Layers, AlertCircle } from 'lucide-react';

export const ProjectDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const project = PROJECTS_DATA.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="py-32 px-4 text-center max-w-lg mx-auto">
        <AlertCircle className="w-12 h-12 text-forest mx-auto mb-4" />
        <h1 className="font-display font-bold text-2xl text-forest mb-2">Project Not Found</h1>
        <p className="text-sm text-muted mb-6">
          The requested project cannot be located in the museum exhibition.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-forest text-paper text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Project Museum</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
      {/* Back Link */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-xs font-mono text-muted hover:text-forest transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>BACK TO EXHIBITION</span>
      </Link>

      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs px-3 py-1 rounded-full bg-forest text-mint font-bold uppercase">
            {project.category}
          </span>
          <span className="font-mono text-xs px-3 py-1 rounded-full bg-paper border border-clubBorder text-forest">
            EXHIBIT {project.number} // {project.year}
          </span>
        </div>

        <h1 className="font-display font-bold text-3xl sm:text-5xl text-forest tracking-tight">
          {project.title}
        </h1>
        <p className="font-serif italic text-lg sm:text-xl text-forest-light">
          {project.tagline}
        </p>
      </div>

      {/* Featured Cover */}
      <div className="w-full h-80 sm:h-[450px] rounded-3xl overflow-hidden border border-clubBorder shadow-2xl relative bg-forest/10">
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Brief */}
        <div className="lg:col-span-8 space-y-10">
          <div>
            <h2 className="font-display font-bold text-xl text-forest mb-3 flex items-center gap-2">
              <Layers className="w-5 h-5 text-forest" />
              <span>The Problem Statement</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-ink/80 leading-relaxed bg-paper p-6 rounded-2xl border border-clubBorder">
              {project.problem}
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-forest mb-3 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-forest" />
              <span>Architectural Solution</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-ink/80 leading-relaxed bg-paper p-6 rounded-2xl border border-clubBorder">
              {project.solution}
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-forest mb-3">
              Full Overview
            </h2>
            <p className="font-sans text-sm sm:text-base text-ink/80 leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>

        {/* Sidebar: Meta, Contributors, Links */}
        <div className="lg:col-span-4 space-y-6">
          {/* External Links */}
          <div className="p-6 rounded-2xl bg-paper border border-clubBorder shadow-sm space-y-3">
            <h3 className="font-display font-bold text-sm text-forest uppercase tracking-wider mb-2">
              Artifact Access
            </h3>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between w-full py-2.5 px-4 rounded-xl bg-forest text-paper text-xs font-semibold hover:bg-forest-light transition-colors"
              >
                <span>Launch Live System</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between w-full py-2.5 px-4 rounded-xl border border-clubBorder text-forest text-xs font-medium hover:bg-forest/5 transition-colors"
              >
                <span>View Source Repository</span>
                <Github className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Tech Stack */}
          <div className="p-6 rounded-2xl bg-paper border border-clubBorder shadow-sm space-y-3">
            <h3 className="font-display font-bold text-sm text-forest uppercase tracking-wider mb-2">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-canvas border border-clubBorder text-forest"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Contributors */}
          <div className="p-6 rounded-2xl bg-paper border border-clubBorder shadow-sm space-y-4">
            <h3 className="font-display font-bold text-sm text-forest uppercase tracking-wider flex items-center gap-2">
              <Users className="w-4 h-4 text-forest" />
              <span>Project Contributors</span>
            </h3>
            <div className="space-y-3">
              {project.contributors.map((c, idx) => (
                <div key={idx} className="text-xs border-b border-clubBorder pb-2 last:border-0 last:pb-0">
                  <p className="font-semibold text-forest">{c.name}</p>
                  <p className="text-[11px] text-muted">{c.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
