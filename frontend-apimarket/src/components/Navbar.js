/**
 * Componente Navbar - Barra de navegación principal
 * 
 * Proporciona navegación entre las diferentes secciones de la aplicación
 * con indicadores visuales de la página activa.
 * 
 * @fileoverview Componente de navegación principal
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 * 
 * @component
 * @example
 * return (
 *   <Navbar />
 * )
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Componente de barra de navegación con enlaces activos
 * 
 * Características:
 * - Resalta la página actual
 * - Navegación accesible con ARIA labels
 * - Diseño responsive
 * - Enlaces a las secciones principales
 * 
 * @returns {JSX.Element} Barra de navegación con enlaces
 */
const Navbar = () => {
  // Hook para obtener la ubicación actual
  const location = useLocation();
  
  /**
   * Determina si un enlace está activo basado en la ruta actual
   * 
   * @param {string} path - Ruta a verificar
   * @returns {boolean} True si la ruta está activa
   */
  const isActiveLink = (path) => {
    return location.pathname === path;
  };
  
  /**
   * Obtiene las clases CSS para un enlace de navegación
   * 
   * @param {string} path - Ruta del enlace
   * @returns {string} Clases CSS para el enlace
   */
  const getLinkClasses = (path) => {
    return `nav-link ${isActiveLink(path) ? 'active' : ''}`;
  };
  
  return (
    <nav className="navbar" role="navigation" aria-label="Navegación principal">
      {/* Logo y título de la aplicación */}
      <div className="navbar-brand">
        <h1>
          <Link to="/" className="brand-link">
            🐝 ApiMarket
          </Link>
        </h1>
        <span className="navbar-subtitle">Gestión de Apiarios</span>
      </div>
      
      {/* Enlaces de navegación */}
      <ul className="navbar-nav" role="menubar">
        <li role="none">
          <Link 
            to="/" 
            className={getLinkClasses("/")}
            role="menuitem"
            aria-current={isActiveLink("/") ? "page" : undefined}
          >
            <span className="nav-icon">🏠</span>
            Colmenas
          </Link>
        </li>
        <li role="none">
          <Link 
            to="/apiarios" 
            className={getLinkClasses("/apiarios")}
            role="menuitem"
            aria-current={isActiveLink("/apiarios") ? "page" : undefined}
          >
            <span className="nav-icon">🏡</span>
            Apiarios
          </Link>
        </li>
        <li role="none">
          <Link 
            to="/produccion" 
            className={getLinkClasses("/produccion")}
            role="menuitem"
            aria-current={isActiveLink("/produccion") ? "page" : undefined}
          >
            <span className="nav-icon">🍯</span>
            Producción
          </Link>
        </li>
        <li role="none">
          <Link 
            to="/inspecciones" 
            className={getLinkClasses("/inspecciones")}
            role="menuitem"
            aria-current={isActiveLink("/inspecciones") ? "page" : undefined}
          >
            <span className="nav-icon">📋</span>
            Inspecciones
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;