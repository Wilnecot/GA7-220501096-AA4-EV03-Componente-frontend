import React, { useState } from 'react';

const ColmenaEditForm = ({ colmena, onSave, onCancel }) => {
  const [form, setForm] = useState({
    id: colmena.id,
    apiarioId: colmena.apiarioId,
    codigo: colmena.codigo,
    raza: colmena.raza || '',
    estado: colmena.estado,
    fechaAlta: colmena.fechaAlta,
    observaciones: colmena.observaciones || ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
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
    
    try {
      await onSave(form);
    } catch (err) {
      setError('Error al actualizar la colmena: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
      <h4>Editar Colmena</h4>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit} style={{ margin: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="edit-codigo">Código *</label>
            <input
              type="text"
              id="edit-codigo"
              name="codigo"
              value={form.codigo}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="edit-raza">Raza</label>
            <input
              type="text"
              id="edit-raza"
              name="raza"
              value={form.raza}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="edit-estado">Estado</label>
            <select
              id="edit-estado"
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
            <label htmlFor="edit-fechaAlta">Fecha de Alta *</label>
            <input
              type="date"
              id="edit-fechaAlta"
              name="fechaAlta"
              value={form.fechaAlta}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="edit-observaciones">Observaciones</label>
          <textarea
            id="edit-observaciones"
            name="observaciones"
            value={form.observaciones}
            onChange={handleChange}
            rows="3"
          />
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button type="submit" disabled={loading}>
            {loading ? 'Guardando...' : 'Guardar Cambios'}
          </button>
          <button type="button" onClick={onCancel} className="secondary">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default ColmenaEditForm;
