import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../../data/projects';
import {
  X,
  Github,
  ExternalLink,
  Users,
  Cpu,
  Layers,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onNavigatePrev?: () => void;
  onNavigateNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onNavigatePrev,
  onNavigateNext,
  hasPrev = true,
  hasNext = true,
}) => {
  useEffect(() => {
    if (project) {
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-forest/40 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-paper rounded-3xl border border-clubBorder shadow-2xl overflow-hidden my-auto animate-fade-in"
      >
        {/* Top Control Bar */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          {onNavigatePrev && (
            <button
              type="button"
              disabled={!hasPrev}
              onClick={onNavigatePrev}
              className="p-2 rounded-full bg-paper/90 backdrop-blur-md text-forest hover:bg-forest hover:text-paper shadow-md transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
          {onNavigateNext && (
            <button
              type="button"
              disabled={!hasNext}
              onClick={onNavigateNext}
              className="p-2 rounded-full bg-paper/90 backdrop-blur-md text-forest hover:bg-forest hover:text-paper shadow-md transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Next project"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-paper/90 backdrop-blur-md text-forest hover:bg-forest hover:text-paper shadow-md transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hero Artwork */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-forest/15">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/30 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 text-paper space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-sage text-forest font-bold uppercase">
                {project.category}
              </span>
              <span className="text-xs font-mono text-mint">
                EXHIBIT #{project.number} // CLASS OF {project.year}
              </span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-paper tracking-tight">
              {project.title}
            </h2>
            <p className="font-serif italic text-xs sm:text-sm text-mint/90">
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2">
              <h3 className="font-display font-bold text-sm text-forest uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-forest" />
                <span>Problem Statement</span>
              </h3>
              <p className="font-sans text-xs sm:text-sm text-ink/80 leading-relaxed bg-canvas/60 p-4 rounded-xl border border-clubBorder">
                {project.problem}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-sm text-forest uppercase tracking-wider flex items-center gap-2">
                <Cpu className="w-4 h-4 text-forest" />
                <span>Architectural Solution</span>
              </h3>
              <p className="font-sans text-xs sm:text-sm text-ink/80 leading-relaxed bg-canvas/60 p-4 rounded-xl border border-clubBorder">
                {project.solution}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-sm text-forest uppercase tracking-wider">
                Exhibition Description
              </h3>
              <p className="font-sans text-xs sm:text-sm text-ink/75 leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>

          {/* Right Column: Actions & Contributors */}
          <div className="lg:col-span-4 space-y-6">
            {/* Artifact Actions */}
            <div className="p-5 rounded-2xl bg-canvas/50 border border-clubBorder space-y-2.5">
              <h4 className="font-display font-bold text-xs text-forest uppercase tracking-wider">
                Explore Artifact
              </h4>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-3.5 rounded-xl bg-forest text-paper text-xs font-semibold hover:bg-forest-light transition-colors flex items-center justify-between"
                >
                  <span>Launch Live System</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-3.5 rounded-xl border border-clubBorder bg-paper text-forest text-xs font-medium hover:bg-forest/5 transition-colors flex items-center justify-between"
                >
                  <span>Source Code Repository</span>
                  <Github className="w-3.5 h-3.5" />
                </a>
              )}
              <Link
                to={`/projects/${project.id}`}
                className="w-full py-2 px-3.5 rounded-xl text-center text-xs text-muted hover:text-forest font-mono block"
              >
                View Full Page Case Study →
              </Link>
            </div>

            {/* Tech Stack */}
            <div className="space-y-2">
              <h4 className="font-display font-bold text-xs text-forest uppercase tracking-wider">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-canvas border border-clubBorder text-forest"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Contributors */}
            <div className="space-y-2 pt-2 border-t border-clubBorder">
              <h4 className="font-display font-bold text-xs text-forest uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-forest" />
                <span>Contributors</span>
              </h4>
              <div className="space-y-2">
                {project.contributors.map((c, i) => (
                  <div key={i} className="text-xs">
                    <p className="font-semibold text-forest">{c.name}</p>
                    <p className="text-[10px] text-muted">{c.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
