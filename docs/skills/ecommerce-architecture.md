# E-commerce Architecture Skill

## Skill Name
ecommerce-architecture

## Skill ID
ecommerce-architecture

## Original Repository
Research via skills.sh search

## Original Source URL
https://skills.sh/topic/e-commerce

## Main Purpose
Provides comprehensive architecture patterns for building luxury e-commerce platforms. Covers the complete customer journey from product discovery to order tracking.

## When OpenCode Should Use It
- Designing the complete e-commerce workflow for WATCH NEW
- Setting up product catalog, categories, and filtering
- Implementing shopping cart, wishlist, and checkout
- Building customer accounts and order history
- Integrating payment systems securely

## What Tasks It Supports
- Product catalogue architecture with categories and subcategories
- Product search with query handling and faceted filtering
- Sorting options (price, relevance, newness, popularity)
- Shopping cart management with item persistence
- Wishlist functionality with save-for-later
- Quantity management with validation
- Checkout flow with multiple payment methods
- Customer account management
- Order history and tracking
- Product reviews and ratings system
- Inventory management basics
- Discount and coupon code validation

## Important Instructions
- Light mode only - white, ivory, cream, champagne gold palette
- Premium luxury aesthetic throughout all touchpoints
- Consistent spacing and alignment using Tailwind scale
- Accessible forms and interactive elements
- Clear distinction between demo and production functionality
- Secure payment handling - never expose secrets in frontend
- Clear demo vs production ready labeling

## Architecture Rules
- Discover → Explore → View details → Add to cart → Checkout → Payment → Order confirmation → Order tracking
- Modular architecture with separate concerns
- Reusable components for product cards, filters, cart items
- Type-safe state management with TypeScript
- Environment-based configuration for demo vs production

## Supporting Files
- Product type definitions
- Cart interface types
- Order status enumeration
- Payment method configurations

## Required Dependencies
- React Router DOM for navigation
- State management (Zustand or similar)
- Tailwind CSS for styling
- GSAP for premium animations
- Lucide React for icons

## Security Observations
- Payment-related operations must be server-side only
- Never trust client-side payment status
- Validate all inputs on server
- Use secure authentication for customer accounts
- Rate limiting on cart/checkout operations

## Compatibility Status
- Compatible with OpenCode v2
- Works with React 19 and TypeScript 5.8
- Tailwind CSS v4 compatible

## Installation Status
- Successfully installed in .opencode/skills/ecommerce-architecture/
- SKILL.md created manually based on skills.sh research

## Limitations
- Full payment integration requires backend setup
- Real payment gateways require production credentials
- Demo functionality should be clearly labeled as such