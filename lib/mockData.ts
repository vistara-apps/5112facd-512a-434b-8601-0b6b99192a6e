import { Match, KeyStat } from './types';

export const mockMatches: Match[] = [
  {
    matchId: '1',
    homeTeam: 'Manchester City',
    awayTeam: 'Liverpool',
    matchDateTime: '2024-01-20T15:00:00Z',
    predictedHomeWinProb: 0.45,
    predictedDrawProb: 0.25,
    predictedAwayWinProb: 0.30,
    valueBetIndicator: true,
    league: 'Premier League',
  },
  {
    matchId: '2',
    homeTeam: 'Arsenal',
    awayTeam: 'Chelsea',
    matchDateTime: '2024-01-21T17:30:00Z',
    predictedHomeWinProb: 0.55,
    predictedDrawProb: 0.20,
    predictedAwayWinProb: 0.25,
    valueBetIndicator: false,
    league: 'Premier League',
  },
  {
    matchId: '3',
    homeTeam: 'Barcelona',
    awayTeam: 'Real Madrid',
    matchDateTime: '2024-01-22T20:00:00Z',
    predictedHomeWinProb: 0.40,
    predictedDrawProb: 0.30,
    predictedAwayWinProb: 0.30,
    valueBetIndicator: true,
    league: 'La Liga',
  },
];

export const mockKeyStats: Record<string, KeyStat[]> = {
  '1': [
    { label: 'Recent Form', homeValue: 'W-W-D-W-W', awayValue: 'W-L-W-W-D', impact: 'positive' },
    { label: 'Head to Head', homeValue: '3W-2D-5L', awayValue: '5W-2D-3L', impact: 'negative' },
    { label: 'Goals Scored (Avg)', homeValue: 2.3, awayValue: 2.1, impact: 'positive' },
    { label: 'Goals Conceded (Avg)', homeValue: 0.8, awayValue: 1.2, impact: 'positive' },
  ],
  '2': [
    { label: 'Recent Form', homeValue: 'W-W-W-D-W', awayValue: 'L-W-D-L-W', impact: 'positive' },
    { label: 'Home Record', homeValue: '8W-2D-0L', awayValue: '4W-3D-3L', impact: 'positive' },
    { label: 'Player Injuries', homeValue: '2 key players', awayValue: '4 key players', impact: 'positive' },
  ],
  '3': [
    { label: 'Recent Form', homeValue: 'W-D-W-L-W', awayValue: 'W-W-D-W-W', impact: 'negative' },
    { label: 'El Clasico Record', homeValue: '45W-25D-30L', awayValue: '30W-25D-45L', impact: 'positive' },
    { label: 'Current League Position', homeValue: '2nd', awayValue: '1st', impact: 'negative' },
  ],
};
