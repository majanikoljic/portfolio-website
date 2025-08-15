# Portfolio Website Application

## Overview

This is a modern full-stack portfolio website built with React, Express, and PostgreSQL. The application serves as a personal portfolio showcasing projects, skills, and experience, while providing a contact form for potential clients or collaborators to get in touch. The website features a clean, responsive design with smooth animations and a professional layout optimized for showcasing development work.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Single-page application using React 18 with TypeScript for type safety and better developer experience
- **Vite Build System**: Fast development server and optimized production builds with hot module replacement
- **Wouter Routing**: Lightweight client-side routing solution for navigation between pages
- **Component Structure**: Modular design with reusable UI components organized in `/components` directory
- **Styling**: Tailwind CSS with custom design system using CSS variables for consistent theming
- **shadcn/ui Components**: Pre-built, accessible UI components from Radix UI primitives with Tailwind styling

### Backend Architecture
- **Express.js Server**: RESTful API server handling HTTP requests and serving static assets
- **TypeScript**: Full-stack type safety with shared schemas between frontend and backend
- **Middleware Stack**: JSON parsing, URL encoding, request logging, and error handling
- **Development Mode**: Vite integration for hot reloading during development
- **Production Mode**: Static file serving with optimized builds

### Data Layer
- **Drizzle ORM**: Type-safe database queries and schema management
- **PostgreSQL Database**: Primary data storage using Neon serverless PostgreSQL
- **Schema Definition**: Centralized schema in `/shared` directory for type consistency
- **Database Migrations**: Automated schema migrations using Drizzle Kit

### State Management & Data Fetching
- **TanStack Query**: Server state management with caching, background updates, and optimistic updates
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Toast Notifications**: User feedback system for form submissions and errors

### Authentication & Security
- **Environment Variables**: Secure configuration management for database credentials
- **CORS Handling**: Proper cross-origin request handling for API endpoints
- **Input Validation**: Zod schemas for runtime type checking and data validation

### Development & Deployment
- **Build Process**: Separate build commands for frontend (Vite) and backend (esbuild)
- **Development Workflow**: Hot reloading with tsx for backend and Vite for frontend
- **Path Aliases**: Simplified imports using TypeScript path mapping
- **Code Quality**: TypeScript strict mode for enhanced type checking

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver for database connectivity
- **drizzle-orm** & **drizzle-kit**: Type-safe ORM and migration toolkit
- **express**: Web application framework for Node.js
- **react** & **react-dom**: Frontend UI library and DOM renderer
- **vite**: Next-generation frontend build tool
- **@vitejs/plugin-react**: Vite plugin for React support

### UI & Styling Libraries
- **@radix-ui/***: Comprehensive set of accessible, unstyled UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating type-safe component variants
- **lucide-react**: Icon library with React components

### Form & Validation
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Resolver library for form validation
- **zod**: TypeScript-first schema validation
- **drizzle-zod**: Integration between Drizzle ORM and Zod

### Data Fetching & State
- **@tanstack/react-query**: Powerful data synchronization for React
- **wouter**: Minimalist routing for React applications

### Development Tools
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development tools
- **postcss** & **autoprefixer**: CSS processing and vendor prefixes

### Utility Libraries
- **date-fns**: Modern JavaScript date utility library
- **clsx** & **tailwind-merge**: Utility functions for conditional CSS classes
- **nanoid**: URL-safe unique string ID generator