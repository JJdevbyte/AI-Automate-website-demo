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
├── index.html          # Clean structure-only HTML
├── assets/
│   ├── css/
│   │   └── style.css   # Externalized styling
│   └── js/
│       └── script.js    # Externalized logic (secure DOM APIs)
├── .github/
│   └── workflows/      # CI/CD & Security automation
├── .claude/
│   └── projects/       # Claude Code project memory
└── CLAUDE.md           # This file
```

## Security Standards

- **CSP**: Content Security Policy implemented via meta tag.
- **SRI**: Subresource Integrity hashes required for all external CDN links.
- **XSS Prevention**: 
  - No `innerHTML` usage; prefer `textContent`, `createElement`, and `replaceChildren()`.
  - Inline scripts and styles are prohibited (move to external files).
- **Privacy**: `Referrer-Policy: strict-origin-when-cross-origin` enforced.

## Development Workflow

1. **Making Changes**: 
   - CSS updates go to `assets/css/style.css`.
   - JavaScript logic goes to `assets/js/script.js`.
   - Structural changes go to `index.html`.
2. **Security Checks**: Run `python scripts/security_scan.py` (if available) before committing.
3. **Testing**: Verify responsive layout at mobile width (375px) and desktop (1200px+).
4. **Commits**: Use conventional commit messages (e.g., `feat:`, `fix:`, `ref:`).