/**
 * Componente Error Boundary para manejo de errores de React
 * 
 * Este componente atrapa errores de JavaScript en cualquier lugar
 * del árbol de componentes hijos y muestra una interfaz de error
 * en lugar de que la aplicación se rompa completamente.
 * 
 * @fileoverview Boundary de errores para la aplicación
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 * 
 * @component
 * @example
 * return (
 *   <ErrorBoundary>
 *     <SomeComponent />
 *   </ErrorBoundary>
 * )
 */

import React from 'react';

/**
 * Componente de clase para manejar errores de React
 * 
 * Características:
 * - Atrapa errores en componentes hijos
 * - Muestra interfaz de error amigable
 * - Registra errores para debugging
 * - Permite reintentar la operación
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null,
      errorInfo: null 
    };
  }

  /**
   * Método estático para actualizar el estado cuando hay un error
   * 
   * @param {Error} error - Error que causó la falla
   * @returns {Object} Nuevo estado del componente
   */
  static getDerivedStateFromError(error) {
    // Actualiza el estado para mostrar la UI de error
    return { hasError: true };
  }

  /**
   * Método del ciclo de vida que se ejecuta cuando ocurre un error
   * 
   * @param {Error} error - Error que causó la falla
   * @param {Object} errorInfo - Información adicional sobre el error
   */
  componentDidCatch(error, errorInfo) {
    // Registrar el error para debugging
    console.error('ErrorBoundary atrapó un error:', error, errorInfo);
    
    // Actualizar estado con información del error
    this.setState({
      error: error,
      errorInfo: errorInfo
    });

    // En producción, aquí se podría enviar el error a un servicio de logging
    if (process.env.NODE_ENV === 'production') {
      // logErrorToService(error, errorInfo);
    }
  }

  /**
   * Maneja el intento de recuperación del error
   * Reinicia el estado del error boundary
   */
  handleRetry = () => {
    this.setState({ 
      hasError: false, 
      error: null, 
      errorInfo: null 
    });
  };

  /**
   * Recarga la página completa como último recurso
   */
  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      // UI de error personalizada
      return (
        <div className="error-boundary">
          <div className="error-boundary-content">
            <div className="error-icon">⚠️</div>
            <h2>¡Oops! Algo salió mal</h2>
            <p className="error-message">
              Ha ocurrido un error inesperado en la aplicación.
            </p>
            
            {/* Mostrar detalles del error en desarrollo */}
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="error-details">
                <summary>Detalles del error (solo en desarrollo)</summary>
                <div className="error-stack">
                  <strong>Error:</strong> {this.state.error.toString()}
                  <br />
                  <strong>Stack:</strong>
                  <pre>{this.state.errorInfo.componentStack}</pre>
                </div>
              </details>
            )}
            
            <div className="error-actions">
              <button 
                onClick={this.handleRetry}
                className="error-button primary"
              >
                🔄 Intentar de nuevo
              </button>
              <button 
                onClick={this.handleReload}
                className="error-button secondary"
              >
                🔃 Recargar página
              </button>
            </div>
            
            <p className="error-support">
              Si el problema persiste, contacte al administrador del sistema.
            </p>
          </div>
        </div>
      );
    }

    // Si no hay error, renderizar los hijos normalmente
    return this.props.children;
  }
}

export default ErrorBoundary;
