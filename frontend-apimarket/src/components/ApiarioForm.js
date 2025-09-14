/**
 * Componente ApiarioForm - Formulario de registro de apiarios
 * 
 * Este componente permite registrar nuevos apiarios con información
 * detallada como nombre, ubicación, departamento y fecha de establecimiento.
 * 
 * @fileoverview Formulario de registro de apiarios
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 * 
 * @component
 * @example
 * return (
 *   <ApiarioForm onSaved={handleApiarioSaved} />
 * )
 */

import React, { useState } from 'react';
import api from '../services/api';
import { validateRequired, validateLength } from '../utils/validationUtils';
import { formatDateForInput, getCurrentDate } from '../utils/dateUtils';

/**
 * Componente de formulario para registro de apiarios
 * 
 * Características:
 * - Validación en tiempo real
 * - Campos obligatorios marcados con asterisco
 * - Iconos descriptivos para cada campo
 * - Manejo de errores robusto
 * - Diseño responsive
 * 
 * @param {Object} props - Props del componente
 * @param {Function} props.onSaved - Callback ejecutado al guardar exitosamente
 * @param {Function} props.onCancel - Callback ejecutado al cancelar
 * @returns {JSX.Element} Formulario de registro de apiario
 */
const ApiarioForm = ({ onSaved, onCancel }) => {
  // Estado del formulario
  const [form, setForm] = useState({
    nombre: '',
    ubicacion: '',
    departamento: '',
    municipio: '',
    fechaEstablecimiento: ''
  });

  // Estados de UI
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [errors, setErrors] = useState({});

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
  };

  /**
   * Valida el formulario completo
   * 
   * @returns {boolean} True si el formulario es válido
   */
  const validateForm = () => {
    const newErrors = {};

    // Validar nombre (obligatorio)
    const nombreValidation = validateRequired(form.nombre, 'nombre del apiario');
    if (!nombreValidation.isValid) {
      newErrors.nombre = nombreValidation.message;
    } else {
      const lengthValidation = validateLength(form.nombre, 'nombre', 2, 100);
      if (!lengthValidation.isValid) {
        newErrors.nombre = lengthValidation.message;
      }
    }

    // Validar ubicación (obligatorio)
    const ubicacionValidation = validateRequired(form.ubicacion, 'ubicación');
    if (!ubicacionValidation.isValid) {
      newErrors.ubicacion = ubicacionValidation.message;
    } else {
      const lengthValidation = validateLength(form.ubicacion, 'ubicación', 5, 200);
      if (!lengthValidation.isValid) {
        newErrors.ubicacion = lengthValidation.message;
      }
    }

    // Validar departamento (opcional pero si se llena debe ser válido)
    if (form.departamento) {
      const lengthValidation = validateLength(form.departamento, 'departamento', 2, 50);
      if (!lengthValidation.isValid) {
        newErrors.departamento = lengthValidation.message;
      }
    }

    // Validar municipio (opcional pero si se llena debe ser válido)
    if (form.municipio) {
      const lengthValidation = validateLength(form.municipio, 'municipio', 2, 50);
      if (!lengthValidation.isValid) {
        newErrors.municipio = lengthValidation.message;
      }
    }

    // Validar fecha de establecimiento
    if (form.fechaEstablecimiento) {
      const fecha = new Date(form.fechaEstablecimiento);
      const hoy = new Date();
      
      if (fecha > hoy) {
        newErrors.fechaEstablecimiento = 'La fecha no puede ser futura';
      }
      
      const fechaMinima = new Date('1900-01-01');
      if (fecha < fechaMinima) {
        newErrors.fechaEstablecimiento = 'La fecha es demasiado antigua';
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
      const apiarioData = {
        ...form,
        fechaEstablecimiento: form.fechaEstablecimiento || null,
        activo: true
      };

      await api.post('/apiarios/crear', apiarioData);
      
      setSuccess('Apiario registrado exitosamente');
      
      // Limpiar formulario
      setForm({
        nombre: '',
        ubicacion: '',
        departamento: '',
        municipio: '',
        fechaEstablecimiento: ''
      });
      
      // Notificar al componente padre
      setTimeout(() => {
        if (onSaved) onSaved();
      }, 1500);
      
    } catch (err) {
      setError(err.userMessage || 'Error al registrar el apiario: ' + (err.response?.data?.message || err.message || 'Error desconocido'));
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
        nombre: '',
        ubicacion: '',
        departamento: '',
        municipio: '',
        fechaEstablecimiento: ''
      });
      setError('');
      setSuccess('');
      setErrors({});
    }
  };

  return (
    <div className="apiario-form-container">
      <form onSubmit={handleSubmit} className="apiario-form">
        <h3 className="form-title">
          <span className="form-icon">🏡</span>
          Registro de Apiario
        </h3>
        
        {/* Mensajes de estado */}
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        {/* Campo: Nombre del Apiario */}
        <div className="form-group">
          <label htmlFor="nombre" className="form-label">
            <span className="label-icon">🐝</span>
            Nombre del Apiario <span className="required">*</span>
          </label>
          <div className="input-container">
            <input
              type="text"
              id="nombre"
              name="nombre"
              className={`form-input ${errors.nombre ? 'error' : ''}`}
              placeholder="Ej: El Paraíso"
              value={form.nombre}
              onChange={handleChange}
              required
            />
          </div>
          {errors.nombre && <span className="field-error">{errors.nombre}</span>}
        </div>

        {/* Campo: Ubicación */}
        <div className="form-group">
          <label htmlFor="ubicacion" className="form-label">
            <span className="label-icon">📍</span>
            Ubicación <span className="required">*</span>
          </label>
          <div className="input-container">
            <input
              type="text"
              id="ubicacion"
              name="ubicacion"
              className={`form-input ${errors.ubicacion ? 'error' : ''}`}
              placeholder="Ej: Vereda San José, km 4"
              value={form.ubicacion}
              onChange={handleChange}
              required
            />
          </div>
          {errors.ubicacion && <span className="field-error">{errors.ubicacion}</span>}
        </div>

        {/* Campos en fila: Departamento y Municipio */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="departamento" className="form-label">
              <span className="label-icon">🗺️</span>
              Departamento
            </label>
            <div className="input-container">
              <input
                type="text"
                id="departamento"
                name="departamento"
                className={`form-input ${errors.departamento ? 'error' : ''}`}
                placeholder="Ej: Córdoba"
                value={form.departamento}
                onChange={handleChange}
              />
            </div>
            {errors.departamento && <span className="field-error">{errors.departamento}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="municipio" className="form-label">
              <span className="label-icon">🏢</span>
              Municipio
            </label>
            <div className="input-container">
              <input
                type="text"
                id="municipio"
                name="municipio"
                className={`form-input ${errors.municipio ? 'error' : ''}`}
                placeholder="Ej: Puerto Libertador"
                value={form.municipio}
                onChange={handleChange}
              />
            </div>
            {errors.municipio && <span className="field-error">{errors.municipio}</span>}
          </div>
        </div>

        {/* Campo: Fecha de Establecimiento */}
        <div className="form-group">
          <label htmlFor="fechaEstablecimiento" className="form-label">
            <span className="label-icon">📅</span>
            Fecha de Establecimiento
          </label>
          <div className="input-container">
            <input
              type="date"
              id="fechaEstablecimiento"
              name="fechaEstablecimiento"
              className={`form-input ${errors.fechaEstablecimiento ? 'error' : ''}`}
              value={form.fechaEstablecimiento}
              onChange={handleChange}
              max={getCurrentDate()}
            />
          </div>
          {errors.fechaEstablecimiento && <span className="field-error">{errors.fechaEstablecimiento}</span>}
        </div>

        {/* Botones de acción */}
        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="btn-spinner"></span>
                Registrando...
              </>
            ) : (
              <>
                <span className="btn-icon">✅</span>
                Registrar Apiario
              </>
            )}
          </button>
          
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={handleCancel}
            disabled={loading}
          >
            <span className="btn-icon">❌</span>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApiarioForm;
