import { useState } from 'react';
import type { AppView, PhaseType, Prediction, MatchPrediction, Team, RegistrationData } from './types';
import { useUser } from './hooks/useUser';
import { usePredictions } from './hooks/usePredictions';
import { usePhaseManager } from './hooks/usePhaseManager';
import { getPhaseById } from './data/phases';
import { MainMenu } from './components/MainMenu';
import { PhaseSelectScreen } from './components/PhaseSelectScreen';
import { RegistrationScreen } from './components/RegistrationScreen';
import { PhaseView } from './phases/PhaseView';
import { AdminPanel } from './phases/AdminPanel';
import { Confirmation } from './components/Confirmation';
import { ExportView } from './components/ExportView';
import './App.css';

const REGISTRATION_KEY = 'polla_registration';

function App() {
  const { user, saveUser } = useUser();
  const { savePrediction, getPredictionForPhase } = usePredictions(user?.id);
  const { 
    selectPhase,
    getTeamsForPhase, 
    getMatchesForPhase,
  } = usePhaseManager();

  const [view, setView] = useState<AppView>('main');
  const [pendingPhase, setPendingPhase] = useState<PhaseType | null>(null);
  const [editingPhase, setEditingPhase] = useState<PhaseType | null>(null);
  const [lastPrediction, setLastPrediction] = useState<Prediction | null>(null);

  const handleOpenConfig = () => {
    setView('config');
  };

  const handleOpenPoll = () => {
    setView('phase-select');
  };

  const handleBackToMain = () => {
    setView('main');
  };

  const handleSelectPhase = (phase: PhaseType) => {
    setPendingPhase(phase);
    selectPhase(phase);
    setView('registration');
  };

  const handleBackToPhaseSelect = () => {
    setPendingPhase(null);
    setView('phase-select');
  };

  const handleRegister = (data: RegistrationData) => {
    saveUser(data.name);
    localStorage.setItem(REGISTRATION_KEY, JSON.stringify(data));
    if (pendingPhase) {
      setEditingPhase(pendingPhase);
      setPendingPhase(null);
      setView('phase');
    }
  };

  const handleSavePrediction = (matches: MatchPrediction[], champion?: Team) => {
    if (!editingPhase) return;
    
    const prediction = savePrediction(editingPhase, matches, champion);
    if (prediction) {
      setLastPrediction(prediction);
      setView('confirmation');
    }
  };

  const handleConfirmationContinue = () => {
    setEditingPhase(null);
    setPendingPhase(null);
    setLastPrediction(null);
    setView('main');
  };

  const handleConfirmationEdit = () => {
    setView('phase');
  };

  return (
    <div className="app">
      {view === 'main' && (
        <MainMenu 
          onOpenConfig={handleOpenConfig}
          onStartPoll={handleOpenPoll}
        />
      )}

      {view === 'config' && (
        <AdminPanel onClose={handleBackToMain} />
      )}

      {view === 'phase-select' && (
        <PhaseSelectScreen 
          onSelectPhase={handleSelectPhase}
          onBack={handleBackToMain}
        />
      )}

      {view === 'registration' && (
        <RegistrationScreen 
          onRegister={handleRegister}
          onBack={handleBackToPhaseSelect}
        />
      )}

      {view === 'phase' && editingPhase && (
        <PhaseView
          phaseId={editingPhase}
          phaseName={getPhaseById(editingPhase)?.name || editingPhase}
          matches={getMatchesForPhase(editingPhase)}
          teams={getTeamsForPhase(editingPhase)}
          requiredCorrect={getPhaseById(editingPhase)?.requiredCorrectScores || 0}
          existingPrediction={getPredictionForPhase(editingPhase)}
          onSave={handleSavePrediction}
          onBack={() => setView('main')}
        />
      )}

      {view === 'confirmation' && lastPrediction && (
        <Confirmation
          prediction={lastPrediction}
          matches={getMatchesForPhase(lastPrediction.phase)}
          onContinue={handleConfirmationContinue}
          onEdit={handleConfirmationEdit}
        />
      )}

      {view === 'export' && user && (
        <ExportView
          userId={user.id}
          userName={user.name}
          onBack={() => setView('main')}
        />
      )}
    </div>
  );
}

export default App;
