# React Development Skill

## Skill Name
react-development

## Skill ID
react-development

## Original Repository
Research via skills.sh search

## Original Source URL
https://skills.sh/topic/react

## Main Purpose
Provides comprehensive guidance for building production-quality React applications with React 19, TypeScript, and modern patterns. Essential for the WATCH NEW e-commerce platform.

## When OpenCode Should Use It
- Building React component trees with correct memoization
- Setting up Vite with React and TypeScript
- Implementing composable component APIs
- Managing state with Zustand or React Query
- Building reusable UI components with proper TypeScript types

## What Tasks It Supports
- React 19 component architecture and patterns
- TypeScript types for complex component APIs
- Memoization with useMemo, useCallback, and React.memo
- Compose patterns: compound components, render props, context
- Setting up shadcn/ui components with Tailwind
- Data fetching patterns and waterfall elimination
- Bundle size optimization and code splitting
- React Router DOM v7 integration

## Important Instructions
- Use TypeScript strict mode for type safety
- Memoize components appropriately - not excessively
- Keep business logic separate from presentation
- Use React Router for navigation, not custom solutions
- Implement proper error boundaries
- Use environment variables for API endpoints
- Follow the component architecture: atoms → molecules → organisms

## Required Dependencies
- React 19.0.0
- React DOM 19.0.0
- React Router DOM 7.4.1
- TypeScript 5.8.2
- Tailwind CSS v4
- GSAP for animations

## Security Observations
- Never hardcode API keys in component code
- Use environment variables for sensitive configuration
- Sanitize all props and inputs
- Content Security Policy compatible

## Compatibility Status
- Compatible with OpenCode v2
- Works with React 19 and TypeScript 5.8
- Tailwind CSS v4 compatible

## Installation Status
- Successfully installed in .opencode/skills/react-development/
- SKILL.md created manually based on skills.sh research

## Limitations
- Requires proper project setup with Vite + React + TS
- Memoization should be guided by profiling, not applied blindly
- Some advanced patterns require understanding of React's rendering model