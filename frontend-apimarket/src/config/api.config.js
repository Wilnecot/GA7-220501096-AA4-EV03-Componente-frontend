/**
 * Configuración avanzada para el cliente API
 * 
 * Este archivo contiene la configuración personalizada para Axios,
 * incluyendo interceptores, manejo de errores y configuración de timeouts.
 * 
 * @fileoverview Configuración de cliente API con interceptores
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 */

import axios from 'axios';
import { API_CONFIG, ERROR_MESSAGES } from './constants';

/**
 * Instancia de Axios configurada para la API de ApiMarket
 * 
 * Incluye configuración base, interceptores de request/response,
 * y manejo centralizado de errores.
 */
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

/**
 * Interceptor de peticiones salientes
 * Agrega headers adicionales y logs para debugging
 */
apiClient.interceptors.request.use(
  (config) => {
    // Log de peticiones en desarrollo
    if (process.env.NODE_ENV === 'development') {
      console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    }
    
    // Agregar timestamp a todas las peticiones
    config.metadata = { startTime: new Date() };
    
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

/**
 * Interceptor de respuestas entrantes
 * Maneja errores globales y logs de respuesta
 */
apiClient.interceptors.response.use(
  (response) => {
    // Log de respuestas en desarrollo
    if (process.env.NODE_ENV === 'development') {
      const duration = new Date() - response.config.metadata.startTime;
      console.log(`✅ API Response: ${response.status} (${duration}ms)`);
    }
    
    return response;
  },
  (error) => {
    // Log de errores
    console.error('❌ API Error:', error);
    
    // Manejo centralizado de errores HTTP
    if (error.response) {
      switch (error.response.status) {
        case 400:
          error.userMessage = ERROR_MESSAGES.VALIDATION_ERROR;
          break;
        case 401:
          error.userMessage = ERROR_MESSAGES.UNAUTHORIZED;
          break;
        case 404:
          error.userMessage = ERROR_MESSAGES.NOT_FOUND;
          break;
        case 500:
          error.userMessage = ERROR_MESSAGES.SERVER_ERROR;
          break;
        default:
          error.userMessage = ERROR_MESSAGES.GENERIC;
      }
    } else if (error.request) {
      error.userMessage = ERROR_MESSAGES.NETWORK_ERROR;
    } else {
      error.userMessage = ERROR_MESSAGES.GENERIC;
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;
