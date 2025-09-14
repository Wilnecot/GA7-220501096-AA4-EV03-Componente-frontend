/**
 * Utilidades para manejo de fechas
 * 
 * Este módulo contiene funciones auxiliares para formateo,
 * validación y manipulación de fechas en la aplicación.
 * 
 * @fileoverview Utilidades de fechas
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 */

import { DATE_FORMATS } from '../config/constants';

/**
 * Formatea una fecha para mostrar en la interfaz de usuario
 * 
 * @param {string|Date} dateString - Fecha a formatear
 * @param {Object} options - Opciones de formato
 * @returns {string} Fecha formateada o guión si es inválida
 * 
 * @example
 * formatDate('2025-01-15') // '15/1/2025'
 * formatDate(null) // '-'
 */
export const formatDate = (dateString, options = {}) => {
  if (!dateString) return '-';
  
  try {
    const date = new Date(dateString);
    
    // Verificar si la fecha es válida
    if (isNaN(date.getTime())) {
      console.warn('Fecha inválida recibida:', dateString);
      return '-';
    }
    
    const defaultOptions = {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
      ...options
    };
    
    return date.toLocaleDateString(DATE_FORMATS.DISPLAY, defaultOptions);
  } catch (error) {
    console.error('Error al formatear fecha:', error);
    return '-';
  }
};

/**
 * Formatea una fecha para usar en inputs de tipo date
 * 
 * @param {string|Date} dateString - Fecha a formatear
 * @returns {string} Fecha en formato YYYY-MM-DD
 * 
 * @example
 * formatDateForInput('15/1/2025') // '2025-01-15'
 * formatDateForInput(new Date()) // '2025-09-14'
 */
export const formatDateForInput = (dateString) => {
  if (!dateString) return '';
  
  try {
    const date = new Date(dateString);
    
    if (isNaN(date.getTime())) {
      return '';
    }
    
    return date.toISOString().split('T')[0];
  } catch (error) {
    console.error('Error al formatear fecha para input:', error);
    return '';
  }
};

/**
 * Obtiene la fecha actual en formato ISO (YYYY-MM-DD)
 * 
 * @returns {string} Fecha actual en formato ISO
 * 
 * @example
 * getCurrentDate() // '2025-09-14'
 */
export const getCurrentDate = () => {
  return new Date().toISOString().split('T')[0];
};

/**
 * Valida si una fecha es válida y no está en el futuro
 * 
 * @param {string} dateString - Fecha a validar
 * @param {boolean} allowFuture - Si permite fechas futuras
 * @returns {Object} Objeto con resultado de validación y mensaje
 * 
 * @example
 * validateDate('2025-01-15') // { isValid: false, message: 'La fecha no puede ser futura' }
 * validateDate('2024-01-15') // { isValid: true, message: '' }
 */
export const validateDate = (dateString, allowFuture = false) => {
  if (!dateString) {
    return { isValid: false, message: 'La fecha es obligatoria' };
  }
  
  const date = new Date(dateString);
  
  if (isNaN(date.getTime())) {
    return { isValid: false, message: 'Formato de fecha inválido' };
  }
  
  if (!allowFuture && date > new Date()) {
    return { isValid: false, message: 'La fecha no puede ser futura' };
  }
  
  const minDate = new Date('1900-01-01');
  if (date < minDate) {
    return { isValid: false, message: 'La fecha es demasiado antigua' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Calcula la diferencia en días entre dos fechas
 * 
 * @param {string|Date} startDate - Fecha inicial
 * @param {string|Date} endDate - Fecha final
 * @returns {number} Diferencia en días
 * 
 * @example
 * getDaysDifference('2025-01-01', '2025-01-15') // 14
 */
export const getDaysDifference = (startDate, endDate) => {
  try {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return 0;
    }
    
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  } catch (error) {
    console.error('Error al calcular diferencia de días:', error);
    return 0;
  }
};
