# Web GIS Platform Architecture

## 1. High-Level Architecture

The platform is split into four primary layers:

1. **Frontend (React + Leaflet)**
   - Renders interactive map UI.
   - Requests GeoJSON and query results from backend.
   - Manages layer visibility, clustering, and spatial search interactions.

2. **Backend API (Node.js + Express)**
   - Exposes REST endpoints for spatial operations.
   - Converts PostGIS records into valid GeoJSON FeatureCollections.
   - Handles query validation, pagination, bbox filtering, and proximity queries.

3. **Spatial Database (PostgreSQL + PostGIS)**
   - Stores geometry with SRID 4326.
   - Executes spatial predicates (`ST_Intersects`, `ST_DWithin`, `ST_MakeEnvelope`).
   - Uses GiST spatial indexes for fast query response.

4. **Data Contract (GeoJSON Service)**
   - Backend consistently emits RFC 7946 compatible payloads.
   - Frontend consumes one standard format for map layers and search results.

## 2. Data Flow

1. User interacts with map (pan/zoom/search/click).
2. Frontend calls `/api/spatial/*` endpoints with query params (bbox, q, point, radius).
3. Backend runs parameterized PostGIS SQL.
4. Backend returns GeoJSON FeatureCollection.
5. Frontend updates map layer and clustered markers.

## 3. Core Components

### Frontend
- `MapView`: base map, map events, and layer orchestration.
- `LayerPanel`: toggle thematic layers and request filtered data.
- `SearchBar`: geospatial name/category search.
- `SpatialQueryPanel`: point-radius query controls.
- `GeoJsonLayer`: GeoJSON rendering with style callbacks and popup metadata.

### Backend
- `spatialRoutes`: endpoint handlers and validation.
- `geojsonService`: SQL + GeoJSON transformations.
- `db/pool`: PostgreSQL connection pool.
- `sql/init.sql`: PostGIS extension, schema, indexes, seed data.

## 4. REST API Design

- `GET /api/health` — API health check.
- `GET /api/spatial/features?bbox=minX,minY,maxX,maxY&layer=...` — fetch features in current view/layer.
- `GET /api/spatial/nearby?lat=...&lng=...&radius=...` — radius query (meters).
- `GET /api/spatial/search?q=...` — name/category fuzzy search.
- `POST /api/spatial/query` — generic spatial predicate endpoint.

## 5. Folder Structure

```text
codex-demo/
├── apps/
│   ├── backend/
│   │   ├── sql/
│   │   │   └── init.sql
│   │   ├── src/
│   │   │   ├── db/
│   │   │   │   └── pool.js
│   │   │   ├── routes/
│   │   │   │   └── spatialRoutes.js
│   │   │   ├── services/
│   │   │   │   └── geojsonService.js
│   │   │   └── server.js
│   │   ├── .env.example
│   │   └── package.json
│   └── frontend/
│       ├── src/
│       │   ├── api/
│       │   │   └── spatialApi.js
│       │   ├── components/
│       │   │   ├── LayerPanel.jsx
│       │   │   ├── MapView.jsx
│       │   │   ├── SearchBar.jsx
│       │   │   └── SpatialQueryPanel.jsx
│       │   ├── hooks/
│       │   │   └── useSpatialData.js
│       │   ├── styles/
│       │   │   └── app.css
│       │   ├── App.jsx
│       │   └── main.jsx
│       ├── .env.example
│       └── package.json
├── docs/
│   └── architecture.md
├── docker-compose.yml
└── README.md
```

## 6. Non-Functional Considerations

- **Performance:** spatial indexes, bbox filtering, marker clustering.
- **Scalability:** stateless API; can horizontally scale backend.
- **Security:** parameterized SQL, CORS whitelist, request validation.
- **Observability:** request logging and health endpoint.
- **Extensibility:** can add WMS/WFS adapters, tiles, and role-based layer permissions.
