# Multi-Environment Config Manager

A Turborepo monorepo featuring a configuration management system with real-time WebSocket updates.

## Structure

- **`packages/config-sdk`** - Shared SDK package for configuration management
- **`packages/backend`** - Express backend with SQLite, JWT auth, and WebSocket support
- **`apps/admin`** - Admin panel for managing configuration values (port 3002)
- **`apps/frontend`** - Frontend application that displays features based on configs (port 3003)

## Features

- ✅ JWT-based authentication
- ✅ SQLite database for configuration storage
- ✅ WebSocket real-time updates
- ✅ Admin panel for CRUD operations on configs
- ✅ Frontend that displays configs with real-time updates
- ✅ Type-safe configuration SDK

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Build all packages
npm run build
```

### Development

```bash
# Run all apps in development mode
npm run dev

# Or run individually:
# Backend (port 3001)
cd packages/backend
npm run dev

# Admin (port 3002)
cd apps/admin
npm run dev

# Frontend (port 3003)
cd apps/frontend
npm run dev
```

## Default Credentials

- **Username:** `admin`
- **Password:** `admin123`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register new user

### Configuration (requires authentication)
- `GET /api/config` - Get all configs
- `GET /api/config/:key` - Get specific config
- `POST /api/config` - Create config (admin only)
- `PUT /api/config/:key` - Update config (admin only)
- `DELETE /api/config/:key` - Delete config (admin only)

### WebSocket
- `ws://localhost:3001/ws?token=<jwt_token>` - WebSocket connection for real-time updates

## Environment Variables

Create `.env` files in each app directory. You can copy the `.env.example` files as a starting point:

### Backend (`packages/backend/.env`)
```env
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
```

### Admin (`apps/admin/.env`)
```env
VITE_API_URL=http://localhost:3001
VITE_WS_URL=ws://localhost:3001/ws
```

### Frontend (`apps/frontend/.env`)
```env
VITE_API_URL=http://localhost:3001
VITE_WS_URL=ws://localhost:3001/ws
```

**Note:** The apps will use default values if `.env` files are not created, but it's recommended to create them for clarity.

## Tech Stack

- **Monorepo:** Turborepo
- **Backend:** Express, SQLite (better-sqlite3), JWT, WebSocket (ws)
- **Frontend:** React, Vite, TypeScript, Tailwind CSS
- **UI Components:** Radix UI, shadcn/ui

## Type Generation

Config types are automatically generated at build time from the database. The build process:

1. Backend builds first (ensures database exists)
2. SDK generates types from database configs
3. SDK builds with generated types
4. Frontend/Admin apps build (using typed SDK)

**Manual type generation:**
```bash
# Generate types manually (useful during development)
npm run generate-types

# Or from SDK package
cd packages/config-sdk
npm run generate-types
```

**Note:** If the database doesn't exist during build, empty types will be generated. Run the backend at least once to create the database, or create configs manually.

