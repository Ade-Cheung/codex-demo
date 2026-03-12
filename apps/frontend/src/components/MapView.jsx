import { useEffect, useMemo } from 'react';
import L from 'leaflet';
import {
  GeoJSON,
  LayersControl,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
  useMapEvents
} from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';

const { BaseLayer, Overlay } = LayersControl;

function getCategoryColor(category) {
  if (category === 'park') return '#22c55e';
  if (category === 'landmark') return '#0ea5e9';
  if (category === 'infrastructure') return '#f59e0b';
  return '#a855f7';
}

function featureStyle(feature) {
  return {
    color: getCategoryColor(feature?.properties?.category),
    weight: 2,
    fillOpacity: 0.25
  };
}

function pointToLayer(feature, latlng) {
  return L.circleMarker(latlng, {
    radius: 6,
    color: '#0f172a',
    weight: 1,
    fillColor: getCategoryColor(feature?.properties?.category),
    fillOpacity: 0.85
  });
}

function onEachFeature(feature, layer) {
  const properties = feature?.properties || {};
  const name = properties.name || 'Unknown feature';
  const category = properties.category || 'unknown';

  layer.bindPopup(`<strong>${name}</strong><br/>Category: ${category}`);
}

function FitToGeoJsonBounds({ data }) {
  const map = useMap();

  useEffect(() => {
    if (!data?.features?.length) return;

    const bounds = L.geoJSON(data).getBounds();
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [24, 24], maxZoom: 14 });
    }
  }, [data, map]);

  return null;
}

function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click(event) {
      onMapClick(event.latlng);
    }
  });
  return null;
}

export function MapView({ data, selectedPoint, onMapClick }) {
  const markers = useMemo(
    () =>
      data.features.filter(
        (feature) => feature.geometry?.type === 'Point' && Array.isArray(feature.geometry.coordinates)
      ),
    [data]
  );

  return (
    <MapContainer center={[40.758, -73.9855]} zoom={12} className="map">
      <LayersControl position="topright">
        <BaseLayer checked name="OpenStreetMap">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </BaseLayer>

        <Overlay checked name="GeoJSON Layer">
          <GeoJSON data={data} style={featureStyle} pointToLayer={pointToLayer} onEachFeature={onEachFeature} />
        </Overlay>

        <Overlay checked name="Clustered Markers">
          <MarkerClusterGroup>
            {markers.map((feature) => {
              const [lng, lat] = feature.geometry.coordinates;
              return (
                <Marker key={feature.properties.id} position={[lat, lng]}>
                  <Popup>
                    <strong>{feature.properties.name}</strong>
                    <br />
                    {feature.properties.category}
                  </Popup>
                </Marker>
              );
            })}
          </MarkerClusterGroup>
        </Overlay>
      </LayersControl>

      <FitToGeoJsonBounds data={data} />

      {selectedPoint ? (
        <Marker position={[selectedPoint.lat, selectedPoint.lng]}>
          <Popup>Spatial query point</Popup>
        </Marker>
      ) : null}

      <MapClickHandler onMapClick={onMapClick} />
    </MapContainer>
  );
}
