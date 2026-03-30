# Muthuselvan Portfolio

## Current State
Fresh project scaffold with empty Motoko backend and basic React frontend shell. No application pages exist yet.

## Requested Changes (Diff)

### Add
- Full single-page portfolio website for Sp. Muthuselvan
- Sticky glassmorphism navigation bar with initials badge, pill nav links, dark mode toggle, and "Hire Me" CTA
- Hero section: two-column layout with name headline, tagline, CTAs (View Projects, Get In Touch), and profile image glass card
- About section: glass card with bio text
- Skills section: pill chip grid with tech icons/labels
- Projects section: card grid with project info, tags, carousel navigation dots
- Contact section: contact form card and quick links
- Footer with social links and back-to-top
- Floating animated blob background elements throughout
- Dark mode toggle (default dark)
- Framer Motion animations for section entrance

### Modify
- index.css: deep navy/purple gradient background, glassmorphism tokens

### Remove
- Nothing (new project)

## Implementation Plan
1. Install framer-motion dependency
2. Set up design tokens in index.css (dark background, glass surface variables)
3. Build App.tsx with all sections
4. Implement floating blob background component
5. Build Nav, Hero, About, Skills, Projects, Contact, Footer components
6. Wire up smooth scroll and dark mode toggle
