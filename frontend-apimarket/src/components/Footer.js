/**
 * Componente Footer - Pie de página de la aplicación
 * 
 * Proporciona información de copyright y enlaces adicionales
 * en el pie de página de todas las páginas de la aplicación.
 * 
 * @fileoverview Componente de pie de página
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 * 
 * @component
 * @example
 * return (
 *   <Footer />
 * )
 */

import React from 'react';

/**
 * Componente de pie de página con información del proyecto
 * 
 * Características:
 * - Información de copyright
 * - Descripción del proyecto formativo
 * - Diseño responsive
 * - Posicionamiento sticky en la parte inferior
 * 
 * @returns {JSX.Element} Elemento footer con información del proyecto
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content">
        <small>
          © {currentYear} ApiMarket — Proyecto formativo SENA
        </small>
        <small className="footer-meta">
          Desarrollado con React.js | Gestión de Apiarios
        </small>
      </div>
    </footer>
  );
};

export default Footer;