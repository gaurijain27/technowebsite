# TECHNOVATION — THE INTERACTIVE UNIVERSE
## Complete Creative Direction & Technical Recreation Prompt

**Project:** Technovation — College Technical Club Website & Member Portal  
**Experience:** Immersive, interactive, responsive digital ecosystem  
**Design direction:** Organic Future × Digital Dimension × Creative Playground  
**Visual personality:** Experimental, sophisticated, welcoming, futuristic  
**Primary palette:** Deep forest, sage, warm cream, digital lilac and peach  
**Implementation:** React, Vite, Tailwind CSS, Three.js, React Three Fiber, GSAP and Lenis

---

# 01. THE CREATIVE BRIEF

Build an immersive, highly interactive website for **Technovation**, a college technical club.

Do not create a conventional college club website.

The experience should feel like entering a digital universe dedicated to creativity, technology, experimentation and collaboration.

The website should combine:

- Cinematic, scroll-driven storytelling.
- Layered 2D illustration environments.
- Interactive 3D objects and spatial compositions.
- Unconventional carousels and project galleries.
- Expressive editorial typography.
- Smooth, intentional transitions.
- Functional event discovery and registration.
- A dedicated member portal.

The visual experience should take inspiration from two distinct interaction approaches:

**Reference 1 — Frostgate Kitchen**

Reproduce the philosophy of layered depth, independently animated image layers, scroll-controlled camera movement, seamless scene transitions and reversible animation choreography.

**Reference 2 — Leon Vasari**

Reproduce the philosophy of unconventional 3D layouts, curved perspective carousels, draggable interactions, custom cursor states, animated information reveals and carefully designed detail transitions.

Do not copy their branding, imagery, fictional content or exact layouts.

Create an original Technovation experience.

## Central design statement

"Curiosity is the beginning. Creation is the process. Innovation is the outcome."

The website should feel calm when viewed, exciting when explored and intuitive when used.

Avoid:
- Generic neon-blue technology aesthetics.
- Excessive glowing outlines.
- Random circuit-board backgrounds.
- Generic robot illustrations.
- Unnecessary glassmorphism on every component.
- Repetitive rectangular card layouts.
- Excessive animations that interfere with navigation.
- A generic dashboard template.

The design must be visually distinctive without sacrificing readability or usability.

---

# 02. GLOBAL VISUAL SYSTEM

## 2.1 Colour tokens

Use the following design tokens consistently.

```css
:root {
  --forest: #172D29;
  --forest-light: #315B4C;
  --sage: #A9C9B2;
  --mint: #DCE9DD;

  --canvas: #F5F3EB;
  --paper: #FFFFFF;

  --lilac: #B8ADEA;
  --peach: #F1C8A8;

  --ink: #25282A;
  --muted: #777E78;
  --border: rgba(23, 45, 41, 0.14);

  --ease-smooth: cubic-bezier(.22, 1, .36, 1);
  --ease-editorial: cubic-bezier(.2, .8, .2, 1);
}
```

Colour distribution:

- 60% warm cream, white and neutral surfaces.
- 20% forest green and dark ink.
- 15% sage and mint.
- 5% lilac and peach accents.

Use dark forest sections as visual punctuation rather than making the entire website dark.

## 2.2 Typography

Use:

- **Space Grotesk:** headings, hero text, section titles and numbers.
- **Inter:** navigation, body text, labels and interface components.
- **Optional editorial serif:** Newsreader for occasional descriptive statements and project details.

Typography hierarchy:

| Element | Desktop size |
|---|---|
| Hero headline | 88–120px |
| Section heading | 54–76px |
| Subheading | 24–32px |
| Body | 15–18px |
| Navigation | 12–14px |
| Micro labels | 10–11px |

Use responsive `clamp()` values rather than fixed heading sizes.

Large typography should be part of the composition, not simply text placed above an image.

## 2.3 Design language

Use a combination of:

- Organic 3D forms.
- Translucent glass-like surfaces.
- Soft shadows.
- Subtle paper grain.
- Floating geometric objects.
- Fine typography and understated labels.
- Editorial spacing.
- Large negative spaces.
- Carefully placed gradient lighting.

Use a subtle grain texture across selected sections. It should not reduce text clarity.

---

# 03. SIGNATURE VISUAL ASSET — THE INNOVATION CORE

