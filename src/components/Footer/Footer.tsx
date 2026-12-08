import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative bg-forest text-paper pt-20 pb-12 overflow-hidden border-t border-forest-light/30">
      {/* Ambient background glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-sage/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-lilac/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Editorial Statement */}
        <div className="pb-16 border-b border-paper/10">
          <p className="font-serif italic text-sage/80 text-lg sm:text-xl md:text-2xl max-w-3xl leading-relaxed">
            "Curiosity is the beginning. Creation is the process. Innovation is the outcome."
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-paper">
              TECHNOVATION
            </h2>
            <div className="flex items-center gap-3 bg-paper/5 px-4 py-2 rounded-full border border-paper/10 text-xs text-mint">
              <span className="w-2 h-2 rounded-full bg-sage animate-ping" />
              <span>Campus Lab Active</span>
              <span className="text-paper/40">|</span>
              <span className="font-mono">{time || '00:00:00'}</span>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-b border-paper/10">
          {/* Col 1 */}
          <div>
            <h3 className="font-display text-xs font-semibold tracking-widest uppercase text-sage mb-4">
              The Universe
            </h3>
            <ul className="space-y-2.5 text-sm text-paper/70 font-sans">
              <li>
                <Link to="/" className="hover:text-paper transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-paper transition-colors">
                  The Learning Lab
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-paper transition-colors">
                  Event Archive
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-paper transition-colors">
                  Project Museum
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-paper transition-colors">
                  The People Network
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2 */}
          <div>
            <h3 className="font-display text-xs font-semibold tracking-widest uppercase text-sage mb-4">
              Community
            </h3>
            <ul className="space-y-2.5 text-sm text-paper/70 font-sans">
              <li>
                <Link to="/join" className="hover:text-paper transition-colors">
                  Become a Member
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-paper transition-colors">
                  Member Portal Login
                </Link>
              </li>
              <li>
                <a
                  href="#hackathons"
                  className="hover:text-paper transition-colors inline-flex items-center gap-1"
                >
                  Hackathons
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="#workshops"
                  className="hover:text-paper transition-colors inline-flex items-center gap-1"
                >
                  Technical Workshops
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h3 className="font-display text-xs font-semibold tracking-widest uppercase text-sage mb-4">
              Lab Pillars
            </h3>
            <ul className="space-y-2.5 text-sm text-paper/70 font-sans">
              <li className="text-mint font-medium">01 — LEARN</li>
              <li className="text-mint font-medium">02 — BUILD</li>
              <li className="text-mint font-medium">03 — COLLABORATE</li>
              <li className="pt-2 text-xs text-paper/50">
                Weekly sprints, peer workshops & open-source computing.
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h3 className="font-display text-xs font-semibold tracking-widest uppercase text-sage mb-4">
              Connect
            </h3>
            <p className="text-xs text-paper/70 leading-relaxed mb-4">
              Central Computing Complex, Block 4<br />
              University Innovation Hub
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-paper/10 flex items-center justify-center hover:bg-paper/20 hover:text-mint transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-paper/10 flex items-center justify-center hover:bg-paper/20 hover:text-mint transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-paper/10 flex items-center justify-center hover:bg-paper/20 hover:text-mint transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@technovation.club"
                className="w-9 h-9 rounded-full bg-paper/10 flex items-center justify-center hover:bg-paper/20 hover:text-mint transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-paper/50 gap-4">
          <p>
            © {new Date().getFullYear()} Technovation Club. Designed & engineered by students.
          </p>
          <p className="flex items-center gap-1.5">
            Built with <span>curiosity</span> & <Heart className="w-3.5 h-3.5 text-peach fill-peach inline" /> for the digital frontier.
          </p>
        </div>
      </div>
    </footer>
  );
};
