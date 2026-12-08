import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight, Sparkles } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please provide your registered member email and password.');
      return;
    }

    setError('');
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      localStorage.setItem('technovation_auth', JSON.stringify({ email, name: 'Aarav Sharma' }));
      navigate('/member/dashboard');
    }, 600);
  };

  const fillDemoCredentials = () => {
    setEmail('aarav@technovation.club');
    setPassword('Technovation2026!');
    setError('');
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-12 bg-canvas">
      {/* Left Column: Visual & Welcome Identity */}
      <div className="hidden md:flex md:col-span-5 lg:col-span-6 bg-forest text-paper p-12 flex-col justify-between relative overflow-hidden">
        {/* Glows */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-sage/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-lilac/10 rounded-full blur-2xl pointer-events-none" />

        {/* Top Brand */}
        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-sage/20 border border-sage/40 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-sage" />
            </div>
            <div>
              <span className="font-display font-bold text-sm tracking-wider text-paper">
                TECHNOVATION
              </span>
              <span className="block font-sans text-[9px] tracking-widest text-mint/60 uppercase">
                The Innovation Community
              </span>
            </div>
          </Link>
        </div>

        {/* Center Graphic & Statement */}
        <div className="relative z-10 space-y-6 my-auto max-w-md">
          <div className="w-40 h-40 rounded-full border border-paper/10 bg-gradient-to-tr from-paper/5 to-sage/10 backdrop-blur-md flex items-center justify-center p-6 mx-auto animate-float-slow">
            <div className="w-20 h-20 rounded-full bg-forest-light/60 border border-sage/30 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-sage" />
            </div>
          </div>
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-paper tracking-tight text-center">
            The Digital Workroom
          </h2>
          <p className="font-serif italic text-sm lg:text-base text-mint/80 text-center leading-relaxed">
            "Creation is the process. Innovation is the outcome."
          </p>
        </div>

        {/* Bottom Metadata */}
        <div className="relative z-10 text-[11px] text-paper/40 font-mono">
          <span>PORTAL // AUTH SECURE SHA-256</span>
        </div>
      </div>

      {/* Right Column: Authentication Form */}
      <div className="md:col-span-7 lg:col-span-6 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          <div>
            <div className="md:hidden mb-6">
              <Link to="/" className="inline-flex items-center gap-2 text-forest font-semibold text-xs">
                ← Back to Technovation Public
              </Link>
            </div>
            <h1 className="font-display font-bold text-3xl text-forest tracking-tight">
              Member Sign In
            </h1>
            <p className="font-sans text-xs sm:text-sm text-ink/70 mt-1">
              Access your project workspace, event passes, and club announcements.
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono text-muted uppercase">Member Email</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@technovation.club"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs px-3.5 py-3 pl-10 rounded-xl bg-paper border border-clubBorder focus:outline-none focus:border-forest"
                />
                <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-mono text-muted uppercase">Password</label>
                <a href="#forgot" className="text-[11px] text-forest hover:underline">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs px-3.5 py-3 pl-10 pr-10 rounded-xl bg-paper border border-clubBorder focus:outline-none focus:border-forest"
                />
                <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-forest"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-forest text-paper font-display font-semibold text-xs hover:bg-forest-light transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              {loading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Sign In to Member Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Credentials */}
          <div className="pt-4 border-t border-clubBorder text-center">
            <button
              type="button"
              onClick={fillDemoCredentials}
              className="text-xs font-mono text-forest bg-sage/20 hover:bg-sage/40 border border-sage/50 px-4 py-2 rounded-xl transition-colors"
            >
              Fill Demo Member Credentials
            </button>
          </div>

          <p className="text-center text-xs text-muted">
            Not a member yet?{' '}
            <Link to="/join" className="font-semibold text-forest hover:underline">
              Submit an application
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
