import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  FolderGit2,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';

export const MemberLayout: React.FC = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Dashboard', path: '/member/dashboard', icon: LayoutDashboard },
    { label: 'My Events', path: '/member/events', icon: Calendar },
    { label: 'Assigned Projects', path: '/member/projects', icon: FolderGit2 },
    { label: 'Announcements', path: '/member/announcements', icon: Bell },
    { label: 'My Profile', path: '/member/profile', icon: User },
  ];

  const handleLogout = () => {
    // In real app or mock, clear auth state
    localStorage.removeItem('technovation_auth');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-canvas/70 flex flex-col md:flex-row">
      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-paper border-b border-clubBorder z-30">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-forest flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-sage" />
          </div>
          <span className="font-display font-semibold text-sm tracking-wider text-forest">
            TECHNOVATION PORTAL
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-2 rounded-lg bg-forest/5 text-forest"
          aria-label="Toggle navigation"
        >
          {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Sidebar for Desktop & Mobile Overlay */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-paper border-r border-clubBorder flex flex-col justify-between transition-transform duration-300 md:translate-x-0 md:static ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Logo & Portal Branding */}
          <div className="p-6 border-b border-clubBorder flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-full bg-forest flex items-center justify-center transition-transform group-hover:scale-105">
                <div className="w-2.5 h-2.5 rounded-full bg-sage" />
              </div>
              <div>
                <span className="font-display font-bold text-sm tracking-wider text-forest block">
                  TECHNOVATION
                </span>
                <span className="font-sans text-[10px] tracking-widest text-muted uppercase">
                  Member Portal
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-forest text-paper shadow-sm'
                      : 'text-ink/70 hover:text-forest hover:bg-forest/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-sage' : 'text-muted'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions & User Profile Tag */}
        <div className="p-4 border-t border-clubBorder space-y-3">
          <Link
            to="/"
            className="flex items-center gap-2 text-xs text-muted hover:text-forest px-3 py-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Public Website</span>
          </Link>

          <div className="flex items-center justify-between p-2.5 rounded-xl bg-canvas/60 border border-clubBorder">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-sage/40 flex items-center justify-center text-forest font-bold text-xs">
                A
              </div>
              <div className="text-left">
                <p className="text-xs font-semibold text-forest leading-none">Aarav S.</p>
                <p className="text-[10px] text-muted">Core Member</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="p-1.5 text-muted hover:text-red-600 transition-colors"
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Backdrop */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 bg-forest/20 backdrop-blur-sm z-30 md:hidden"
        />
      )}
    </div>
  );
};
