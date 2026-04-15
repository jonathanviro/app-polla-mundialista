import { useState, useEffect } from "react";
import "./RegistrationScreen.css";

interface RegistrationData {
  name: string;
  email: string;
  cedula: string;
  registeredAt: string;
}

interface RegistrationScreenProps {
  onRegister: (data: RegistrationData) => void;
  onBack?: () => void;
}

const REGISTRATION_KEY = "polla_registration";

export const RegistrationScreen = ({
  onRegister,
  onBack,
}: RegistrationScreenProps) => {
  const [formData, setFormData] = useState<RegistrationData>({
    name: "",
    email: "",
    cedula: "",
    registeredAt: "",
  });
  const [errors, setErrors] = useState<Partial<RegistrationData>>({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(REGISTRATION_KEY);
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setFormData(data);
      } catch {}
    }
  }, []);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<RegistrationData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido";
    }

    if (!formData.email.trim()) {
      newErrors.email = "El correo es requerido";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Ingresa un correo válido";
    }

    if (!formData.cedula.trim()) {
      newErrors.cedula = "La cédula es requerida";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    setTimeout(() => {
      const dataWithTimestamp: RegistrationData = {
        ...formData,
        registeredAt: new Date().toISOString(),
      };
      localStorage.setItem(REGISTRATION_KEY, JSON.stringify(dataWithTimestamp));
      setIsLoading(false);
      onRegister(dataWithTimestamp);
    }, 500);
  };

  const handleChange = (field: keyof RegistrationData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="registration-screen">
      {onBack && (
        <button className="registration-back-button" onClick={onBack}>
          ← Volver
        </button>
      )}
      <div className="registration-overlay">
        <div className="registration-content">
          <h1 className="registration-title">¡REGÍSTRATE!</h1>
          <p className="registration-subtitle">
            Completa tus datos para participar
          </p>

          <form onSubmit={handleSubmit} className="registration-form">
            <div className="form-group">
              <label htmlFor="name">Nombre completo</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Ingresa tu nombre"
                className={errors.name ? "error" : ""}
              />
              {errors.name && (
                <span className="error-message">{errors.name}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email">Correo electrónico *</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="correo@ejemplo.com"
                className={errors.email ? "error" : ""}
              />
              {errors.email && (
                <span className="error-message">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="cedula">Cédula de identidad *</label>
              <input
                type="text"
                id="cedula"
                value={formData.cedula}
                onChange={(e) => handleChange("cedula", e.target.value)}
                placeholder="Número de cédula"
                className={errors.cedula ? "error" : ""}
              />
              {errors.cedula && (
                <span className="error-message">{errors.cedula}</span>
              )}
            </div>

            <button
              type="submit"
              className="submit-button"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="loading-text">Guardando...</span>
              ) : (
                <>
                  <span>PARTICIPAR AHORA</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
