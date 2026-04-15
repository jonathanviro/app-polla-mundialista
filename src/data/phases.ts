import type { Phase, PhaseType, Match } from '../types';
import { getTeamById } from './teams';

export const phases: Phase[] = [
  {
    id: 'groups',
    name: 'Fase de Grupos',
    shortName: 'Grupos',
    startDate: '2025-05-11',
    endDate: '2025-06-04',
    requiredCorrectScores: 3,
  },
  {
    id: 'round16',
    name: 'Dieciseisavos de Final',
    shortName: '16vos',
    startDate: '2025-06-28',
    endDate: '2025-07-03',
    requiredCorrectScores: 3,
  },
  {
    id: 'eighthfinals',
    name: 'Octavos de Final',
    shortName: '8vos',
    startDate: '2025-07-04',
    endDate: '2025-07-07',
    requiredCorrectScores: 2,
  },
  {
    id: 'quarterfinals',
    name: 'Cuartos de Final',
    shortName: '4tos',
    startDate: '2025-07-09',
    endDate: '2025-07-11',
    requiredCorrectScores: 2,
  },
  {
    id: 'semifinals',
    name: 'Semifinales',
    shortName: 'Semis',
    startDate: '2025-07-14',
    endDate: '2025-07-15',
    requiredCorrectScores: 2,
  },
  {
    id: 'final',
    name: 'Final',
    shortName: 'Final',
    startDate: '2025-07-19',
    endDate: '2025-07-19',
    requiredCorrectScores: 0,
  },
];

export const groupPhaseMatches: Match[] = [
  {
    id: 'gp1',
    team1: getTeamById('civ')!,
    team2: getTeamById('ecu')!,
    date: '2025-06-14',
  },
  {
    id: 'gp2',
    team1: getTeamById('ecu')!,
    team2: getTeamById('cuw')!,
    date: '2025-06-20',
  },
  {
    id: 'gp3',
    team1: getTeamById('ecu')!,
    team2: getTeamById('ger')!,
    date: '2025-06-25',
  },
];

export const groupPhaseTeamIds = ['cdm', 'ecu', 'cuw', 'ger'];

export const round16MockMatches: Match[] = [
  { id: 'r16-1', team1: getTeamById('bra')!, team2: getTeamById('fra')!, date: '2025-06-28' },
  { id: 'r16-2', team1: getTeamById('arg')!, team2: getTeamById('ger')!, date: '2025-06-28' },
  { id: 'r16-3', team1: getTeamById('esp')!, team2: getTeamById('nor')!, date: '2025-06-28' },
  { id: 'r16-4', team1: getTeamById('eng')!, team2: getTeamById('por')!, date: '2025-06-28' },
  { id: 'r16-5', team1: getTeamById('ned')!, team2: getTeamById('bel')!, date: '2025-06-29' },
  { id: 'r16-6', team1: getTeamById('uru')!, team2: getTeamById('col')!, date: '2025-06-29' },
  { id: 'r16-7', team1: getTeamById('mex')!, team2: getTeamById('usa')!, date: '2025-06-29' },
  { id: 'r16-8', team1: getTeamById('jpn')!, team2: getTeamById('kor')!, date: '2025-06-29' },
  { id: 'r16-9', team1: getTeamById('mar')!, team2: getTeamById('sen')!, date: '2025-06-30' },
  { id: 'r16-10', team1: getTeamById('qat')!, team2: getTeamById('aus')!, date: '2025-06-30' },
  { id: 'r16-11', team1: getTeamById('can')!, team2: getTeamById('ecu')!, date: '2025-06-30' },
  { id: 'r16-12', team1: getTeamById('sui')!, team2: getTeamById('aut')!, date: '2025-06-30' },
  { id: 'r16-13', team1: getTeamById('cro')!, team2: getTeamById('srb')!, date: '2025-07-01' },
  { id: 'r16-14', team1: getTeamById('pol')!, team2: getTeamById('bih')!, date: '2025-07-01' },
  { id: 'r16-15', team1: getTeamById('cod')!, team2: getTeamById('alg')!, date: '2025-07-01' },
  { id: 'r16-16', team1: getTeamById('tun')!, team2: getTeamById('irq')!, date: '2025-07-01' },
];

