import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { PublicLayout } from './layouts/PublicLayout';
import { MemberLayout } from './layouts/MemberLayout';

// Public Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Events } from './pages/Events';
import { EventDetail } from './pages/EventDetail';
import { Team } from './pages/Team';
import { Projects } from './pages/Projects';
import { ProjectDetail } from './pages/ProjectDetail';
import { Join } from './pages/Join';
import { Login } from './pages/Login';

// Member Portal Pages
import { Dashboard } from './pages/member/Dashboard';
import { MemberEvents } from './pages/member/MemberEvents';
import { MemberProjects } from './pages/member/MemberProjects';
import { MemberAnnouncements } from './pages/member/MemberAnnouncements';
import { MemberProfile } from './pages/member/MemberProfile';

import { SmoothScroll } from './components/SmoothScroll/SmoothScroll';

// Helper to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export const App: React.FC = () => {
  return (
    <SmoothScroll>
      <ScrollToTop />
      <Routes>
        {/* Public Website Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:eventId" element={<EventDetail />} />
          <Route path="/team" element={<Team />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:projectId" element={<ProjectDetail />} />
        </Route>

        {/* Standalone Public Pages */}
        <Route path="/join" element={<Join />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Member Portal Routes */}
        <Route path="/member" element={<MemberLayout />}>
          <Route index element={<Navigate to="/member/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="events" element={<MemberEvents />} />
          <Route path="projects" element={<MemberProjects />} />
          <Route path="announcements" element={<MemberAnnouncements />} />
          <Route path="profile" element={<MemberProfile />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SmoothScroll>
  );
};

export default App;
