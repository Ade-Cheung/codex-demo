export function LayerPanel({ layers, activeLayer, onLayerChange }) {
  return (
    <div className="panel">
      <h3>Layer Control</h3>
      <select value={activeLayer} onChange={(event) => onLayerChange(event.target.value)}>
        {layers.map((layer) => (
          <option key={layer.value} value={layer.value}>
            {layer.label}
          </option>
        ))}
      </select>
    </div>
  );
}