Create a recognisable visual object that represents Technovation.

This object must appear throughout the experience in different forms.

## Concept

A floating, interconnected 3D structure consisting of:

- A translucent central sphere.
- Smaller floating geometric nodes.
- Curved connecting filaments.
- Layered glass-like surfaces.
- Soft green and lavender reflections.
- A subtle internal light source.

The object symbolises ideas, people, technology and collaboration.

It should feel like a sophisticated abstract sculpture, not a generic sci-fi energy ball.

### Asset-generation prompt

Generate a premium 3D abstract sculpture representing innovation and interconnected creativity.

A large translucent organic glass sphere sits at the centre, surrounded by several smaller interconnected floating geometric nodes. Thin curved filaments connect the forms into an elegant organic network.

Use translucent sage-green glass, pale lavender reflections, warm white highlights and subtle peach accents.

The composition should feel futuristic but soothing, minimal yet complex, with realistic material depth, soft studio lighting and carefully controlled reflections.

Background: warm off-white with extremely subtle atmospheric gradients.

No text, no logos, no interface elements, no circuit boards, no robots.

The object should be isolated and suitable for conversion into a real-time interactive 3D asset.

Create:
1. Hero central sculpture.
2. Smaller floating node objects.
3. Individual transparent geometric elements.
4. A neutral environment/background.
5. A mobile-optimised simplified version.

Where possible, build the main object in Three.js using actual geometry and materials rather than using a static image.

A static render may be used as a fallback.

---

# 04. SITE ARCHITECTURE

Build one connected ecosystem with two environments.

## PUBLIC WEBSITE

Routes:

```text
/
 /about
 /events
 /events/:eventId
 /team
 /projects
 /projects/:projectId
 /join
```

## MEMBER PORTAL

Routes:

```text
/login
/member/dashboard
/member/events
/member/projects
/member/profile
/member/announcements
```

The public website must be accessible without authentication.

The member portal must require authentication.

Use a shared design system, but give the portal a more functional and restrained interface.

---

# 05. PAGE ONE — THE INNOVATION PORTAL

**Route:** `/`

This is the most important experience.

Create a cinematic full-screen homepage with a scroll-driven visual narrative.

The opening scene should immediately communicate that Technovation is different.

## 5.1 Navigation

A minimal floating navigation.

Left:
- Technovation logo.
- Small descriptor: "THE INNOVATION COMMUNITY".

Centre:
- About.
- Events.
- Team.
- Projects.

Right:
- Member Login.
- Join Us.

Desktop:
- Transparent navigation initially.
- Subtle background blur after scrolling.
- Smooth active-section indication.
- No oversized pill-shaped navigation container.

Mobile:
- Compact logo.
- Menu icon.
- Full-screen or sliding navigation panel.
- Touch-friendly links.

The navigation should remain accessible throughout the experience.

## 5.2 Hero scene — A universe of ideas

The hero occupies the full viewport.

No conventional split-screen hero.

Composition:

- A warm cream-to-sage atmospheric background.
- Large editorial typography on the left.
- The Innovation Core positioned towards the centre-right.
- Smaller geometric objects floating around it.
- Soft shadowing and atmospheric depth.
- Tiny technical annotations placed around the scene.

Hero copy:

```text
TECHNOVATION / A SPACE TO EXPLORE

Ideas don't build themselves.

We experiment.
We collaborate.
We create what comes next.

[EXPLORE THE UNIVERSE]
[JOIN THE COMMUNITY]
```

Use oversized typography with deliberate line breaks.

The Innovation Core should be the primary visual focus.

### Hero interactions

1. The central object gently rotates.
2. Small nodes orbit around it.
3. The object responds subtly to cursor position.
4. The filaments respond to movement.
5. Small elements have different movement speeds.
6. Clicking the object triggers a restrained interaction revealing words such as BUILD, EXPLORE, CREATE and CONNECT.
7. A scroll indicator appears near the bottom.

Avoid constant aggressive movement.

### Scroll choreography

The hero is the starting point of a continuous visual journey.

Use a pinned stage with a scroll track of approximately 350–450vh.

Define a normalised scroll progress:

```js
progress = clamp(
  (scrollY - sectionTop) /
  (sectionHeight - viewportHeight),
  0,
  1
);
```

Create four key visual states.

