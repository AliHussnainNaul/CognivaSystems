# Overview

Cogniva Systems is a modern AI consulting company website built as a full-stack React application. The project provides a professional corporate presence specifically targeting lawyers and law firms, with two core service offerings: AI Training for Lawyers and Law Firm Automation Solutions.

## Target Audience
- Law firms of all sizes (solo practitioners to large firms)
- Attorneys across all practice areas (litigation, corporate, family law, immigration, etc.)
- Legal operations teams seeking AI modernization

## Core Services
1. **AI Training for Lawyers** - Education and training so legal professionals understand how to use AI tools ethically and effectively
   - Self-paced online courses
   - Live workshops with CPD credits
   - Firm-wide custom training programs
   - Route: /services/training

2. **Law Firm Automation Solutions** - Custom AI systems for law firms
   - Document automation (contracts, pleadings, letters)
   - Private GPT knowledge bases trained on firm documents
   - Client intake and scheduling chatbots
   - Case and compliance dashboards
   - Route: /services/automation

## Key Messaging
- Hero: "AI Solutions for Lawyers & Law Firms"
- Tagline: "Legal AI Specialists - Helping Law Firms Thrive in the AI Era"
- Focus on attorney-client privilege protection, bar ethics compliance, and legal-specific AI solutions

## Site Structure
- / (Home) - Hero, two-column services overview, process steps, use cases, testimonials, trust factors
- /services/training - AI Training for Lawyers page
- /services/automation - Law Firm Automation Solutions page
- /contact - Contact form and booking

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: TailwindCSS with shadcn/ui component library for consistent, professional design
- **Animations**: Framer Motion for smooth transitions and micro-interactions
- **State Management**: TanStack React Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js for the API layer
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful endpoints with JSON communication
- **Storage**: In-memory storage with interface design for easy database migration
- **Validation**: Zod schemas for runtime type checking and validation

## Data Storage Solutions
- **Current**: In-memory storage using Maps for development and testing
- **Schema**: Drizzle ORM with PostgreSQL schema definitions ready for production
- **Database**: Configured for PostgreSQL with Neon Database support
- **Migration**: Drizzle Kit for database schema management

## Authentication and Authorization
- **Current State**: Basic user schema defined but authentication not implemented
- **Prepared Structure**: User table with username/password fields ready for implementation
- **Session Management**: Connect-pg-simple configured for PostgreSQL sessions

## Form Handling and Validation
- **Contact Forms**: React Hook Form with Zod resolvers for client-side validation
- **Backend Validation**: Server-side validation using shared Zod schemas
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Data Flow**: Type-safe data flow from frontend forms to backend storage

## UI/UX Design System
- **Design Language**: Dark & modern aesthetic with bold, futuristic feel
- **Color Scheme**: Dark backgrounds (deep navy/slate) with cyan accent color (hsl 190, 95%, 50%)
- **Typography**: Inter font family for modern, clean appearance
- **Components**: shadcn/ui component library with customized dark styling
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **3D Background**: Three.js-powered animated dotted surface for modern, futuristic feel
- **Theme**: Dark theme by default with cyan glow effects and gradients

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **TypeScript**: Full TypeScript implementation across frontend and backend
- **Build Tools**: Vite with React plugin, esbuild for server bundling

## UI and Styling
- **TailwindCSS**: Utility-first CSS framework with PostCSS processing
- **shadcn/ui**: Comprehensive component library built on Radix UI primitives
- **Radix UI**: Accessible, unstyled UI primitives for consistent behavior
- **Framer Motion**: Animation library for smooth transitions and interactions
- **Three.js**: 3D graphics library for WebGL-powered animated backgrounds
- **next-themes**: Theme management for dark/light mode support

## Backend Infrastructure
- **Express.js**: Web framework for API endpoints and middleware
- **Drizzle ORM**: Type-safe ORM with PostgreSQL support
- **Neon Database**: Serverless PostgreSQL database provider
- **Zod**: Schema validation library for runtime type checking

## Form and State Management
- **React Hook Form**: Performance-focused form library with validation
- **TanStack React Query**: Server state management with caching and synchronization
- **Hookform Resolvers**: Integration between React Hook Form and Zod validation

## Development and Tooling
- **TSX**: TypeScript execution environment for development
- **Replit Plugins**: Development environment integration for Replit platform
- **Date-fns**: Modern date utility library for formatting and manipulation

## Session and Security
- **Connect-pg-simple**: PostgreSQL session store for Express sessions
- **Class Variance Authority**: Utility for managing component variants
- **CLSX/TailwindMerge**: Conditional CSS class management