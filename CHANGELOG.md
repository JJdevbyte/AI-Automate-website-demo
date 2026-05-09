# Changelog

All notable changes to this project will be documented in this file.

## [1.1.0] - 2026-05-09

### Added
- GitHub Actions security workflow (`.github/workflows/security.yml`).
- End-to-end testing suite using Playwright (`tests/site.spec.js`) with security header, functional, and accessibility verification.
- `playwright.config.js` for automated multi-browser (Chrome, Firefox, Safari) and mobile emulation testing.
- Detailed security standards in `CLAUDE.md`.
- `.gitignore` for excluding dependencies and artifacts from version control.
- `SECURITY.md` for vulnerability reporting guidelines.
- `README.md` with project overview, security status, and production readiness notes.
- `LICENSE` file (MIT).
- `CONTRIBUTING.md` with development and security guidelines.
- `robots.txt` and `sitemap.xml` for SEO.
- **PWA Phase 2**: `service-worker.js` for offline caching and improved performance.
- Custom `404.html` page matching the site aesthetic.
- Automated code quality tools: **ESLint** and **Prettier** with full CI/CD integration.
- Professional project metadata in `package.json`.

### Manual Security Audit
- Performed a deep audit against the **Top 100 Web Vulnerabilities**.
- Verified XSS mitigation in both HTML and JS.
- Evaluated software supply chain risks (SRI hashes added).
- Documented production readiness considerations (Tailwind build, Backend integration).

### Improved
- **Accessibility**: 
  - Added `aria-label` and `aria-expanded` attributes for screen readers and assistive technologies.
  - Improved keyboard navigation support for the mobile menu.
- **Performance**:
  - Implemented `preconnect` for Google Fonts to reduce latency.
  - Optimized script loading with `defer`.
- **SEO**: Added Open Graph (OG) and Twitter meta tags for enhanced social sharing.

### Changed
- **Refactoring**: Externalized inline CSS and JS to `assets/css/style.css` and `assets/js/script.js`.
- **Security Hardening**:
  - Implemented Content Security Policy (CSP) via meta tags.
  - Added Subresource Integrity (SRI) hashes to external CDN links.
  - Replaced insecure `innerHTML` with safe DOM APIs (`textContent`, `replaceChildren`).
- Updated copyright year to 2026.

### Fixed
- Potential DOM-based XSS vulnerabilities in the contact form UI updates.
