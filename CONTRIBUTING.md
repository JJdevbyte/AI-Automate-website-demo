# Contributing to AI Automate

Thank you for your interest in contributing to our project! To ensure the code remains clean and secure, please follow these guidelines.

## Code of Conduct

By participating in this project, you agree to abide by our code of conduct.

## Security First

Security is our top priority. Before submitting a pull request, please ensure:
1.  **No `innerHTML`**: Use secure DOM APIs like `textContent` or `createElement`.
2.  **No Inline Assets**: Keep CSS in `assets/css/` and JS in `assets/js/`.
3.  **SRI Hashes**: Any new external CDN links must include Subresource Integrity (SRI) hashes.
4.  **CSP Compliance**: Ensure changes do not violate the Content Security Policy defined in `index.html`.

## Development Process

1.  **Fork the repo** and create your branch from `main`.
2.  **Install dependencies**: `npm install`.
3.  **Run tests**: `npm test` to ensure everything is functional.
4.  **Security Scan**: If you have Python installed, run the local security scanner (if provided).
5.  **Commit Messages**: Use conventional commits (e.g., `feat: add new section`, `fix: resolve responsive issue`).

## Reporting Bugs

If you find a bug, please open an issue with detailed steps to reproduce.
**For security vulnerabilities**, please refer to [SECURITY.md](SECURITY.md).

## Pull Request Guidelines

- Ensure your PR is focused on a single change.
- Include tests if you're adding a new feature.
- Update the `CHANGELOG.md` if necessary.
