# Technovation — Milestone Implementation Checklist

Legend:
- [ ] Pending
- [/] In Progress
- [x] Completed

---

## Milestone 0: Architectural Framing & Brief Analysis
- [x] Review entire `PROJECT_BRIEF.md` without skipping sections.
- [x] Inspect project directory structure and preserve existing assets (`PROJECT_BRIEF.md`).
- [x] Create `PROJECT_CONTEXT.md` living documentation.
- [x] Create `TASKS.md` implementation checklist.
- [x] Submit plan to user for review and approval.

---

## Milestone 1: Project Setup, Design Tokens, Base Layout & Assets Pipeline
- [x] Initialize project with Vite, React, TypeScript, and Tailwind CSS.
- [x] Configure Tailwind CSS color tokens (`--forest`, `--forest-light`, `--sage`, `--mint`, `--canvas`, `--paper`, `--lilac`, `--peach`, `--ink`, `--muted`, `--border`).
- [x] Configure typography system (Space Grotesk, Inter, Newsreader) and fluid `clamp()` font scales.
- [x] Create paper grain texture and ambient background lighting CSS utilities.
- [x] Build global navigation (desktop floating glass navbar with blur on scroll, mobile drawer).
- [x] Build global editorial footer with club branding, newsletter/contact links, and quick links.
- [x] Set up React Router structure for all public routes and protected member routes.
- [x] Create realistic mock datasets (`data/events.ts`, `data/team.ts`, `data/projects.ts`, `data/announcements.ts`).
- [x] Set up asset directories (`public/assets/backgrounds`, `public/assets/events`, `public/assets/projects`, etc.).

---

## Milestone 2: The Innovation Core (3D Canvas & WebGL / Fallback)
- [x] Install and configure Three.js, React Three Fiber (`@react-three/fiber`), and `@react-three/drei`.
- [x] Implement `InnovationCore` 3D component:
  - [x] Translucent central organic glass sphere (`MeshPhysicalMaterial` with transmission, roughness, thickness).
  - [x] Floating geometric satellite nodes (icosahedrons, tetrahedrons, dodecahedrons).
  - [x] Thin curved connecting filaments/splines.
  - [x] Soft internal light source and sage/lavender ambient reflection.
  - [x] Gentle continuous rotation and pointer-proximity response via lerped spring physics.
  - [x] Interactive click state revealing floating annotations ("BUILD", "EXPLORE", "CREATE", "CONNECT").
- [x] Build mobile-optimized low-poly variant and high-performance DPR clamping.
- [x] Implement seamless 2D WebP / CSS canvas fallback for devices without WebGL.

---

## Milestone 3: Homepage — The Innovation Portal (Scroll Choreography)
- [x] Initialize Lenis smooth scroll and bind to GSAP ticker for single-loop synchronization.
- [x] Build Hero layout with oversized Space Grotesk typography and ambient background.
- [x] Construct pinned 350–450vh scroll stage with GSAP ScrollTrigger:
  - [x] **State A (0%) — Discovery**: Hero typography + full Innovation Core.
  - [x] **State B (35%) — Connection**: Camera push-in, nodes cluster, connecting filaments glow.
  - [x] **State C (70%) — Exploration**: Sculpture expands, camera moves through, pale mint atmosphere.
  - [x] **State D (100%) — Creation**: Emergence into clean environment; Innovation Core docks into recurring motif.
- [x] Ensure bidirectional scroll scrubbing (exact reversible animation on scroll-up).
- [x] Build below-the-fold homepage preview sections:
  - [x] The Three Pillars teaser (Learn, Build, Collaborate).
  - [x] Curated Event spotlight.
  - [x] Project Museum preview teaser.
  - [x] Join the Community bridge section.
- [x] Implement `@media (prefers-reduced-motion)` bypass for static, accessible layout.

---

## Milestone 4: The Event Archive (`/events` & `/events/:eventId`)
- [x] Build the interactive curved 3D perspective carousel:
  - [x] Card geometry math (`scale`, `rotateY`, `translateZ` based on distance from center `r`).
  - [x] Spring-damped inertia physics for smooth horizontal dragging and deceleration.
  - [x] Mouse wheel event listener for cycling active cards.
  - [x] Keyboard navigation (ArrowLeft / ArrowRight) with visible focus indicators.
  - [x] Click-to-center interaction for peripheral cards.
- [x] Build synchronous metadata reveal under carousel (title, date, venue, category, registration status).
- [x] Build event detail transition (FLIP / expanding clip-path animation from active card to full viewport overlay).
- [x] Implement event detail page / modal with event timeline, mentors, and functional registration flow.

---

## Milestone 5: The People Network (`/team`)
- [x] Create interactive People Network canvas:
  - [x] Central Technovation node with radiating team nodes.
  - [x] Pointer proximity attraction and active connection filament highlights.
  - [x] Smooth pan/zoom or orbit controls.
