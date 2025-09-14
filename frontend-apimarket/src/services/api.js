/**
 * Servicio principal de API para ApiMarket
 * 
 * Este módulo exporta el cliente API configurado con interceptores,
 * manejo de errores y configuración optimizada para la aplicación.
 * 
 * @fileoverview Cliente API principal
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 */

import apiClient from '../config/api.config';

/**
 * Cliente API configurado para ApiMarket
 * 
 * Incluye:
 * - Configuración base de URL y timeout
 * - Interceptores para request/response
 * - Manejo centralizado de errores
 * - Logs de desarrollo
 * 
 * @example
 * import api from '../services/api';
 * 
 * // Obtener colmenas
 * const response = await api.get('/colmenas?apiarioId=1');
 * 
 * // Crear colmena
 * const newColmena = await api.post('/colmenas/crear', data);
 */
export default apiClient;