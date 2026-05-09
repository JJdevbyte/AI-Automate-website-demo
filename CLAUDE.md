# AI Automate - Project Context

## Overview

This is a single-page landing website for "AI Automate" — a business offering AI services including website development, AI agents, and automation solutions.

## Tech Stack

- **HTML/CSS/JS**: Vanilla implementation (no build tools)
- **Styling**: Tailwind CSS via CDN, custom CSS for animations
- **Icons**: Font Awesome 6 via CDN
- **Fonts**: Inter from Google Fonts
- **No framework** — modifications are direct to `index.html`

## Project Structure

```
/
├── index.html          # Complete single-page site
├── .claude/
│   └── projects/       # Claude Code project memory
└── CLAUDE.md           # This file
```

## Key Sections

- **Hero**: Animated particles, stats counters, dual CTA buttons
- **Services**: 3 cards (Website Making, AI Agents, AI Automation)
- **Process**: 4-step timeline (Consult → Design → Develop → Launch)
- **Testimonials**: 3 client quotes with avatars
- **Contact**: Form with validation and success feedback
- **Footer**: Social links and copyright

## Features

- Responsive (mobile hamburger menu included)
- Scroll-triggered fade-in animations via IntersectionObserver
- Form validation (name, email, service selection, message)
- Particle background effect in hero section

## Customization Notes

- Colors: Cyan `#00f0ff`, Purple `#a855f7`, Dark background `#0a0a0f`
- Fonts and icons loaded from CDN — no local assets
- Footer year is hardcoded as "2025" — update as needed
- Form submission is simulated (no backend) — integrate with email service

## Making Changes

1. Direct edits to `index.html` are sufficient
2. Test responsive layout at mobile width (375px) and desktop (1200px+)
3. Verify form validation works before any contact section changes