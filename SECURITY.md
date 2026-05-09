# Security Policy

## Supported Versions

Only the latest version of this website is currently supported for security updates.

| Version | Supported          |
| ------- | ------------------ |
| 1.1.x   | :white_check_mark: |
| < 1.1.0 | :x:                |

## Reporting a Vulnerability

We take the security of this project seriously. If you believe you have found a security vulnerability, please do not open a public issue. Instead, please report it via one of the following methods:

1.  **Email**: security@example.com (Please update this to your actual security contact email)
2.  **GitHub Private Reporting**: If enabled on this repository.

Please include the following in your report:
- Type of issue (e.g., XSS, CSRF, etc.)
- Location of the vulnerability (URL or file path)
- Steps to reproduce
- Potential impact

We will acknowledge receipt of your report within 48 hours and provide a timeline for a fix if necessary.

## Security Practices in Place

- **Content Security Policy (CSP)**: Restricts script and style execution to trusted sources.
- **Subresource Integrity (SRI)**: Verifies the integrity of external CDN assets.
- **Safe DOM APIs**: Avoids `innerHTML` in favor of secure alternatives.
- **Static Analysis**: Automated security scans in CI/CD.
