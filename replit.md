# TechLaptop Store

## Overview

TechLaptop Store is a modern e-commerce platform for buying and selling laptops. The application features a product-first design inspired by Shopify, Best Buy, and Apple Store, with a clean interface for browsing laptops, managing shopping carts, and processing orders. The platform supports both buyer and seller workflows, including a comprehensive seller onboarding process with multi-step applications.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Stack**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and caching

**UI Component System**
- Shadcn UI components based on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Component variants using class-variance-authority
- Responsive design with mobile-first breakpoints (640px, 768px, 1024px, 1280px)

**Design System**
- Custom color palette with HSL-based theming supporting light/dark modes
- Typography based on Inter/SF Pro Display font families
- Spacing primitives using Tailwind's 4px-based scale
- Maximum container width of 1400px for main content

**State Management**
- React Context API for cart state (CartContext)
- LocalStorage persistence for shopping cart data
- Custom hooks for mobile detection and toast notifications
- Form state managed through React Hook Form with Zod validation

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for the REST API
- Node.js runtime with ESM module format
- Custom middleware for request logging and JSON parsing
- Development mode with hot module replacement via Vite

**Storage Layer**
- In-memory storage implementation (MemStorage class) as the initial data store
- Interface-based storage pattern (IStorage) allowing easy swapping to database implementations
- Drizzle ORM configured for PostgreSQL with Neon Database serverless driver
- Schema definitions using Drizzle's pgTable with automatic TypeScript types

**Database Schema Design**
- Users table: id (UUID), email (unique), password, name, isSeller flag
- Products table: id, brand, name, category, processor, ram, storage, price (stored in USD, displayed in INR), image
- Seller Applications table: comprehensive 40+ field schema covering business identity, contact info, operations, compliance, and banking details across 5 application steps

**Session Management**
- Configured for PostgreSQL-based sessions using connect-pg-simple
- Cookie-based authentication with credentials included in requests

### External Dependencies

**Database & ORM**
- Neon Database (@neondatabase/serverless) - Serverless PostgreSQL provider
- Drizzle ORM - Type-safe SQL query builder and migration tool
- Drizzle-Zod - Schema validation bridge between Drizzle and Zod

**UI Component Libraries**
- Radix UI - 20+ unstyled, accessible component primitives (dialogs, dropdowns, tooltips, etc.)
- Embla Carousel - Touch-friendly carousel component
- Lucide React - Icon library
- CMDK - Command palette component

**Form Handling & Validation**
- React Hook Form - Performant form state management
- Zod - TypeScript-first schema validation
- @hookform/resolvers - Integration layer between React Hook Form and Zod

**Utilities**
- date-fns - Date manipulation and formatting
- clsx & tailwind-merge - Conditional className utilities
- class-variance-authority - Type-safe component variants

**Development Tools**
- TypeScript - Static type checking
- Vite plugins for Replit integration (@replit/vite-plugin-runtime-error-modal, cartographer, dev-banner)
- ESBuild - Fast bundling for production builds

**Currency Handling**
- Custom utility functions for USD to INR conversion (1 USD = 83 INR)
- Intl.NumberFormat for proper INR currency display

### API Structure

**Planned Endpoints** (currently using mock data)
- User authentication (login, register)
- Product CRUD operations
- Shopping cart management
- Seller application submission
- Order processing and checkout

**Current Implementation**
- Routes registered through registerRoutes function
- All routes prefixed with /api
- Storage interface abstraction allows switching between in-memory and database implementations
- Request/response logging middleware for API debugging

### Key Architectural Decisions

**Monorepo Structure**
- Shared code in `/shared` directory for types and schemas used by both client and server
- Client code in `/client` with separate `/src` structure
- Server code in `/server` directory
- Path aliases configured (@/ for client, @shared for shared, @assets for assets)

**Type Safety**
- End-to-end TypeScript with strict mode enabled
- Shared schema definitions using Drizzle and Zod
- Type inference from database schema to ensure consistency

**Accessibility**
- ARIA labels and roles throughout components
- Screen reader announcements for dynamic content
- Semantic HTML structure
- Keyboard navigation support

**Performance Optimizations**
- Query caching with infinite stale time (manual invalidation)
- Image optimization with proper alt text
- Lazy loading and code splitting via Vite
- Component-level animations using Tailwind transitions

**Indian Market Localization**
- Currency display in INR with proper formatting
- Indian state selection in forms
- GST, PAN, and other India-specific business compliance fields in seller applications