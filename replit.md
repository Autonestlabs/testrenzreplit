# Personal Portfolio Website - Renzo Delzo

## Overview

This is a modern, professional portfolio website built with React, Express.js, and TypeScript. The application features a sleek single-page design showcasing professional services, portfolio projects, testimonials, and a contact form. The website uses a full-stack architecture with a PostgreSQL database for storing contact form submissions and implements modern UI components with shadcn/ui and Tailwind CSS.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Single-page application using functional components and hooks
- **Routing**: Uses Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and React hooks for local state
- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design tokens and responsive design
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture
- **Express.js Server**: RESTful API with TypeScript for type safety
- **Database Layer**: Drizzle ORM with PostgreSQL for data persistence
- **Storage Interface**: Abstracted storage layer with in-memory fallback for development
- **API Endpoints**: Contact form submission and retrieval endpoints
- **Error Handling**: Centralized error handling with proper HTTP status codes

### Design System
- **Color Scheme**: Professional palette with charcoal, electric blue, and neutral grays
- **Typography**: Inter font family with semantic font weights
- **Components**: Modular component structure (Hero, About, Portfolio, Contact, etc.)
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Animations**: Subtle hover effects and smooth scrolling navigation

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
- **Date-fns**: Lightweight date utility library
- **Class Variance Authority**: Utility for creating component variants
- **Wouter**: Minimalist routing library for React