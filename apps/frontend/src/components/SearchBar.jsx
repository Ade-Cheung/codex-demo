import { useState } from 'react';
import { searchLocations } from '../api/spatialApi';

export function SearchBar({ onResults }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (event) => {
    event.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const data = await searchLocations(query.trim());
      onResults(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="panel" onSubmit={handleSearch}>
      <h3>Search Location</h3>
      <input
        type="text"
        placeholder="Search by name/category"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
