# Testing Skill

## Skill Name
testing

## Skill ID
testing

## Original Repository
Research via skills.sh search

## Original Source URL
https://skills.sh/topic/testing

## Main Purpose
Provides comprehensive testing guidance for the WATCH NEW luxury watch e-commerce platform. Covers unit testing, integration testing, end-to-end testing, and quality assurance.

## When OpenCode Should Use It
- Testing every important feature before deployment
- Running linting and TypeScript checks
- Verifying accessibility compliance
- Performing browser compatibility testing
- Running performance benchmarks

## What Tasks It Supports
- Unit testing with Jest or Vitest
- Integration testing for API endpoints and component interactions
- End-to-end testing with Playwright
- Mobile and desktop layout testing
- Accessibility testing with axe-core or Lighthouse
- Performance testing and Core Web Vitals measurement
- Responsive testing across breakpoints
- Browser console error checking
- Visual regression testing
- Accessibility audit and remediation
- Code review checklists

## Important Instructions
- Test every important feature - don't skip edge cases
- Run linting before committing any code
- Run TypeScript type checks to catch type errors
- Run unit tests where available - maintain coverage baseline
- Run integration tests where applicable - test component interactions
- Run end-to-end tests with Playwright for critical user journeys
- Test mobile and desktop layouts at all breakpoints
- Verify accessibility - keyboard navigation, screen reader compatibility
- Check browser console errors and warnings
- Fix errors before marking tasks complete
- Write tests that are resilient to UI changes with correct selectors
- Force a verification pass before any task is marked complete

## Testing Workflow
1. Write the failing test first (TDD approach)
2. Implement the minimal fix
3. Verify the test passes
4. Refactor while keeping tests passing
5. Run full test suite before deployment
6. Verify accessibility compliance
7. Check performance metrics
8. Fix any console errors

## Required Dependencies
- Vitest or Jest for unit testing
- @types/react and @types/react-dom for TypeScript testing
- Playwright for end-to-end testing
- @playwright/test for test utilities
- Lighthouse for performance and accessibility audits
- Axe-core for accessibility testing

## Security Observations
- Never expose test secrets or credentials
- Integration tests should use test data only
- E2E tests should not affect production data
- Mock external services appropriately
- Test error handling and edge cases

## Compatibility Status
- Compatible with OpenCode v2
- Works with Vitest, Jest, and Playwright
- TypeScript-aware testing

## Installation Status
- Successfully installed in .opencode/skills/testing/
- SKILL.md created manually based on skills.sh research

## Limitations
- Full E2E test suite requires Playwright browser installation
- Performance testing requires real user data or lab conditions
- Accessibility testing benefits from both automated and manual testing
- Some visual regression testing requires CI setup with snapshot differences