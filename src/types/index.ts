export type PhaseType = 'groups' | 'round16' | 'eighthfinals' | 'quarterfinals' | 'semifinals' | 'final';

export interface Team {
  id: string;
  name: string;
  flag?: string;
}

export interface Match {
  id: string;
  team1: Team;
  team2: Team;
  team1Id?: string;
  team2Id?: string;
  date: string;
  score1?: number;
  score2?: number;
}

export interface KnockoutMatch {
  id: string;
  team1Id?: string;
  team2Id?: string;
  date?: string;
}

export interface Prediction {
  id: string;
  userId: string;
  phase: PhaseType;
  matches: MatchPrediction[];
  champion?: Team;
  timestamp: string;
}

export interface MatchPrediction {
  matchId: string;
  score1?: number;
  score2?: number;
}

export interface Phase {
  id: PhaseType;
  name: string;
  shortName: string;
  startDate: string;
  endDate: string;
  requiredCorrectScores: number;
}

export interface User {
  id: string;
  name: string;
  createdAt: string;
}

export interface RegistrationData {
  name: string;
  email: string;
  cedula: string;
  registeredAt: string;
}

export type AppView = 'main' | 'config' | 'phase-select' | 'registration' | 'phase' | 'confirmation' | 'export';
