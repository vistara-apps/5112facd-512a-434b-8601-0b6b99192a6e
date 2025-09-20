export interface Match {
  matchId: string;
  homeTeam: string;
  awayTeam: string;
  matchDateTime: string;
  predictedHomeWinProb: number;
  predictedDrawProb: number;
  predictedAwayWinProb: number;
  valueBetIndicator: boolean;
  league?: string;
  homeTeamLogo?: string;
  awayTeamLogo?: string;
}

export interface Team {
  teamId: string;
  teamName: string;
  recentForm: string;
  homeRecord: string;
  awayRecord: string;
  logo?: string;
}

export interface User {
  userId: string;
  farcasterId?: string;
  purchasedCredits: number;
  predictionHistory: string[];
}

export interface PredictionInsight {
  matchId: string;
  keyStats: KeyStat[];
  confidence: number;
  reasoning: string;
}

export interface KeyStat {
  label: string;
  homeValue: string | number;
  awayValue: string | number;
  impact: 'positive' | 'negative' | 'neutral';
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}
