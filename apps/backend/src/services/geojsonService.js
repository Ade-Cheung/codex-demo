import { pool } from '../db/pool.js';

const baseFeatureQuery = `
  SELECT
    id,
    name,
    category,
    properties,
    ST_AsGeoJSON(geom)::json AS geometry
  FROM spatial_features
`;

function toFeatureCollection(rows) {
  return {
    type: 'FeatureCollection',
    features: rows.map((row) => ({
      type: 'Feature',
      geometry: row.geometry,
      properties: {
        id: row.id,
        name: row.name,
        category: row.category,
        ...(row.properties || {})
      }
    }))
  };
}

export async function getFeatures({ bbox, layer }) {
  const values = [];
  const where = [];

  if (bbox) {
    values.push(...bbox);
    where.push(
      `ST_Intersects(geom, ST_MakeEnvelope($1, $2, $3, $4, 4326))`
    );
  }

  if (layer && layer !== 'all') {
    values.push(layer);
    where.push(`category = $${values.length}`);
  }

  const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const query = `${baseFeatureQuery} ${whereClause} ORDER BY id LIMIT 1000`;
  const { rows } = await pool.query(query, values);

  return toFeatureCollection(rows);
}

export async function getNearbyFeatures({ lat, lng, radius }) {
  const query = `
    ${baseFeatureQuery}
    WHERE ST_DWithin(
      geom::geography,
      ST_SetSRID(ST_Point($1, $2), 4326)::geography,
      $3
    )
    ORDER BY ST_Distance(
      geom::geography,
      ST_SetSRID(ST_Point($1, $2), 4326)::geography
    )
    LIMIT 500;
  `;

  const { rows } = await pool.query(query, [lng, lat, radius]);
  return toFeatureCollection(rows);
}

export async function searchFeatures(queryText) {
  const query = `
    ${baseFeatureQuery}
    WHERE name ILIKE $1 OR category ILIKE $1
    ORDER BY name
    LIMIT 100;
  `;

  const { rows } = await pool.query(query, [`%${queryText}%`]);
  return toFeatureCollection(rows);
}

export async function genericSpatialQuery({ lng, lat, radius = 1000, predicate = 'dwithin' }) {
  if (predicate !== 'dwithin') {
    throw new Error('Unsupported predicate. Only "dwithin" is currently supported.');
  }

  return getNearbyFeatures({ lat, lng, radius });
}


export async function getLayers() {
  const query = `
    SELECT DISTINCT category
    FROM spatial_features
    ORDER BY category;
  `;

  const { rows } = await pool.query(query);
  return ['all', ...rows.map((row) => row.category)];
}
