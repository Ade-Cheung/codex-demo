# Web GIS Platform (React + Leaflet + Node + PostGIS)

This project is a full-stack Web GIS platform with:

- **Frontend:** React + Leaflet
- **Backend:** Node.js + Express
- **Database:** PostgreSQL + PostGIS
- **Data Contract:** GeoJSON REST API

## Architecture First

The full architecture and folder structure design is documented in:

- [`docs/architecture.md`](docs/architecture.md)

## Implemented Features

- Interactive map (Leaflet)
- Layer control (category-based filtering)
- GeoJSON visualization
- Spatial query (radius proximity)
- Marker clustering
- Search location (by name/category)
- REST API for spatial data

## Project Structure

```text
codex-demo/
├── apps/
│   ├── backend/
│   └── frontend/
├── docs/
│   └── architecture.md
├── docker-compose.yml
└── package.json
```

## Quick Start

### 1) Install dependencies

```bash
npm install
```

### 2) Start PostGIS

```bash
docker compose up -d
```

### 3) Configure environment files

```bash
cp apps/backend/.env.example apps/backend/.env
cp apps/frontend/.env.example apps/frontend/.env
```

### 4) Run backend + frontend

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4000

## API Endpoints

- `GET /api/health`
- `GET /api/spatial/layers`
- `GET /api/spatial/features?bbox=minX,minY,maxX,maxY&layer=all|landmark|park|infrastructure`
- `GET /api/spatial/nearby?lat=40.758&lng=-73.985&radius=1000`
- `GET /api/spatial/search?q=park`
- `POST /api/spatial/query`

### Example generic query body

```json
{
  "lat": 40.758,
  "lng": -73.985,
  "radius": 1500,
  "predicate": "dwithin"
}
```
