# Technovation — Project Context & Architecture Record

*Living record of technical architecture, design decisions, implementation progress, and roadmap.*

---

## 1. Project Overview & Vision

**Technovation** is an immersive digital universe and member portal for a premier college technical club. Rejecting standard template designs (neon tech clichés, generic circuit boards, standard card grids), it embodies an **"Organic Future × Digital Dimension × Creative Playground"** aesthetic inspired by high-end creative web experiences (Frostgate Kitchen's layered scroll storytelling and Leon Vasari's spatial carousel interactions).

### Core Philosophy
> *"Curiosity is the beginning. Creation is the process. Innovation is the outcome."*
- **Aesthetic Balance**: 60% warm cream/paper neutrals, 20% deep forest/ink, 15% sage/mint, 5% lilac/peach accents.
- **Atmosphere**: Calm when viewed, exciting when explored, intuitive when used.
- **Depth**: Layered 2D illustration, procedural and modeled 3D elements, editorial typography, tactile spring physics.

---

## 2. Architecture & Technology Stack

### Core Technologies
- **Runtime & Tooling**: Node.js v25+ / Vite 6+ / TypeScript
- **Frontend Framework**: React 18/19 with React Router (v6/v7)
- **Styling System**: Tailwind CSS v3/v4 with custom CSS token variables, custom typography utilities
- **3D & Spatial Graphics**: Three.js, React Three Fiber (`@react-three/fiber`), `@react-three/drei`
- **Animation & Motion**:
  - Smooth Scrolling: `@studio-freight/lenis` (or `lenis`)
  - Timeline & Scroll Scrubbing: `gsap` + `ScrollTrigger`
  - Micro-interactions & UI: CSS transitions / Framer Motion
- **Icons**: `lucide-react`
- **Backend / API**: Express.js server (Node.js) with JWT authentication, validation, persistent data store, and mock seed data.

---

## 3. Global Design System Tokens

```css
:root {
  /* Primary Palettes */
  --forest: #172D29;
  --forest-light: #315B4C;
  --sage: #A9C9B2;
  --mint: #DCE9DD;

  /* Surfaces */
  --canvas: #F5F3EB;
  --paper: #FFFFFF;

  /* Accent Vibrancies */
  --lilac: #B8ADEA;
  --peach: #F1C8A8;

  /* Neutrals & Borders */
  --ink: #25282A;
  --muted: #777E78;
  --border: rgba(23, 45, 41, 0.14);

  /* Easing curves */
  --ease-smooth: cubic-bezier(.22, 1, .36, 1);
  --ease-editorial: cubic-bezier(.2, .8, .2, 1);
}
```

### Typography Scale
- **Headings / Hero / Numbers**: *Space Grotesk* (`font-display`)
- **Body / Navigation / Labels**: *Inter* (`font-sans`)
- **Editorial Accent / Quotes**: *Newsreader* (`font-serif`)
- **Responsive Clamps**: Fluid headings via `clamp()` to maintain composition integrity across breakpoints.

---

## 4. Application Routes & Screen Blueprint

### Public Website (Unauthenticated)
1. **`/` (The Innovation Portal - Homepage)**
   - Minimal floating navigation with scroll blur & active indicators.
   - Pinned 350–450vh scroll stage with 4 choreographed states:
     - *State A (0%) — Discovery*: Innovation Core in full glory, hero headline, orbital nodes.
     - *State B (35%) — Connection*: Camera push-in, nodes cluster, connecting filaments intensify.
     - *State C (70%) — Exploration*: Expansion, camera travels through the sculpture, mint transition.
     - *State D (100%) — Creation*: Transition to clean environment, Innovation Core docks into recurring motif.
   - Sections preview: About pillars, Featured Events, Museum highlight, Join Portal.
2. **`/about` (The Learning Lab)**
   - 3 Pillars: LEARN, BUILD, COLLABORATE.
   - Desktop horizontal sequence / Mobile vertical stack.
   - Mission, activities, workshops, hackathon culture.
3. **`/events` (The Event Archive)**
   - Curved 3D perspective carousel with spring inertia, drag, wheel, keyboard.
   - Mathematical depth scaling and rotation (`rotateY`, `translateZ`).
   - FLIP / clip-path detail transition expanding card into full modal/overlay.
4. **`/events/:eventId` (Event Details)**
   - Full event briefing, schedule, speaker/mentor lineup, functional registration modal.
