import { useMemo, useState } from 'react';
import { LayerPanel } from './components/LayerPanel';
import { MapView } from './components/MapView';
import { SearchBar } from './components/SearchBar';
import { SpatialQueryPanel } from './components/SpatialQueryPanel';
import { useSpatialData } from './hooks/useSpatialData';
import './styles/app.css';

export default function App() {
  const defaultBBox = useMemo(() => [-74.3, 40.5, -73.6, 40.95], []);
  const [layer, setLayer] = useState('all');
  const [selectedPoint, setSelectedPoint] = useState(null);

  const { data, loading, error, setData } = useSpatialData(defaultBBox, layer);

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2>Web GIS Platform</h2>
        <LayerPanel activeLayer={layer} onLayerChange={setLayer} />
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
