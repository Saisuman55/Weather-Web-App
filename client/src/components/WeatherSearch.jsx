import React, { useState } from 'react';
export default function WeatherSearch({ onSearch, loading }) {
  const [q, setQ] = useState('');
  return (
    <form onSubmit={(e)=>{ e.preventDefault(); if(q.trim()) onSearch(q.trim()); }}>
      <input
        placeholder="Enter city (e.g., London)"
        aria-label="Enter city name"
        value={q}
        onChange={e=>setQ(e.target.value)}
        disabled={loading}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
