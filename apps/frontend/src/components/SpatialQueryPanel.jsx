import { useState } from 'react';
import { fetchNearby } from '../api/spatialApi';

export function SpatialQueryPanel({ selectedPoint, onResults }) {
  const [radius, setRadius] = useState(1500);

  const runQuery = async () => {
    if (!selectedPoint) return;
    const data = await fetchNearby({
      lat: selectedPoint.lat,
      lng: selectedPoint.lng,
      radius
    });
    onResults(data);
  };

  return (
    <div className="panel">
      <h3>Spatial Query</h3>
      <p>Click on map to set query point.</p>
      <label htmlFor="radius">Radius (m)</label>
      <input
        id="radius"
        type="range"
        min="100"
        max="10000"
        step="100"
        value={radius}
        onChange={(event) => setRadius(Number(event.target.value))}
      />
      <span>{radius} m</span>
      <button type="button" onClick={runQuery} disabled={!selectedPoint}>
        Find Nearby
      </button>
    </div>
  );
}
