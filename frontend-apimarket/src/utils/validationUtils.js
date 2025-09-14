/**
 * Utilidades para validación de formularios
 * 
 * Este módulo contiene funciones de validación reutilizables
 * para diferentes campos de formularios en la aplicación.
 * 
 * @fileoverview Utilidades de validación
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 */

import { VALIDATION_RULES, ESTADOS_COLMENA, TIPOS_INSPECCION, RESULTADOS_INSPECCION } from '../config/constants';

/**
 * Valida que un campo no esté vacío
 * 
 * @param {string} value - Valor a validar
 * @param {string} fieldName - Nombre del campo para el mensaje de error
 * @returns {Object} Resultado de validación
 * 
 * @example
 * validateRequired('test', 'código') // { isValid: true, message: '' }
 * validateRequired('', 'código') // { isValid: false, message: 'El código es obligatorio' }
 */
export const validateRequired = (value, fieldName) => {
  const trimmedValue = typeof value === 'string' ? value.trim() : value;
  
  if (!trimmedValue) {
    return {
      isValid: false,
      message: `El ${fieldName} es obligatorio`
    };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Valida la longitud de un texto
 * 
 * @param {string} value - Valor a validar
 * @param {string} fieldName - Nombre del campo
 * @param {number} minLength - Longitud mínima
 * @param {number} maxLength - Longitud máxima
 * @returns {Object} Resultado de validación
 * 
 * @example
 * validateLength('ABC123', 'código', 1, 50) // { isValid: true, message: '' }
 * validateLength('', 'código', 1, 50) // { isValid: false, message: '...' }
 */
export const validateLength = (value, fieldName, minLength, maxLength) => {
  const length = value ? value.trim().length : 0;
  
  if (length < minLength) {
    return {
      isValid: false,
      message: `El ${fieldName} debe tener al menos ${minLength} caracteres`
    };
  }
  
  if (length > maxLength) {
    return {
      isValid: false,
      message: `El ${fieldName} no puede exceder ${maxLength} caracteres`
    };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Valida el código de una colmena
 * 
 * @param {string} codigo - Código a validar
 * @returns {Object} Resultado de validación
 * 
 * @example
 * validateColmenaCodigo('COL001') // { isValid: true, message: '' }
 * validateColmenaCodigo('') // { isValid: false, message: '...' }
 */
export const validateColmenaCodigo = (codigo) => {
  // Validar que no esté vacío
  const requiredValidation = validateRequired(codigo, 'código');
  if (!requiredValidation.isValid) {
    return requiredValidation;
  }
  
  // Validar longitud
  const lengthValidation = validateLength(
    codigo, 
    'código', 
    VALIDATION_RULES.CODIGO_MIN_LENGTH, 
    VALIDATION_RULES.CODIGO_MAX_LENGTH
  );
  if (!lengthValidation.isValid) {
    return lengthValidation;
  }
  
  // Validar formato (solo letras, números y guiones)
  const formatRegex = /^[A-Za-z0-9-_]+$/;
  if (!formatRegex.test(codigo.trim())) {
    return {
      isValid: false,
      message: 'El código solo puede contener letras, números, guiones y guiones bajos'
    };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Valida el estado de una colmena
 * 
 * @param {string} estado - Estado a validar
 * @returns {Object} Resultado de validación
 */
export const validateEstadoColmena = (estado) => {
  if (!Object.values(ESTADOS_COLMENA).includes(estado)) {
    return {
      isValid: false,
      message: 'Estado de colmena inválido'
    };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Valida el tipo de inspección
 * 
 * @param {string} tipo - Tipo a validar
 * @returns {Object} Resultado de validación
 */
export const validateTipoInspeccion = (tipo) => {
  if (!Object.values(TIPOS_INSPECCION).includes(tipo)) {
    return {
      isValid: false,
      message: 'Tipo de inspección inválido'
    };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Valida el resultado de una inspección
 * 
 * @param {string} resultado - Resultado a validar
 * @returns {Object} Resultado de validación
 */
export const validateResultadoInspeccion = (resultado) => {
  if (!Object.values(RESULTADOS_INSPECCION).includes(resultado)) {
    return {
      isValid: false,
      message: 'Resultado de inspección inválido'
    };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Valida un formulario de colmena completo
 * 
 * @param {Object} formData - Datos del formulario
 * @returns {Object} Resultado de validación con errores por campo
 * 
 * @example
 * validateColmenaForm({ codigo: 'COL001', estado: 'ACTIVA', fechaAlta: '2025-01-01' })
 * // { isValid: true, errors: {} }
 */
export const validateColmenaForm = (formData) => {
  const errors = {};
  let isValid = true;
  
  // Validar código
  const codigoValidation = validateColmenaCodigo(formData.codigo);
  if (!codigoValidation.isValid) {
    errors.codigo = codigoValidation.message;
    isValid = false;
  }
  
  // Validar estado
  const estadoValidation = validateEstadoColmena(formData.estado);
  if (!estadoValidation.isValid) {
    errors.estado = estadoValidation.message;
    isValid = false;
  }
  
  // Validar fecha de alta
  const fechaValidation = validateRequired(formData.fechaAlta, 'fecha de alta');
  if (!fechaValidation.isValid) {
    errors.fechaAlta = fechaValidation.message;
    isValid = false;
  }
  
  // Validar observaciones si están presentes
  if (formData.observaciones) {
    const observacionesValidation = validateLength(
      formData.observaciones,
      'observaciones',
      0,
      VALIDATION_RULES.OBSERVACIONES_MAX_LENGTH
    );
    if (!observacionesValidation.isValid) {
      errors.observaciones = observacionesValidation.message;
      isValid = false;
    }
  }
  
  return { isValid, errors };
};

/**
 * Valida un formulario de inspección completo
 * 
 * @param {Object} formData - Datos del formulario
 * @returns {Object} Resultado de validación con errores por campo
 */
export const validateInspeccionForm = (formData) => {
  const errors = {};
  let isValid = true;
  
  // Validar colmena ID
  const colmenaValidation = validateRequired(formData.colmenaId, 'colmena');
  if (!colmenaValidation.isValid) {
    errors.colmenaId = colmenaValidation.message;
    isValid = false;
  }
  
  // Validar fecha
  const fechaValidation = validateRequired(formData.fecha, 'fecha');
  if (!fechaValidation.isValid) {
    errors.fecha = fechaValidation.message;
    isValid = false;
  }
  
  // Validar tipo
  const tipoValidation = validateTipoInspeccion(formData.tipo);
  if (!tipoValidation.isValid) {
    errors.tipo = tipoValidation.message;
    isValid = false;
  }
  
  // Validar resultado
  const resultadoValidation = validateResultadoInspeccion(formData.resultado);
  if (!resultadoValidation.isValid) {
    errors.resultado = resultadoValidation.message;
    isValid = false;
  }
  
  return { isValid, errors };
};
