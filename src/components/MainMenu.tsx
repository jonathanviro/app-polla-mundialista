import './MainMenu.css';

interface MainMenuProps {
  onOpenConfig: () => void;
  onStartPoll: () => void;
}

export const MainMenu = ({ onOpenConfig, onStartPoll }: MainMenuProps) => {
  return (
    <div className="main-menu">
      <div className="main-menu-content">
        <div className="main-menu-logo">
          <span className="trophy">🏆</span>
          <h1>POLLA</h1>
          <h2>MUNDIALISTA</h2>
        </div>
        
        <div className="main-menu-buttons">
          <button className="menu-button config-button" onClick={onOpenConfig}>
            <span className="menu-icon">⚙️</span>
            <span className="menu-label">CONFIGURACIÓN</span>
          </button>
          
          <button className="menu-button poll-button" onClick={onStartPoll}>
            <span className="menu-icon">🏆</span>
            <span className="menu-label">POLLA MUNDIALISTA</span>
          </button>
        </div>
      </div>
    </div>
  );
};
