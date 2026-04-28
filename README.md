# AETHER

AETHER is an AI-enabled tactical logistics hub for emergency resilience. It turns fleet operations from a reactive workflow into a proactive command center with live route simulation, disruption detection, AI-assisted rerouting, shipment tracking, and ESG analytics.

## What It Does

- Tracks simulated fleet vehicles on an interactive map
- Uses OSRM route geometry for road-aligned vehicle movement
- Simulates traffic, weather disruption, cold-chain risk, and rerouting decisions
- Provides a tactical AI co-pilot for route and risk recommendations
- Manages shipments with statuses, invoices, cargo details, origins, and destinations
- Shows notifications for delays, deliveries, and operational events
- Tracks analytics such as delivery rate, fleet risk, and CO2 output
- Supports demo authentication for admin, fleet manager, and driver users
- Includes an optional Gemini-powered AI agent for logistics questions
- Includes a separate nested logistics hub app in `logistics-hub-main`

## Tech Stack

Main app:

- React 19
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Leaflet and React Leaflet
- Recharts
- Lucide React
- Supabase client
- Google Gemini SDK

Backend:

- Node.js
- Express
- CORS
- JSON-backed demo fleet data

Nested logistics hub:

- React
- TypeScript
- TanStack Router / TanStack Start
- Vite
- Tailwind CSS
- shadcn-style UI components
- Cloudflare/Vite tooling

## Project Structure

```text
.
├── backend/                 # Express API for fleet, shipments, notifications, analytics
│   ├── data.json            # Demo fleet data
│   ├── package.json
│   └── server.js
├── logistics-hub-main/      # Additional TypeScript logistics hub app
├── public/                  # Static assets and icons
├── src/
│   ├── components/          # Command center, map, AI, navigation, shipment UI
│   ├── data/                # Mock trucks, routes, traffic, and vehicle data
│   ├── lib/                 # Auth and Supabase helpers
│   ├── pages/               # Landing, login, shipments, analytics, reports, settings
│   ├── services/            # AI agent service
│   ├── App.jsx              # Main command center simulation
│   └── main.jsx             # App routing entry point
├── AETHER_Pitch_Deck.pptx   # Project pitch deck
├── package.json
└── vite.config.js
```

## Main App Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/login` | Demo login page |
| `/command-center` | Live tactical fleet command center |
| `/shipments` | Shipment management |
| `/analytics` | ESG and operational analytics |
| `/profile` | User profile |
| `/settings` | API, AI, and infrastructure settings |
| `/reports` | Reporting dashboard |
| `/dashboard` | Redirects to `/command-center` |

## Backend API

The Express backend runs on port `4000`.

Available endpoints:

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/fleet` | List all fleet vehicles |
| `GET` | `/api/fleet/:id` | Get one fleet vehicle |
| `POST` | `/api/disrupt` | Simulate a disruption |
| `POST` | `/api/reroute` | Accept AI reroute |
| `POST` | `/api/reset` | Reset fleet demo data |
| `GET` | `/api/shipments` | List shipments |
| `GET` | `/api/shipments/:id` | Get one shipment |
| `POST` | `/api/shipments` | Create shipment |
| `PUT` | `/api/shipments/:id` | Update shipment |
| `DELETE` | `/api/shipments/:id` | Delete shipment |
| `GET` | `/api/notifications` | List notifications |
| `PUT` | `/api/notifications/read-all` | Mark notifications as read |
| `DELETE` | `/api/notifications/:id` | Delete notification |
| `GET` | `/api/analytics/summary` | Operational summary metrics |

## Getting Started

### Prerequisites

- Node.js
- npm

### Install Main App

```bash
git clone https://github.com/Advaith5055/Aether.git
cd Aether
npm install
```

### Environment Variables

Create a `.env` file in the project root when you need Supabase or Gemini integration:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GEMINI_API_KEY=your_gemini_api_key
```

The app can still run in demo mode without live Supabase or Gemini configuration.

### Run the Frontend

```bash
npm run dev
```

### Build the Frontend

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

## Run the Backend

Open a second terminal:

```bash
cd backend
npm install
npm run dev
```

The backend starts at:

```text
http://localhost:4000
```

## Demo Login

The app includes demo users in `src/lib/auth.js`.

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@logitrack.com` | `admin123` |
| Fleet Manager | `manager@logitrack.com` | `manager123` |
| Driver | `driver@logitrack.com` | `driver123` |

## Nested Logistics Hub

This repository also includes `logistics-hub-main`, a separate TypeScript logistics hub app.

To run it:

```bash
cd logistics-hub-main
npm install
npm run dev
```

## Notes

- `node_modules`, `.env`, logs, and build output are intentionally excluded from Git.
- OSRM routing uses public OpenStreetMap-based route geometry.
- The command center includes simulated fleet, traffic, disruption, and cold-chain data.
- Gemini support is optional and requires `VITE_GEMINI_API_KEY`.
- Supabase support is optional and uses `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

## Author

Built by [Advaith5055](https://github.com/Advaith5055).
