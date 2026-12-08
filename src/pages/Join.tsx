import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Send } from 'lucide-react';

export const Join: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [branch, setBranch] = useState('');
  const [year, setYear] = useState('First Year');
  const [interests, setInterests] = useState<string[]>([]);
  const [experience, setExperience] = useState('');
  const [portfolio, setPortfolio] = useState('');

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const interestOptions = [
    'Web Development & WebGL',
    'AI & Machine Learning',
    'Robotics & Embedded Systems',
    'Creative Direction & UI/UX',
    'Cloud & Distributed Systems',
    'Open Source & Tooling',
  ];

  const toggleInterest = (item: string) => {
    if (interests.includes(item)) {
      setInterests(interests.filter((i) => i !== item));
    } else {
      setInterests([...interests, item]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !branch.trim()) {
      setError('Please provide your name, college email, and branch.');
      return;
    }
    if (interests.length === 0) {
      setError('Please select at least one area of interest.');
      return;
    }

    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-forest text-paper py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Ambient forest atmosphere glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-sage/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-lilac/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 space-y-16">
        {/* Editorial Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-paper/10 border border-paper/15 text-xs font-mono text-mint tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>COMMUNITY INITIATION // 2026–2027</span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-paper leading-[1.05]">
            YOUR NEXT IDEA <br />
            <span className="text-sage">STARTS HERE.</span>
          </h1>

          <p className="font-serif italic text-lg sm:text-2xl text-mint/80 max-w-xl mx-auto leading-relaxed">
            Think differently. Build something meaningful. Find your people.
          </p>
        </div>

        {/* Application Card */}
        <div className="max-w-2xl mx-auto bg-paper/5 backdrop-blur-xl border border-paper/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-sage/20 border border-sage/40 flex items-center justify-center mx-auto text-sage">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="font-display font-bold text-2xl text-paper">
                Application Received!
              </h2>
              <p className="font-sans text-xs sm:text-sm text-mint/80 max-w-md mx-auto leading-relaxed">
                Thank you for applying to Technovation, <span className="font-semibold text-paper">{fullName}</span>. Our core committee will review your submission and contact you at <span className="font-semibold text-paper">{email}</span> for an informal project conversation.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFullName('');
                    setEmail('');
                    setBranch('');
                    setInterests([]);
                    setExperience('');
                    setPortfolio('');
                  }}
                  className="px-6 py-2.5 rounded-full bg-paper/10 hover:bg-paper/20 text-xs font-mono text-mint transition-colors"
                >
                  Submit Another Application
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-paper/10 pb-4">
                <h3 className="font-display font-semibold text-lg text-paper">
                  Member Application Form
                </h3>
                <p className="text-xs text-mint/70">
                  Fill in your details below to join our project pods and development sprints.
                </p>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/30 text-xs text-red-200">
                  {error}
                </div>
              )}

              {/* Personal Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-sage uppercase">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maya Lin"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-paper/5 border border-paper/15 text-paper placeholder-paper/30 focus:outline-none focus:border-sage"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-sage uppercase">College Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="username@college.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-paper/5 border border-paper/15 text-paper placeholder-paper/30 focus:outline-none focus:border-sage"
                  />
                </div>
              </div>

              {/* Academic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-sage uppercase">Branch of Study *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Computer Science"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-paper/5 border border-paper/15 text-paper placeholder-paper/30 focus:outline-none focus:border-sage"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-sage uppercase">Academic Year *</label>
                  <select
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-forest border border-paper/15 text-paper focus:outline-none focus:border-sage"
                  >
                    <option value="First Year">First Year (Class of 2030)</option>
                    <option value="Second Year">Second Year (Class of 2029)</option>
                    <option value="Third Year">Third Year (Class of 2028)</option>
                    <option value="Final Year">Final Year (Class of 2027)</option>
                  </select>
                </div>
              </div>

              {/* Areas of Interest */}
              <div className="space-y-2">
                <label className="text-[11px] font-mono text-sage uppercase">
                  Areas of Interest * (Select all that excite you)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {interestOptions.map((opt) => {
                    const isSelected = interests.includes(opt);
                    return (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => toggleInterest(opt)}
                        className={`text-left px-3 py-2 rounded-xl text-xs font-mono transition-all border ${
                          isSelected
                            ? 'bg-sage text-forest font-semibold border-sage'
                            : 'bg-paper/5 text-paper/80 border-paper/10 hover:border-paper/20'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Experience / Statement */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono text-sage uppercase">
                  What do you want to build or learn?
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about a project you've built, or a technical concept you want to explore..."
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-paper/5 border border-paper/15 text-paper placeholder-paper/30 focus:outline-none focus:border-sage"
                />
              </div>

              {/* Portfolio / GitHub */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono text-sage uppercase">
                  Portfolio / GitHub / LinkedIn (Optional)
                </label>
                <input
                  type="url"
                  placeholder="https://github.com/yourhandle"
                  value={portfolio}
                  onChange={(e) => setPortfolio(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-paper/5 border border-paper/15 text-paper placeholder-paper/30 focus:outline-none focus:border-sage"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-sage hover:bg-mint text-forest font-display font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
              >
                {loading ? (
                  <span>Transmitting Application...</span>
                ) : (
                  <>
                    <span>SUBMIT APPLICATION</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
