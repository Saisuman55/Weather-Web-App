import React, { useState } from 'react';
export default function WeatherSearch({ onSearch, isLoading }) {
  const [q, setQ] = useState('');
  return (
    <form onSubmit={(e)=>{ e.preventDefault(); if(q.trim()) onSearch(q.trim()); }}>
      <input
        aria-label="City name"
        placeholder="Enter city (e.g., London)"
        value={q}
        onChange={e=>setQ(e.target.value)}
        disabled={isLoading}
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
