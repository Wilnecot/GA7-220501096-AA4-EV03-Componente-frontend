import React, { useEffect, useState } from 'react';
import api from '../services/api';

const InspeccionList = () => {
  const [inspecciones, setInspecciones] = useState([]);
  const [colmenas, setColmenas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    colmenaId: '',
    fecha: '',
    tipo: 'RUTINARIA',
    resultado: 'SATISFACTORIA',
    observaciones: '',
    recomendaciones: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const [inspeccionesRes, colmenasRes] = await Promise.all([
        api.get('/inspecciones?apiarioId=1'),
        api.get('/colmenas?apiarioId=1')
      ]);
      
      setInspecciones(inspeccionesRes.data);
      setColmenas(colmenasRes.data);
    } catch (err) {
      setError('Error al cargar los datos: ' + (err.response?.data?.message || err.message || 'Error desconocido'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!form.colmenaId || !form.fecha) {
      alert('Por favor complete todos los campos obligatorios');
      return;
    }

    try {
      await api.post('/inspecciones/crear', {
        ...form,
        apiarioId: 1
      });
      
      setForm({
        colmenaId: '',
        fecha: '',
        tipo: 'RUTINARIA',
        resultado: 'SATISFACTORIA',
        observaciones: '',
        recomendaciones: ''
      });
      
      setShowForm(false);
      fetchData();
    } catch (err) {
      alert('Error al crear la inspección: ' + (err.response?.data?.message || err.message || 'Error desconocido'));
    }
  };

  const getTipoClass = (tipo) => {
    switch (tipo) {
      case 'RUTINARIA': return 'status-activa';
      case 'ESPECIAL': return 'status-observacion';
      case 'EMERGENCIA': return 'status-inactiva';
      default: return '';
    }
  };

  const getResultadoClass = (resultado) => {
    switch (resultado) {
      case 'SATISFACTORIA': return 'status-activa';
      case 'REQUIERE_ATENCION': return 'status-observacion';
      case 'CRITICA': return 'status-inactiva';
      default: return '';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('es-ES');
  };

  const getColmenaCodigo = (colmenaId) => {
    const colmena = colmenas.find(c => c.id === colmenaId);
    return colmena ? colmena.codigo : 'N/A';
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando inspecciones...</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Listado de Inspecciones</h2>
        <button onClick={() => setShowForm(!showForm)} className="secondary">
          {showForm ? 'Ocultar Formulario' : 'Nueva Inspección'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit}>
          <h3>Nueva Inspección</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label htmlFor="colmenaId">Colmena *</label>
              <select
                id="colmenaId"
                name="colmenaId"
                value={form.colmenaId}
                onChange={handleChange}
                required
              >
                <option value="">Seleccione una colmena</option>
                {colmenas.map(colmena => (
                  <option key={colmena.id} value={colmena.id}>
                    {colmena.codigo} - {colmena.estado}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="fecha">Fecha *</label>
              <input
                type="date"
                id="fecha"
                name="fecha"
                value={form.fecha}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="tipo">Tipo de Inspección</label>
              <select
                id="tipo"
                name="tipo"
                value={form.tipo}
                onChange={handleChange}
              >
                <option value="RUTINARIA">RUTINARIA</option>
                <option value="ESPECIAL">ESPECIAL</option>
                <option value="EMERGENCIA">EMERGENCIA</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="resultado">Resultado</label>
              <select
                id="resultado"
                name="resultado"
                value={form.resultado}
                onChange={handleChange}
              >
                <option value="SATISFACTORIA">SATISFACTORIA</option>
                <option value="REQUIERE_ATENCION">REQUIERE ATENCIÓN</option>
                <option value="CRITICA">CRÍTICA</option>
              </select>
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="observaciones">Observaciones</label>
            <textarea
              id="observaciones"
              name="observaciones"
              placeholder="Ingrese las observaciones de la inspección"
              value={form.observaciones}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="recomendaciones">Recomendaciones</label>
            <textarea
              id="recomendaciones"
              name="recomendaciones"
              placeholder="Ingrese las recomendaciones"
              value={form.recomendaciones}
              onChange={handleChange}
            />
          </div>
          
          <button type="submit">Guardar Inspección</button>
        </form>
      )}

      {inspecciones.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#7f8c8d' }}>
          <p>No hay inspecciones registradas</p>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Colmena</th>
              <th>Fecha</th>
              <th>Tipo</th>
              <th>Resultado</th>
              <th>Observaciones</th>
              <th>Recomendaciones</th>
            </tr>
          </thead>
          <tbody>
            {inspecciones.map(inspeccion => (
              <tr key={inspeccion.id}>
                <td>{inspeccion.id}</td>
                <td>{getColmenaCodigo(inspeccion.colmenaId)}</td>
                <td>{formatDate(inspeccion.fecha)}</td>
                <td>
                  <span className={`status-badge ${getTipoClass(inspeccion.tipo)}`}>
                    {inspeccion.tipo}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${getResultadoClass(inspeccion.resultado)}`}>
                    {inspeccion.resultado}
                  </span>
                </td>
                <td>{inspeccion.observaciones || '-'}</td>
                <td>{inspeccion.recomendaciones || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default InspeccionList;
