'use client';

import { useState } from 'react';
import { MatchCard } from './MatchCard';
import { MatchDetails } from './MatchDetails';
import { mockMatches } from '../lib/mockData';
import { Match } from '../lib/types';

export function MatchList() {
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  if (selectedMatch) {
    return (
      <MatchDetails 
        match={selectedMatch} 
        onBack={() => setSelectedMatch(null)} 
      />
    );
  }

  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-heading text-text-primary mb-4">Win Probability</h2>
        <div className="space-y-4">
          {mockMatches.map((match) => (
            <MatchCard
              key={match.matchId}
              match={match}
              onClick={() => setSelectedMatch(match)}
            />
          ))}
        </div>
      </section>
      
      <section>
        <h2 className="text-heading text-text-primary mb-4">Key Stats</h2>
        <div className="stat-highlight">
          <div className="flex justify-between items-center mb-2">
            <span className="text-body text-text-primary">Live Updates</span>
            <span className="text-caption text-text-secondary">1st Half</span>
          </div>
          <div className="text-caption text-text-secondary">
            Real-time match statistics and insights
          </div>
        </div>
      </section>
      
      <section>
        <h2 className="text-heading text-text-primary mb-4">Tips</h2>
        <div className="stat-highlight">
          <div className="flex justify-between items-center">
            <span className="text-body text-text-primary">Expert Analysis</span>
            <span className="px-2 py-1 bg-success text-white text-caption rounded-full">
              Pro Tip
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
