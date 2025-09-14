/**
 * Componente ApiarioList - Listado de apiarios
 * 
 * Este componente muestra la lista de apiarios registrados con opciones
 * para crear, editar y eliminar apiarios.
 * 
 * @fileoverview Listado de apiarios
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 * 
 * @component
 * @example
 * return (
 *   <ApiarioList />
 * )
 */

import React, { useEffect, useState } from 'react';
import api from '../services/api';
import ApiarioForm from './ApiarioForm';
import { formatDate } from '../utils/dateUtils';

/**
 * Componente de listado de apiarios
 * 
 * Características:
 * - Lista todos los apiarios registrados
 * - Formulario para crear nuevos apiarios
 * - Opciones de edición y eliminación
 * - Estados de carga y error
 * - Diseño responsive
 * 
 * @returns {JSX.Element} Listado de apiarios
 */
const ApiarioList = () => {
  // Estados principales
  const [apiarios, setApiarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingApiario, setEditingApiario] = useState(null);

  /**
   * Carga la lista de apiarios desde la API
   */
  const fetchApiarios = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get('/apiarios');
      setApiarios(response.data || []);
    } catch (err) {
      setError('Error al cargar los apiarios: ' + (err.userMessage || err.message || 'Error desconocido'));
    } finally {
      setLoading(false);
    }
  };

  /**
   * Efecto para cargar apiarios al montar el componente
   */
  useEffect(() => {
    fetchApiarios();
  }, []);

  /**
   * Maneja la eliminación de un apiario
   * 
   * @param {number} id - ID del apiario a eliminar
   */
  const handleDelete = async (id) => {
    if (!window.confirm('¿Está seguro de que desea eliminar este apiario? Esta acción no se puede deshacer.')) {
      return;
    }

    try {
      await api.delete(`/apiarios/${id}`);
      setApiarios(apiarios.filter(a => a.id !== id));
    } catch (err) {
      alert('Error al eliminar el apiario: ' + (err.userMessage || err.message || 'Error desconocido'));
    }
  };

  /**
   * Maneja la edición de un apiario
   * 
   * @param {Object} apiario - Apiario a editar
   */
  const handleEdit = (apiario) => {
    setEditingApiario(apiario);
    setShowForm(true);
  };

  /**
   * Maneja el guardado exitoso del formulario
   */
  const handleSaved = () => {
    fetchApiarios();
    setShowForm(false);
    setEditingApiario(null);
  };

  /**
   * Maneja la cancelación del formulario
   */
  const handleCancel = () => {
    setShowForm(false);
    setEditingApiario(null);
  };

  /**
   * Obtiene la clase CSS para el estado del apiario
   * 
   * @param {boolean} activo - Estado del apiario
   * @returns {string} Clase CSS
   */
  const getStatusClass = (activo) => {
    return activo ? 'status-activa' : 'status-inactiva';
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando apiarios...</p>
      </div>
    );
  }

  return (
    <div className="apiario-list-container">
      {/* Header con título y botón de acción */}
      <div className="list-header">
        <h2>
          <span className="header-icon">🏡</span>
          Gestión de Apiarios
        </h2>
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="btn btn-primary"
        >
          <span className="btn-icon">➕</span>
          {showForm ? 'Ocultar Formulario' : 'Nuevo Apiario'}
        </button>
      </div>

      {/* Mensaje de error */}
      {error && <div className="error-message">{error}</div>}

      {/* Formulario de apiario */}
      {showForm && (
        <ApiarioForm 
          onSaved={handleSaved}
          onCancel={handleCancel}
        />
      )}

      {/* Lista de apiarios */}
      {apiarios.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🏡</div>
          <h3>No hay apiarios registrados</h3>
          <p>Comience registrando su primer apiario para gestionar sus colmenas.</p>
          <button 
            onClick={() => setShowForm(true)} 
            className="btn btn-primary"
          >
            <span className="btn-icon">➕</span>
            Registrar Primer Apiario
          </button>
        </div>
      ) : (
        <div className="apiarios-grid">
          {apiarios.map(apiario => (
            <div key={apiario.id} className="apiario-card">
              <div className="card-header">
                <h3 className="card-title">
                  <span className="card-icon">🐝</span>
                  {apiario.nombre}
                </h3>
                <span className={`status-badge ${getStatusClass(apiario.activo)}`}>
                  {apiario.activo ? 'ACTIVO' : 'INACTIVO'}
                </span>
              </div>
              
              <div className="card-content">
                <div className="info-item">
                  <span className="info-label">📍 Ubicación:</span>
                  <span className="info-value">{apiario.ubicacion}</span>
                </div>
                
                {apiario.departamento && (
                  <div className="info-item">
                    <span className="info-label">🗺️ Departamento:</span>
                    <span className="info-value">{apiario.departamento}</span>
                  </div>
                )}
                
                {apiario.municipio && (
                  <div className="info-item">
                    <span className="info-label">🏢 Municipio:</span>
                    <span className="info-value">{apiario.municipio}</span>
                  </div>
                )}
                
                {apiario.fechaEstablecimiento && (
                  <div className="info-item">
                    <span className="info-label">📅 Establecido:</span>
                    <span className="info-value">{formatDate(apiario.fechaEstablecimiento)}</span>
                  </div>
                )}
              </div>
              
              <div className="card-actions">
                <button 
                  onClick={() => handleEdit(apiario)}
                  className="btn btn-secondary btn-sm"
                >
                  <span className="btn-icon">✏️</span>
                  Editar
                </button>
                <button 
                  onClick={() => handleDelete(apiario.id)}
                  className="btn btn-danger btn-sm"
                >
                  <span className="btn-icon">🗑️</span>
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ApiarioList;
