import { useState } from 'react';
import type { Team } from '../types';
import './ChampionPicker.css';

interface ChampionPickerProps {
  teams: Team[];
  selectedChampion?: Team;
  onSelect: (team: Team) => void;
  disabled?: boolean;
}

export const ChampionPicker = ({ teams, selectedChampion, onSelect }: ChampionPickerProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectTeam = (team: Team) => {
    onSelect(team);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="champion-picker">
      <button 
        className={`champion-button ${selectedChampion ? 'has-champion' : ''}`}
        onClick={() => setIsModalOpen(true)}
      >
        {selectedChampion ? (
          <>
            <span className="champion-icon">🏆</span>
            <span className="champion-text">
              <span className="champion-flag">{selectedChampion.flag || '🏳️'}</span>
              {selectedChampion.name}
            </span>
          </>
        ) : (
          <>
            <span className="champion-icon">🏆</span>
            <span className="champion-text">SELECCIONA AL CAMPEÓN</span>
          </>
        )}
      </button>

      {isModalOpen && (
        <div className="champion-modal-overlay" onClick={closeModal}>
          <div className="champion-modal" onClick={(e) => e.stopPropagation()}>
            <div className="champion-modal-header">
              <h2>🏆 SELECCIONA AL CAMPEÓN</h2>
              <button className="modal-close" onClick={closeModal}>✕</button>
            </div>
            
            <div className="champion-modal-list">
              {teams.map(team => (
                <button
                  key={team.id}
                  className={`champion-modal-option ${selectedChampion?.id === team.id ? 'active' : ''}`}
                  onClick={() => handleSelectTeam(team)}
                >
                  <span className="option-flag">{team.flag || '🏳️'}</span>
                  <span className="option-name">{team.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
