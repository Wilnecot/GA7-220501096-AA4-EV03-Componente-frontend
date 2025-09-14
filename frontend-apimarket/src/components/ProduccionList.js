/**
 * Componente ProduccionList - Listado de registros de producción
 * 
 * Este componente muestra la lista de registros de producción con opciones
 * para crear nuevos registros y visualizar estadísticas.
 * 
 * @fileoverview Listado de registros de producción
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 * 
 * @component
 * @example
 * return (
 *   <ProduccionList />
 * )
 */

import React, { useEffect, useState } from 'react';
import api from '../services/api';
import ProduccionForm from './ProduccionForm';
import { formatDate } from '../utils/dateUtils';

/**
 * Componente de listado de registros de producción
 * 
 * Características:
 * - Lista todos los registros de producción
 * - Formulario para crear nuevos registros
 * - Estadísticas de producción
 * - Filtros por fecha y apiario
 * - Diseño responsive
 * 
 * @returns {JSX.Element} Listado de registros de producción
 */
const ProduccionList = () => {
  // Estados principales
  const [producciones, setProducciones] = useState([]);
  const [apiarios, setApiarios] = useState([]);
  const [colmenas, setColmenas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  // Estados de filtros
  const [filtros, setFiltros] = useState({
    apiarioId: '',
    fechaDesde: '',
    fechaHasta: ''
  });

  // Estados de estadísticas
  const [estadisticas, setEstadisticas] = useState({
    totalMiel: 0,
    totalRegistros: 0,
    promedioMiel: 0
  });

  /**
   * Carga los datos iniciales
   */
  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');

      const [produccionesRes, apiariosRes, colmenasRes] = await Promise.all([
        api.get('/produccion'),
        api.get('/apiarios'),
        api.get('/colmenas?apiarioId=1')
      ]);

      setProducciones(produccionesRes.data || []);
      setApiarios(apiariosRes.data || []);
      setColmenas(colmenasRes.data || []);
      
      // Calcular estadísticas
      calcularEstadisticas(produccionesRes.data || []);
    } catch (err) {
      setError('Error al cargar los datos: ' + (err.userMessage || err.message || 'Error desconocido'));
    } finally {
      setLoading(false);
    }
  };

  /**
   * Efecto para cargar datos al montar el componente
   */
  useEffect(() => {
    fetchData();
  }, []);

  /**
   * Calcula las estadísticas de producción
   * 
   * @param {Array} datos - Array de registros de producción
   */
  const calcularEstadisticas = (datos) => {
    const totalMiel = datos.reduce((sum, prod) => sum + (prod.cantidadMiel || 0), 0);
    const totalRegistros = datos.length;
    const promedioMiel = totalRegistros > 0 ? totalMiel / totalRegistros : 0;

    setEstadisticas({
      totalMiel: Math.round(totalMiel * 100) / 100,
      totalRegistros,
      promedioMiel: Math.round(promedioMiel * 100) / 100
    });
  };

  /**
   * Maneja el guardado exitoso del formulario
   */
  const handleSaved = () => {
    fetchData();
    setShowForm(false);
  };

  /**
   * Maneja la cancelación del formulario
   */
  const handleCancel = () => {
    setShowForm(false);
  };

  /**
   * Maneja los cambios en los filtros
   * 
   * @param {Event} e - Evento de cambio
   */
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFiltros({ ...filtros, [name]: value });
  };

  /**
   * Aplica los filtros a la lista de producciones
   */
  const aplicarFiltros = () => {
    let datosFiltrados = [...producciones];

    if (filtros.apiarioId) {
      datosFiltrados = datosFiltrados.filter(prod => prod.apiarioId == filtros.apiarioId);
    }

    if (filtros.fechaDesde) {
      const fechaDesde = new Date(filtros.fechaDesde);
      datosFiltrados = datosFiltrados.filter(prod => 
        new Date(prod.fechaProduccion) >= fechaDesde
      );
    }

    if (filtros.fechaHasta) {
      const fechaHasta = new Date(filtros.fechaHasta);
      datosFiltrados = datosFiltrados.filter(prod => 
        new Date(prod.fechaProduccion) <= fechaHasta
      );
    }

    return datosFiltrados;
  };

  /**
   * Obtiene el nombre del apiario por ID
   * 
   * @param {number} apiarioId - ID del apiario
   * @returns {string} Nombre del apiario
   */
  const getApiarioNombre = (apiarioId) => {
    const apiario = apiarios.find(a => a.id === apiarioId);
    return apiario ? apiario.nombre : 'N/A';
  };

  /**
   * Obtiene el código de la colmena por ID
   * 
   * @param {number} colmenaId - ID de la colmena
   * @returns {string} Código de la colmena
   */
  const getColmenaCodigo = (colmenaId) => {
    const colmena = colmenas.find(c => c.id === colmenaId);
    return colmena ? colmena.codigo : 'N/A';
  };

  const datosFiltrados = aplicarFiltros();

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando registros de producción...</p>
      </div>
    );
  }

  return (
    <div className="produccion-list-container">
      {/* Header con título y botón de acción */}
      <div className="list-header">
        <h2>
          <span className="header-icon">🍯</span>
          Registros de Producción
        </h2>
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="btn btn-primary"
        >
          <span className="btn-icon">➕</span>
          {showForm ? 'Ocultar Formulario' : 'Nuevo Registro'}
        </button>
      </div>

      {/* Mensaje de error */}
      {error && <div className="error-message">{error}</div>}

      {/* Formulario de producción */}
      {showForm && (
        <ProduccionForm 
          onSaved={handleSaved}
          onCancel={handleCancel}
        />
      )}

      {/* Estadísticas */}
      <div className="estadisticas-container">
        <div className="estadistica-card">
          <div className="estadistica-icon">🍯</div>
          <div className="estadistica-content">
            <div className="estadistica-value">{estadisticas.totalMiel} kg</div>
            <div className="estadistica-label">Total de Miel</div>
          </div>
        </div>
        
        <div className="estadistica-card">
          <div className="estadistica-icon">📊</div>
          <div className="estadistica-content">
            <div className="estadistica-value">{estadisticas.totalRegistros}</div>
            <div className="estadistica-label">Registros</div>
          </div>
        </div>
        
        <div className="estadistica-card">
          <div className="estadistica-icon">📈</div>
          <div className="estadistica-content">
            <div className="estadistica-value">{estadisticas.promedioMiel} kg</div>
            <div className="estadistica-label">Promedio por Registro</div>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="filtros-container">
        <h3>Filtros</h3>
        <div className="filtros-row">
          <div className="form-group">
            <label htmlFor="apiarioId">Apiario</label>
            <select
              id="apiarioId"
              name="apiarioId"
              value={filtros.apiarioId}
              onChange={handleFilterChange}
              className="form-input"
            >
              <option value="">Todos los apiarios</option>
              {apiarios.map(apiario => (
                <option key={apiario.id} value={apiario.id}>
                  {apiario.nombre}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="fechaDesde">Desde</label>
            <input
              type="date"
              id="fechaDesde"
              name="fechaDesde"
              value={filtros.fechaDesde}
              onChange={handleFilterChange}
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="fechaHasta">Hasta</label>
            <input
              type="date"
              id="fechaHasta"
              name="fechaHasta"
              value={filtros.fechaHasta}
              onChange={handleFilterChange}
              className="form-input"
            />
          </div>
        </div>
      </div>

      {/* Lista de producciones */}
      {datosFiltrados.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🍯</div>
          <h3>No hay registros de producción</h3>
          <p>Comience registrando la producción de sus colmenas.</p>
          <button 
            onClick={() => setShowForm(true)} 
            className="btn btn-primary"
          >
            <span className="btn-icon">➕</span>
            Registrar Primera Producción
          </button>
        </div>
      ) : (
        <div className="producciones-table-container">
          <table className="producciones-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Apiario</th>
                <th>Colmena</th>
                <th>Cantidad Miel (kg)</th>
                <th>Otros Productos</th>
              </tr>
            </thead>
            <tbody>
              {datosFiltrados.map(produccion => (
                <tr key={produccion.id}>
                  <td>{formatDate(produccion.fechaProduccion)}</td>
                  <td>{getApiarioNombre(produccion.apiarioId)}</td>
                  <td>{getColmenaCodigo(produccion.colmenaId)}</td>
                  <td className="cantidad-miel">
                    <span className="miel-value">{produccion.cantidadMiel}</span>
                    <span className="miel-unit">kg</span>
                  </td>
                  <td>{produccion.otrosProductos || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProduccionList;
