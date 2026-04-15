import { useState } from 'react';
import './UserForm.css';

interface UserFormProps {
  onSubmit: (name: string) => void;
}

export const UserForm = ({ onSubmit }: UserFormProps) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim());
    }
  };

  return (
    <div className="user-form">
      <div className="form-header">
        <div className="trophy-icon">🏆</div>
        <h1>POLLA MUNDIALISTA</h1>
        <p>Ingresa tu nombre para comenzar</p>
      </div>
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tu nombre"
          autoFocus
          maxLength={50}
        />
        <button type="submit" disabled={!name.trim()}>
          CONTINUAR
        </button>
      </form>
    </div>
  );
};
