import type { Prediction, Match } from '../types';
import { getPhaseById } from '../data/phases';
import './Confirmation.css';

interface ConfirmationProps {
  prediction: Prediction;
  matches: Match[];
  onContinue: () => void;
  onEdit: () => void;
}

export const Confirmation = ({ prediction, matches, onContinue, onEdit }: ConfirmationProps) => {
  const phase = getPhaseById(prediction.phase);

  return (
    <div className="confirmation">
      <div className="confirmation-icon">✓</div>
      <h1>¡PREDICCIÓN GUARDADA!</h1>
      <p className="phase-name">{phase?.name}</p>

      <div className="summary">
        <div className="summary-section">
          <h3>PARTIDOS</h3>
          {matches.map(match => {
            const pred = prediction.matches.find(p => p.matchId === match.id);
            return (
              <div key={match.id} className="summary-match">
                <span className="teams">{match.team1.name} vs {match.team2.name}</span>
                <span className="score">
                  {pred?.score1 ?? 0} - {pred?.score2 ?? 0}
                </span>
              </div>
            );
          })}
        </div>

        {prediction.champion && (
          <div className="summary-section champion-section">
            <h3>CAMPEÓN</h3>
            <div className="champion-prediction">
              🏆 {prediction.champion.name}
            </div>
          </div>
        )}
      </div>

      <div className="confirmation-actions">
        <button className="edit-button" onClick={onEdit}>
          MODIFICAR
        </button>
        <button className="continue-button" onClick={onContinue}>
          CONTINUAR
        </button>
      </div>
    </div>
  );
};
