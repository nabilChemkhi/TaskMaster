# Overview

This is a full-stack web application built with React frontend and Express backend, featuring a product gallery with dark/light theme support. The application uses a modern tech stack including TypeScript, Tailwind CSS, shadcn/ui components, and Drizzle ORM for database operations. The project is structured as a monorepo with separate client and server directories, sharing common schema definitions.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **State Management**: TanStack Query for server state, React Context for theme management
- **Build Tool**: Vite with React plugin and development error overlay

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ES modules
- **Development Server**: tsx for TypeScript execution
- **Build Process**: esbuild for production bundling
- **Storage Interface**: Abstracted storage layer with in-memory implementation

## Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL via Neon Database serverless
- **Schema**: Shared schema definitions between client and server
- **Validation**: Zod schemas for type-safe data validation
- **Migrations**: Drizzle Kit for database migrations

## Authentication & Session Management
- **Session Storage**: PostgreSQL sessions via connect-pg-simple
- **User Model**: Basic user schema with username/password authentication
- **Storage Pattern**: Interface-based storage abstraction for easy testing and swapping

## Development & Build
- **Monorepo Structure**: Shared TypeScript configuration and dependencies
- **Path Aliases**: Configured aliases for clean imports (@/, @shared/)
- **Hot Reload**: Vite HMR for frontend, tsx for backend development
- **Type Safety**: Strict TypeScript configuration across all packages

## UI/UX Features
- **Theme System**: Light/dark mode with localStorage persistence
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Component Library**: Comprehensive UI components from shadcn/ui
- **Accessibility**: Built on Radix UI primitives for accessibility compliance
- **Toast Notifications**: Global toast system for user feedback

# External Dependencies

## Database & Storage
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe database toolkit for PostgreSQL operations
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI & Styling
- **Radix UI**: Headless UI primitives for accessible components
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **class-variance-authority**: Utility for managing component variants

## Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking and enhanced developer experience
- **esbuild**: Fast JavaScript bundler for production builds
- **TanStack Query**: Data fetching and caching library

## Runtime & Utilities
- **React Hook Form**: Form handling with validation
- **date-fns**: Date manipulation and formatting utilities
- **wouter**: Lightweight client-side routing
- **nanoid**: URL-safe unique ID generator