5. **`/team` (The People Network)**
   - 2D/3D interconnected interactive node graph with pointer proximity physics.
   - Floating detail sheet for selected member; accessible directory list fallback for mobile/screen-readers.
6. **`/projects` (The Project Museum)**
   - Asymmetric digital exhibition layout with category filtering (`ALL`, `WEB`, `AI/ML`, `ROBOTICS`, `DESIGN`, `OTHER`).
   - Project cards with 3D tilt and preview hover reveals.
7. **`/projects/:projectId` (Project Showcase)**
   - Case study view: problem, solution, tech stack, contributors, live/demo/repo links.
8. **`/join` (Join the Community)**
   - Atmospheric dark forest environment with portal geometry.
   - Functional multi-step / validated membership application form.

### Member Portal (Protected)
1. **`/login`**: Split layout — abstract Innovation Core art on left, clean authentication on right.
2. **`/member/dashboard`**: Personalised welcome, quick stats, upcoming events, contributions, announcements.
3. **`/member/events`**: Active registrations, calendar, check-ins.
4. **`/member/projects`**: Internal club initiatives, team allocations, milestones.
5. **`/member/profile`**: Editable member details, skills, portfolio links.
6. **`/member/announcements`**: Chronological feed with search/filters.

---

## 5. Technical Risks & Mitigation Strategies

| Risk Category | Potential Issue | Mitigation Strategy |
|---|---|---|
| **3D / WebGL Performance** | High GPU load, mobile lag, context loss on complex materials | 1. Use procedural low-poly geometry with custom shader or tuned `MeshPhysicalMaterial`.<br>2. Cap DPR to `Math.min(window.devicePixelRatio, 2)` (and 1 on mobile).<br>3. Provide high-quality 2D WebP fallback with CSS gradients.<br>4. Unmount or pause R3F rendering when offscreen using IntersectionObserver. |
| **Scroll Animation Sync** | Lenis and GSAP ScrollTrigger fighting or drifting | 1. Bind Lenis directly to GSAP's ticker: `gsap.ticker.add((time) => lenis.raf(time * 1000))`.<br>2. Disable GSAP lag smoothing: `gsap.ticker.lagSmoothing(0)`.<br>3. Ensure proper `.kill()` and `ScrollTrigger.refresh()` on route changes. |
| **State Re-render Overhead** | Cursor/scroll updates triggering heavy React re-renders | 1. Use React `useRef` for transform matrices and continuous animations.<br>2. Keep Three.js `useFrame` updates strictly inside R3F canvas components without parent React state changes. |
| **Event Carousel Math** | Clunky drag/touch physics or perspective distortion on small screens | 1. Implement exponential spring damping formula (`position += (target - position) * (1 - Math.exp(-k * dt))`).<br>2. Responsive depth and card width calculations.<br>3. Mobile fallback to native touch swipe carousel with momentum. |
| **Accessibility & Reduced Motion** | Motion sickness or inaccessible content for keyboard/screen-readers | 1. Hook `prefers-reduced-motion: reduce`.<br>2. When active, bypass Lenis, render static 3D state or high-contrast 2D view.<br>3. Provide accessible semantic markup, ARIA roles, and keyboard navigation on all interactive components. |

---

## 6. Implementation Progress Log

- **Milestone 0: Planning & Architectural Framing**
  - [x] Read and analyzed complete `PROJECT_BRIEF.md`.
  - [x] Inspected project directory (preserved `PROJECT_BRIEF.md`).
  - [x] Established `PROJECT_CONTEXT.md` architecture guide.
  - [x] Created `TASKS.md` milestone implementation checklist.
  - [x] User approved implementation plan.

- **Milestone 1: Project Setup, Design Tokens, Base Layout & Assets Pipeline**
  - [x] Initialized Vite + React 18 + TypeScript + Tailwind CSS application.
  - [x] Configured exact design tokens (Forest, Sage, Mint, Canvas, Paper, Lilac, Peach, Ink, Muted, Border).
  - [x] Configured typography scale with Space Grotesk, Inter, and Newsreader.
  - [x] Created global styles, paper grain SVG noise filter utility, custom scrollbars, and reduced motion overrides.
  - [x] Built responsive floating glass `Navbar` with scroll-driven blur and mobile drawer navigation.
  - [x] Built editorial `Footer` with club branding, live local campus time, and quick links.
  - [x] Created full React Router hierarchy with `PublicLayout` and `MemberLayout`.
  - [x] Populated comprehensive datasets (`events.ts`, `team.ts`, `projects.ts`, `announcements.ts`).
  - [x] Built all public and member page shells (`Home`, `About`, `Events`, `EventDetail`, `Team`, `Projects`, `ProjectDetail`, `Join`, `Login`, `Dashboard`, `MemberEvents`, `MemberProjects`, `MemberAnnouncements`, `MemberProfile`).
  - [x] Validated production build with zero TypeScript and zero bundler errors.