- [x] Implement node selection interaction:
  - [x] Selected node drifts into spotlight.
  - [x] Slide-out floating profile panel (desktop) / bottom sheet (mobile).
  - [x] Team member details: name, role, team division, bio, photo, GitHub/LinkedIn links.
  - [x] ESC key and click-outside dismissal.
- [x] Build accessible directory view below the network for keyboard navigation, mobile users, and reduced motion.

---

## Milestone 6: The Project Museum (`/projects` & `/projects/:projectId`)
- [ ] Create asymmetric digital exhibition layout for student-created projects.
- [ ] Implement category filter (`ALL`, `WEB`, `AI / ML`, `ROBOTICS`, `DESIGN`, `OTHER`) with smooth layout animations.
- [ ] Implement 3D card tilt and hover spotlight reveals.
- [ ] Build Project Detail modal/page:
  - [ ] Problem statement & solution architecture.
  - [ ] Technology badges and live demo / GitHub repository links.
  - [ ] Contributor member links connecting back to the People Network.
  - [ ] Smooth mask reveal / clip-path transition.

---

## Milestone 7: The Learning Lab (`/about`) & Join Portal (`/join`)
- [ ] Build `/about` page:
  - [ ] Three core pillars: 01 LEARN, 02 BUILD, 03 COLLABORATE.
  - [ ] Desktop horizontal scroll sequence / mobile vertical stack.
  - [ ] Club mission, technical workshops, hackathons, and culture overview.
- [ ] Build `/join` page:
  - [ ] Dark forest-green atmospheric environment (`--forest`).
  - [ ] Translucent portal visual with mask reveal.
  - [ ] Interactive multi-step application form:
    - [ ] Personal info (Full name, college email).
    - [ ] Academic info (Branch, graduation year).
    - [ ] Interests & skill selection (Web, AI/ML, Hardware, Design, etc.).
    - [ ] Experience statement and optional portfolio/GitHub link.
    - [ ] Real-time validation, accessible error messages, loading state, and success confirmation modal.

---

## Milestone 8: Member Portal (`/login` & `/member/*`)
- [ ] Build Split-screen `/login` page:
  - [ ] Left: Abstract Innovation Core visual & welcome quote.
  - [ ] Right: Login form with email, password toggle, validation, and demo credentials button.
- [ ] Build `MemberLayout` with responsive sidebar, active section highlights, user avatar, and logout.
- [ ] Build `/member/dashboard`:
  - [ ] Dynamic greeting ("Good evening, [Name]").
  - [ ] Upcoming registered events with status badges.
  - [ ] My Contributions & Project Assignments.
  - [ ] Latest club announcements feed.
  - [ ] Quick action buttons (Register for Event, Submit Project, Update Profile).
- [ ] Build sub-pages:
  - [ ] `/member/events`: Registered events manager.
  - [ ] `/member/projects`: Internal project workspace and tasks.
  - [ ] `/member/profile`: Editable profile details with avatar upload placeholder & skill tags.
  - [ ] `/member/announcements`: Searchable archive of club notices.

---

## Milestone 9: Backend API & Data Persistence
- [ ] Build an Express backend (with TypeScript / ES modules):
  - [ ] Authentication endpoints (`POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`).
  - [ ] Applications endpoint (`POST /api/join`).
  - [ ] Events endpoints (`GET /api/events`, `POST /api/events/:id/register`).
  - [ ] Projects endpoints (`GET /api/projects`).
  - [ ] Team endpoints (`GET /api/team`).
  - [ ] Announcements endpoints (`GET /api/announcements`).
  - [ ] Profile update endpoint (`PUT /api/member/profile`).
- [ ] Implement persistent JSON / SQLite / MongoDB store with initial seed data.
- [ ] Add JWT authentication middleware for protected routes.
- [ ] Connect React frontend services with error handling, loading states, and toast notifications.

---

## Milestone 10: Performance, Responsive Refinement & Quality Assurance
- [ ] Complete responsive pass:
  - [ ] Desktop (1440px+): Full 3D scenes, custom cursor, wide layouts.
  - [ ] Tablet (768px–1023px): Scaled 3D objects, adapted carousel, clean touch navigation.
  - [ ] Mobile (<768px): Mobile-first stacked hero, touch swipe carousel, bottom sheets, `100svh` viewports.
- [ ] Test and enforce `@media (prefers-reduced-motion)`.
- [ ] Test WebGL failure/disabled states to ensure seamless fallback rendering.
- [ ] Verify memory management (kill GSAP ScrollTriggers, clean up Three.js geometries/materials, remove event listeners on unmount).
- [ ] Verify complete user journeys against the Acceptance Checklist in `PROJECT_BRIEF.md`.
