# TechLaptop Store - Design Guidelines

## Design Approach
**Reference-Based: Modern E-Commerce**
Drawing inspiration from **Shopify**, **Best Buy**, and **Apple Store** for their clean product showcases, trust-building elements, and seamless shopping experiences. Focus on product-first design with clear hierarchy and conversion-optimized layouts.

## Typography System

**Primary Font Family:** Inter or SF Pro Display (via Google Fonts CDN)
**Secondary Font:** System UI fallback for optimal performance

**Hierarchy:**
- Hero Headlines: 3.5rem (desktop) / 2.5rem (mobile), bold (700)
- Section Headers: 2.5rem (desktop) / 1.75rem (mobile), semibold (600)
- Product Names: 1.25rem, semibold (600)
- Body Text: 1rem, regular (400)
- Small Text/Labels: 0.875rem, medium (500)
- Buttons: 1rem, semibold (600), uppercase tracking

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Common padding: p-4, p-8, p-12 (mobile to desktop scaling)
- Section margins: mb-12, mb-16, mb-20
- Card padding: p-6
- Component gaps: gap-4, gap-6, gap-8

**Container Strategy:**
- Max-width: 1400px for main content
- Product grid: max-w-7xl
- Form containers: max-w-md (400px)

**Grid System:**
- Product Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Feature sections: grid-cols-1 md:grid-cols-3
- Responsive breakpoints: 640px, 768px, 1024px, 1280px

## Core Components

### Header (Fixed Navigation)
- Height: 80px with subtle shadow
- Logo: Left-aligned, 1.5rem font size
- Search Bar: Centered, 50% width on desktop, full-width rounded input (9999px border-radius)
- Action Buttons: Right-aligned cluster (Login, Register, Become Seller)
- Sticky positioning with backdrop blur effect

### Hero Section
- Height: 60vh minimum
- **Large Hero Image:** Full-width laptop lifestyle photography (modern workspace with premium laptop, soft focus background)
- Text overlay with blurred background container (backdrop-blur-lg)
- Centered content: Headline + subtext + primary CTA
- Buttons on image: Use backdrop-blur-md bg-white/20 treatment (no hover animations)

### Product Card Design
- Aspect ratio: 4:3 for product images
- Card structure: Image (250px height) + content padding (p-6)
- Rounded corners: rounded-xl (12px)
- Shadow: Elevated on hover (shadow-lg to shadow-2xl transition)
- Product info hierarchy: Brand label (small, uppercase) → Name (bold) → Specs (muted) → Price (large, prominent) → Action buttons
- Button layout: Two buttons side-by-side, equal width
- Hover: Lift effect (translateY -8px) with shadow enhancement

### Filter Bar
- Pill-style buttons with rounded-full borders
- Horizontal scroll on mobile
- Active state: filled background
- Spacing: gap-4 between filters

### Modal Overlays
- Backdrop: Semi-transparent overlay (bg-black/70)
- Content container: max-w-md, centered, rounded-2xl
- Close button: Top-right corner, 2rem size
- Form spacing: gap-6 between fields
- Input fields: Full-width, rounded-lg, 2px border, focus ring effect

### Search Functionality
- Integrated search bar in header
- Live search: Dropdown suggestions (if implemented)
- Search button: Compact, rounded-full, positioned inside input (absolute right)

### Shopping Cart Elements
- Floating cart icon with badge counter
- Cart items: Horizontal layout with thumbnail + details + quantity controls
- Sticky checkout summary on scroll

### Form Inputs
- Height: 48px minimum touch target
- Border: 2px solid, rounded-lg
- Focus state: Border color change + subtle shadow
- Labels: Above input, semibold weight

### Buttons
**Primary CTA:** Full-width on mobile, auto-width desktop, 48px height, rounded-lg
**Secondary:** Border variant with transparent background
**Icon Buttons:** 40px square, rounded-full for circular icons

## Images

**Hero Section:**
- **Large hero image required:** Professional lifestyle shot showing premium laptop in modern workspace/coffee shop setting
- Dimensions: 1920x1080 minimum, optimized for web
- Overlay: Gradient overlay (top to bottom, subtle) to ensure text readability

**Product Images:**
- Placeholder: Clean product shots on neutral background (white/light gray)
- Format: Square or 4:3 ratio, minimum 600x600px
- Consistent lighting and angles across all products

**Trust Badges/Icons:**
- Small brand logos for supported manufacturers (Dell, HP, Lenovo, Apple, etc.)
- Payment method icons in footer
- Security badges near checkout

**Category Images (Optional):**
- Gaming category: RGB keyboard close-up
- Business category: Professional office setup
- Ultrabook category: Thin laptop profile shot

## Key Design Principles

1. **Product-First Hierarchy:** Laptop images and specifications are the hero elements
2. **Trust Signals:** Include reviews, ratings, secure checkout badges prominently
3. **Clear CTAs:** "Add to Cart" and "View Details" always accessible
4. **Breathing Room:** Generous whitespace around products (gap-8 in grids)
5. **Mobile-Optimized:** Single-column product grid, sticky header, easy thumb-reach buttons
6. **Visual Consistency:** Maintain uniform card heights, image treatments, and spacing rhythms

## Animations
**Minimal, Performance-Focused:**
- Card hover: translateY transform only (0.3s ease)
- Button hover: Subtle scale (1.02)
- Modal: Fade-in for overlay, slide-up for content (0.2s)
- **NO** scroll-triggered animations, parallax, or complex transitions

## Accessibility
- Minimum 44px touch targets for all interactive elements
- Focus visible states on all interactive components
- Semantic HTML with proper heading hierarchy
- Alt text for all product images
- Keyboard navigation support for modals and filters