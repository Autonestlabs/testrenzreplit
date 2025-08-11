# Luxury Real Estate Website - Renzo Delzo

## Overview

This is a modern, professional real estate website built with React, Express.js, and TypeScript. The application features a sleek design showcasing luxury property listings, MLS integration, real estate services, client testimonials, and comprehensive market insights. The website uses a full-stack architecture with PostgreSQL database capabilities for storing property listings, client information, and blog content, implementing modern UI components with shadcn/ui and Tailwind CSS optimized for real estate professionals.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Multi-page application using functional components and hooks
- **Routing**: Uses Wouter for lightweight client-side routing (/blog, /blog/:slug, /admin/blog)
- **State Management**: TanStack Query for server state management and React hooks for local state
- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design tokens and responsive design
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Blog System**: Full-featured blog with content management, categorization, and publishing workflow

### Backend Architecture
- **Express.js Server**: RESTful API with TypeScript for type safety
- **Database Layer**: Drizzle ORM with PostgreSQL for data persistence
- **Storage Interface**: Abstracted storage layer with in-memory fallback for development
- **API Endpoints**: Contact form, blog CRUD operations, and content management endpoints
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Blog API**: Full REST API for blog posts with filtering, categorization, and publishing status

### Design System
- **Color Scheme**: Professional palette with charcoal, electric blue, and neutral grays
- **Typography**: Inter font family with semantic font weights
- **Components**: Modular component structure (Hero, About, Portfolio, Blog, Contact, etc.)
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Animations**: Subtle hover effects and smooth scrolling navigation
- **Blog Design**: Modern card-based layout with featured images, categories, and reading time

### Development Tools
- **Build System**: Vite for fast development and optimized production builds
- **Type Safety**: Full TypeScript coverage with shared schemas between frontend and backend
- **Code Quality**: ESBuild for fast bundling and TypeScript compilation
- **Development Experience**: Hot module replacement and runtime error overlay

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18+ with modern hooks and concurrent features
- **Express.js**: Node.js web framework for API endpoints
- **TypeScript**: Full type safety across the entire application stack

### Database and ORM
- **Neon Database**: PostgreSQL-compatible serverless database service
- **Drizzle ORM**: Type-safe SQL ORM with schema migrations
- **Drizzle Kit**: Database migration and schema management tools

### UI and Styling
- **Radix UI**: Headless, accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind
- **Lucide React**: Consistent icon library for UI elements

### Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Runtime type validation and schema definition
- **Hookform Resolvers**: Integration between React Hook Form and Zod

### Development and Build
- **Vite**: Fast build tool with hot module replacement
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **ESBuild**: Fast JavaScript bundler for production builds

### Additional Libraries
- **TanStack Query**: Server state management and caching
- **Date-fns**: Lightweight date utility library for blog post timestamps
- **Class Variance Authority**: Utility for creating component variants
- **Wouter**: Minimalist routing library for React

## Recent Changes

### IDX MLS Real Estate Integration (January 2025)
- **Professional MLS System**: Comprehensive property listing integration inspired by modern IDX solutions
- **Advanced Property Search**: Multi-criteria filtering by property type, price range, location, and listing status
- **Property Cards**: Detailed property information including MLS ID, pricing, specifications, and agent details
- **Interactive Features**: Favorites system, social sharing, virtual tour integration, and detailed property views
- **Market Analytics**: Real-time market data, days on market, pricing trends, and investment insights
- **Agent Integration**: Professional agent profiles with contact information and listing management
- **Responsive Design**: Mobile-optimized property browsing with grid and list view options
- **Professional Branding**: Integration with existing design system and professional service portfolio
- **MLS Technology**: Modern implementation suitable for real estate consulting and property services

### Professional Social Media Integration (January 2025)
- **Social Platform Hub**: Comprehensive social integration section showcasing LinkedIn, Twitter, GitHub, and blog presence
- **Platform Metrics**: Display follower counts, engagement rates, and content statistics for each platform
- **Recent Activity Feed**: Live feed of recent posts, articles, and contributions across all platforms
- **Upcoming Events**: Calendar of speaking engagements, panel discussions, and collaborative sessions
- **Enhanced Hero Section**: Professional social media links with hover effects and accessibility features
- **Social Sharing Components**: Advanced sharing functionality for blog posts with platform-specific optimization
- **Interactive Footer**: Enhanced footer with social platform cards showing metrics and quick access
- **Newsletter Integration**: Email subscription system for insights on strategy and leadership
- **Professional Networking**: Direct links to connect across platforms with context and call-to-actions

### Advanced Portfolio Filtering System (January 2025)
- **Smart Search**: Full-text search across project titles, descriptions, technologies, and impact metrics
- **Multi-Category Filtering**: Filter by Strategic Consulting, Digital Innovation, Team Leadership, Market Analysis, Process Optimization, and Innovation Strategy
- **Year-Based Filtering**: Filter projects by year (2021-2024) with chronological organization
- **Featured Projects Section**: Highlighted showcase for most impactful projects with enhanced details
- **Project Metadata**: Comprehensive project information including duration, impact metrics, client types, and technologies
- **Tag System**: Organized categorization with visual tags for easy project identification
- **Dynamic Results**: Real-time filtering with project counts and clear filter options
- **Enhanced Project Cards**: Detailed project cards with impact badges, duration, client information, and technology stacks
- **No Results State**: User-friendly empty state with clear guidance for refining searches

### Testimonials Carousel Implementation (January 2025)
- **Interactive Carousel**: Transformed static testimonials into engaging carousel with Embla Carousel
- **Autoplay Feature**: Auto-advancing testimonials every 4 seconds with smooth transitions
- **Navigation Controls**: Previous/next buttons and clickable dot indicators for manual navigation
- **Responsive Design**: Shows 1 testimonial on mobile, 2 on tablet, 3 on desktop
- **Enhanced Content**: Expanded from 3 to 6 detailed client testimonials with ratings and company info
- **Visual Enhancements**: Added star ratings, verified badges, hover effects, and professional styling
- **Statistics Section**: Added client metrics (50+ clients, 98% success rate, 5.0 rating)
- **Professional Details**: Each testimonial includes client photo, title, company, and verification badge

### Blog System Implementation (January 2025)
- **Database Schema**: Added blog_posts table with comprehensive fields (title, slug, content, category, tags, publish status)
- **API Layer**: Full REST API with CRUD operations, filtering by category/status, and slug-based retrieval
- **Frontend Pages**: Blog listing (/blog), individual post view (/blog/:slug), and admin interface (/admin/blog)
- **Content Management**: Rich blog admin interface with create/edit/delete functionality and status management
- **Sample Content**: Seeded with professional articles on strategy, leadership, and innovation
- **Navigation**: Integrated blog section into main navigation and home page
- **Design Integration**: Blog components follow existing design system and responsive patterns