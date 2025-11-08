# Sarva Drishti

## Overview

Sarva Drishti is an AI-powered universal screen reader designed to make any website accessible to everyone, particularly those with visual impairments and color blindness. The project includes a full-featured e-commerce demo (laptop marketplace) to showcase the AI accessibility features in action. Built for Accessibility Hackathon 2025.

**Name Meaning**: Sarva Drishti (सर्व दृष्टि) - Sanskrit for "Universal Vision" or "Vision for All"

**Core Vision**: A universal AI screen reader that works on any website, featuring intelligent audio guidance, AI-powered explanations, and comprehensive keyboard support.

**Demo Application**: E-commerce platform for buying and selling laptops, demonstrating how the AI screen reader enhances the shopping experience for all users.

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

## Recent Changes (November 8, 2025)

### Hackathon Landing Page
- **Professional Landing Page**
  - Created dedicated landing page at "/" route for hackathon presentation
  - Hero image: Visually impaired person with AI service companion (like a service dog, but AI)
  - Title: "Sarva Drishti" (सर्व दृष्टि - Universal Vision)
  - Tagline: "AI-Powered Screen Reader for the Visually Impaired"
  - Description: Empowers visually impaired individuals to navigate the entire web with confidence
  - "Launch Demo" button navigates to e-commerce demo at "/shop"
  - Showcases all key AI screen reader features:
    - Smart Voice Guidance - hover-to-read functionality
    - AI Image Descriptions - powered by Google Gemini Vision
    - Keyboard Announcements - every keystroke spoken aloud
    - High Contrast Design - WCAG 2.1 Level AA compliant
    - Works Everywhere - universal screen reader for any website
    - Built for Accessibility - designed with the visually impaired community
  - Feature cards with icons highlighting each accessibility capability
  - Clean gradient background with centered hero section
  - Caption: "AI: Not against us, but here to help and care for us"
  - Optimized for presenting the broader vision to hackathon judges
  
- **Route Structure**
  - "/" - Landing page (hackathon presentation)
  - "/shop" - Main shopping interface (e-commerce demo)
  - "/checkout" - Shopping cart checkout
  - "/profile" - User profile management
  - "/seller-application" - Multi-step seller onboarding

### Accessibility Features - Screen Reader & AI Explanations
- **Screen Reader Feature**
  - Hover-to-read text-to-speech using Web Speech API
  - Toggle button in header to enable/disable screen reader
  - LocalStorage persistence for user preference
  - Reads buttons, links, headings, images, form inputs
  - Automatic speech synthesis for interactive elements
  - **Keyboard key announcements** - Speaks out every key pressed
    - Single character keys announced as uppercase (A, B, 1, 2, etc.)
    - Special keys with friendly names (Enter, Backspace, Space, Arrow keys, etc.)
    - Works when screen reader is enabled
  
- **Long-Press Detection & AI Explanations**
  - 1-second click-and-hold triggers AI explanation
  - Visual feedback with brief highlight effect on pressed element
  - **AI Text Explanations** (Google Gemini)
    - Long-press any text element for AI-powered context
    - Explains meaning, purpose, and additional information
    - Text-to-speech reads the AI explanation aloud
  - **AI Image Explanations** (Google Gemini Vision)
    - Long-press any image for AI-powered visual description
    - Compressed images (600px max width, 50% JPEG quality) prevent request size errors
    - Text-to-speech reads the image description aloud
    - Beep sound provides feedback when long-press is detected