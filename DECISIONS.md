# Hearth — Design & Architecture Decisions

## 1. Stack & Ingestion Strategy: React + Tailwind + Framer Motion (Vite)

**Why this strategy:**
We opted for a lightweight, Vite-powered React application with Tailwind CSS and Framer Motion.
- **Why not static plain HTML/CSS?** Plain HTML/CSS required complex manual IntersectionObservers and raw transform matrices for card hover states. React + Framer Motion allows declarative, spring-physics motion states with clean component isolation.
- **Why not Next.js?** Server-side rendering and complex routing add unnecessary bundle overhead and build configuration for a single landing page. Vite builds a zero-latency static bundle in under 1 second, perfect for instant Vercel deployment.

## 2. Trade-offs Under Time Limit & Full-Week Vision

- **Trade-off Made:** Used curated Unsplash photography for meal presentation rather than a fully interactive 3D box customizer or dynamic video previews of cooking steps.
- **What I'd do with a full week:**
  1. **Interactive Box Customizer:** Allow users to swap out meals interactively in real-time with nutritional macro totals dynamically updating.
  2. **Delivery Slot Checker:** A zip-code input in the hero that instantly checks delivery radius and shows exact delivery cutoff times for Tuesday.
  3. **WebGL/Three.js Unboxing Experience:** An interactive 3D model of the Hearth cold-packed box that unfolds as you scroll down the "How It Works" section.

## 3. Use of AI Tools & Verification

- **AI Assistance:** Leveraged AI for rapid scaffolding of Framer Motion spring parameters, initial Tailwind token mappings, and generating structural copy options.
- **What I Personally Verified & Changed:**
  - **Color & Vibe Refinement:** Rejected default warm-brown and terracotta palettes in favor of a sleek, cool-dark navy background (`#0B0D10`) with curated ember (`#E85A35`) and brass (`#D4A853`) accents to ensure a high-end, premium feel.
  - **Motion Restraint:** Removed continuous floating animations from hero cards after testing, locking down to clean, deliberate hover-triggered interactions (`whileHover`) to avoid visual clutter.
  - **Zero-Fake Rule Enforcement:** Stripped out all generic AI defaults (fake user counts, fake press badges, fake reviews), keeping copy 100% honest and product-focused.
  - **Responsiveness Audit:** Ensured touch devices display card metadata cleanly without requiring hover states via media queries.
