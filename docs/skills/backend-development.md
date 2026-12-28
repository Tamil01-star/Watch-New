# Backend Development Skill

## Skill Name
backend-development

## Skill ID
backend-development

## Original Repository
Research via skills.sh search

## Original Source URL
https://skills.sh/topic/backend

## Main Purpose
Provides guidance for building the server-side architecture for the WATCH NEW luxury watch e-commerce platform. Covers API development, authentication, database operations, and secure server-side operations.

## When OpenCode Should Use It
- Building REST or GraphQL APIs for product catalog
- Implementing authentication and authorization
- Designing database schemas and relationships
- Setting up order processing and payment webhooks
- Creating secure server-side operations

## What Tasks It Supports
- API development with proper request validation
- Authentication implementation (JWT, sessions, or OAuth)
- Authorization per resource (does user own this data)
- Database architecture with proper relationships
- Order processing workflows
- Payment webhook handling
- Error handling and logging
- Environment variable management
- Secure API endpoint design
- Rate limiting and request throttling

## Important Instructions
- Never hardcode secrets in any code
- Use environment variables for all secrets
- Validate all inputs on server side
- Protect payment-related operations
- Review dependencies for security vulnerabilities
- Check authorization on every server request
- Never trust client-side payment status
- Implement proper error handling without stack traces in production

## Architecture Rules
- Modular architecture with separate concerns
- Business logic separate from presentation
- Use TypeScript for type safety
- Consistent naming conventions
- Document important architectural decisions
- Use OpenAPI/JSON for API documentation

## Security Rules
- Input validation on all endpoints
- XSS prevention where applicable
- CSRF protection for state-changing operations
- Secure authentication implementation
- Protect customer information
- Payment security best practices
- Rate limiting on sensitive endpoints
- Environment variable management

## Supporting Files
- API route definitions
- Type definitions for requests/responses
- Database schema migrations
- Authentication configuration
- Error response formats

## Required Dependencies
- Node.js with TypeScript
- Database driver (PostgreSQL, MongoDB, etc.)
- Authentication library
- Logging framework
- Error handling middleware

## Security Observations
- Payment secrets must never be in frontend code
- Database credentials from environment variables only
- API keys and secrets must be rotated regularly
- Client-side code should never contain payment-related secrets
- Use HTTPS everywhere, especially for payment operations
- Implement proper session management with secure flags

## Compatibility Status
- Compatible with OpenCode v2
- Works with TypeScript 5.8
- Can use PostgreSQL, Supabase, or Firebase

## Installation Status
- Successfully installed in .opencode/skills/backend-development/
- SKILL.md created manually based on skills.sh research

## Limitations
- Specific backend framework depends on project choice
- Payment integration requires production credentials
- Real database setup requires Supabase/Firebase account