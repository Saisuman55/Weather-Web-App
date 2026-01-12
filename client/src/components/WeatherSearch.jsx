import React, { useState } from 'react';
export default function WeatherSearch({ onSearch, loading }) {
  const [q, setQ] = useState('');
  return (
    <form onSubmit={(e)=>{ e.preventDefault(); if(q.trim()) onSearch(q.trim()); }}>
      <input
        type="text"
        placeholder="Enter city (e.g., London)"
        aria-label="Search city"
        value={q}
        onChange={e=>setQ(e.target.value)}
        disabled={loading}
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
