const LAYERS = [
  { value: 'all', label: 'All' },
  { value: 'landmark', label: 'Landmarks' },
  { value: 'park', label: 'Parks' },
  { value: 'infrastructure', label: 'Infrastructure' }
];

export function LayerPanel({ activeLayer, onLayerChange }) {
  return (
    <div className="panel">
      <h3>Layer Control</h3>
      <select value={activeLayer} onChange={(event) => onLayerChange(event.target.value)}>
        {LAYERS.map((layer) => (
          <option key={layer.value} value={layer.value}>
            {layer.label}
          </option>
        ))}
      </select>
    </div>
  );
}
