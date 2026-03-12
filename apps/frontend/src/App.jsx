import { useEffect, useMemo, useState } from 'react';
import { fetchLayers } from './api/spatialApi';
import { LayerPanel } from './components/LayerPanel';
import { MapView } from './components/MapView';
import { SearchBar } from './components/SearchBar';
import { SpatialQueryPanel } from './components/SpatialQueryPanel';
import { useSpatialData } from './hooks/useSpatialData';
import './styles/app.css';

function toLayerOption(layerName) {
  return {
    value: layerName,
    label: layerName === 'all' ? 'All' : layerName[0].toUpperCase() + layerName.slice(1)
  };
}

export default function App() {
  const defaultBBox = useMemo(() => [-74.3, 40.5, -73.6, 40.95], []);
  const [layers, setLayers] = useState([toLayerOption('all')]);
  const [layer, setLayer] = useState('all');
  const [selectedPoint, setSelectedPoint] = useState(null);

  const { data, loading, error, setData } = useSpatialData(defaultBBox, layer);

  useEffect(() => {
    let active = true;

    async function loadLayers() {
      try {
        const result = await fetchLayers();
        if (active) {
          setLayers(result.layers.map(toLayerOption));
        }
      } catch (_error) {
        // Keep default layer options when API is unavailable.
      }
    }

    loadLayers();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2>Web GIS Platform</h2>
        <LayerPanel layers={layers} activeLayer={layer} onLayerChange={setLayer} />
        <SearchBar onResults={setData} />
        <SpatialQueryPanel selectedPoint={selectedPoint} onResults={setData} />
        {loading ? <p>Loading layer data...</p> : null}
        {error ? <p className="error">{error}</p> : null}
      </aside>
      <main className="map-wrapper">
        <MapView
          data={data}
          selectedPoint={selectedPoint}
          onMapClick={(latlng) => setSelectedPoint({ lat: latlng.lat, lng: latlng.lng })}
        />
      </main>
    </div>
  );
}
