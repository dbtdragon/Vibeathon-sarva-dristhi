# Vibeazon

## Overview

Vibeazon is a modern e-commerce platform for buying and selling laptops. The application features a product-first design inspired by Shopify, Best Buy, and Apple Store, with a clean interface for browsing laptops, managing shopping carts, and processing orders. The platform supports both buyer and seller workflows, including a comprehensive seller onboarding process with multi-step applications.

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
- Custom hooks for authentication (useAuth), mobile detection, and toast notifications
- Form state managed through React Hook Form with Zod validation

**Authentication State**
- useAuth hook provides: user object, isAuthenticated boolean, isLoading boolean
- Automatic session validation on app load
- Protected routes redirect to login when unauthenticated

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for the REST API
- Node.js runtime with ESM module format
- Custom middleware for request logging and JSON parsing
- Development mode with hot module replacement via Vite

**Storage Layer**
- PostgreSQL database implementation (DatabaseStorage class) as primary data store
- Interface-based storage pattern (IStorage) allowing easy swapping between storage implementations
- Drizzle ORM configured for PostgreSQL with Neon Database serverless driver
- Schema definitions using Drizzle's pgTable with automatic TypeScript types

**Database Schema Design**
- Users table: id (serial primary key), email (unique), password (bcrypt hashed), firstName, lastName, profileImageUrl, createdAt, updatedAt
- Sessions table: Managed by connect-pg-simple (sid, sess, expire) for PostgreSQL-backed session storage
- Products table: id, brand, name, category, processor, ram, storage, price (stored in USD, displayed in INR), image
- Seller Applications table: comprehensive 40+ field schema covering business identity, contact info, operations, compliance, and banking details across 5 application steps

**Authentication System**
- Simple email/password authentication without verification
- bcrypt password hashing (10 salt rounds) for secure storage
- PostgreSQL-backed sessions using express-session with connect-pg-simple
- HttpOnly secure cookies for session management (30-day expiration)
- Session middleware configured with SESSION_SECRET environment variable
- Authentication middleware (isAuthenticated) for protected routes

**Authentication Routes**
- POST `/api/auth/register` - Register new user with email/password
- POST `/api/auth/login` - Login with email/password credentials
- POST `/api/auth/logout` - Destroy session and logout
- GET `/api/auth/user` - Get current authenticated user (protected route)
- PATCH `/api/auth/user` - Update user profile (firstName, lastName, email) (protected route)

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

**Authentication Endpoints** (implemented)
- POST `/api/auth/register` - Register new user (email, password, optional firstName/lastName)
- POST `/api/auth/login` - Login with email and password
- POST `/api/auth/logout` - Destroys user session
- GET `/api/auth/user` - Returns authenticated user info
- PATCH `/api/auth/user` - Update user profile (firstName, lastName, email)

**Planned Endpoints** (using mock data)
- Product CRUD operations
- Shopping cart management
- Seller application submission
- Order processing and checkout

**Current Implementation**
- Routes registered through registerRoutes function
- All routes prefixed with /api
- Storage interface abstraction with PostgreSQL implementation
- Request/response logging middleware for API debugging
- Session-based authentication middleware (isAuthenticated)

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

## Recent Changes (November 8, 2025)

### Simple Email/Password Authentication Migration
- **Replaced Replit Auth (OIDC) with simple email/password authentication**
  - Removed all OIDC-related code and dependencies (openid-client, passport)
  - Created new authentication endpoints in `server/simpleAuth.ts`
  - Added password field to users schema with bcrypt hashing
  
- **Authentication System**
  - POST `/api/auth/register` - User registration with email/password
  - POST `/api/auth/login` - Login with credentials
  - POST `/api/auth/logout` - Session destruction
  - GET `/api/auth/user` - Current user retrieval
  - Password security: bcrypt hashing with 10 salt rounds
  - Session management: express-session with PostgreSQL store (connect-pg-simple)
  - 30-day session expiration with HTTP-only secure cookies
  
- **Frontend Components**
  - Created `AuthModal` component with login/register forms
  - Modal toggles between login and register modes
  - Email and password fields (required)
  - First name and last name fields (optional for registration)
  - Real-time validation with toast notifications
  - Proper loading states and error handling
  
