import React, { useState } from 'react';
import api from '../services/api';

const ColmenaForm = ({ onSaved }) => {
  const [form, setForm] = useState({
    apiarioId: 1,
    codigo: '',
    raza: '',
    estado: 'ACTIVA',
    fechaAlta: '',
    observaciones: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear messages when user starts typing
    setError('');
    setSuccess('');
  };

  const validateForm = () => {
    if (!form.codigo.trim()) {
      setError('El código es obligatorio');
      return false;
    }
    if (!form.fechaAlta) {
      setError('La fecha de alta es obligatoria');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      await api.post('/colmenas/crear', form);
      setSuccess('Colmena creada exitosamente');
      setForm({
        apiarioId: 1,
        codigo: '',
        raza: '',
        estado: 'ACTIVA',
        fechaAlta: '',
        observaciones: ''
      });
      setTimeout(() => {
        onSaved();
      }, 1500);
    } catch (err) {
      setError('Error al crear la colmena: ' + (err.response?.data?.message || err.message || 'Error desconocido'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Nueva Colmena</h3>
      
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
      
      <div className="form-group">
        <label htmlFor="codigo">Código *</label>
        <input
          type="text"
          id="codigo"
          name="codigo"
          placeholder="Ingrese el código de la colmena"
          value={form.codigo}
          onChange={handleChange}
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="raza">Raza</label>
        <input
          type="text"
          id="raza"
          name="raza"
          placeholder="Ingrese la raza de las abejas"
          value={form.raza}
          onChange={handleChange}
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="estado">Estado</label>
        <select
          id="estado"
          name="estado"
          value={form.estado}
          onChange={handleChange}
        >
          <option value="ACTIVA">ACTIVA</option>
          <option value="INACTIVA">INACTIVA</option>
          <option value="OBSERVACION">OBSERVACIÓN</option>
        </select>
      </div>
      
      <div className="form-group">
        <label htmlFor="fechaAlta">Fecha de Alta *</label>
        <input
          type="date"
          id="fechaAlta"
          name="fechaAlta"
          value={form.fechaAlta}
          onChange={handleChange}
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="observaciones">Observaciones</label>
        <textarea
          id="observaciones"
          name="observaciones"
          placeholder="Ingrese observaciones adicionales"
          value={form.observaciones}
          onChange={handleChange}
        />
      </div>
      
      <button type="submit" disabled={loading}>
        {loading ? 'Guardando...' : 'Guardar Colmena'}
      </button>
    </form>
  );
};

export default ColmenaForm;