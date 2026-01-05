import React, { useState } from 'react';
export default function WeatherSearch({ onSearch, loading = false }) {
  const [q, setQ] = useState('');
  const isInvalid = !q.trim();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!isInvalid && !loading) onSearch(q.trim());
      }}
      aria-busy={loading}
    >
      <input
        aria-label="City search"
        placeholder="Enter city (e.g., London)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        disabled={loading}
      />
      <button type="submit" disabled={isInvalid || loading}>
        {loading ? 'Searching…' : 'Search'}
      </button>
    </form>
  );
}
