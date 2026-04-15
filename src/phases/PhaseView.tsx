import { useState, useCallback, useRef } from 'react';
import type { PhaseType, Match, Team, MatchPrediction } from '../types';
import { MatchCard } from '../components/MatchCard';
import { ChampionPicker } from '../components/ChampionPicker';
import './PhaseView.css';

interface PhaseViewProps {
  phaseId: PhaseType;
  phaseName: string;
  matches: Match[];
  teams: Team[];
  requiredCorrect: number;
  existingPrediction?: {
    matches: MatchPrediction[];
    champion?: Team;
  };
  onSave: (matches: MatchPrediction[], champion?: Team) => void;
  onBack: () => void;
}

export const PhaseView = ({
  phaseId,
  matches,
  teams,
  requiredCorrect,
  existingPrediction,
  onSave,
  onBack,
}: PhaseViewProps) => {
  const tapCountRef = useRef(0);
  const [scores, setScores] = useState<Record<string, { score1: number; score2: number }>>(() => {
    const initial: Record<string, { score1: number; score2: number }> = {};
    matches.forEach(m => {
      const existing = existingPrediction?.matches.find(ep => ep.matchId === m.id);
      initial[m.id] = {
        score1: existing?.score1 ?? 0,
        score2: existing?.score2 ?? 0,
      };
    });
    return initial;
  });

  const [champion, setChampion] = useState<Team | undefined>(existingPrediction?.champion);

  const handleScoreChange = useCallback((matchId: string, score1: number, score2: number) => {
    setScores(prev => ({
      ...prev,
      [matchId]: { score1, score2 },
    }));
  }, []);

  const handleSubmit = () => {
    const matchPredictions: MatchPrediction[] = matches.map(m => ({
      matchId: m.id,
      score1: scores[m.id]?.score1,
      score2: scores[m.id]?.score2,
    }));
    onSave(matchPredictions, champion);
  };

  const allScoresFilled = matches.every(m => 
    scores[m.id]?.score1 !== undefined && scores[m.id]?.score2 !== undefined
  );

  const canSubmit = phaseId === 'final' ? !!champion : allScoresFilled;

  const handleScreenTap = useCallback(() => {
    tapCountRef.current += 1;
    if (tapCountRef.current >= 10) {
      tapCountRef.current = 0;
      onBack();
    }
  }, [onBack]);

  return (
    <div className="phase-view" onClick={handleScreenTap}>
      <header className="phase-header">
        <div className="phase-info">
          {phaseId !== 'final' && (
            <span className="requirement">
              {requiredCorrect === 1 
                ? '1 acierto necesario' 
                : `${requiredCorrect} aciertos necesarios`}
            </span>
          )}
        </div>
      </header>

      <div className="phase-content">
        {phaseId === 'final' && matches.length > 0 && (
          <div className="final-teams-section">
            <h2 className="pulse-title">SELECCIÓN DEL CAMPEÓN</h2>
            <div className="final-teams">
              <button 
                className={`final-team-card ${champion?.id === matches[0].team1.id ? 'selected' : ''}`}
                onClick={() => setChampion(matches[0].team1)}
              >
                <span className="final-flag">{matches[0].team1.flag}</span>
                <span className="final-name">{matches[0].team1.name}</span>
              </button>
              <div className="final-vs">VS</div>
              <button 
                className={`final-team-card ${champion?.id === matches[0].team2.id ? 'selected' : ''}`}
                onClick={() => setChampion(matches[0].team2)}
              >
                <span className="final-flag">{matches[0].team2.flag}</span>
                <span className="final-name">{matches[0].team2.name}</span>
              </button>
            </div>
          </div>
        )}

        {phaseId !== 'final' && (
          <div className="matches-section">
            <h2 className="pulse-title">PREDICE LOS RESULTADOS</h2>
            <div className={`matches-list phase-${phaseId}`}>
              {matches.map((match, index) => (
                <MatchCard
                  key={match.id}
                  match={match}
                  matchNumber={index + 1}
                  score1={scores[match.id]?.score1}
                  score2={scores[match.id]?.score2}
                  onScoreChange={handleScoreChange}
                />
              ))}
            </div>
          </div>
        )}

        {phaseId !== 'final' && (
          <ChampionPicker
            teams={teams}
            selectedChampion={champion}
            onSelect={setChampion}
          />
        )}
      </div>

      <footer className="phase-footer">
        <button 
          className="save-button" 
          onClick={handleSubmit}
          disabled={!canSubmit}
        >
          {existingPrediction ? 'ACTUALIZAR' : 'GUARDAR'}
        </button>
      </footer>
    </div>
  );
};
