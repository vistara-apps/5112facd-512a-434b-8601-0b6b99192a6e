'use client';

import { useState } from 'react';

export function Header() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="px-4 py-6 border-b border-gray-700">
      <div className="space-y-4">
        <h1 className="text-display text-text-primary">
          FOOTBALL INSIGHTS
        </h1>
        
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Football Insights"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-surface border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto">
          <FilterChip label="Ajax Match" active />
          <FilterChip label="Real Reality" />
          <FilterChip label="5 Mins" />
          <FilterChip label="Gamble" />
          <FilterChip label="2s" />
          <FilterChip label="Back" />
        </div>
      </div>
    </header>
  );
}

function FilterChip({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <button
      className={`px-3 py-1 rounded-full text-caption whitespace-nowrap transition-colors duration-200 ${
        active
          ? 'bg-primary text-white'
          : 'bg-surface text-text-secondary border border-gray-600 hover:bg-gray-700'
      }`}
    >
      {label}
    </button>
  );
}
