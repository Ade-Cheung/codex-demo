CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE IF NOT EXISTS spatial_features (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  properties JSONB DEFAULT '{}'::jsonb,
  geom GEOMETRY(Point, 4326) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_spatial_features_geom ON spatial_features USING GIST (geom);
CREATE INDEX IF NOT EXISTS idx_spatial_features_category ON spatial_features (category);

INSERT INTO spatial_features (name, category, properties, geom)
VALUES
  ('Times Square', 'landmark', '{"city":"New York","score":9.4}', ST_SetSRID(ST_Point(-73.9855, 40.7580), 4326)),
  ('Central Park', 'park', '{"city":"New York","score":9.8}', ST_SetSRID(ST_Point(-73.9654, 40.7829), 4326)),
  ('Brooklyn Bridge', 'infrastructure', '{"city":"New York","score":9.1}', ST_SetSRID(ST_Point(-73.9969, 40.7061), 4326)),
  ('Statue of Liberty', 'landmark', '{"city":"New York","score":9.7}', ST_SetSRID(ST_Point(-74.0445, 40.6892), 4326)),
  ('Bryant Park', 'park', '{"city":"New York","score":8.8}', ST_SetSRID(ST_Point(-73.9832, 40.7536), 4326))
ON CONFLICT DO NOTHING;
