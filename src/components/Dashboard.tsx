import { useState } from 'react';
import { phases } from '../data/phases';
import './Dashboard.css';

interface DashboardProps {
  userName: string;
  onSelectPhase: () => void;
  onViewExport: () => void;
  onLogout: () => void;
  onOpenAdmin: () => void;
}

export const Dashboard = ({ userName, onSelectPhase, onViewExport, onLogout, onOpenAdmin }: DashboardProps) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="user-greeting">
          <span className="wave">👋</span>
          <h1>Hola, {userName}</h1>
        </div>
        <button className="menu-button" onClick={() => setShowMenu(!showMenu)}>
          ☰
        </button>
      </header>

      {showMenu && (
        <div className="menu-dropdown">
          <button onClick={() => { onOpenAdmin(); setShowMenu(false); }}>
            ⚙️ Configurar Equipos
          </button>
          <button onClick={() => { onViewExport(); setShowMenu(false); }}>
            📥 Exportar Datos
          </button>
          <button onClick={onLogout} className="logout">
            🚪 Cerrar Sesión
          </button>
        </div>
      )}

      <div className="dashboard-content">
        <div className="hero-section">
          <div className="trophy">🏆</div>
          <h2>POLLA MUNDIALISTA</h2>
          <p>Pronostica los resultados y selecciona al campeón</p>
        </div>

        <div className="dashboard-actions">
          <button className="action-button primary" onClick={onSelectPhase}>
            <span className="icon">📋</span>
            <span className="label">INGRESAR PRONÓSTICOS</span>
          </button>
          
          <button className="action-button secondary" onClick={onViewExport}>
            <span className="icon">📥</span>
            <span className="label">EXPORTAR DATOS</span>
          </button>
        </div>

        <div className="phases-preview">
          <h3>FASES DEL TORNEO</h3>
          <div className="phases-list">
            {phases.map(phase => (
              <div key={phase.id} className="phase-item">
                <span className="phase-badge">{phase.shortName}</span>
                <span className="phase-dates">
                  {new Date(phase.startDate).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })} - {' '}
                  {new Date(phase.endDate).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