**State A — Discovery (0%)**

- Full Innovation Core visible.
- Objects distributed around the composition.
- Hero typography fully visible.
- Navigation in its initial state.

**State B — Connection (35%)**

- Camera slowly moves towards the centre.
- Smaller nodes move closer together.
- Connecting filaments become more prominent.
- Hero typography moves away.

**State C — Exploration (70%)**

- The central structure expands.
- The camera passes through the visual composition.
- Smaller objects move beyond the frame.
- Background transitions towards pale mint.

**State D — Creation (100%)**

- The camera emerges into a clean new environment.
- The next section begins.
- The Innovation Core becomes a smaller floating object used as a recurring visual motif.

The complete animation must be controlled by scroll progress, not autoplay.

Scrolling upward must reverse the scene exactly.

Use GSAP ScrollTrigger with scrubbed timelines. Use Lenis for smooth scrolling and synchronise it correctly with GSAP.

Do not create separate competing animation loops for the same elements.

---

# 06. PAGE TWO — THE EVENT ARCHIVE

**Route:** `/events`

Inspired by the curved VHS archive interaction in the Leon Vasari reference.

Do not use a normal two-column or three-column event card grid as the primary visual.

Create an interactive curved 3D carousel.

## 6.1 Layout

Background: warm cream.

Top section:

```text
THE EVENT ARCHIVE

Ideas become experiences.

Explore workshops, hackathons,
competitions and everything in between.
```

Below the heading, place a large 3D carousel.

### Carousel composition

- Approximately 12 event cards in the virtual carousel.
- One active event in the centre.
- Other event cards curve into depth on both sides.
- Side cards become smaller and darker as they move away.
- The centre card faces the visitor directly.
- Cards use project/event artwork, not generic icon placeholders.

The carousel should have genuine 3D perspective.

### Geometry

Use a virtual centred index `s`.

For each card:

```js
r = itemIndex - s;

scale = 1 / (
  1 + Math.pow(Math.abs(r) / depth, 1.6)
);

rotateY = sign(r) *
  min(1, Math.abs(r) / depth) * 24;

translateZ = perspective * (1 - 1 / scale);
```

Adjust the actual geometry and transforms so the cards form a convincing curved shelf rather than a flat row.

### Interactions

- Drag horizontally to navigate.
- Mouse wheel changes the active event.
- Arrow keys move between events.
- Clicking a side card brings it to the centre.
- Clicking the active card opens event details.
- Inertia and snapping settle the carousel on the nearest event.
- Avoid abrupt changes.

Use a spring-like interpolation:

```js
position +=
  (targetPosition - position) *
  (1 - Math.exp(-k * deltaTime));
```

Use stronger damping while dragging and softer damping when released.

## 6.2 Event information

Under the carousel, show:

- Event title.
- Event category.
- Date.
- Venue.
- Short description.
- Registration status.
- Current event number.
- Previous/next controls.

Example placeholder event content:

```text
01 — THE CODE CHRONICLES
02 — BUILDATHON
03 — TECH ESCAPE
04 — AI EXPLORERS
05 — DESIGN JAM
06 — ROBOTICS LAB
```

These are sample entries, not confirmed club events. Make event content data-driven.

## 6.3 Event detail transition

When the active event is clicked:

1. Read the active card's bounding rectangle.
2. Create a detail overlay.
3. Expand the visual from the card's position to the viewport.
4. Reveal the event image.
5. Slide in the event title and information.
6. Reveal registration CTA.

Use a clip-path or FLIP transition.

The detail overlay must support closing and reverse the animation back to the active carousel card.

Include a functional registration action.

---

# 07. PAGE THREE — THE PEOPLE NETWORK

**Route:** `/team`

Represent the Technovation community through a visual network.

Avoid the standard rectangular employee-directory layout.

## 7.1 Visual concept

Create a large interconnected network of floating nodes.

The central node represents TECHNOVATION.

Around it are individual nodes for team members.

Nodes can vary in size based on their visual grouping, but do not communicate invented hierarchy or importance.

Use soft connecting lines, subtle motion and small floating labels.

### Asset-generation prompt

Create an abstract interconnected network of translucent organic spheres and glass nodes.

A large central sphere connects to multiple smaller nodes through thin curved filaments.

Use a sophisticated sage, forest green, pale lavender and warm ivory palette.

