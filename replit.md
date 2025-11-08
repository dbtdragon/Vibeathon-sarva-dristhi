# Vibeazon

## Overview

Vibeazon is a modern e-commerce platform for buying and selling laptops, inspired by leading online retailers. It features a product-first design, supporting comprehensive buyer and seller workflows, including multi-step seller onboarding. The platform prioritizes accessibility and aims to offer a seamless shopping experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Stack**: React 18 with TypeScript, Vite, Wouter for routing, TanStack Query for server state.
**UI Component System**: Shadcn UI (Radix UI primitives), Tailwind CSS for styling, responsive design with mobile-first breakpoints.
**Design System**: Custom HSL-based color palette (light/dark modes), Inter/SF Pro Display typography, 4px-based spacing, max container width of 1400px.
**State Management**: React Context API for cart, LocalStorage for cart persistence, custom hooks for auth, mobile detection, and toasts. Form state managed by React Hook Form with Zod.
**Authentication State**: `useAuth` hook providing `user`, `isAuthenticated`, `isLoading`. Automatic session validation and protected routes.

### Backend Architecture

**Server Framework**: Express.js with TypeScript, Node.js (ESM).
**Storage Layer**: PostgreSQL database (DatabaseStorage class) with Drizzle ORM and Neon Database serverless driver. Interface-based storage pattern.
**Database Schema Design**: Tables for Users, Sessions, Products, and comprehensive Seller Applications (40+ fields across 5 steps).
**Authentication System**: Simple email/password authentication (no verification), bcrypt hashing (10 salt rounds), PostgreSQL-backed sessions (express-session with connect-pg-simple), HttpOnly secure cookies (30-day expiration).
**Authentication Routes**: `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, `/api/auth/user` (GET & PATCH).

### Key Architectural Decisions

**Monorepo Structure**: Shared code in `/shared`, client in `/client`, server in `/server`. Path aliases configured.
**Type Safety**: End-to-end TypeScript with strict mode, shared Drizzle/Zod schemas, type inference from DB.
**Accessibility**: ARIA labels, screen reader support (hover-to-read, keyboard key announcements), AI-powered text and image explanations (Google Gemini), high contrast design. Long-press detection with beep sound for interactive elements.
**Performance Optimizations**: Query caching, image optimization, lazy loading/code splitting, component animations.
**Indian Market Localization**: INR currency display, Indian state selection, GST/PAN fields in seller applications.

## External Dependencies

**Database & ORM**:
- Neon Database (`@neondatabase/serverless`)
- Drizzle ORM
- Drizzle-Zod

**UI Component Libraries**:
- Radix UI
- Embla Carousel
- Lucide React
- CMDK

**Form Handling & Validation**:
- React Hook Form
- Zod
- `@hookform/resolvers`

**Utilities**:
- date-fns
- clsx & tailwind-merge
- class-variance-authority

**Development Tools**:
- TypeScript
- Vite plugins (Replit integration)
- ESBuild

**Currency Handling**:
- Custom USD to INR conversion (1 USD = 83 INR)
- Intl.NumberFormat