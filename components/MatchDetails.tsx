'use client';

import { Match, KeyStat } from '../lib/types';
import { ProbabilityBar } from './ProbabilityBar';
import { StatHighlight } from './StatHighlight';
import { CTAButton } from './CTAButton';
import { formatDateTime, generateTeamLogo } from '../lib/utils';
import { mockKeyStats } from '../lib/mockData';

interface MatchDetailsProps {
  match: Match;
  onBack: () => void;
}

export function MatchDetails({ match, onBack }: MatchDetailsProps) {
  const {
    matchId,
    homeTeam,
    awayTeam,
    matchDateTime,
    predictedHomeWinProb,
    predictedDrawProb,
    predictedAwayWinProb,
    valueBetIndicator,
    league,
  } = match;

  const keyStats = mockKeyStats[matchId] || [];

  const handlePurchasePrediction = () => {
    // TODO: Implement micro-transaction logic
    alert('Purchase prediction functionality coming soon!');
  };

  const handleViewInsights = () => {
    // TODO: Implement insights view
    alert('Detailed insights coming soon!');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-surface rounded-lg transition-colors duration-200"
        >
          <svg className="w-6 h-6 text-text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h1 className="text-heading text-text-primary">Match Analysis</h1>
          <p className="text-caption text-text-secondary">
            {league} • {formatDateTime(matchDateTime)}
          </p>
        </div>
      </div>

      <div className="match-card space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-heading text-text-primary">Win Probability</h2>
          {valueBetIndicator && (
            <span className="px-3 py-1 bg-success text-white text-caption rounded-full">
              Value Bet Detected
            </span>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={generateTeamLogo(homeTeam)}
                alt={`${homeTeam} logo`}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <div className="text-body text-text-primary font-medium">
                  {homeTeam}
                </div>
                <div className="text-caption text-text-secondary">Home</div>
              </div>
            </div>
            <div className="text-xl font-bold text-text-primary">
              {Math.round(predictedHomeWinProb * 100)}%
            </div>
          </div>

          <ProbabilityBar
            homeProb={predictedHomeWinProb}
            drawProb={predictedDrawProb}
            awayProb={predictedAwayWinProb}
          />

          <div className="flex justify-between text-caption text-text-secondary">
            <span>Win: {Math.round(predictedHomeWinProb * 100)}%</span>
            <span>Draw: {Math.round(predictedDrawProb * 100)}%</span>
            <span>Loss: {Math.round(predictedAwayWinProb * 100)}%</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={generateTeamLogo(awayTeam)}
                alt={`${awayTeam} logo`}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <div className="text-body text-text-primary font-medium">
                  {awayTeam}
                </div>
                <div className="text-caption text-text-secondary">Away</div>
              </div>
            </div>
            <div className="text-xl font-bold text-text-primary">
              {Math.round(predictedAwayWinProb * 100)}%
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-heading text-text-primary">Key Performance Indicators</h2>
        <div className="grid gap-4">
          {keyStats.map((stat, index) => (
            <StatHighlight key={index} stat={stat} />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-heading text-text-primary">AI Insights</h2>
        <div className="stat-highlight">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-body text-text-primary">Confidence Level</span>
              <span className="text-body text-success font-bold">High (87%)</span>
            </div>
            <p className="text-caption text-text-secondary">
              Based on recent form, head-to-head records, and current team statistics, 
              this prediction has high confidence. {valueBetIndicator && 'Value bet opportunity identified based on current market odds.'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <CTAButton
          variant="primary"
          onClick={handlePurchasePrediction}
          className="flex-1"
        >
          Get Full Prediction ($0.50)
        </CTAButton>
        <CTAButton
          variant="secondary"
          onClick={handleViewInsights}
        >
          View Insights
        </CTAButton>
      </div>
    </div>
  );
}
