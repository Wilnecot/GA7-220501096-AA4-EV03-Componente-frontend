/**
 * Componente principal de la aplicación ApiMarket
 * 
 * Este componente define la estructura principal de la aplicación,
 * incluyendo el enrutamiento, navegación y layout general.
 * 
 * Tecnologías utilizadas:
 * - React 18.2.0
 * - React Router DOM 6.8.0 para navegación SPA
 * - CSS Modules para estilos modulares
 * 
 * @fileoverview Componente raíz de la aplicación
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 * 
 * @component
 * @example
 * return (
 *   <App />
 * )
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ColmenaList from './components/ColmenaList';
import ApiarioList from './components/ApiarioList';
import ProduccionList from './components/ProduccionList';
import InspeccionList from './components/InspeccionList';

/**
 * Componente principal que define la estructura de la aplicación
 * 
 * Proporciona:
 * - Enrutamiento de la aplicación
 * - Layout consistente con header, main y footer
 * - Navegación entre módulos de colmenas e inspecciones
 * 
 * @returns {JSX.Element} Estructura principal de la aplicación
 */
function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="app">
          {/* Barra de navegación principal */}
          <Navbar />
          
          {/* Contenido principal de la aplicación con manejo de errores */}
          <main className="container" role="main">
            <ErrorBoundary>
              <Routes>
                {/* Ruta principal - Gestión de colmenas */}
                <Route 
                  path="/" 
                  element={
                    <ErrorBoundary>
                      <ColmenaList />
                    </ErrorBoundary>
                  } 
                />
                
                {/* Ruta de apiarios */}
                <Route 
                  path="/apiarios" 
                  element={
                    <ErrorBoundary>
                      <ApiarioList />
                    </ErrorBoundary>
                  } 
                />
                
                {/* Ruta de producción */}
                <Route 
                  path="/produccion" 
                  element={
                    <ErrorBoundary>
                      <ProduccionList />
                    </ErrorBoundary>
                  } 
                />
                
                {/* Ruta de inspecciones */}
                <Route 
                  path="/inspecciones" 
                  element={
                    <ErrorBoundary>
                      <InspeccionList />
                    </ErrorBoundary>
                  } 
                />
                
                {/* Ruta 404 - página no encontrada */}
                <Route 
                  path="*" 
                  element={
                    <div className="error-page">
                      <h2>📄 Página no encontrada</h2>
                      <p>La página que busca no existe o ha sido movida.</p>
                      <div style={{ marginTop: '2rem' }}>
                        <a href="/" className="error-button primary">
                          🏠 Ir al Inicio
                        </a>
                      </div>
                    </div>
                  } 
                />
              </Routes>
            </ErrorBoundary>
          </main>
          
          {/* Pie de página */}
          <Footer />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;