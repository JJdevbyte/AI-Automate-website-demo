# AI Automate Landing Page

Transform your business with cutting-edge AI automation, intelligent agents, and custom website development.

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Security Scan](https://github.com/JJdevbyte/AI-Automate-website-demo/actions/workflows/security.yml/badge.svg)

## 🚀 Features

- **Responsive Design**: Mobile-first approach using Tailwind CSS.
- **Modern UI**: Neon-themed bento grids and smooth animations.
- **Interactive Elements**: Scroll-triggered reveals and particle effects.
- **Progressive Web App (PWA)**: Installable on mobile and desktop with offline support.
- **Secure by Design**: Hardened against common web vulnerabilities.

## 🔒 Security Hardening

This project follows modern security best practices:
- **Content Security Policy (CSP)**: Strict restrictions on asset loading.
- **SRI Hashes**: Integrity verification for CDN assets.
- **XSS Mitigation**: Usage of secure DOM APIs (`textContent`, `replaceChildren`).
- **Automated Scanning**: GitHub Actions workflow for security linting.

## 📱 PWA & Offline Support

- **Manifest**: `manifest.json` provides metadata for installation.
- **Offline Caching**: `service-worker.js` caches critical assets (HTML, CSS, JS) for faster subsequent loads and basic offline access.
- **Custom 404**: A matching `404.html` page for missing routes.

## ⚠️ Production Readiness

While this demo is secure and functional, consider the following for a production environment:

1.  **Tailwind CSS**: The project currently uses the Play CDN. For production, it is recommended to install Tailwind via npm and use a build process to generate a minified, static CSS file.
2.  **Contact Form Backend**: The form submission is currently simulated. You will need to integrate it with an email service or a backend API (e.g., Formspree, SendGrid, or a custom FastAPI/Express server).
3.  **Deployment**: Ensure your hosting provider (GitHub Pages, Vercel, Netlify) serves the site over HTTPS to ensure the `Referrer-Policy` and `CSP` are fully effective.

## 🛠️ Tech Stack

- **HTML5/CSS3**
- **Tailwind CSS** (via CDN)
- **Vanilla JavaScript**
- **Font Awesome 6**
- **Playwright** (E2E Testing)

## 📦 Getting Started

### Prerequisites
- Node.js (for running tests)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/JJdevbyte/AI-Automate-website-demo.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Tests
Run the end-to-end test suite:
```bash
npm test
```

## 💎 Code Quality

This project uses **ESLint** and **Prettier** to maintain high code quality and consistent styling.

- **Linting**: `npm run lint` (Checks for potential errors in JS)
- **Formatting**: `npm run format` (Automatically formats HTML, CSS, JS, MD, and JSON)

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing
Please read [SECURITY.md](SECURITY.md) for vulnerability reporting and follow the established security standards.
