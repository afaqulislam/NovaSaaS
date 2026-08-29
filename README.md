# NovaSaaS — Premium Business Landing Page

A high-converting, fully responsive SaaS landing page for a modern business-intelligence and automation platform. Built with **vanilla HTML5, CSS3, and JavaScript** (no frameworks) and bundled with **Vite** for maximum performance and maintainability.

> **Aptura Tech Solutions — Batch 03 · Week 1 · Task 2: Build a Responsive Landing Page**

---

## Badges

[![Vite](https://img.shields.io/badge/Built%20with-Vite-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/) [![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](#) [![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](#) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](#) [![Live Demo](https://img.shields.io/badge/Live-Demo-4CAF50?logo=vercel&logoColor=white)](https://novasaas-aui.vercel.app/)

---

## Table of Contents

- [NovaSaaS — Premium Business Landing Page](#novasaas--premium-business-landing-page)
  - [Badges](#badges)
  - [Table of Contents](#table-of-contents)
  - [Features](#features)
  - [Landing Page Sections](#landing-page-sections)
  - [Tech Stack](#tech-stack)
  - [Project Structure](#project-structure)
  - [Getting Started](#getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
    - [Run in Development](#run-in-development)
    - [Build for Production](#build-for-production)
  - [Brand \& Documentation](#brand--documentation)
  - [Live Demo](#live-demo)
  - [Author](#author)

---

## Features

- **High-Conversion Design** — strategic CTA placement throughout the conversion flow.
- **Fully Responsive** — intentional layouts across 320px → 1440px with no accidental horizontal scrolling.
- **Performance First** — vanilla JS + modular CSS; small production bundle (~3 KB JS, ~20 KB CSS).
- **Interactive Pricing** — monthly/annual billing toggle with real-time price updates.
- **Accessible** — semantic HTML5, skip link, accessible mobile navigation, focus states, reduced-motion support, and WCAG AA contrast (verified numerically).
- **SEO & Social Ready** — meta description, canonical URL, Open Graph, Twitter Card, and a social share image.
- **Modern Aesthetics** — a 3-layer CSS design-token system (primitives → semantic → component), Inter typography, and subtle scroll animations.

## Landing Page Sections

1. **Navbar** — fixed navigation with mobile slide-in menu
2. **Hero** — headline, value proposition, primary + secondary CTA
3. **Features** — six value-driven feature cards
4. **How It Works** — three-step onboarding
5. **Testimonials** — social proof with ratings
6. **Pricing** — three tiers with billing toggle
7. **Final CTA** — conversion banner
8. **FAQ** — accessible accordion
9. **Footer** — links, socials, legal

## Tech Stack

- **HTML5 & CSS3** — advanced design system using CSS Custom Properties (3-layer design tokens: primitives, semantic, component).
- **Vanilla JavaScript** — ES modules for navigation, pricing, scroll animations, and smooth scrolling.
- **Vite** — fast dev server (HMR) and optimized production builds.
- **Google Fonts (Inter)** — consistent, readable typography.

## Project Structure

```text
├── css/                       # Modular styling system
│   ├── variables.css          # Design tokens — 3-layer (primitives, semantic, component)
│   ├── reset.css              # Modern reset + accessibility/focus rules
│   ├── layout.css             # Container, grids, sections, footer
│   ├── components.css         # Buttons, cards, pricing, testimonials, FAQ, skip link
│   ├── navbar.css             # Sticky navigation & mobile menu
│   ├── hero.css               # Hero section styles
│   ├── animations.css         # Scroll reveals, blobs, reduced-motion
│   └── responsive.css         # Breakpoint-specific responsive rules
├── js/                        # Interaction layer (ES modules)
│   ├── navbar.js              # Sticky nav, mobile menu toggle, accessibility state
│   ├── pricing.js             # Monthly/annual billing logic
│   ├── scrollAnimations.js    # IntersectionObserver reveal animations
│   └── smoothScroll.js        # Smooth anchor scrolling with nav offset
├── public/
│   └── og-image.svg           # Open Graph / social sharing image
├── docs/                      # Brand & content documentation
│   └── brand/
│       ├── brand-guidelines.md    # Visual identity, tokens, typography, voice
│       ├── messaging-framework.md # Mission, value proposition, key messages
│       └── voice-guide.md         # Voice & tone guidance
├── index.html                 # Main application entry
├── REPORT.md                  # Internship task report
├── vite.config.js             # Vite configuration
└── metadata.json              # AI Studio configuration
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (ships with Node.js)

### Installation

```bash
npm install
```

### Run in Development

```bash
npm run dev        # Development server → http://localhost:3000
```

### Build for Production

```bash
npm run build      # Outputs optimized assets to dist/
npm run preview    # Preview the production build locally
```

## Brand & Documentation

- [**Brand Guidelines**](./docs/brand/brand-guidelines.md) — colors, typography, logo usage, voice, and design components (matches the live `variables.css` tokens).
- [**Messaging Framework**](./docs/brand/messaging-framework.md) — mission, value proposition, positioning, and key messages.
- [**Voice Guide**](./docs/brand/voice-guide.md) — voice/tone rules for all NovaSaaS content.
- [**Task Report**](./REPORT.md) — Aptura Week 1, Task 2 report.

## Live Demo

[**novasaas-aui.vercel.app**](https://novasaas-aui.vercel.app/)

## Author

**Afaq Ul Islam** — Intern, Aptura Tech Solutions (Batch 03)

- **GitHub:** [@afaqulislam](https://github.com/afaqulislam)
- **Linktree:** [Connect with me](https://linktr.ee/afaqulislam)

---

© 2026 NovaSaaS Inc. All rights reserved.
