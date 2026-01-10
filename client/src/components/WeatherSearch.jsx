import React, { useState } from 'react';
export default function WeatherSearch({ onSearch, loading }) {
  const [q, setQ] = useState('');
  return (
    <form onSubmit={(e) => { e.preventDefault(); if(q.trim() && !loading) onSearch(q.trim()); }}>
      <input
        aria-label="City search"
        disabled={loading}
        placeholder="Enter city (e.g., London)"
        value={q}
        onChange={e => setQ(e.target.value)}
      />
      <button type="submit" disabled={loading || !q.trim()}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
