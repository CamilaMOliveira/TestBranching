# Baby Shower Event Management Platform

## Overview

This is a full-stack web application designed for creating and managing baby shower events. The platform provides a comprehensive solution for organizing baby showers with features like gift registries, RSVP management, location coordination, and guest messaging. The application is built with a modern tech stack focusing on user experience and ease of use.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: tsx for TypeScript execution in development
- **Production**: esbuild for bundling the server code

### Data Storage Solutions
- **Database**: PostgreSQL (configured for production)
- **ORM**: Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Development**: In-memory storage implementation for development/testing

## Key Components

### Authentication System
- User registration and login functionality
- Session-based authentication (using express sessions)
- Password-based authentication with secure storage

### Event Management
- Event creation with baby details (name, gender, expected date)
- Event customization (cover images, themes)
- Event date and location management

### Gift Registry System
- Virtual gift list with various price points
- Gift categories (clothing, hygiene, furniture, etc.)
- Gift purchase tracking and management
- Credit-based gift system

### Guest Management
- RSVP system with guest count tracking
- Guest invitation and contact management
- Attendance confirmation workflow

### Location Services
- Event venue information management
- Google Maps integration for location sharing
- Public transportation and parking information

### Messaging System
- Guest message board for well-wishes
- Administrative message management

### Administrative Dashboard
- Event organizer dashboard for managing all aspects
- Real-time statistics and activity tracking
- Gift, guest, and location management interfaces

## Data Flow

1. **User Registration**: New users register → Account creation → Event setup wizard
2. **Event Creation**: Event details input → Database storage → Public event page generation
3. **Guest Interaction**: Guests access event page → RSVP submission → Gift selection → Message posting
4. **Admin Management**: Event organizers monitor dashboard → Manage gifts/guests/location → View analytics
5. **Data Persistence**: All interactions stored in PostgreSQL via Drizzle ORM → Real-time updates via React Query

## External Dependencies

### UI and Styling
- **Radix UI**: Comprehensive primitive components for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Component variant management

### Development Tools
- **Vite**: Build tool with HMR and optimizations
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast bundling for production builds

### Database and ORM
- **Drizzle ORM**: Type-safe database operations
- **Drizzle Kit**: Database migration and schema management
- **@neondatabase/serverless**: Serverless PostgreSQL driver

### State Management
- **TanStack Query**: Server state management with caching
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation and type inference

## Deployment Strategy

### Development Environment
- Local development server with Vite HMR
- In-memory storage for rapid prototyping
- TypeScript compilation on-the-fly with tsx

### Production Environment
- Server-side bundling with esbuild
- PostgreSQL database with Neon serverless
- Environment variable configuration for database connections
- Optimized client bundle with Vite build

### Database Management
- Drizzle migrations for schema versioning
- Environment-based configuration (development vs production)
- Serverless PostgreSQL for scalability and cost efficiency

The application follows a modern full-stack architecture with clear separation between client and server code, type safety throughout, and a focus on developer experience and user interface quality.