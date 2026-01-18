import React, { useState } from 'react';
export default function WeatherSearch({ onSearch, loading }) {
  const [q, setQ] = useState('');
  const isSearchDisabled = loading || !q.trim();

  return (
    <form onSubmit={(e)=>{ e.preventDefault(); if(!isSearchDisabled) onSearch(q.trim()); }}>
      <input
        aria-label="City name"
        disabled={loading}
        placeholder="Enter city (e.g., London)"
        value={q}
        onChange={e=>setQ(e.target.value)}
      />
      <button type="submit" disabled={isSearchDisabled}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
