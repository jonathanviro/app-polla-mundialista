import { useState, useEffect, useCallback } from 'react';
import type { PhaseType, Match, Team, KnockoutMatch, MatchPrediction } from '../types';
import { 
  phases, 
  groupPhaseMatches, 
  round16MockMatches,
  eighthfinalsMockMatches,
  quarterfinalsMockMatches,
  semifinalsMockMatches,
  finalMockMatches,
  isDemoMode, 
  isPhaseActive, 
  getNextPhase,
} from '../data/phases';
import { allTeams, getTeamById } from '../data/teams';

const PHASE_MATCHES_KEY = 'polla_phase_matches';

interface PhaseMatchesData {
  [phaseId: string]: KnockoutMatch[];
}

const matchesToKnockoutMatches = (matches: Match[]): KnockoutMatch[] => {
  return matches.map(m => ({
    id: m.id,
    team1Id: m.team1.id,
    team2Id: m.team2.id,
    date: m.date,
  }));
};

const getInitialPhaseMatches = (): PhaseMatchesData => {
  return {
    round16: matchesToKnockoutMatches(round16MockMatches),
    eighthfinals: matchesToKnockoutMatches(eighthfinalsMockMatches),
    quarterfinals: matchesToKnockoutMatches(quarterfinalsMockMatches),
    semifinals: matchesToKnockoutMatches(semifinalsMockMatches),
  };
};

export const usePhaseManager = () => {
  const [currentPhase, setCurrentPhase] = useState<PhaseType | null>(null);
  const [phaseMatches, setPhaseMatches] = useState<PhaseMatchesData>({});
  const [selectedPhase, setSelectedPhase] = useState<PhaseType | null>(null);
  const [isAdminMode, setIsAdminMode] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(PHASE_MATCHES_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const defaults = getInitialPhaseMatches();
        if (!parsed.round16) {
          parsed.round16 = defaults.round16;
        }
        if (!parsed.eighthfinals) {
          parsed.eighthfinals = defaults.eighthfinals;
        }
        if (!parsed.quarterfinals) {
          parsed.quarterfinals = defaults.quarterfinals;
        }
        if (!parsed.semifinals) {
          parsed.semifinals = defaults.semifinals;
        }
        setPhaseMatches(parsed);
      } catch {
        setPhaseMatches(getInitialPhaseMatches());
      }
    } else {
      setPhaseMatches(getInitialPhaseMatches());
    }

    if (isDemoMode()) {
      const params = new URLSearchParams(window.location.search);
      const phase = params.get('phase') as PhaseType;
      if (phase && phases.find(p => p.id === phase)) {
        setSelectedPhase(phase);
        setCurrentPhase(phase);
        return;
      }
    }

    const active = phases.find(p => isPhaseActive(p.id));
    setCurrentPhase(active?.id || null);
    if (active) {
      setSelectedPhase(active.id);
    }
  }, []);

  const getMatchesForPhase = useCallback((phaseId: PhaseType): Match[] => {
    if (phaseId === 'groups') {
      return groupPhaseMatches;
    }
    
    if (phaseId === 'final') {
      return finalMockMatches;
    }

    const knockoutMatches = phaseMatches[phaseId] || getInitialPhaseMatches()[phaseId as keyof PhaseMatchesData] || [];
    
    return knockoutMatches.map(km => ({
      id: km.id,
      team1: km.team1Id ? (getTeamById(km.team1Id) || { id: km.team1Id, name: km.team1Id }) : { id: 'tbd', name: 'TBD' },
      team2: km.team2Id ? (getTeamById(km.team2Id) || { id: km.team2Id, name: km.team2Id }) : { id: 'tbd', name: 'TBD' },
      team1Id: km.team1Id,
      team2Id: km.team2Id,
      date: km.date || '',
    })) as Match[];
  }, [phaseMatches]);

  const getTeamsForPhase = useCallback((phaseId: PhaseType): Team[] => {
    if (phaseId === 'groups') {
      return allTeams;
    }
    
    const matches = getMatchesForPhase(phaseId);
    const teamIds = matches
      .filter(m => m.team1.id !== 'tbd' && m.team2.id !== 'tbd')
      .flatMap(m => [m.team1.id, m.team2.id]);
    
    const uniqueIds = [...new Set(teamIds)];
    return uniqueIds.map(id => getTeamById(id)).filter((t): t is Team => t !== undefined);
  }, [getMatchesForPhase]);

  const getKnockoutMatches = useCallback((phaseId: PhaseType): KnockoutMatch[] => {
    if (!phaseMatches[phaseId]) {
      const defaults = getInitialPhaseMatches();
      return defaults[phaseId as keyof PhaseMatchesData] || [];
    }
    return phaseMatches[phaseId];
  }, [phaseMatches]);

  const updateKnockoutMatches = useCallback((phaseId: PhaseType, matches: KnockoutMatch[]) => {
    const updated = { ...phaseMatches, [phaseId]: matches };
    setPhaseMatches(updated);
    localStorage.setItem(PHASE_MATCHES_KEY, JSON.stringify(updated));
  }, [phaseMatches]);

  const calculateAdvancingTeams = useCallback((phaseId: PhaseType, predictions: MatchPrediction[]): string[] => {
    const matches = getMatchesForPhase(phaseId);
    const winners: string[] = [];

    matches.forEach((match) => {
      const pred = predictions.find(p => p.matchId === match.id);
      const score1 = pred?.score1 ?? 0;
      const score2 = pred?.score2 ?? 0;

      if (score1 > score2) {
        winners.push(match.team1.id);
      } else if (score2 > score1) {
        winners.push(match.team2.id);
      } else {
        winners.push(match.team1.id);
      }
    });

    return winners;
  }, [getMatchesForPhase]);

  const generateNextPhaseFromPredictions = useCallback((
    currentPhaseId: PhaseType,
    predictions: MatchPrediction[]
  ) => {
    const nextPhase = getNextPhase(currentPhaseId);
    if (!nextPhase || nextPhase === 'final') return;

    const winners = calculateAdvancingTeams(currentPhaseId, predictions);
    
    if (winners.length === 0) return;

    const nextPhaseMatches = getMatchesForPhase(nextPhase);
    const nextMatches: KnockoutMatch[] = nextPhaseMatches.map((match, index) => {
      const team1Index = index * 2;
      const team2Index = index * 2 + 1;
      
      return {
        id: match.id,
        team1Id: winners[team1Index] || undefined,
        team2Id: winners[team2Index] || undefined,
        date: match.date || '',
      };
    });

    const updated = { ...phaseMatches, [nextPhase]: nextMatches };
    setPhaseMatches(updated);
    localStorage.setItem(PHASE_MATCHES_KEY, JSON.stringify(updated));
  }, [calculateAdvancingTeams, getMatchesForPhase, phaseMatches]);

  const selectPhase = useCallback((phaseId: PhaseType) => {
    setSelectedPhase(phaseId);
  }, []);

  const toggleAdminMode = useCallback(() => {
    setIsAdminMode(prev => !prev);
  }, []);

  const isPhaseConfigurable = useCallback((phaseId: PhaseType): boolean => {
    return phaseId === 'round16';
  }, []);

  return {
    currentPhase,
    selectedPhase,
    phaseMatches,
    isAdminMode,
    getMatchesForPhase,
    getTeamsForPhase,
    getKnockoutMatches,
    updateKnockoutMatches,
    calculateAdvancingTeams,
    generateNextPhaseFromPredictions,
    selectPhase,
    toggleAdminMode,
    isPhaseConfigurable,
  };
};
