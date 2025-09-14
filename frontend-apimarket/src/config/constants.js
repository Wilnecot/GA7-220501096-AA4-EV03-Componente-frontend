/**
 * Archivo de constantes globales para la aplicación ApiMarket
 * 
 * Este archivo centraliza todas las constantes utilizadas en la aplicación
 * para facilitar el mantenimiento y evitar valores hardcodeados.
 * 
 * @fileoverview Constantes de configuración de la aplicación
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 */

// Estados disponibles para las colmenas
export const ESTADOS_COLMENA = {
  ACTIVA: 'ACTIVA',
  INACTIVA: 'INACTIVA',
  OBSERVACION: 'OBSERVACION'
};

// Tipos de inspección disponibles
export const TIPOS_INSPECCION = {
  RUTINARIA: 'RUTINARIA',
  ESPECIAL: 'ESPECIAL',
  EMERGENCIA: 'EMERGENCIA'
};

// Resultados de inspección disponibles
export const RESULTADOS_INSPECCION = {
  SATISFACTORIA: 'SATISFACTORIA',
  REQUIERE_ATENCION: 'REQUIERE_ATENCION',
  CRITICA: 'CRITICA'
};

// Configuración de la API
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:8080/apimarket',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3
};

// Configuración de paginación
export const PAGINATION_CONFIG = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 20, 50]
};

// Mensajes de error comunes
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Error de conexión. Verifique su conexión a internet.',
  SERVER_ERROR: 'Error interno del servidor. Intente nuevamente.',
  VALIDATION_ERROR: 'Los datos ingresados no son válidos.',
  NOT_FOUND: 'El recurso solicitado no fue encontrado.',
  UNAUTHORIZED: 'No tiene permisos para realizar esta acción.',
  GENERIC: 'Ha ocurrido un error inesperado.'
};

// Mensajes de éxito
export const SUCCESS_MESSAGES = {
  COLMENA_CREATED: 'Colmena creada exitosamente',
  COLMENA_UPDATED: 'Colmena actualizada correctamente',
  COLMENA_DELETED: 'Colmena eliminada correctamente',
  INSPECCION_CREATED: 'Inspección registrada exitosamente',
  INSPECCION_UPDATED: 'Inspección actualizada correctamente',
  APIARIO_CREATED: 'Apiario registrado exitosamente',
  APIARIO_UPDATED: 'Apiario actualizado correctamente',
  APIARIO_DELETED: 'Apiario eliminado correctamente',
  PRODUCCION_CREATED: 'Producción registrada exitosamente',
  PRODUCCION_UPDATED: 'Producción actualizada correctamente',
  PRODUCCION_DELETED: 'Producción eliminada correctamente'
};

// Configuración de UI
export const UI_CONFIG = {
  ANIMATION_DURATION: 300,
  DEBOUNCE_DELAY: 500,
  TOAST_DURATION: 3000
};

// Validaciones
export const VALIDATION_RULES = {
  CODIGO_MIN_LENGTH: 1,
  CODIGO_MAX_LENGTH: 50,
  OBSERVACIONES_MAX_LENGTH: 500,
  RECOMENDACIONES_MAX_LENGTH: 500
};

// Formatos de fecha
export const DATE_FORMATS = {
  DISPLAY: 'es-ES',
  INPUT: 'YYYY-MM-DD'
};
