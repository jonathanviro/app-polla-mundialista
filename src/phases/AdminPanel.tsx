import { useState, useMemo } from 'react';
import type { PhaseType, KnockoutMatch } from '../types';
import { phases, getRequiredMatchesForPhase } from '../data/phases';
import { allTeams, getTeamById } from '../data/teams';
import { usePhaseManager } from '../hooks/usePhaseManager';
import './AdminPanel.css';

interface AdminPanelProps {
  onClose: () => void;
}

export const AdminPanel = ({ onClose }: AdminPanelProps) => {
  const { phaseMatches, updateKnockoutMatches, getKnockoutMatches, getMatchesForPhase } = usePhaseManager();
  const [selectedPhase, setSelectedPhase] = useState<PhaseType>('round16');
  const [editingMatch, setEditingMatch] = useState<KnockoutMatch | null>(null);
  const [team1Search, setTeam1Search] = useState('');
  const [team2Search, setTeam2Search] = useState('');
  const [dateInput, setDateInput] = useState('');

  const knockoutPhases: PhaseType[] = ['round16', 'eighthfinals', 'quarterfinals', 'semifinals', 'final'];

  const isConfigurable = ['round16', 'eighthfinals', 'quarterfinals', 'semifinals'].includes(selectedPhase);

  const currentMatches = useMemo(() => {
    return getKnockoutMatches(selectedPhase);
  }, [selectedPhase, phaseMatches]);

  const filteredTeams1 = useMemo(() => {
    if (!team1Search.trim()) return allTeams;
    return allTeams.filter(t => t.name.toLowerCase().includes(team1Search.toLowerCase()));
  }, [team1Search]);

  const filteredTeams2 = useMemo(() => {
    if (!team2Search.trim()) return allTeams;
    return allTeams.filter(t => t.name.toLowerCase().includes(team2Search.toLowerCase()));
  }, [team2Search]);

  const availableTeamsForTeam1 = useMemo(() => {
    if (editingMatch?.team2Id) {
      return allTeams.filter(t => t.id !== editingMatch.team2Id);
    }
    return filteredTeams1;
  }, [filteredTeams1, editingMatch]);

  const availableTeamsForTeam2 = useMemo(() => {
    if (editingMatch?.team1Id) {
      return allTeams.filter(t => t.id !== editingMatch.team1Id);
    }
    return filteredTeams2;
  }, [filteredTeams2, editingMatch]);

  const handleEditMatch = (match: KnockoutMatch) => {
    setEditingMatch({ ...match });
    setTeam1Search('');
    setTeam2Search('');
    setDateInput(match.date || '');
  };

  const handleSaveMatch = () => {
    if (!editingMatch) return;
    
    const updatedMatch: KnockoutMatch = {
      ...editingMatch,
      date: dateInput,
    };

    const updatedMatches = currentMatches.map(m => 
      m.id === updatedMatch.id ? updatedMatch : m
    );
    
    updateKnockoutMatches(selectedPhase, updatedMatches);
    setEditingMatch(null);
  };

  const handleCancelEdit = () => {
    setEditingMatch(null);
    setTeam1Search('');
    setTeam2Search('');
    setDateInput('');
  };

  const handleSelectTeam = (slot: 'team1' | 'team2', teamId: string) => {
    if (!editingMatch) return;
    
    if (slot === 'team1') {
      setEditingMatch({ ...editingMatch, team1Id: teamId });
      setTeam1Search('');
    } else {
      setEditingMatch({ ...editingMatch, team2Id: teamId });
      setTeam2Search('');
    }
  };

  const handleRemoveTeam = (slot: 'team1' | 'team2') => {
    if (!editingMatch) return;
    
    if (slot === 'team1') {
      setEditingMatch({ ...editingMatch, team1Id: undefined });
    } else {
      setEditingMatch({ ...editingMatch, team2Id: undefined });
    }
  };

  const requiredMatches = getRequiredMatchesForPhase(selectedPhase);

  return (
    <div className="admin-panel">
      <header className="admin-header">
        <h1>⚙️ CONFIGURAR PARTIDOS</h1>
        <button className="close-button" onClick={onClose}>✕</button>
      </header>

      <div className="admin-tabs">
        {knockoutPhases.map(phase => {
          const phaseData = phases.find(p => p.id === phase);
          return (
            <button
              key={phase}
              className={`tab ${selectedPhase === phase ? 'active' : ''}`}
              onClick={() => {
                setSelectedPhase(phase);
                setEditingMatch(null);
              }}
            >
              {phaseData?.shortName}
            </button>
          );
        })}
      </div>

      <div className="admin-content">
        <div className="phase-info-bar">
          <span className="phase-name">{phases.find(p => p.id === selectedPhase)?.name}</span>
          <span className="phase-dates">
            {new Date(phases.find(p => p.id === selectedPhase)?.startDate || '').toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })} - {' '}
            {new Date(phases.find(p => p.id === selectedPhase)?.endDate || '').toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
          </span>
        </div>

        <div className="matches-section">
          <h3>PARTIDOS ({currentMatches.length}/{requiredMatches})</h3>
          
          {!isConfigurable && (
            <div className="auto-generated-notice">
              ⚠️ Los equipos de esta fase se generan automáticamente según los resultados de la fase anterior
            </div>
          )}
          
          {currentMatches.length === 0 ? (
            <p className="no-matches">No hay partidos configurados</p>
          ) : (
            <div className="matches-list">
              {currentMatches.map((match, index) => {
                const matchData = getMatchesForPhase(selectedPhase)[index];
                return (
                  <div 
                    key={match.id} 
                    className={`match-edit-card ${editingMatch?.id === match.id ? 'editing' : ''} ${!isConfigurable ? 'readonly' : ''}`}
                    onClick={() => isConfigurable && handleEditMatch(match)}
                  >
                    <div className="match-number">Partido {index + 1}</div>
                    <div className="match-teams-preview">
                      <span className={`team ${!matchData?.team1.id || matchData?.team1.id === 'tbd' ? 'empty' : ''}`}>
                        {matchData?.team1.flag} {matchData?.team1.name}
                      </span>
                      <span className="vs">VS</span>
                      <span className={`team ${!matchData?.team2.id || matchData?.team2.id === 'tbd' ? 'empty' : ''}`}>
                        {matchData?.team2.flag} {matchData?.team2.name}
                      </span>
                    </div>
                    {match.date && <div className="match-date-preview">{match.date}</div>}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {editingMatch && isConfigurable && (
          <div className="match-editor">
            <div className="editor-header">
              <h3>EDITAR PARTIDO</h3>
              <button className="cancel-btn" onClick={handleCancelEdit}>Cancelar</button>
            </div>

            <div className="editor-date">
              <label>Fecha del partido:</label>
              <input
                type="date"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
              />
            </div>

            <div className="editor-teams">
              <div className="team-slot">
                <label>Equipo 1:</label>
                {editingMatch.team1Id ? (
                  <div className="selected-team">
                    <span>{getTeamById(editingMatch.team1Id)?.name}</span>
                    <button onClick={() => handleRemoveTeam('team1')}>×</button>
                  </div>
                ) : (
                  <div className="team-search-box">
                    <input
                      type="text"
                      value={team1Search}
                      onChange={(e) => setTeam1Search(e.target.value)}
                      placeholder="Buscar equipo..."
                    />
                    {(team1Search || !editingMatch.team1Id) && (
                      <div className="team-dropdown">
                        {availableTeamsForTeam1.slice(0, 8).map(team => (
                          <button
                            key={team.id}
                            onClick={() => handleSelectTeam('team1', team.id)}
                          >
                            {team.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="vs-label">VS</div>

              <div className="team-slot">
                <label>Equipo 2:</label>
                {editingMatch.team2Id ? (
                  <div className="selected-team">
                    <span>{getTeamById(editingMatch.team2Id)?.name}</span>
                    <button onClick={() => handleRemoveTeam('team2')}>×</button>
                  </div>
                ) : (
                  <div className="team-search-box">
                    <input
                      type="text"
                      value={team2Search}
                      onChange={(e) => setTeam2Search(e.target.value)}
                      placeholder="Buscar equipo..."
                    />
                    {(team2Search || !editingMatch.team2Id) && (
                      <div className="team-dropdown">
                        {availableTeamsForTeam2.slice(0, 8).map(team => (
                          <button
                            key={team.id}
                            onClick={() => handleSelectTeam('team2', team.id)}
                          >
                            {team.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <button 
              className="save-match-btn"
              onClick={handleSaveMatch}
              disabled={!editingMatch.team1Id || !editingMatch.team2Id}
            >
              GUARDAR PARTIDO
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
