# TechCenter E-Commerce Platform

## Overview

TechCenter is a modern e-commerce platform for technology products built with React, TypeScript, and Vite. The application provides a comprehensive online shopping experience for computers, PC parts, laptops, and tech accessories with complete shopping cart functionality, detailed product descriptions in Indonesian, and an engaging hero carousel showcasing featured products.

## Recent Changes (October 30, 2025)

### Shopping Cart System
- **Cart Context**: Implemented full shopping cart management with React Context API and localStorage persistence
- **Product Data**: Created comprehensive product catalog (12 products) with Indonesian descriptions, detailed specifications, and feature lists
- **Add to Cart**: Fully functional add to cart on ProductCard and ProductDetail pages with quantity selection
- **Cart Management**: Complete cart page with quantity updates, item removal, subtotal/tax/shipping calculations
- **Visual Updates**: Hero slider now displays product images with prices, cart count badge in header

### GitHub Pages Deployment
- Configured Vite for GitHub Pages deployment with base URL configuration
- Created GitHub Actions workflow for automated deployment
- Set development server to port 5000 for Replit webview compatibility

## User Preferences

Preferred communication style: Simple, everyday language (Bahasa Indonesia for product descriptions).

## System Architecture

### Frontend Framework
- **React 18.3** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast Hot Module Replacement (HMR)
- **React Router** (BrowserRouter) for client-side routing and navigation
- **Single Page Application (SPA)** architecture with code splitting capabilities

**Rationale**: Vite provides significantly faster build times and better development experience compared to traditional bundlers. React with TypeScript ensures maintainable, type-safe code that scales well for e-commerce applications.

### UI Component System
- **shadcn/ui** with **Radix UI** primitives for accessible, unstyled components
- **Tailwind CSS** for utility-first styling with custom design tokens
- **CSS Variables** for theme customization (defined in `src/index.css`)
- Component aliases configured via path mapping (`@/components`, `@/lib`, etc.)

**Rationale**: shadcn/ui provides production-ready, accessible components that can be customized. The combination with Tailwind CSS enables rapid UI development while maintaining consistency. Radix UI ensures accessibility compliance out of the box.

### State Management
- **React Context API** for global cart state (`CartContext`)
- **TanStack Query** (React Query v5) for server state management and data fetching
- **localStorage** for cart persistence across sessions
- Local component state using React hooks (`useState`, `useEffect`)

**Rationale**: Context API is sufficient for the shopping cart use case, avoiding the complexity of Redux. TanStack Query would handle API data fetching, caching, and synchronization efficiently if backend integration is added. localStorage ensures cart persistence without requiring authentication.

### Routing Architecture
- Route-based code splitting ready (though not currently implemented)
- Catch-all 404 route for handling invalid URLs
- Main routes include:
  - `/` - Home page with hero carousel
  - `/products` - All products with filters
  - `/top-deals` - Special deals page
  - `/pc-parts`, `/computers`, `/apple` - Category pages
  - `/services`, `/support` - Service pages
  - `/cart` - Shopping cart
  - `/product/:id` - Dynamic product detail pages
  - `*` - 404 Not Found page

**Rationale**: Client-side routing provides instant navigation without page reloads. The catch-all route ensures graceful handling of invalid URLs with proper logging.

### Data Architecture
- **Static product data** currently stored in `src/lib/products.ts`
- Product images imported as static assets
- Type-safe product interface with comprehensive fields (specs, features, pricing)
- Product retrieval via `getProductById()` utility function

**Rationale**: Static data is suitable for initial development and can be easily migrated to a backend API later. The typed interface ensures data consistency across the application.

### Styling System
- Custom color palette with HSL values for easy manipulation
- Theme variables for dark mode support (configured but not fully implemented)
- Responsive design with mobile-first approach
- Custom design tokens:
  - Primary colors for branding
  - Accent colors for CTAs and highlights
  - Sale/discount color scheme
  - Semantic colors (destructive, muted, etc.)

**Rationale**: HSL color system enables programmatic color manipulation and consistent theming. CSS variables allow runtime theme switching if needed.

### Build Configuration
- **Development mode**: Hot reload on port 5000, accessible from all hosts (Replit-optimized)
- **Production mode**: Optimized build with base path `/` for root deployment
- Source maps disabled in production for smaller bundle size
- SWC for faster React compilation via `@vitejs/plugin-react-swc`

**Rationale**: The configuration supports both Replit development and production deployment to platforms like GitHub Pages or Netlify. SWC provides faster compilation than Babel.

### Code Quality & Linting
- **ESLint** with TypeScript support
- React Hooks linting rules enabled
- React Refresh for Fast Refresh during development
- Strict mode disabled for gradual TypeScript adoption
- Unused variables/parameters warnings suppressed

**Rationale**: Balanced linting configuration that catches errors without being overly strict, allowing for faster development while maintaining code quality.

### TypeScript Configuration
- **Strict mode disabled** to allow gradual type adoption
- **Module bundler resolution** for modern import patterns
- Path aliases for clean imports (`@/` prefix)
- Separate configs for app code and Node.js tooling

**Rationale**: Non-strict TypeScript allows flexibility during development while still providing type safety benefits. Path aliases improve code readability and refactoring.

### Performance Optimizations
- Lazy loading ready (not yet implemented for routes)
- Image optimization possible via static imports
- Component-level code splitting capability
- Tree-shaking enabled via ES modules

## External Dependencies

### UI & Component Libraries
- **@radix-ui/react-*** - Comprehensive suite of accessible, unstyled UI primitives (accordion, dialog, dropdown, select, tabs, toast, etc.)
- **lucide-react** - Icon library with consistent, customizable icons
- **embla-carousel-react** - Carousel/slider functionality for product showcases
- **next-themes** - Theme management (dark mode support)
- **cmdk** - Command palette component (not currently used)
- **react-day-picker** with **date-fns** - Date selection components
- **input-otp** - OTP input component

### State & Data Management
- **@tanstack/react-query** - Server state management, caching, and synchronization
- **react-hook-form** with **@hookform/resolvers** - Form state management and validation
- **sonner** - Toast notification system

### Styling
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Type-safe variant styling
- **clsx** & **tailwind-merge** - Conditional class name utilities
- **autoprefixer** - CSS vendor prefixing

### Monetization
- **Google AdSense** integration (client ID: ca-pub-6674399944758806)
- Configured via `public/ads.txt` and script in `index.html`

### SEO & Discovery
- **robots.txt** configured to allow all major search engine crawlers
- OpenGraph meta tags for social media sharing
- Twitter Card support

### Development Tools
- **Vite** - Build tool and dev server
- **TypeScript** - Type checking
- **ESLint** - Code linting
- **lovable-tagger** - Component development tool (development only)

**Note**: The application currently uses static product data but is architectured to easily integrate with a backend API. If a database is added later, consider using Drizzle ORM for type-safe database queries.