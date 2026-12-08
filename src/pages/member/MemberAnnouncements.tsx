import React, { useState } from 'react';
import { ANNOUNCEMENTS_DATA, ClubAnnouncement } from '../../data/announcements';
import { Bell, Search, Filter, Tag, Calendar, User } from 'lucide-react';

export const MemberAnnouncements: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Infrastructure', 'Deadline', 'Workshop', 'General'];

  const filteredAnnouncements = ANNOUNCEMENTS_DATA.filter((ann) => {
    const matchesCat = selectedCategory === 'ALL' || ann.category === selectedCategory;
    const matchesSearch =
      ann.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ann.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ann.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-forest tracking-tight">
          Club Announcements & Notices
        </h1>
        <p className="font-sans text-xs sm:text-sm text-ink/70">
          Official bulletins, grant announcements, safety briefings, and schedule updates.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center pb-4 border-b border-clubBorder">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search notices, tags, or topics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs px-3.5 py-2.5 pl-10 rounded-xl bg-paper border border-clubBorder focus:outline-none focus:border-forest"
          />
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedCategory === cat
                  ? 'bg-forest text-paper font-semibold'
                  : 'bg-paper text-ink/70 hover:bg-forest/5 border border-clubBorder'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-6">
        {filteredAnnouncements.map((ann) => (
          <article
            key={ann.id}
            className={`p-6 sm:p-8 rounded-3xl bg-paper border transition-all ${
              ann.important
                ? 'border-forest/40 shadow-md ring-1 ring-forest/10'
                : 'border-clubBorder shadow-sm'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-clubBorder">
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full font-bold uppercase ${
                    ann.important
                      ? 'bg-forest text-mint'
                      : 'bg-sage/30 text-forest'
                  }`}
                >
                  {ann.category}
                </span>
                {ann.important && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-peach/40 text-forest font-semibold">
                    Priority Notice
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs text-muted">
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-forest" />
                  <span>{ann.author} ({ann.authorRole})</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-forest" />
                  <span>{ann.date}</span>
                </span>
              </div>
            </div>

            <div className="py-4 space-y-2">
              <h2 className="font-display font-bold text-lg sm:text-xl text-forest">
                {ann.title}
              </h2>
              <p className="font-sans text-xs sm:text-sm text-ink/80 leading-relaxed">
                {ann.content}
              </p>
            </div>

            <div className="pt-3 border-t border-clubBorder flex flex-wrap gap-1.5">
              {ann.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-canvas border border-clubBorder text-forest"
                >
                  <Tag className="w-2.5 h-2.5 opacity-60" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
