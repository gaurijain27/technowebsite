import React, { useState } from 'react';
import { User, Mail, Github, Linkedin, Save, CheckCircle2, Shield, Sparkles } from 'lucide-react';

export const MemberProfile: React.FC = () => {
  const [name, setName] = useState('Aarav Sharma');
  const [email, setEmail] = useState('aarav@technovation.club');
  const [branch, setBranch] = useState('Computer Science & Engineering');
  const [year, setYear] = useState('Final Year (Class of 2027)');
  const [bio, setBio] = useState(
    'Systems thinker fascinated by distributed computing and community engineering. Passionate about bringing multidisciplinary student talent together to ship meaningful technology.'
  );
  const [github, setGithub] = useState('https://github.com/aaravsharma');
  const [linkedin, setLinkedin] = useState('https://linkedin.com/in/aaravsharma');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-forest tracking-tight">
          Member Profile & Preferences
        </h1>
        <p className="font-sans text-xs sm:text-sm text-ink/70">
          Manage your club directory listing, domain specializations, and developer profiles.
        </p>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-sage/20 border border-sage flex items-center gap-3 text-forest text-xs font-semibold">
          <CheckCircle2 className="w-5 h-5 text-forest" />
          <span>Profile updates published successfully to the People Network directory.</span>
        </div>
      )}

      {/* Main Profile Card */}
      <form onSubmit={handleSave} className="p-6 sm:p-10 rounded-3xl bg-paper border border-clubBorder shadow-sm space-y-8">
        {/* Avatar & Roles Banner */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-6 border-b border-clubBorder">
          <div className="w-20 h-20 rounded-2xl bg-forest text-sage font-display font-bold text-2xl flex items-center justify-center border border-forest-light">
            AS
          </div>
          <div className="space-y-1">
            <h2 className="font-display font-bold text-xl text-forest">{name}</h2>
            <p className="text-xs text-muted font-serif italic">Lead Architect & Club President</p>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-forest/5 text-forest">
                Core Leadership Pod
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                Verified Member
              </span>
            </div>
          </div>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono text-muted uppercase">Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-canvas/60 border border-clubBorder focus:outline-none focus:border-forest"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono text-muted uppercase">Club Email</label>
            <input
              type="email"
              disabled
              value={email}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-canvas/30 border border-clubBorder text-muted cursor-not-allowed"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono text-muted uppercase">Department / Branch</label>
            <input
              type="text"
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-canvas/60 border border-clubBorder focus:outline-none focus:border-forest"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono text-muted uppercase">Graduation Year</label>
            <input
              type="text"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-canvas/60 border border-clubBorder focus:outline-none focus:border-forest"
            />
          </div>
        </div>

        {/* Biography */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-mono text-muted uppercase">Directory Biography</label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-canvas/60 border border-clubBorder focus:outline-none focus:border-forest leading-relaxed"
          />
        </div>

        {/* Social Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-clubBorder">
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono text-muted uppercase flex items-center gap-1.5">
              <Github className="w-3.5 h-3.5 text-forest" />
              <span>GitHub Profile</span>
            </label>
            <input
              type="url"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-canvas/60 border border-clubBorder focus:outline-none focus:border-forest"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono text-muted uppercase flex items-center gap-1.5">
              <Linkedin className="w-3.5 h-3.5 text-forest" />
              <span>LinkedIn Profile</span>
            </label>
            <input
              type="url"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-canvas/60 border border-clubBorder focus:outline-none focus:border-forest"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-forest text-paper text-xs font-semibold hover:bg-forest-light transition-colors shadow-sm"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile Changes</span>
          </button>
        </div>
      </form>
    </div>
  );
};
