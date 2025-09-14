/**
 * Componente ProduccionForm - Formulario de registro de producción
 * 
 * Este componente permite registrar la producción de miel y otros productos
 * de las colmenas, incluyendo cantidad, fecha y productos adicionales.
 * 
 * @fileoverview Formulario de registro de producción
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 * 
 * @component
 * @example
 * return (
 *   <ProduccionForm onSaved={handleProduccionSaved} />
 * )
 */

import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { validateRequired, validateLength } from '../utils/validationUtils';
import { formatDateForInput, getCurrentDate } from '../utils/dateUtils';

/**
 * Componente de formulario para registro de producción
 * 
 * Características:
 * - Selección de apiario y colmena
 * - Validación de cantidad de miel
 * - Registro de otros productos
 * - Validación en tiempo real
 * - Diseño responsive
 * 
 * @param {Object} props - Props del componente
 * @param {Function} props.onSaved - Callback ejecutado al guardar exitosamente
 * @param {Function} props.onCancel - Callback ejecutado al cancelar
 * @returns {JSX.Element} Formulario de registro de producción
 */
const ProduccionForm = ({ onSaved, onCancel }) => {
  // Estado del formulario
  const [form, setForm] = useState({
    apiarioId: '',
    colmenaId: '',
    fechaProduccion: getCurrentDate(),
    cantidadMiel: '',
    otrosProductos: ''
  });

  // Estados de datos
  const [apiarios, setApiarios] = useState([]);
  const [colmenas, setColmenas] = useState([]);

  // Estados de UI
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [errors, setErrors] = useState({});

  /**
   * Carga los datos iniciales (apiarios y colmenas)
   */
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoadingData(true);
        setError('');

        const [apiariosRes, colmenasRes] = await Promise.all([
          api.get('/apiarios'),
          api.get('/colmenas?apiarioId=1') // Por defecto, cargar colmenas del apiario 1
        ]);

        setApiarios(apiariosRes.data || []);
        setColmenas(colmenasRes.data || []);
      } catch (err) {
        setError('Error al cargar los datos: ' + (err.userMessage || err.message || 'Error desconocido'));
      } finally {
        setLoadingData(false);
      }
    };

    fetchData();
  }, []);

  /**
   * Maneja los cambios en los campos del formulario
   * 
   * @param {Event} e - Evento de cambio
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Limpiar mensajes y errores al escribir
    setError('');
    setSuccess('');
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }

    // Si cambia el apiario, actualizar las colmenas disponibles
    if (name === 'apiarioId') {
      setForm(prev => ({ ...prev, colmenaId: '' }));
      loadColmenas(value);
    }
  };

  /**
   * Carga las colmenas de un apiario específico
   * 
   * @param {string} apiarioId - ID del apiario
   */
  const loadColmenas = async (apiarioId) => {
    if (!apiarioId) {
      setColmenas([]);
      return;
    }

    try {
      const response = await api.get(`/colmenas?apiarioId=${apiarioId}`);
      setColmenas(response.data || []);
    } catch (err) {
      console.error('Error al cargar colmenas:', err);
      setColmenas([]);
    }
  };

  /**
   * Valida el formulario completo
   * 
   * @returns {boolean} True si el formulario es válido
   */
  const validateForm = () => {
    const newErrors = {};

    // Validar apiario (obligatorio)
    const apiarioValidation = validateRequired(form.apiarioId, 'apiario');
    if (!apiarioValidation.isValid) {
      newErrors.apiarioId = apiarioValidation.message;
    }

    // Validar colmena (obligatorio)
    const colmenaValidation = validateRequired(form.colmenaId, 'colmena');
    if (!colmenaValidation.isValid) {
      newErrors.colmenaId = colmenaValidation.message;
    }

    // Validar fecha de producción
    if (form.fechaProduccion) {
      const fecha = new Date(form.fechaProduccion);
      const hoy = new Date();
      
      if (fecha > hoy) {
        newErrors.fechaProduccion = 'La fecha no puede ser futura';
      }
    }

    // Validar cantidad de miel (obligatorio)
    const cantidadValidation = validateRequired(form.cantidadMiel, 'cantidad de miel');
    if (!cantidadValidation.isValid) {
      newErrors.cantidadMiel = cantidadValidation.message;
    } else {
      // Validar que sea un número positivo
      const cantidad = parseFloat(form.cantidadMiel);
      if (isNaN(cantidad) || cantidad <= 0) {
        newErrors.cantidadMiel = 'La cantidad debe ser un número mayor a 0';
      } else if (cantidad > 1000) {
        newErrors.cantidadMiel = 'La cantidad no puede exceder 1000 kg';
      }
    }

    // Validar otros productos (opcional pero si se llena debe ser válido)
    if (form.otrosProductos) {
      const lengthValidation = validateLength(form.otrosProductos, 'otros productos', 2, 200);
      if (!lengthValidation.isValid) {
        newErrors.otrosProductos = lengthValidation.message;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Maneja el envío del formulario
   * 
   * @param {Event} e - Evento de envío
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setError('Por favor corrija los errores en el formulario');
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      // Preparar datos para envío
      const produccionData = {
        ...form,
        cantidadMiel: parseFloat(form.cantidadMiel),
        otrosProductos: form.otrosProductos || null
      };

      await api.post('/produccion/crear', produccionData);
      
      setSuccess('Producción registrada exitosamente');
      
      // Limpiar formulario
      setForm({
        apiarioId: '',
        colmenaId: '',
        fechaProduccion: getCurrentDate(),
        cantidadMiel: '',
        otrosProductos: ''
      });
      
      // Notificar al componente padre
      setTimeout(() => {
        if (onSaved) onSaved();
      }, 1500);
      
    } catch (err) {
      setError(err.userMessage || 'Error al registrar la producción: ' + (err.response?.data?.message || err.message || 'Error desconocido'));
    } finally {
      setLoading(false);
    }
  };

  /**
   * Maneja la cancelación del formulario
   */
  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      // Limpiar formulario si no hay callback
      setForm({
        apiarioId: '',
        colmenaId: '',
        fechaProduccion: getCurrentDate(),
        cantidadMiel: '',
        otrosProductos: ''
      });
      setError('');
      setSuccess('');
      setErrors({});
    }
  };

  if (loadingData) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando datos...</p>
      </div>
    );
  }

  return (
    <div className="produccion-form-container">
      <form onSubmit={handleSubmit} className="produccion-form">
        <h3 className="form-title">
          <span className="form-icon">🍯</span>
          Registro de Producción
        </h3>
        
        {/* Mensajes de estado */}
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        {/* Campos en fila: Apiario y Colmena */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="apiarioId" className="form-label">
              <span className="label-icon">📍</span>
              Apiario
            </label>
            <div className="input-container">
              <select
                id="apiarioId"
                name="apiarioId"
                className={`form-input ${errors.apiarioId ? 'error' : ''}`}
                value={form.apiarioId}
                onChange={handleChange}
              >
                <option value="">Seleccionar apiario</option>
                {apiarios.map(apiario => (
                  <option key={apiario.id} value={apiario.id}>
                    {apiario.nombre} - {apiario.ubicacion}
                  </option>
                ))}
              </select>
            </div>
            {errors.apiarioId && <span className="field-error">{errors.apiarioId}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="colmenaId" className="form-label">
              <span className="label-icon">🐝</span>
              Colmena
            </label>
            <div className="input-container">
              <select
                id="colmenaId"
                name="colmenaId"
                className={`form-input ${errors.colmenaId ? 'error' : ''}`}
                value={form.colmenaId}
                onChange={handleChange}
                disabled={!form.apiarioId}
              >
                <option value="">Seleccionar colmena</option>
                {colmenas.map(colmena => (
                  <option key={colmena.id} value={colmena.id}>
                    {colmena.codigo} - {colmena.estado}
                  </option>
                ))}
              </select>
            </div>
            {errors.colmenaId && <span className="field-error">{errors.colmenaId}</span>}
          </div>
        </div>

        {/* Campo: Fecha de Producción */}
        <div className="form-group">
          <label htmlFor="fechaProduccion" className="form-label">
            <span className="label-icon">📅</span>
            Fecha de Producción
          </label>
          <div className="input-container">
            <input
              type="date"
              id="fechaProduccion"
              name="fechaProduccion"
              className={`form-input ${errors.fechaProduccion ? 'error' : ''}`}
              value={form.fechaProduccion}
              onChange={handleChange}
              max={getCurrentDate()}
            />
          </div>
          {errors.fechaProduccion && <span className="field-error">{errors.fechaProduccion}</span>}
        </div>

        {/* Campo: Cantidad de Miel */}
        <div className="form-group">
          <label htmlFor="cantidadMiel" className="form-label">
            <span className="label-icon">🧪</span>
            Cantidad de Miel (kg) <span className="required">*</span>
          </label>
          <div className="input-container">
            <input
              type="number"
              id="cantidadMiel"
              name="cantidadMiel"
              className={`form-input ${errors.cantidadMiel ? 'error' : ''}`}
              placeholder="Ej: 15.5"
              value={form.cantidadMiel}
              onChange={handleChange}
              min="0"
              step="0.1"
              required
            />
          </div>
          <div className="form-help">
            Ingrese el peso exacto en kilogramos
          </div>
          {errors.cantidadMiel && <span className="field-error">{errors.cantidadMiel}</span>}
        </div>

        {/* Campo: Otros Productos */}
        <div className="form-group">
          <label htmlFor="otrosProductos" className="form-label">
            <span className="label-icon">⚗️</span>
            Otros Productos
          </label>
          <div className="input-container">
            <input
              type="text"
              id="otrosProductos"
              name="otrosProductos"
              className={`form-input ${errors.otrosProductos ? 'error' : ''}`}
              placeholder="Ej: Polen, propóleo..."
              value={form.otrosProductos}
              onChange={handleChange}
            />
          </div>
          {errors.otrosProductos && <span className="field-error">{errors.otrosProductos}</span>}
        </div>

        {/* Botón de acción */}
        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary btn-full"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="btn-spinner"></span>
                Guardando...
              </>
            ) : (
              <>
                <span className="btn-icon">💾</span>
                Guardar Producción
              </>
            )}
          </button>
          
          {onCancel && (
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={handleCancel}
              disabled={loading}
            >
              <span className="btn-icon">❌</span>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ProduccionForm;
