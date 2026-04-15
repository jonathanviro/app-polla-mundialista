import { useState, useEffect, useCallback } from 'react';
import type { Prediction, PhaseType, MatchPrediction, Team } from '../types';

const PREDICTIONS_KEY = 'polla_predictions';

interface StoredData {
  predictions: Prediction[];
}

export const usePredictions = (userId: string | undefined) => {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setPredictions([]);
      setIsLoading(false);
      return;
    }

    const stored = localStorage.getItem(PREDICTIONS_KEY);
    if (stored) {
      try {
        const data: StoredData = JSON.parse(stored);
        setPredictions(data.predictions.filter(p => p.userId === userId));
      } catch {
        setPredictions([]);
      }
    }
    setIsLoading(false);
  }, [userId]);

  const savePrediction = useCallback((
    phase: PhaseType,
    matches: MatchPrediction[],
    champion?: Team
  ) => {
    if (!userId) return null;

    const newPrediction: Prediction = {
      id: `pred_${Date.now()}`,
      userId,
      phase,
      matches,
      champion,
      timestamp: new Date().toISOString(),
    };

    setPredictions(prev => {
      const existing = prev.findIndex(p => p.phase === phase);
      const updated = existing >= 0
        ? prev.map((p, i) => i === existing ? newPrediction : p)
        : [...prev, newPrediction];

      const allPredictions = getAllPredictions().filter(p => p.userId !== userId);
      localStorage.setItem(PREDICTIONS_KEY, JSON.stringify({
        predictions: [...allPredictions, ...updated],
      }));

      return updated;
    });

    return newPrediction;
  }, [userId]);

  const getPredictionForPhase = useCallback((phase: PhaseType): Prediction | undefined => {
    return predictions.find(p => p.phase === phase);
  }, [predictions]);

  const clearAllPredictions = useCallback(() => {
    if (!userId) return;
    const otherPredictions = getAllPredictions().filter(p => p.userId !== userId);
    localStorage.setItem(PREDICTIONS_KEY, JSON.stringify({
      predictions: otherPredictions,
    }));
    setPredictions([]);
  }, [userId]);

  return {
    predictions,
    isLoading,
    savePrediction,
    getPredictionForPhase,
    clearAllPredictions,
  };
};

const getAllPredictions = (): Prediction[] => {
  const stored = localStorage.getItem(PREDICTIONS_KEY);
  if (stored) {
    try {
      const data: StoredData = JSON.parse(stored);
      return data.predictions || [];
    } catch {
      return [];
    }
  }
  return [];
};

export const exportAllPredictions = (): string => {
  const stored = localStorage.getItem(PREDICTIONS_KEY);
  if (!stored) return '';

  try {
    const data: StoredData = JSON.parse(stored);
    const rows = [['Nombre', 'Fase', 'Partidos', 'Campeón', 'Fecha']];

    data.predictions.forEach((pred: Prediction) => {
      const matchesStr = pred.matches
        .map(m => `${m.score1}-${m.score2}`)
        .join(' | ');

      rows.push([
        pred.userId,
        pred.phase,
        matchesStr,
        pred.champion?.name || '',
        new Date(pred.timestamp).toLocaleString('es-ES'),
      ]);
    });

    return rows.map(row => row.join(',')).join('\n');
  } catch {
    return '';
  }
};
