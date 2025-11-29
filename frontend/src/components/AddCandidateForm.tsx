import React, { useState, FormEvent } from 'react';

interface CandidateFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: string;
  workExperience: string;
  cvFilePath: string;
}

const AddCandidateForm: React.FC = () => {
  const [formData, setFormData] = useState<CandidateFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    education: '',
    workExperience: '',
    cvFilePath: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        cvFilePath: file.name,
      }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      const response = await fetch('http://localhost:3010/api/candidates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.status === 201) {
        setMessage({ type: 'success', text: '¡Candidato guardado!' });
        // Limpiar el formulario
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          address: '',
          education: '',
          workExperience: '',
          cvFilePath: '',
        });
        // Resetear el input de archivo
        const fileInput = document.getElementById('cvFile') as HTMLInputElement;
        if (fileInput) {
          fileInput.value = '';
        }
      } else {
        try {
          const errorData = await response.json();
          setMessage({
            type: 'error',
            text: errorData.error || 'Error al guardar el candidato',
          });
        } catch {
          setMessage({
            type: 'error',
            text: `Error ${response.status}: ${response.statusText}`,
          });
        }
      }
    } catch (error: any) {
      console.error('Error al crear candidato:', error);
      setMessage({
        type: 'error',
        text: error.message || 'Error de conexión. Por favor, verifica que el backend esté corriendo en http://localhost:3010',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formStyle: React.CSSProperties = {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '2rem',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.75rem',
    marginBottom: '1rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    boxSizing: 'border-box',
  };

  const textareaStyle: React.CSSProperties = {
    ...inputStyle,
    minHeight: '100px',
    resize: 'vertical',
    fontFamily: 'inherit',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: '500',
    color: '#333',
  };

  const buttonStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.75rem',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: isLoading ? 'not-allowed' : 'pointer',
    opacity: isLoading ? 0.6 : 1,
  };

  const requiredStyle: React.CSSProperties = {
    color: '#dc3545',
  };

  return (
    <div style={{ padding: '2rem', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#333' }}>
          Registrar Candidato
        </h2>

        {/* Nombre */}
        <div>
          <label htmlFor="firstName" style={labelStyle}>
            Nombre <span style={requiredStyle}>*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
            style={inputStyle}
            placeholder="Ingrese el nombre"
          />
        </div>

        {/* Apellido */}
        <div>
          <label htmlFor="lastName" style={labelStyle}>
            Apellido <span style={requiredStyle}>*</span>
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
            style={inputStyle}
            placeholder="Ingrese el apellido"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" style={labelStyle}>
            Email <span style={requiredStyle}>*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={inputStyle}
            placeholder="ejemplo@correo.com"
          />
        </div>

        {/* Teléfono */}
        <div>
          <label htmlFor="phone" style={labelStyle}>
            Teléfono
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            style={inputStyle}
            placeholder="+1234567890"
          />
        </div>

        {/* Dirección */}
        <div>
          <label htmlFor="address" style={labelStyle}>
            Dirección
          </label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Ingrese la dirección"
          />
        </div>

        {/* Educación */}
        <div>
          <label htmlFor="education" style={labelStyle}>
            Educación
          </label>
          <textarea
            id="education"
            name="education"
            value={formData.education}
            onChange={handleChange}
            style={textareaStyle}
            placeholder="Ingrese la formación académica"
          />
        </div>

        {/* Experiencia */}
        <div>
          <label htmlFor="workExperience" style={labelStyle}>
            Experiencia Laboral
          </label>
          <textarea
            id="workExperience"
            name="workExperience"
            value={formData.workExperience}
            onChange={handleChange}
            style={textareaStyle}
            placeholder="Ingrese la experiencia laboral"
          />
        </div>

        {/* CV */}
        <div>
          <label htmlFor="cvFile" style={labelStyle}>
            CV (Archivo)
          </label>
          <input
            type="file"
            id="cvFile"
            name="cvFile"
            onChange={handleFileChange}
            style={inputStyle}
            accept=".pdf,.doc,.docx"
          />
          {formData.cvFilePath && (
            <p style={{ marginTop: '-0.5rem', marginBottom: '1rem', fontSize: '0.875rem', color: '#666' }}>
              Archivo seleccionado: {formData.cvFilePath}
            </p>
          )}
        </div>

        {/* Mensajes */}
        {message && (
          <div
            style={{
              padding: '0.75rem',
              marginBottom: '1rem',
              borderRadius: '4px',
              backgroundColor: message.type === 'success' ? '#d4edda' : '#f8d7da',
              color: message.type === 'success' ? '#155724' : '#721c24',
              border: `1px solid ${message.type === 'success' ? '#c3e6cb' : '#f5c6cb'}`,
            }}
          >
            {message.text}
          </div>
        )}

        {/* Botón de envío */}
        <button type="submit" disabled={isLoading} style={buttonStyle}>
          {isLoading ? 'Guardando...' : 'Guardar Candidato'}
        </button>
      </form>
    </div>
  );
};

export default AddCandidateForm;

