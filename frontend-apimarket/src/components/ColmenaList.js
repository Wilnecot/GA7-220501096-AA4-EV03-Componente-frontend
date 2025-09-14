import React, { useEffect, useState } from 'react';
import api from '../services/api';
import ColmenaForm from './ColmenaForm';
import ColmenaEditForm from './ColmenaEditForm';

const ColmenaList = () => {
  const [colmenas, setColmenas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingColmena, setEditingColmena] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchColmenas = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get('/colmenas?apiarioId=1');
      setColmenas(response.data);
    } catch (err) {
      setError('Error al cargar las colmenas: ' + (err.response?.data?.message || err.message || 'Error desconocido'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchColmenas();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('¿Está seguro de que desea eliminar esta colmena?')) {
      return;
    }

    try {
      await api.delete(`/colmenas/${id}`);
      setColmenas(colmenas.filter(c => c.id !== id));
    } catch (err) {
      alert('Error al eliminar la colmena: ' + (err.response?.data?.message || err.message || 'Error desconocido'));
    }
  };

  const handleEdit = (colmena) => {
    setEditingColmena(colmena);
  };

  const handleEditSave = async (updatedColmena) => {
    try {
      await api.put(`/colmenas/${updatedColmena.id}`, updatedColmena);
      setColmenas(colmenas.map(c => c.id === updatedColmena.id ? updatedColmena : c));
      setEditingColmena(null);
    } catch (err) {
      alert('Error al actualizar la colmena: ' + (err.response?.data?.message || err.message || 'Error desconocido'));
    }
  };

  const handleEditCancel = () => {
    setEditingColmena(null);
  };

  const getStatusClass = (estado) => {
    switch (estado) {
      case 'ACTIVA': return 'status-activa';
      case 'INACTIVA': return 'status-inactiva';
      case 'OBSERVACION': return 'status-observacion';
      default: return '';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('es-ES');
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando colmenas...</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Listado de Colmenas</h2>
        <button onClick={() => setShowForm(!showForm)} className="secondary">
          {showForm ? 'Ocultar Formulario' : 'Nueva Colmena'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <ColmenaForm onSaved={() => {
          fetchColmenas();
          setShowForm(false);
        }} />
      )}

      {colmenas.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#7f8c8d' }}>
          <p>No hay colmenas registradas</p>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Código</th>
              <th>Raza</th>
              <th>Estado</th>
              <th>Fecha Alta</th>
              <th>Observaciones</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {colmenas.map(colmena => (
              <tr key={colmena.id}>
                {editingColmena?.id === colmena.id ? (
                  <td colSpan="7">
                    <ColmenaEditForm
                      colmena={colmena}
                      onSave={handleEditSave}
                      onCancel={handleEditCancel}
                    />
                  </td>
                ) : (
                  <>
                    <td>{colmena.id}</td>
                    <td>{colmena.codigo}</td>
                    <td>{colmena.raza || '-'}</td>
                    <td>
                      <span className={`status-badge ${getStatusClass(colmena.estado)}`}>
                        {colmena.estado}
                      </span>
                    </td>
                    <td>{formatDate(colmena.fechaAlta)}</td>
                    <td>{colmena.observaciones || '-'}</td>
                    <td>
                      <div className="action-buttons">
                        <button onClick={() => handleEdit(colmena)} className="secondary">
                          Editar
                        </button>
                        <button onClick={() => handleDelete(colmena.id)} className="danger">
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ColmenaList;