- **UI Integration**
  - Updated Header to show login/register buttons when logged out
  - Profile button with avatar appears when logged in
  - Updated Profile page to use simple logout endpoint
  - Smooth redirects to home page after logout
  - Protected routes redirect to home when not authenticated
  
- **Database & Schema**
  - Users table: Changed id from varchar (OIDC sub) to serial
  - Added password field with bcrypt hashing
  - Session table automatically created by connect-pg-simple
  - Updated storage interface with getUserByEmail method
  - All schema changes applied via Drizzle ORM
  
- **Testing**
  - Full end-to-end authentication flow tested with Playwright
  - Registration, login, logout, and session persistence verified
  - Error handling for duplicate emails and invalid credentials confirmed
  - All tests passing successfully

### Profile Editing Feature
- **Profile Management**
  - Added PATCH `/api/auth/user` endpoint allowing users to update their profile
  - Users can edit first name, last name, and email address
  - Email uniqueness validation prevents duplicate emails
  - Session ownership verified before allowing updates
  
- **Profile Page Enhancement**
  - Toggle between view mode and edit mode with "Edit Profile" button
  - Form inputs for first name, last name, and email
  - Save/Cancel buttons with proper state management
  - Loading states during save operation
  - Toast notifications for success and error feedback
  - Form data automatically syncs with latest user data
  
- **Security & Data Integrity**
  - Only authenticated users can update their own profile
  - Existing password and profile image preserved during updates
  - Email uniqueness enforced when changing email
  - React Query cache invalidation ensures UI reflects changes
  
- **Testing**
  - End-to-end profile editing tested with Playwright
  - Verified edit mode toggle, field updates, and save functionality
  - Tested email change with uniqueness validation
  - Confirmed cancel discards unsaved changes
  - All profile editing tests passing successfully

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
  
- **Long-Press Detection & Beep Sound**
  - 2-second click-and-hold triggers beep sound via Web Audio API
  - Visual feedback with brief highlight effect on pressed element
  - Works on buttons, links, paragraphs, headings, and other text elements
  - Proper timer cancellation when mouse leaves element
  - Non-destructive class management preserves existing component styles
  
- **AI-Powered Text Explanations**
  - **Google Gemini AI** (gemini-2.5-flash) integration for context-aware text explanations
  - POST `/api/explain` endpoint accepts text and context
  - After long-press beep, AI generates one-sentence explanation
  - Explanation automatically spoken via Web Speech API
  - Context extraction includes: element type, location (navigation/card), surrounding content
  - Error handling with toast notifications for API failures
  - Works independently of screen reader toggle (forced speech synthesis)
  - **Free tier API** with no quota issues
  
- **AI-Powered Image Explanations**
  - **Google Gemini Vision** (gemini-2.5-flash) integration for image analysis
  - POST `/api/explain-image` endpoint accepts base64 JPEG images
  - Long-press (2 seconds) on laptop product images triggers AI description
  - Canvas-based image conversion to base64 format (80% quality)
  - AI generates 1-2 sentence descriptions of laptop images
  - Descriptions automatically spoken via Web Speech API
  - CORS error handling for cross-origin images with graceful fallbacks
  - Server-side image analysis using Gemini multimodal capabilities
  - Beep sound plays before AI response to confirm long-press detected
  - Works with product images served from same origin (Vite dev server)
  
- **Screen Reader Image Announcements**
  - When screen reader is enabled, hovering over images announces "Image"
  - Simplified announcement (no alt text) for cleaner user experience
  - Consistent behavior across all product images and UI elements
  
- **Technical Implementation**
  - `server/aiExplain.ts` - Google Gemini AI text explanation service
  - `server/aiImageExplain.ts` - Google Gemini Vision image analysis service
  - Uses `@google/genai` SDK with Gemini 2.5 Flash model
  - Image API: `ai.models.generateContent()` with inlineData parts
  - Text API: `ai.models.generateContent()` with text content
  - Response handling: `result.text` property for both text and image
  - `client/src/components/ScreenReader.tsx` - React Context for speech synthesis
  - `client/src/components/LongPressDetector.tsx` - Long-press detection for text and images
  - `client/src/lib/beep.ts` - Web Audio API beep sound generation
  - Express middleware with JSON body parsing for API requests
  - Graceful error handling for quota limits, network failures, and CORS issues
  - Real AI-generated explanations verified via testing