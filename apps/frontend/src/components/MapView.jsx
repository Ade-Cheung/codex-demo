import { useMemo } from 'react';
import {
  GeoJSON,
  LayersControl,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMapEvents
} from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';

const { BaseLayer, Overlay } = LayersControl;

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
          <GeoJSON data={data} />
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

      {selectedPoint ? (
        <Marker position={[selectedPoint.lat, selectedPoint.lng]}>
          <Popup>Spatial query point</Popup>
        </Marker>
      ) : null}

      <MapClickHandler onMapClick={onMapClick} />
    </MapContainer>
  );
}
