import type { Match } from '../types';
import './MatchCard.css';

interface MatchCardProps {
  match: Match;
  matchNumber?: number;
  score1?: number;
  score2?: number;
  onScoreChange: (matchId: string, score1: number, score2: number) => void;
  disabled?: boolean;
}

export const MatchCard = ({ match, matchNumber, score1, score2, onScoreChange, disabled }: MatchCardProps) => {
  const isTBD = match.team1.id === 'tbd' || match.team2.id === 'tbd';

  const handleScore1Change = (value: string) => {
    const num = value === '' ? 0 : Math.max(0, parseInt(value) || 0);
    onScoreChange(match.id, num, score2 ?? 0);
  };

  const handleScore2Change = (value: string) => {
    const num = value === '' ? 0 : Math.max(0, parseInt(value) || 0);
    onScoreChange(match.id, score1 ?? 0, num);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    try {
      return new Date(dateStr).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className={`match-card ${isTBD ? 'incomplete' : ''}`}>
      {matchNumber && <div className="match-number">#{matchNumber}</div>}
      <div className="match-date">{formatDate(match.date)}</div>
      
      <div className="match-teams">
        <div className="team">
          <span className="team-flag">{match.team1.flag || '🏳️'}</span>
          <span className={`team-name ${match.team1.id === 'tbd' ? 'tbd' : ''}`}>
            {match.team1.name}
          </span>
        </div>
        
        <div className="score-inputs">
          <input
            type="number"
            min="0"
            max="99"
            value={score1 ?? ''}
            onChange={(e) => handleScore1Change(e.target.value)}
            placeholder="-"
            disabled={disabled || isTBD}
            className="score-input"
          />
          <span className="score-separator">:</span>
          <input
            type="number"
            min="0"
            max="99"
            value={score2 ?? ''}
            onChange={(e) => handleScore2Change(e.target.value)}
            placeholder="-"
            disabled={disabled || isTBD}
            className="score-input"
          />
        </div>
        
        <div className="team">
          <span className="team-flag">{match.team2.flag || '🏳️'}</span>
          <span className={`team-name ${match.team2.id === 'tbd' ? 'tbd' : ''}`}>
            {match.team2.name}
          </span>
        </div>
      </div>
      
      {isTBD && (
        <div className="tbd-warning">Partido pendiente de configurar</div>
      )}
    </div>
  );
};
