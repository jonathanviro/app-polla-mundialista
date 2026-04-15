import type { PhaseType } from '../types';
import { phases } from '../data/phases';
import './PhaseSelectScreen.css';

interface PhaseSelectScreenProps {
  onSelectPhase: (phase: PhaseType) => void;
  onBack: () => void;
}

export const PhaseSelectScreen = ({ onSelectPhase, onBack }: PhaseSelectScreenProps) => {
  const phaseIcons: Record<PhaseType, string> = {
    groups: '🏁',
    round16: '16',
    eighthfinals: '8',
    quarterfinals: '4',
    semifinals: '2',
    final: '🏆',
  };

  return (
    <div className="phase-select-screen">
      <header className="phase-select-header">
        <button className="back-button" onClick={onBack}>
          ← Volver
        </button>
        <h1>SELECCIONAR FASE</h1>
      </header>

      <div className="phases-grid">
        {phases.map((phase, index) => (
          <button
            key={phase.id}
            className="phase-card"
            onClick={() => onSelectPhase(phase.id)}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <span className="phase-icon">{phaseIcons[phase.id]}</span>
            <span className="phase-name">{phase.name}</span>
            <span className="phase-dates">
              {new Date(phase.startDate).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })} - {' '}
              {new Date(phase.endDate).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