The image should have realistic 3D depth, soft atmospheric shadows and an editorial art-direction quality.

No text, no labels, no logos, no people.

## 7.2 Interaction

- Nodes respond to pointer proximity.
- Connecting lines become slightly more visible when a node is selected.
- Selecting a member opens a floating profile panel.
- Profile information includes name, role, team, photograph and available social links.
- The selected node moves gently towards the centre.
- Escape closes the profile.
- On mobile, use tap-to-select and a bottom-sheet profile.

The actual member data must come from a data source, not hardcoded fictional identities.

## 7.3 Team layout fallback

Provide an accessible profile directory below or alongside the interactive network.

This ensures the team information remains discoverable on touch devices, reduced-motion configurations and devices that cannot render WebGL.

---

# 08. PAGE FOUR — THE PROJECT MUSEUM

**Route:** `/projects`

Turn the project portfolio into an interactive exhibition.

The experience should feel like exploring a digital design museum.

## 8.1 Main composition

Use an asymmetric gallery.

Include:
- Large featured project.
- Smaller project previews.
- Floating project labels.
- A visual category filter.
- Large project numbers.
- Technology tags.

Categories:

```text
ALL
WEB DEVELOPMENT
AI / MACHINE LEARNING
ROBOTICS
DESIGN
OTHER
```

Use only categories relevant to actual submitted projects.

## 8.2 Gallery interaction

- Project thumbnails have subtle depth and tilt.
- Hover reveals a short project summary.
- Selecting a project expands the visual.
- Details appear using a mask reveal or clip-path transition.
- Project navigation allows previous and next projects.
- Filters animate the rearrangement of items.

Each project detail must support:

- Project name.
- Description.
- Problem addressed.
- Solution.
- Contributors.
- Technologies.
- Project images.
- GitHub URL, if supplied.
- Live demo URL, if supplied.

Do not invent project links or contributors.

### Asset-generation prompt

Create an abstract editorial exhibition environment for a digital innovation museum.

Floating rectangular display surfaces, translucent geometric sculptures, subtle glass architecture and suspended visual frames.

Warm cream environment with sage green, deep forest and lavender accents.

Sophisticated studio lighting, realistic material depth and controlled shadows.

No text, no logos, no readable interfaces.

Generate a wide desktop environment and a vertically composed mobile alternative.

---

# 09. PAGE FIVE — THE LEARNING LAB

**Route:** `/about`

This section introduces the club, its purpose, activities and learning culture.

Avoid a conventional corporate About Us page.

Create a layered visual experience with three main pillars:

```text
01 — LEARN
02 — BUILD
03 — COLLABORATE
```

Each pillar should have its own visual composition.

Use a horizontal scroll sequence on wide desktop screens if it improves the storytelling.

On smaller screens, stack the sections vertically.

Include:

- About Technovation.
- Vision and mission.
- What the club does.
- Workshops and technical activities.
- Competitions and hackathons.
- Community participation.

Use actual club information when provided. Until then, use clearly marked editable placeholder copy.

### Visual direction

Create three abstract 3D environments:

**LEARN:** floating geometric structures arranged like an evolving knowledge network.

**BUILD:** modular objects assembling into a larger form.

**COLLABORATE:** multiple interconnected objects joining into one coherent structure.

Each environment should transition into the next through scroll-controlled movement.

---

# 10. PAGE SIX — JOIN THE COMMUNITY

**Route:** `/join`

This should be the final visual highlight of the public website.

Use a dark forest-green environment.

Large typography:

```text
YOUR NEXT IDEA
STARTS HERE.

Think differently.
Build something meaningful.
Find your people.

[ BECOME A MEMBER ]
```

## Visual composition

- Large translucent portal-like structure.
- Floating geometric elements.
- Soft mint lighting.
- Small lavender accents.
- Subtle environmental depth.
- Large negative spaces.

### Interaction

As the visitor scrolls towards the final section:

1. The portal slowly becomes visible.
2. Its geometry expands.
3. The camera moves towards the opening.
4. The CTA appears through a mask reveal.
5. Clicking the CTA navigates to the membership application form.

The membership form should support:

- Full name.
- College email.
- Branch and year.
- Areas of interest.
- Relevant experience.
- Portfolio or GitHub link, optional.
- Submit application.

