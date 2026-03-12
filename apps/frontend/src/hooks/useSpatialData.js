import { useEffect, useState } from 'react';
import { fetchFeatures } from '../api/spatialApi';

export function useSpatialData(bbox, layer) {
  const [data, setData] = useState({ type: 'FeatureCollection', features: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError('');
      try {
        const result = await fetchFeatures({ bbox, layer });
        if (active) {
          setData(result);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [bbox, layer]);

  return { data, loading, error, setData };
}
