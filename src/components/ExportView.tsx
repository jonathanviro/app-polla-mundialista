import { useState } from 'react';
import { usePredictions, exportAllPredictions } from '../hooks/usePredictions';
import './ExportView.css';

interface ExportViewProps {
  userId: string;
  userName: string;
  onBack: () => void;
}

export const ExportView = ({ userId, userName, onBack }: ExportViewProps) => {
  const { predictions } = usePredictions(userId);
  const [copied, setCopied] = useState(false);

  const handleExport = () => {
    const csv = exportAllPredictions();
    if (!csv) {
      alert('No hay datos para exportar');
      return;
    }
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `polla_${userName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const handleCopyCSV = () => {
    const csv = exportAllPredictions();
    if (!csv) {
      alert('No hay datos para copiar');
      return;
    }
    navigator.clipboard.writeText(csv);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="export-view">
      <header className="export-header">
        <button className="back-button" onClick={onBack}>
          ← Volver
        </button>
        <h1>EXPORTAR DATOS</h1>
      </header>

      <div className="export-content">
        <div className="stats-card">
          <h3>RESUMEN</h3>
          <div className="stat">
            <span className="stat-label">Fases completadas</span>
            <span className="stat-value">{predictions.length}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Pronósticos totales</span>
            <span className="stat-value">
              {predictions.reduce((acc, p) => acc + p.matches.length, 0)}
            </span>
          </div>
        </div>

        <div className="predictions-list">
          <h3>MIS PRONÓSTICOS</h3>
          {predictions.length === 0 ? (
            <p className="no-predictions">No hay pronósticos guardados</p>
          ) : (
            predictions.map(pred => (
              <div key={pred.id} className="prediction-item">
                <div className="prediction-header">
                  <span className="phase-badge">{pred.phase}</span>
                  <span className="prediction-date">
                    {new Date(pred.timestamp).toLocaleDateString('es-ES')}
                  </span>
                </div>
                {pred.champion && (
                  <div className="prediction-champion">
                    🏆 Campeón: {pred.champion.name}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        <div className="export-actions">
          <button className="export-button" onClick={handleExport}>
            📥 DESCARGAR CSV
          </button>
          <button className="copy-button" onClick={handleCopyCSV}>
            {copied ? '✓ COPIADO' : '📋 COPIAR CSV'}
          </button>
        </div>
      </div>
    </div>
  );
};
