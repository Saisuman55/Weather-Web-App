import React, { useState } from 'react';
export default function WeatherSearch({ onSearch, loading }) {
  const [q, setQ] = useState('');
  return (
    <form onSubmit={(e)=>{ e.preventDefault(); if(q.trim()) onSearch(q.trim()); }}>
      <input
        placeholder="Enter city (e.g., London)"
        value={q}
        onChange={e=>setQ(e.target.value)}
        disabled={loading}
        aria-label="City name"
      />
      <button type="submit" disabled={loading} aria-label="Search for city">
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