export const eighthfinalsMockMatches: Match[] = [
  { id: 'ef-1', team1: getTeamById('bra')!, team2: getTeamById('kor')!, date: '2025-07-04' },
  { id: 'ef-2', team1: getTeamById('arg')!, team2: getTeamById('ned')!, date: '2025-07-04' },
  { id: 'ef-3', team1: getTeamById('esp')!, team2: getTeamById('mex')!, date: '2025-07-05' },
  { id: 'ef-4', team1: getTeamById('eng')!, team2: getTeamById('col')!, date: '2025-07-05' },
  { id: 'ef-5', team1: getTeamById('fra')!, team2: getTeamById('jpn')!, date: '2025-07-06' },
  { id: 'ef-6', team1: getTeamById('ger')!, team2: getTeamById('uru')!, date: '2025-07-06' },
  { id: 'ef-7', team1: getTeamById('por')!, team2: getTeamById('bel')!, date: '2025-07-07' },
  { id: 'ef-8', team1: getTeamById('usa')!, team2: getTeamById('mar')!, date: '2025-07-07' },
];

export const quarterfinalsMockMatches: Match[] = [
  { id: 'qf-1', team1: getTeamById('bra')!, team2: getTeamById('ned')!, date: '2025-07-09' },
  { id: 'qf-2', team1: getTeamById('arg')!, team2: getTeamById('col')!, date: '2025-07-09' },
  { id: 'qf-3', team1: getTeamById('esp')!, team2: getTeamById('eng')!, date: '2025-07-10' },
  { id: 'qf-4', team1: getTeamById('fra')!, team2: getTeamById('ger')!, date: '2025-07-10' },
];

export const semifinalsMockMatches: Match[] = [
  { id: 'sf-1', team1: getTeamById('bra')!, team2: getTeamById('arg')!, date: '2025-07-14' },
  { id: 'sf-2', team1: getTeamById('esp')!, team2: getTeamById('fra')!, date: '2025-07-15' },
];

export const finalMockMatches: Match[] = [
  { id: 'f-1', team1: getTeamById('bra')!, team2: getTeamById('esp')!, date: '2025-07-19' },
];

export const getNextPhase = (phaseId: PhaseType): PhaseType | null => {
  switch (phaseId) {
    case 'round16': return 'eighthfinals';
    case 'eighthfinals': return 'quarterfinals';
    case 'quarterfinals': return 'semifinals';
    case 'semifinals': return 'final';
    default: return null;
  }
};

export const getPreviousPhase = (phaseId: PhaseType): PhaseType | null => {
  switch (phaseId) {
    case 'eighthfinals': return 'round16';
    case 'quarterfinals': return 'eighthfinals';
    case 'semifinals': return 'quarterfinals';
    case 'final': return 'semifinals';
    default: return null;
  }
};

export const getPhaseById = (id: PhaseType): Phase | undefined => 
  phases.find(p => p.id === id);

export const getActivePhase = (): Phase | null => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  for (const phase of phases) {
    const start = new Date(phase.startDate);
    const end = new Date(phase.endDate);
    end.setHours(23, 59, 59, 999);
    
    if (today >= start && today <= end) {
      return phase;
    }
  }
  return null;
};

export const isPhaseActive = (phaseId: PhaseType): boolean => {
  const phase = getPhaseById(phaseId);
  if (!phase) return false;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const start = new Date(phase.startDate);
  const end = new Date(phase.endDate);
  end.setHours(23, 59, 59, 999);
  
  return today >= start && today <= end;
};

export const isDemoMode = (): boolean => {
  const params = new URLSearchParams(window.location.search);
  return params.get('demo') === 'true';
};

export const getRequiredMatchesForPhase = (phaseId: PhaseType): number => {
  switch (phaseId) {
    case 'groups': return 3;
    case 'round16': return 16;
    case 'eighthfinals': return 8;
    case 'quarterfinals': return 4;
    case 'semifinals': return 2;
    case 'final': return 0;
    default: return 0;
  }
};
