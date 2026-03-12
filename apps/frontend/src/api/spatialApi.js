const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return response.json();
}

export function fetchFeatures({ bbox, layer }) {
  const params = new URLSearchParams();
  if (bbox?.length === 4) {
    params.set('bbox', bbox.join(','));
  }
  if (layer) {
    params.set('layer', layer);
  }

  return request(`/spatial/features?${params.toString()}`);
}

export function fetchNearby({ lat, lng, radius }) {
  const params = new URLSearchParams({
    lat: String(lat),
    lng: String(lng),
    radius: String(radius)
  });

  return request(`/spatial/nearby?${params.toString()}`);
}

export function searchLocations(q) {
  const params = new URLSearchParams({ q });
  return request(`/spatial/search?${params.toString()}`);
}


export function fetchLayers() {
  return request('/spatial/layers');
}