Add validation, clear error states, loading feedback and successful submission confirmation.

Do not pretend an application has been submitted unless the backend confirms it.

---

# 11. MEMBER PORTAL

**Routes:** `/login` and `/member/*`

The member portal should be a practical, responsive application.

Do not carry the cinematic effects into every dashboard component.

Keep the shared colour palette, typography and visual details, but prioritise usability.

## Login

Create a split layout:

Left:
- Technovation branding.
- Abstract Innovation Core visual.
- Short welcoming message.

Right:
- Login form.
- Email.
- Password.
- Password visibility toggle.
- Forgot password.
- Sign in.

## Dashboard

Main layout:

```text
SIDEBAR
  Dashboard
  Events
  Projects
  Announcements
  My Profile
  Logout

MAIN CONTENT
  Good evening, [Member Name]

  Upcoming Events
  My Contributions
  Club Announcements
  Quick Actions
```

Use real data from the backend.

Do not invent participation statistics or member achievements.

## Member features

1. View and manage personal profile.
2. Discover and register for events.
3. View registered events.
4. Access club announcements.
5. View assigned or contributed projects.
6. Access relevant project information.

## Portal design

- Warm neutral background.
- White content surfaces.
- Forest-green active states.
- Sage secondary accents.
- Lilac for occasional highlights.
- Compact navigation.
- Responsive sidebar.
- Mobile bottom navigation or drawer.

Keep the dashboard quick to load.

---

# 12. ASSET GENERATION SYSTEM

Do not rely on one large AI-generated screenshot to construct the entire website.

Generate individual visual assets that can be layered, positioned and animated independently.

Create the following asset directory:

```text
public/
  assets/
    backgrounds/
      hero-sky.webp
      mint-atmosphere.webp
      forest-environment.webp
      paper-texture.webp

    innovation-core/
      central-core.glb
      node-small.glb
      node-large.glb
      connection-lines.glb
      core-fallback.webp

    events/
      event-01.webp
      event-02.webp
      event-03.webp
      event-04.webp
      event-05.webp
      event-06.webp

    team/
      network-background.webp
      member-placeholder.webp

    projects/
      project-01.webp
      project-02.webp
      project-03.webp
      exhibition-environment.webp

    learning/
      learn-environment.webp
      build-environment.webp
      collaborate-environment.webp

    join/
      portal-environment.webp
```

## Image-generation rules

For each asset:

- Specify aspect ratio.
- Specify intended viewport usage.
- Specify lighting direction.
- Specify colour palette.
- Specify camera perspective.
- Specify transparent-background requirements where needed.
- Avoid generated typography.
- Avoid fake logos and watermarks.
- Keep assets visually consistent across the entire website.

For layered scroll scenes, generate separate transparent PNG or WebP elements.

The layers should align when stacked at their original dimensions.

For 3D assets, prefer GLB/GLTF models with optimised geometry and materials.

For decorative static objects, use compressed WebP or AVIF images.

Do not make the website dependent on remote image URLs that may disappear. Store approved assets locally.

---

# 13. TECHNICAL IMPLEMENTATION

## 13.1 Stack

Use:

```text
React
Vite
TypeScript
Tailwind CSS
React Router
GSAP
GSAP ScrollTrigger
Lenis
Three.js
React Three Fiber
Drei
Lucide React
```

Use Framer Motion only where component-level transitions are easier to maintain than GSAP.

Do not use multiple animation libraries to control the same element.

## 13.2 Folder structure

```text
technovation/
│
├── public/
│   └── assets/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navigation/
│   │   ├── Footer/
│   │   ├── CustomCursor/
│   │   ├── InnovationCore/
│   │   ├── SmoothScroll/
│   │   ├── Transition/
│   │   ├── EventCarousel/
│   │   ├── ProjectGallery/
│   │   └── TeamNetwork/
│   │
│   ├── sections/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Events/
│   │   ├── Team/
│   │   ├── Projects/
│   │   └── Join/
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Events.jsx
│   │   ├── EventDetail.jsx
│   │   ├── Team.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── Join.jsx
│   │   ├── Login.jsx
│   │   └── Dashboard.jsx
│   │
│   ├── hooks/
│   │   ├── useScrollProgress.js
│   │   ├── usePointerPosition.js
│   │   ├── useReducedMotion.js
│   │   └── useResponsiveScene.js
│   │
│   ├── data/
│   │   ├── events.js
│   │   ├── team.js
│   │   └── projects.js
│   │
│   ├── layouts/
│   │   ├── PublicLayout.jsx
│   │   └── MemberLayout.jsx
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   ├── variables.css
│   │   └── animations.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
└── package.json
```

