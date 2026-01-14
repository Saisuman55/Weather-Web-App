import React, { useState } from 'react';
export default function WeatherSearch({ onSearch, loading }) {
  const [q, setQ] = useState('');
  const isInputEmpty = !q.trim();

  return (
    <form onSubmit={(e)=>{ e.preventDefault(); if(!isInputEmpty && !loading) onSearch(q.trim()); }}>
      <input
        aria-label="City name"
        placeholder="Enter city (e.g., London)"
        value={q}
        onChange={e=>setQ(e.target.value)}
      />
      <button type="submit" disabled={loading || isInputEmpty}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
