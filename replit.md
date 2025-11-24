# The Azad Light Audio - Official Website

## Overview

The Azad Light Audio is a full-stack web application for the first Funk Phonk record label from Azad Jammu & Kashmir. The platform provides music streaming, artist management, user authentication, demo submissions, and an administrative dashboard. Built as a React SPA with Express backend, it features a modern dark theme with gold accent colors and comprehensive music catalog management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for client-side routing. The application is a Single Page Application (SPA) with routes for Home, About, Artists, Releases, Contact, Login, Signup, Dashboard, Submit, Admin, Privacy, Terms, and Copyright pages. All routes are rendered through a shared Layout component that includes Header, Footer, and Breadcrumbs.

**UI Components**: Radix UI primitives with shadcn/ui component library using the "new-york" style variant. Tailwind CSS for styling with custom color scheme centered around a gold accent color (#FFD700) on a dark background. Component aliases configured via path mapping (@/components, @/lib, @/hooks, etc.).

**State Management**: TanStack Query (React Query) for server state management with centralized QueryClient configuration. Query functions use fetch API with credential inclusion for authenticated requests.

**Form Handling**: React Hook Form with Zod schema validation for type-safe form inputs. Used across Login, Signup, Contact, and Submit pages.

**Design System**: Custom dark theme with HSL color variables, glass morphism effects (backdrop-blur), accent-based color scheme, and consistent spacing/border radius values. Custom utility classes for hover effects (hover-elevate) and transitions.

### Backend Architecture

**Server Framework**: Express.js with separate entry points for development (index-dev.ts with Vite middleware) and production (index-prod.ts serving static files).

**Development Mode**: Vite dev server integrated as Express middleware for hot module replacement and development tooling. Template rendering with dynamic script versioning.

**Production Mode**: Static file serving from dist/public directory with SPA fallback to index.html for client-side routing.

**API Structure**: RESTful API endpoints under /api namespace for stats, artists, releases, and submissions. Routes registered via registerRoutes function in routes.ts.

**Data Layer**: Storage interface (IStorage) with in-memory implementation (MemStorage) managing Users, Artists, Releases, Submissions, and Stats. Designed to be database-agnostic with async methods.

**Build Process**: Vite builds client code to dist/public, esbuild bundles server code to dist/index.js as ESM module. TypeScript compilation checking via tsc without emit.

### Database Schema

**ORM**: Drizzle ORM configured for PostgreSQL with schema definitions in shared/schema.ts.

**Tables**:
- `users`: User accounts with Google OAuth support, roles (admin/artist/user), profiles, and timestamps
- `artists`: Artist profiles with bio, genres, social links, stream counts, and featured status
- `releases`: Music releases linked to artists with metadata, tracks, streaming URLs, and featured status
- `submissions`: Demo submissions with artist info, tracks, status tracking, and review data

**Schema Validation**: Drizzle-Zod integration for runtime validation of insert/update operations with exported Zod schemas.

**Migrations**: Drizzle Kit configured with migrations output to ./migrations directory, schema at ./shared/schema.ts.

### Authentication & Authorization

**OAuth**: Google OAuth 20 integration via Passport.js (referenced in old server.js, needs migration to current architecture).

**Session Management**: Express-session with connect-pg-simple for PostgreSQL session storage.

**JWT Tokens**: Authentication token generation and verification (referenced in auth routes).

**Role-Based Access**: User roles (admin, artist, user) with middleware for route protection. Admin routes require both authentication and admin role.

## External Dependencies

### Database Services

**PostgreSQL**: Primary database via Neon serverless driver (@neondatabase/serverless). Connection configured through DATABASE_URL environment variable. Drizzle ORM provides type-safe query building and schema migrations.

### UI/Component Libraries

**Radix UI**: Comprehensive set of unstyled, accessible React primitives (accordion, dialog, dropdown, navigation, popover, select, slider, tabs, toast, tooltip, etc.). Provides foundation for custom components.

**shadcn/ui**: Component collection built on Radix UI with Tailwind styling. Configuration in components.json specifies new-york style, TypeScript, and CSS variables approach.

**Icons**: Lucide React for standard icons, React Icons (SiSpotify, SiSoundcloud, SiInstagram, etc.) for brand icons.

### Development Tools

**Vite**: Build tool and dev server with React plugin, runtime error overlay, and Replit-specific plugins (cartographer, dev-banner) in development mode.

**TypeScript**: Strict mode enabled with ESNext module resolution, path aliases, and incremental compilation.

**PostCSS**: Autoprefixer and Tailwind CSS processing.

**Build Tools**: esbuild for server bundling, tsx for development execution.

### Styling & Theming

**Tailwind CSS**: Utility-first CSS with custom theme configuration extending default palette. Custom color system using HSL values with CSS variables for theming. Custom border radius values and shadow definitions.

**Fonts**: Inter font family from Google Fonts with multiple weights (300-900). Font Awesome 6.0 for additional icon support.

**Class Utilities**: clsx and tailwind-merge via cn() utility function for conditional class composition.

### Third-Party Integrations

**Music Platforms**: Links to Spotify, SoundCloud, Apple Music, YouTube for artist profiles and releases (URL fields in schema, no direct API integration visible).

**Social Media**: Instagram, Facebook, Twitter profile linking for artists and label.

**File Upload**: Multer for handling multipart form data and file uploads (audio files, cover art, avatars).

### Query & Data Management

**TanStack Query**: v5.60.5 for server state with custom query functions, credential handling, and configurable 401 behavior (returnNull vs throw).

**Date Handling**: date-fns for date formatting and manipulation.

**Form Validation**: Hookform resolvers with Zod schemas for type-safe form validation across authentication, contact, and submission forms.

### Utilities

**Crypto**: Node.js crypto module for UUID generation and hashing operations.

**bcryptjs**: Password hashing for user authentication.

**jsonwebtoken**: JWT token generation and verification for API authentication.

**nanoid**: Unique ID generation for cache busting and identifiers.

**class-variance-authority**: Type-safe variant management for component styling.

**cmdk**: Command menu component (included but not visibly implemented in provided files).

**embla-carousel-react**: Carousel component library (included in dependencies).