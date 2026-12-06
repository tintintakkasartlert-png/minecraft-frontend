# Minecraft Server Management Portal

## 1. Project Overview

Build a web-based Minecraft Server Management Portal that allows administrators to monitor server status, manage online players, and execute Minecraft commands through RCON without accessing the server terminal directly.

The application should provide a modern, responsive, and user-friendly administration interface.

## 2. Technology Stack

### Frontend
- React.js
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- TanStack Query

### Backend
- Node.js
- NestJS
- TypeScript
- REST API
- RCON Client (`rcon-client`)
- JWT Authentication

### Minecraft Server
- PaperMC
- GeyserMC
- Floodgate
- Minecraft Java Edition RCON Protocol

## 3. System Architecture

```text
React.js Portal
       |
       | HTTPS / REST API
       v
NestJS Backend
       |
       | RCON Protocol (TCP)
       v
Minecraft Server
```

The frontend must never connect directly to RCON or expose RCON credentials.

The backend is responsible for authentication, command validation, RCON connection management, and response handling.

## 4. Application Features

### 4.1 Login Page

- Username and password authentication
- JWT-based authentication
- Protected routes
- Session management
- Logout
- Role-based access control

### 4.2 Dashboard

Display Minecraft server information:

- Server online/offline status
- RCON connection status
- Current online player count
- Maximum player capacity
- Online player list
- Server version, when available
- Automatic data refresh
- Last updated timestamp

Use the Minecraft Server List Ping protocol for server status and RCON for administrative information.

### 4.3 Admin Panel

#### Player Management

- Select an online player
- Support targeting all online players
- Give items
- Apply status effects
- Remove status effects

#### Give Item

Provide a form containing:

- Player selector
- Minecraft item selector
- Item quantity
- Execute button

Command example:

```mcfunction
give Steve minecraft:diamond 64
```

#### Give Buff / Status Effect

Provide a form containing:

- Player selector
- Effect selector
- Duration in seconds
- Effect level
- Hide particles option

Command example:

```mcfunction
effect give Steve minecraft:speed 3600 1 true
```

The UI should display human-readable effect levels starting from 1 and convert them to Minecraft's zero-based amplifier.

#### Game Rules

Provide a management interface for supported Minecraft game rules.

Examples:

```mcfunction
gamerule keepInventory true
gamerule doDaylightCycle false
gamerule mobGriefing false
gamerule randomTickSpeed 3
```

Game rule names must be compatible with the configured Minecraft server version.

Support boolean toggles and numeric inputs depending on the game rule type.

#### Server Announcement

Allow administrators to broadcast messages to all players.

```mcfunction
say Welcome to our Minecraft server!
```

#### RCON Console

Provide an optional advanced command console for super administrators.

- Command input
- Command execution
- Server response output
- Command history
- Execution timestamp
- Error handling
- Confirmation for destructive commands

## 5. Backend API

### Authentication

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

### Server

- `GET /api/server/status`
- `GET /api/server/players`
- `GET /api/server/gamerules`

### Administration

- `POST /api/admin/items/give`
- `POST /api/admin/effects/give`
- `POST /api/admin/effects/clear`
- `PATCH /api/admin/gamerules/:rule`
- `POST /api/admin/announcements`
- `POST /api/admin/commands`
- `GET /api/admin/command-history`

## 6. RCON Integration

Create a dedicated RCON service responsible for:

- Establishing connections
- Connection lifecycle management
- Executing commands
- Handling responses
- Automatic reconnection
- Connection timeout
- Command execution queue
- Error handling

Store credentials in backend environment variables.

```env
MINECRAFT_HOST=127.0.0.1
MINECRAFT_PORT=25565
RCON_HOST=127.0.0.1
RCON_PORT=25575
RCON_PASSWORD=
JWT_SECRET=
```

Use structured API request bodies instead of accepting raw Minecraft commands for standard administrative operations.

## 7. Security Requirements

- Never expose RCON credentials to the frontend.
- Never expose the RCON port publicly.
- Validate and sanitize command parameters.
- Prevent command injection.
- Implement command allowlists.
- Restrict raw command execution to super administrators.
- Implement API rate limiting.
- Record administrative actions in audit logs.
- Use HTTPS in production.
- Never log passwords or authentication tokens.

## 8. UI/UX Requirements

Use a modern Minecraft-inspired dark administration theme.

Sidebar navigation:

- Dashboard
- Players
- Give Items
- Status Effects
- Game Rules
- Announcements
- RCON Console
- Audit Logs
- Settings

The interface should support desktop, tablet, and mobile layouts.

Include loading states, empty states, error states, toast notifications, and confirmation dialogs.

## 9. Development Principles

- Separate frontend and backend responsibilities.
- Use feature-based architecture.
- Apply SOLID principles.
- Use reusable UI components.
- Maintain strict TypeScript typing.
- Separate business logic from RCON infrastructure.
- Make Minecraft version compatibility configurable.
- Support future expansion to multiple Minecraft servers.
- Do not overengineer the initial MVP.