The exact file extensions may be `.tsx` where TypeScript is used.

Keep scene components independent from business logic.

## 13.3 Animation architecture

Use one clearly defined animation architecture.

- Lenis handles smooth scrolling.
- GSAP ScrollTrigger handles scroll-driven timelines.
- React Three Fiber renders 3D environments.
- Pointer movement updates interaction targets.
- CSS handles simple hover and focus transitions.

Synchronise Lenis and GSAP through one coordinated animation loop.

Do not initialise duplicate animation loops when components mount or unmount.

Use proper cleanup for:
- ScrollTriggers.
- Event listeners.
- Animation frames.
- Resize observers.
- WebGL resources.
- Timelines.

Avoid React state updates on every animation frame. Use refs and direct animation updates for continuous movement.

## 13.4 Performance

- Lazy-load below-the-fold environments.
- Preload only essential hero assets.
- Optimise GLB geometry and textures.
- Use appropriate device pixel ratios.
- Limit unnecessary transparent layers.
- Avoid excessive post-processing.
- Use compressed images.
- Pause nonessential animations when sections are not visible.
- Provide static fallbacks when WebGL is unavailable.

Target a smooth experience on ordinary college laptops and mid-range smartphones.

---

# 14. RESPONSIVE BEHAVIOUR

Do not simply scale the desktop interface down.

Design separate composition rules for desktop, tablet and mobile.

## Desktop — 1024px and above

- Full cinematic hero.
- Interactive 3D Innovation Core.
- Scroll-driven environments.
- Full curved event carousel.
- Interactive network.
- Asymmetric project gallery.
- Custom cursor where appropriate.

## Tablet — 768px to 1023px

- Reduce the number of 3D objects.
- Reduce camera movement.
- Keep the main visual composition.
- Adapt the carousel to fewer visible cards.
- Use simpler navigation.
- Reduce large typography.
- Ensure all content fits without horizontal overflow.

## Mobile — below 768px

Create a separate mobile-first composition.

Hero:
- Stack the headline and visual.
- Use a simplified 3D Innovation Core.
- Replace cursor movement with touch interaction.
- Reduce scroll animation complexity.

Events:
- Use a touch-friendly horizontal carousel.
- Show one active event and partial neighbouring cards.
- Support swipe and keyboard accessibility.

Team:
- Replace the complex network with an accessible profile directory or simplified network.
- Use tap-to-open profile sheets.

Projects:
- Use a single-column gallery.
- Keep filter controls accessible.
- Avoid hover-dependent content.

Join:
- Use a compact portal illustration.
- Stack the content vertically.

Member portal:
- Use a compact mobile navigation.
- Make all controls touch-friendly.

Prevent horizontal overflow.

Use `100svh` where appropriate and account for mobile safe-area insets.

---

# 15. ACCESSIBILITY AND REDUCED MOTION

The website must remain usable without animation.

Respect:

```css
@media (prefers-reduced-motion: reduce) {
  /* Disable or simplify nonessential animations */
}
```

When reduced motion is enabled:

- Do not initialise Lenis.
- Do not play cinematic scroll sequences.
- Render static scene compositions.
- Disable cursor-following 3D movement.
- Replace animated transitions with immediate state changes.
- Keep all content accessible.
- Maintain navigation and interaction functionality.

Also implement:

- Semantic HTML.
- Keyboard-accessible controls.
- Visible focus states.
- Appropriate contrast.
- Descriptive image alternatives.
- Accessible modal behaviour.
- Escape-to-close support.
- Focus management.
- Screen-reader-friendly form errors.

Do not hide essential content behind hover interactions.

---

# 16. FUNCTIONAL REQUIREMENTS

This is not a static design mockup.

All visible controls must work.

Required functionality:

1. Navigation links route to the correct pages.
2. Events can be explored and opened.
3. Event registration has a functional flow.
4. Team profiles open correctly.
5. Project filters work.
6. Project detail pages open correctly.
7. Membership applications validate and submit through the backend.
8. Login and logout work.
9. Protected member routes require authentication.
10. Member profile information is editable.
11. Announcements and event information load from the backend.

