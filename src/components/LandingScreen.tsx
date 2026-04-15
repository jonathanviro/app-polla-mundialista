import './LandingScreen.css';

interface LandingScreenProps {
  onStart: () => void;
}

export const LandingScreen = ({ onStart }: LandingScreenProps) => {
  return (
    <div className="landing-screen">
      <div className="landing-content">
        <div className="landing-logo">
          <span className="trophy">🏆</span>
          <h1>POLLA</h1>
          <h2>MUNDIALISTA</h2>
        </div>
        
        <button className="participate-button" onClick={onStart}>
          <span className="heart">💚</span>
          <span>PARTICIPAR</span>
          <span className="heart">💚</span>
        </button>
      </div>
    </div>
  );
};
