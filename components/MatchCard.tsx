'use client';

import { Match } from '../lib/types';
import { ProbabilityBar } from './ProbabilityBar';
import { formatDateTime, generateTeamLogo } from '../lib/utils';

interface MatchCardProps {
  match: Match;
  onClick: () => void;
}

export function MatchCard({ match, onClick }: MatchCardProps) {
  const {
    homeTeam,
    awayTeam,
    matchDateTime,
    predictedHomeWinProb,
    predictedDrawProb,
    predictedAwayWinProb,
    valueBetIndicator,
    league,
  } = match;

  return (
    <div 
      className="match-card cursor-pointer hover:bg-gray-800 transition-colors duration-200 animate-slide-up"
      onClick={onClick}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="text-caption text-text-secondary">
          {league} • {formatDateTime(matchDateTime)}
        </div>
        {valueBetIndicator && (
          <span className="px-2 py-1 bg-success text-white text-caption rounded-full">
            Value Bet
          </span>
        )}
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={generateTeamLogo(homeTeam)}
              alt={`${homeTeam} logo`}
              className="w-8 h-8 rounded-full"
            />
            <span className="text-body text-text-primary font-medium">
              {homeTeam}
            </span>
          </div>
          <div className="text-body text-text-primary font-bold">
            {Math.round(predictedHomeWinProb * 100)}%
          </div>
        </div>
        
        <ProbabilityBar
          homeProb={predictedHomeWinProb}
          drawProb={predictedDrawProb}
          awayProb={predictedAwayWinProb}
        />
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={generateTeamLogo(awayTeam)}
              alt={`${awayTeam} logo`}
              className="w-8 h-8 rounded-full"
            />
            <span className="text-body text-text-primary font-medium">
              {awayTeam}
            </span>
          </div>
          <div className="text-body text-text-primary font-bold">
            {Math.round(predictedAwayWinProb * 100)}%
          </div>
        </div>
      </div>
    </div>
  );
}