Use a backend with suitable authentication and persistent storage.

Recommended backend:

```text
Node.js
Express
MongoDB
JWT or secure session-based authentication
```

Use secure password hashing, protected routes and server-side validation.

Do not store passwords in plaintext.

Keep API calls and database logic separate from presentation components.

During the initial frontend phase, use realistic sample data in clearly separated data files.

---

# 17. IMPLEMENTATION ORDER

Do not attempt to build the entire experience in one enormous component.

Implement in the following sequence.

**Phase 1 — Design foundation**

- Establish design tokens.
- Typography.
- Navigation.
- Footer.
- Button and component systems.
- Responsive layout foundations.

**Phase 2 — Homepage**

- Innovation Core.
- Hero composition.
- Scroll-driven scene.
- About transition.
- Event preview.
- Project preview.
- Join section.

**Phase 3 — Interactive archives**

- Event carousel.
- Event details.
- Project museum.
- Project detail transitions.

**Phase 4 — Community**

- Team network.
- Profile interactions.
- Team directory.

**Phase 5 — Member portal**

- Authentication.
- Dashboard.
- Events.
- Projects.
- Profile.
- Announcements.

**Phase 6 — Backend integration**

- API integration.
- Persistent storage.
- Form submissions.
- Authentication.
- Error handling.

**Phase 7 — Optimisation**

- Responsive testing.
- Animation performance.
- Accessibility.
- Reduced motion.
- Deployment.

---

# 18. ACCEPTANCE CHECKLIST

The finished experience must satisfy the following.

### Visual quality

- [ ] Technovation has a consistent and recognisable identity.
- [ ] The website does not resemble a generic college club template.
- [ ] The colour palette is consistent.
- [ ] Typography has a deliberate hierarchy.
- [ ] 3D objects feel integrated into the environment.
- [ ] Visual assets are not stretched or poorly cropped.
- [ ] Different pages feel like parts of the same universe.

### Interaction quality

- [ ] Hero responds to scrolling.
- [ ] Scroll animations reverse correctly.
- [ ] Event carousel supports drag, wheel and keyboard.
- [ ] Event detail expansion works.
- [ ] Team profiles are interactive.
- [ ] Project filtering works.
- [ ] Project detail transitions work.
- [ ] Navigation works across all routes.
- [ ] All buttons perform their advertised actions.

### Responsiveness

- [ ] Desktop layout works.
- [ ] Tablet layout works.
- [ ] Mobile layout works.
- [ ] No unintended horizontal scrolling.
- [ ] Touch interactions work.
- [ ] Reduced-motion mode works.
- [ ] WebGL fallback works.

### Functionality

- [ ] Member authentication works.
- [ ] Protected routes work.
- [ ] Event registration works.
- [ ] Membership form submits.
- [ ] Project information loads.
- [ ] Member information loads.
- [ ] Errors and loading states are handled.

### Performance

- [ ] Hero loads without an extended blank screen.
- [ ] Images are optimised.
- [ ] 3D assets are optimised.
- [ ] No unnecessary animation loops.
- [ ] No console errors.
- [ ] No broken image assets.
- [ ] No major layout shifts.

---

# 19. FINAL CREATIVE INSTRUCTION

The most important requirement is that the result must feel designed, not assembled from pre-made website components.

Treat every major section as an individual visual composition.

Use unconventional spatial arrangements, depth, controlled movement, deliberate typography and visual storytelling.

The homepage should feel cinematic.

The event archive should feel like an interactive collection.

The team section should feel interconnected.

The project gallery should feel like an exhibition.

The member portal should feel like a polished application.

Maintain a balance between visual experimentation and usability.

Do not sacrifice responsiveness, accessibility or loading performance for unnecessary visual effects.

If a visual feature cannot be implemented reliably, create a simpler but polished alternative instead of leaving it broken.

Do not stop after creating the homepage mockup. Build the actual navigable website, all required routes, interactions and functional states.

**The final objective:**

Create a Technovation experience that makes students curious enough to explore, comfortable enough to navigate and excited enough to become part of the community.

**TECHNOVATION — THINK. CREATE. CONNECT.**
