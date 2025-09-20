'use client';

import { useState } from 'react';

export function Navigation() {
  const [activeTab, setActiveTab] = useState('expert');

  const tabs = [
    { id: 'expert', label: 'Expert', icon: '🏠' },
    { id: 'export', label: 'Export', icon: '📊' },
    { id: 'market', label: 'Market', icon: '📈' },
    { id: 'profile', label: 'Expert', icon: '👤' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-700 px-4 py-2">
      <div className="flex justify-around">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-colors duration-200 ${
              activeTab === tab.id
                ? 'text-success'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            <span className="text-caption">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
