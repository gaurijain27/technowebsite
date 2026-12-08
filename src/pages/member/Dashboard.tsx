import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, FolderGit2, Bell, Sparkles, ArrowRight, Clock, MapPin, CheckCircle } from 'lucide-react';
import { EVENTS_DATA } from '../../data/events';
import { PROJECTS_DATA } from '../../data/projects';
import { ANNOUNCEMENTS_DATA } from '../../data/announcements';

export const Dashboard: React.FC = () => {
  const user = {
    name: 'Aarav Sharma',
    role: 'Lead Architect & Club President',
    points: 480,
    activeProjects: 2,
    registeredEvents: 3,
  };

  const upcomingRegistered = EVENTS_DATA.slice(0, 2);
  const myProjects = PROJECTS_DATA.slice(0, 2);
  const recentAnnouncements = ANNOUNCEMENTS_DATA.slice(0, 2);

  return (
    <div className="space-y-8">
      {/* Greeting Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-forest text-paper border border-forest-light relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div className="absolute top-0 right-10 w-72 h-72 bg-sage/10 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paper/10 text-xs font-mono text-mint">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TECHNOVATION WORKROOM</span>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-4xl text-paper tracking-tight">
            Good evening, {user.name}
          </h1>
          <p className="font-sans text-xs sm:text-sm text-mint/80">
            {user.role} // You have 2 sprint deliverables and 1 upcoming workshop this week.
          </p>
        </div>

        <div className="flex items-center gap-4 relative z-10">
          <Link
            to="/member/events"
            className="px-4 py-2.5 rounded-xl bg-sage text-forest text-xs font-semibold hover:bg-mint transition-colors"
          >
            My Event Passes
          </Link>
          <Link
            to="/member/projects"
            className="px-4 py-2.5 rounded-xl bg-paper/10 text-paper text-xs font-semibold hover:bg-paper/20 transition-colors"
          >
            Assigned Tasks
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-5 rounded-2xl bg-paper border border-clubBorder shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono text-muted uppercase">Active Sprints</span>
            <FolderGit2 className="w-4 h-4 text-forest" />
          </div>
          <p className="font-display font-bold text-2xl text-forest">{user.activeProjects}</p>
          <p className="text-[11px] text-muted mt-1">Chronos VCS & Pulsar Cluster</p>
        </div>

        <div className="p-5 rounded-2xl bg-paper border border-clubBorder shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono text-muted uppercase">Event Passes</span>
            <Calendar className="w-4 h-4 text-forest" />
          </div>
          <p className="font-display font-bold text-2xl text-forest">{user.registeredEvents}</p>
          <p className="text-[11px] text-muted mt-1">Confirmed reservations</p>
        </div>

        <div className="p-5 rounded-2xl bg-paper border border-clubBorder shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono text-muted uppercase">Club Standing</span>
            <CheckCircle className="w-4 h-4 text-forest" />
          </div>
          <p className="font-display font-bold text-2xl text-forest">Tier 1 Contributor</p>
          <p className="text-[11px] text-muted mt-1">{user.points} Contribution Karma</p>
        </div>

        <div className="p-5 rounded-2xl bg-paper border border-clubBorder shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono text-muted uppercase">Cluster Compute</span>
            <Sparkles className="w-4 h-4 text-forest" />
          </div>
          <p className="font-display font-bold text-2xl text-forest">Healthy (99.8%)</p>
          <p className="text-[11px] text-muted mt-1">4x RTX 4090 Available</p>
        </div>
      </div>

      {/* Grid: Upcoming Events & Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Upcoming Registered Events */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-forest flex items-center gap-2">
              <Calendar className="w-4 h-4 text-forest" />
              <span>Your Upcoming Events</span>
            </h2>
            <Link to="/member/events" className="text-xs text-forest font-semibold hover:underline">
              View All Passes →
            </Link>
          </div>

          <div className="space-y-3">
            {upcomingRegistered.map((evt) => (
              <div
                key={evt.id}
                className="p-5 rounded-2xl bg-paper border border-clubBorder hover:border-forest/30 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sage/30 text-forest font-bold">
                      {evt.category}
                    </span>
                    <span className="text-xs text-muted flex items-center gap-1">
                      <Clock className="w-3 h-3 text-forest" /> {evt.date}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-sm text-forest">{evt.title}</h3>
                  <p className="text-xs text-muted flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-forest" /> {evt.venue}
                  </p>
                </div>

                <Link
                  to={`/events/${evt.id}`}
                  className="px-3.5 py-1.5 rounded-lg bg-forest/5 hover:bg-forest/10 text-forest text-xs font-medium shrink-0"
                >
                  Pass Details
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Announcements Feed */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-forest flex items-center gap-2">
              <Bell className="w-4 h-4 text-forest" />
              <span>Club Announcements</span>
            </h2>
            <Link to="/member/announcements" className="text-xs text-forest font-semibold hover:underline">
              All Notices →
            </Link>
          </div>

          <div className="space-y-3">
            {recentAnnouncements.map((ann) => (
              <div
                key={ann.id}
                className="p-5 rounded-2xl bg-paper border border-clubBorder hover:border-forest/30 transition-all space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-forest/5 text-forest font-bold">
                    {ann.category}
                  </span>
                  <span className="text-[10px] font-mono text-muted">{ann.date}</span>
                </div>
                <h3 className="font-display font-semibold text-xs text-forest">{ann.title}</h3>
                <p className="text-xs text-ink/70 line-clamp-2 leading-relaxed">
                  {ann.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
