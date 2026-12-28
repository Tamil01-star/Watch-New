# Database Design Skill

## Skill Name
database-design

## Skill ID
database-design

## Original Repository
Research via skills.sh search

## Original Source URL
https://skills.sh/topic/database

## Main Purpose
Provides guidance for designing the database architecture for the WATCH NEW luxury watch e-commerce platform. Covers PostgreSQL, relational modeling, and data relationships.

## When OpenCode Should Use It
- Designing product catalog database schema
- Setting up customer and order relationships
- Implementing inventory tracking
- Designing search and filtering capabilities

## What Tasks It Supports
- Entity relationship modeling for e-commerce
- Product table design with categories and variants
- Customer account schema with authentication data
- Order history and relationship to products/items
- Inventory tracking and stock management
- Index design for search and filtering performance
- Migration strategy for schema changes

## Important Instructions
- Use PostgreSQL for relational data integrity
- Define clear relationships: One-to-Many, Many-to-Many
- Product categories: self-referential or separate category table
- Products have: title, description, price, collection, tags, images
- Orders reference: user, products, totals, status, timestamps
- Use UUIDs for primary keys where appropriate
- Implement soft deletes for products and orders when needed
- Index frequently queried fields: category, price, tags, status

## Architecture Rules
- Normalize enough for query performance, denormalize enough for read speed
- Use proper foreign key constraints for data integrity
- Consider read replicas for high-traffic read operations
- Implement proper backup and recovery strategy
- Use connection pooling for production

## Supporting Files
- Entity relationship diagrams
- Migration scripts
- Seed data for development
- Query optimization notes

## Required Dependencies
- PostgreSQL database
- Prisma ORM or Drizzle ORM
- Connection pooling (pgpool, pg)

## Security Observations
- Database credentials from environment variables only
- Row-level security for customer data isolation
- Read replicas for separating read/write workloads
- Regular backup verification

## Compatibility Status
- Compatible with OpenCode v2
- Works with TypeScript 5.8
- PostgreSQL 15+ recommended

## Installation Status
- Successfully installed in .opencode/skills/database-design/
- SKILL.md created manually based on skills.sh research

## Limitations
- Specific database choice depends on project requirements
- Prisma schema depends on exact data model
- Migration strategy must be validated per project