- **Milestone 2: The Innovation Core (3D Canvas & WebGL / Fallback)**
  - [x] Implemented `InnovationCore.tsx` 3D spatial scene in React Three Fiber with custom `meshPhysicalMaterial` transmission, roughness, and subtle refraction.
  - [x] Created procedural orbiting geometric nodes (octahedron, dodecahedron, tetrahedron, icosahedron) at varying orbital radii and velocities.
  - [x] Connected orbiting nodes to the central core with dynamic curved filament lines updating in real-time.
  - [x] Added pointer proximity spring lerping in the `useFrame` render loop.
  - [x] Added click interaction triggering floating spatial HTML badges ("BUILD", "EXPLORE", "CREATE", "CONNECT").
  - [x] Built accessible `FallbackCore.tsx` utilizing multi-layered SVG filaments and ambient CSS gradients.
  - [x] Wrapped in `InnovationCoreCanvas.tsx` with WebGL context detection and `@media (prefers-reduced-motion)` fallback switching.
  - [x] Embedded seamlessly into the `Home` hero scene and verified clean TypeScript compilation.

- **Milestone 3: Homepage — The Innovation Portal (Scroll Choreography)**
  - [x] Initialized Lenis smooth scroll in `SmoothScroll.tsx`, synchronized with GSAP's ticker to eliminate animation loop competition.
  - [x] Constructed `HeroScrollStage.tsx` with a pinned 400vh scroll track and GSAP ScrollTrigger timeline.
  - [x] Built the 4 key visual states:
    - *State A (0%) — Discovery*: Full Innovation Core, hero typography, and live coordinate annotations.
    - *State B (35%) — Connection*: Camera push-in, orbital nodes clustering, filaments intensifying, and connection narrative overlay.
    - *State C (70%) — Exploration*: Core scale expansion (3.2x), camera transition through the threshold, background gradient shift toward pale mint.
    - *State D (100%) — Creation*: Emergence into clean applied lab environment; core docks to top-right recurring motif.
  - [x] Verified exact bidirectional scrub reversal on scroll up.
  - [x] Built rich below-the-fold homepage sections: The Three Pillars, Curated Event spotlight, Project Museum showcase, People Network teaser, and Join the Community bridge.
  - [x] Validated production build with zero TypeScript and zero bundler errors.

- **Milestone 4: The Event Archive (`/events` & `/events/:eventId`)**
  - [x] Implemented `CurvedEventCarousel.tsx` with mathematical 3D perspective projection (`scale`, `rotateY`, `translateZ`, `translateX`).
  - [x] Added exponential spring damping physics (`position += (target - position) * (1 - Math.exp(-k * dt))`) for fluid dragging, momentum settling, and center snapping.
  - [x] Implemented mouse horizontal wheel listener and keyboard arrow navigation.
  - [x] Implemented click-to-center for peripheral cards and click-active-card to trigger detail modal.
  - [x] Implemented `EventDetailModal.tsx` with expanding FLIP animation, full logistics, takeaways, prerequisites, and functional instant RSVP flow.
  - [x] Added synchronized information strip below the carousel and secondary accessible directory grid.
  - [x] Validated production build with zero TypeScript and zero bundler errors.

- **Milestone 5: The People Network (`/team`)**
  - [x] Implemented `InteractiveTeamNetwork.tsx` canvas with radial force layout and central TECHNOVATION hub.
  - [x] Implemented pointer proximity physics where nearby nodes gently pull toward the cursor.
  - [x] Connected peer nodes with quadratic bezier filaments that illuminate when a node is hovered or selected.
  - [x] Added node selection physics drifting the focused node into spotlight.
  - [x] Built responsive slide-out floating profile panel (desktop) / bottom sheet (mobile) with ESC dismissal.
  - [x] Integrated inter-pod connection jumping and complete directory search with domain filtering.
  - [x] Validated production build with zero TypeScript and zero bundler errors.

- **Milestone 6: The Project Museum (`/projects` & `/projects/:projectId`)**
  - [ ] Next up: Build the asymmetric digital exhibition layout with 3D card tilt, category filter animations, and case study detail transitions.
