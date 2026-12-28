# Security Review Skill

## Skill Name
security-review

## Skill ID
security-review

## Original Repository
Research via skills.sh search

## Original Source URL
https://skills.sh/topic/security

## Main Purpose
Provides security audit and guidance for the WATCH NEW luxury watch e-commerce platform. Covers authentication, authorization, input validation, and protection against common vulnerabilities.

## When OpenCode Should Use It
- Security audit before production deployment
- Reviewing authentication and authorization flows
- Validating input sanitization across the application
- Checking payment-related security
- Assessing customer data protection measures

## What Tasks It Supports
- Authentication pattern review
- Authorization per-resource checking
- Input validation and XSS prevention
- CSRF protection verification
- Secure API endpoint design
- Environment variable management review
- Payment security assessment
- Customer data protection audit
- Dependency security scanning
- Rate limiting verification
- Secret detection in codebase

## Important Instructions
- Never hardcode secrets in any code (frontend or backend)
- Use environment variables for all secrets - NEVER commit to repo
- Validate all inputs on server side - never trust client input
- Protect payment-related operations with server-side validation
- Check authorization on every server request, not just route level
- Never trust client-side payment status - always verify server-side
- Implement proper error handling without exposing stack traces
- Use secure authentication (JWT with proper signing, or session-based)
- Review dependencies regularly for vulnerabilities
- Implement rate limiting on sensitive endpoints (login, checkout, API)
- Audit third-party integrations for security

## Security Rules Checklist
- [ ] No hardcoded API keys or secrets
- [ ] Environment variables used for all credentials
- [ ] Input validation on all endpoints
- [ ] Output encoding to prevent XSS
- [ ] CSRF tokens for state-changing operations
- [ ] Secure authentication implementation
- [ ] Authorization checked per resource, not per route
- [ ] Payment operations never trusted from client
- [ ] Customer data encrypted at rest and in transit
- [ ] Rate limiting on auth and checkout endpoints
- [ ] Dependencies regularly audited (npm audit, Snyk, etc.)
- [ ] Content Security Policy configured
- [ ] Secure headers (HSTS, X-Content-Type-Options, etc.)

## Supporting Files
- Security audit checklist
- Dependency vulnerability reports
- Environment variable template (without actual values)
- Security incident response notes

## Required Dependencies
- npm audit or Snyk for dependency scanning
- Environment variable management (dotenv with proper .gitignore)
- Security headers middleware

## Security Observations (Critical)
- Payment secrets MUST NOT appear in frontend code or git history
- Database credentials must come from environment variables only
- API keys and secrets must be rotated regularly
- Client-side code should never contain payment-related secrets
- Use HTTPS everywhere, especially for payment operations
- Implement proper session management with secure flags

## Compatibility Status
- Compatible with OpenCode v2
- Works with TypeScript 5.8
- Framework-agnostic security patterns

## Installation Status
- Successfully installed in .opencode/skills/security-review/
- SKILL.md created manually based on skills.sh research

## Limitations
- Specific implementation depends on chosen tech stack
- Real payment security requires production gateway setup
- Some security measures require runtime testing