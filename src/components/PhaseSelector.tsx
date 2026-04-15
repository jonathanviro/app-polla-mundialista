import type { PhaseType } from '../types';
import { phases } from '../data/phases';
import './PhaseSelector.css';

interface PhaseSelectorProps {
  selectedPhase: PhaseType | null;
  currentPhase: PhaseType | null;
  onSelect: (phase: PhaseType) => void;
}

export const PhaseSelector = ({ selectedPhase, currentPhase, onSelect }: PhaseSelectorProps) => {
  return (
    <div className="phase-selector">
      <h2>SELECCIONA UNA FASE</h2>
      <div className="phases-grid">
        {phases.map(phase => {
          const isActive = phase.id === currentPhase;
          const isSelected = phase.id === selectedPhase;
          
          return (
            <button
              key={phase.id}
              className={`phase-card ${isActive ? 'active' : ''} ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelect(phase.id)}
            >
              <span className="phase-icon">
                {phase.id === 'groups' && '🏟️'}
                {phase.id === 'round16' && '16'}
                {phase.id === 'quarterfinals' && '¼'}
                {phase.id === 'semifinals' && '½'}
                {phase.id === 'final' && '🏆'}
              </span>
              <span className="phase-name">{phase.shortName}</span>
              {isActive && <span className="active-badge">ACTIVO</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};
