import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS_DATA, Project } from '../data/projects';
import { TiltCard } from '../components/ProjectGallery/TiltCard';
import { ProjectDetailModal } from '../components/ProjectGallery/ProjectDetailModal';
import { ArrowUpRight, Sparkles, Filter, Eye, Layers } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    'ALL',
    'WEB DEVELOPMENT',
    'AI / MACHINE LEARNING',
    'ROBOTICS',
    'DESIGN',
    'OTHER',
  ];

  const filteredProjects =
    selectedCategory === 'ALL'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  const currentIndex = activeModalProject
    ? filteredProjects.findIndex((p) => p.id === activeModalProject.id)
    : -1;

  const handleNext = () => {
    if (currentIndex >= 0 && currentIndex < filteredProjects.length - 1) {
      setActiveModalProject(filteredProjects[currentIndex + 1]);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setActiveModalProject(filteredProjects[currentIndex - 1]);
    }
  };

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* 01. Editorial Header */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-mono text-forest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>TECHNOVATION EXHIBITION // DIGITAL DESIGN MUSEUM</span>
        </div>
        <h1 className="font-display font-bold text-4xl sm:text-6xl text-forest tracking-tight">
          THE PROJECT MUSEUM
        </h1>
        <p className="font-serif italic text-lg sm:text-xl text-forest-light">
          An exhibition of engineering craft & spatial experiments.
        </p>
        <p className="font-sans text-sm sm:text-base text-ink/75 leading-relaxed">
          Explore production-grade software engines, autonomous mobile robotics, local AI architectures, and experimental variable typography developed within Technovation.
        </p>
      </div>

      {/* 02. Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-clubBorder">
        <div className="flex items-center gap-1.5 text-xs text-muted font-mono">
          <Filter className="w-3.5 h-3.5" />
          <span>FILTER BY DISCIPLINE:</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => {
            const count =
              cat === 'ALL'
                ? PROJECTS_DATA.length
                : PROJECTS_DATA.filter((p) => p.category === cat).length;
            if (cat !== 'ALL' && count === 0) return null;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all flex items-center gap-1.5 ${
                  selectedCategory === cat
                    ? 'bg-forest text-paper font-semibold shadow-xs'
                    : 'bg-paper text-ink/70 hover:bg-forest/5 border border-clubBorder'
                }`}
              >
                <span>{cat}</span>
                <span className="text-[10px] opacity-60">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 03. Asymmetric Museum Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {filteredProjects.map((project, index) => {
          // Asymmetric layout logic: 1st card spans 8 cols, 2nd card spans 4 cols, then alternating
          const isWide = index % 3 === 0;
          const colSpan = isWide ? 'md:col-span-8' : 'md:col-span-4';

          return (
            <div key={project.id} className={`${colSpan} w-full`}>
              <TiltCard
                onClick={() => setActiveModalProject(project)}
                className="group cursor-pointer rounded-3xl bg-paper border border-clubBorder hover:border-forest/40 shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Visual Cover */}
                <div
                  className={`relative w-full overflow-hidden bg-forest/10 ${
                    isWide ? 'h-72 sm:h-96' : 'h-64 sm:h-72'
                  }`}
                >
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-mint font-semibold bg-forest/90 px-3 py-1.5 rounded-full backdrop-blur-md">
                      <Eye className="w-3.5 h-3.5" />
                      <span>CLICK TO INSPECT EXHIBIT</span>
                    </span>
                  </div>

                  <div className="absolute top-4 left-4 bg-forest/85 backdrop-blur-md px-3 py-1 rounded-md text-[10px] font-mono text-mint uppercase font-bold">
                    {project.category}
                  </div>
                  <div className="absolute top-4 right-4 bg-paper/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono font-bold text-forest">
                    EXHIBIT #{project.number}
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display font-bold text-xl sm:text-2xl text-forest group-hover:text-forest-light transition-colors mb-1">
                      {project.title}
                    </h2>
                    <p className="font-serif italic text-xs text-muted mb-3">
                      {project.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-ink/75 leading-relaxed line-clamp-2">
                      {project.problem}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-clubBorder">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-canvas border border-clubBorder text-forest"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 text-muted">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-xs font-semibold text-forest">
                      <span className="font-mono text-[11px] text-muted">
                        CLASS OF {project.year}
                      </span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        <span>Examine Exhibit</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          );
        })}
      </div>

      {/* 04. Modal Reveal */}
      <ProjectDetailModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
        onNavigateNext={handleNext}
        onNavigatePrev={handlePrev}
        hasNext={currentIndex < filteredProjects.length - 1}
        hasPrev={currentIndex > 0}
      />
    </div>
  );
};
