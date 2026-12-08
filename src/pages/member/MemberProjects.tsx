import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS_DATA } from '../../data/projects';
import { FolderGit2, CheckSquare, Users, GitBranch, ArrowUpRight, Plus } from 'lucide-react';

export const MemberProjects: React.FC = () => {
  const assignedProjects = [
    {
      ...PROJECTS_DATA[0], // Chronos Canvas VCS
      role: 'Core Architect & WebGL Engine',
      milestone: 'v0.4.0 Alpha Release',
      progress: 75,
      tasks: [
        { title: 'DAG history snapshot compression benchmark', done: true },
        { title: 'Three.js viewport coordinate sync with CRDT updates', done: true },
        { title: 'Implement undo-tree visual scrub preview', done: false },
      ],
    },
    {
      ...PROJECTS_DATA[4], // Pulsar Campus Cluster
      role: 'Cluster Setup & GPU Scheduling',
      milestone: 'Multi-node Kubernetes Integration',
      progress: 90,
      tasks: [
        { title: 'Flash custom arm64 firmware on blade nodes', done: true },
        { title: 'Configure NVIDIA container toolkit on RTX 4090s', done: true },
        { title: 'Publish member Slurm submission docs', done: false },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-forest tracking-tight">
            Assigned Projects & Sprint Tasks
          </h1>
          <p className="font-sans text-xs sm:text-sm text-ink/70">
            Internal club development pods, milestone progress, and repository tasks.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-forest text-paper text-xs font-semibold hover:bg-forest-light transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Propose New Initiative</span>
        </button>
      </div>

      {/* Projects List */}
      <div className="space-y-6">
        {assignedProjects.map((project) => (
          <div
            key={project.id}
            className="p-6 sm:p-8 rounded-3xl bg-paper border border-clubBorder shadow-sm space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-clubBorder">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sage/30 text-forest font-bold uppercase">
                    {project.category}
                  </span>
                  <span className="text-[11px] font-mono text-muted">
                    Milestone: {project.milestone}
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl text-forest mt-1">
                  {project.title}
                </h2>
                <p className="text-xs text-muted font-serif italic">Your Role: {project.role}</p>
              </div>

              <div className="sm:text-right">
                <span className="text-xs font-mono font-bold text-forest">
                  Sprint Completion: {project.progress}%
                </span>
                <div className="w-48 h-2 bg-canvas rounded-full overflow-hidden mt-1.5 border border-clubBorder">
                  <div
                    className="h-full bg-forest rounded-full transition-all duration-500"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Task Checklist */}
            <div className="space-y-3">
              <h3 className="font-display font-semibold text-xs text-forest uppercase tracking-wider flex items-center gap-2">
                <CheckSquare className="w-3.5 h-3.5 text-forest" />
                <span>Assigned Deliverables</span>
              </h3>
              <div className="space-y-2">
                {project.tasks.map((task, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-xl bg-canvas/60 border border-clubBorder text-xs text-ink/80"
                  >
                    <input
                      type="checkbox"
                      defaultChecked={task.done}
                      className="rounded border-clubBorder text-forest focus:ring-forest cursor-pointer"
                    />
                    <span className={task.done ? 'line-through text-muted' : 'font-medium'}>
                      {task.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-forest" />
                <span className="text-xs font-mono text-muted">main @ branch 12 commits ahead</span>
              </div>
              <Link
                to={`/projects/${project.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-forest-light"
              >
                <span>View Museum Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
