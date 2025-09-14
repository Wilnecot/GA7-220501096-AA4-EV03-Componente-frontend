# 📋 Estándares de Codificación - Proyecto ApiMarket

## Evidencia GA7-220501096-AA4-EV03

Este documento establece los estándares de codificación aplicados en el proyecto ApiMarket para garantizar la calidad, mantenibilidad y consistencia del código.

---

## 🎯 Principios Generales

### 1. Legibilidad y Mantenibilidad
- **Nombres descriptivos**: Variables, funciones y componentes con nombres claros
- **Comentarios significativos**: JSDoc en todos los módulos y funciones
- **Código autodocumentado**: El código debe ser fácil de entender sin comentarios

### 2. Consistencia
- **Formato uniforme**: Uso consistente de espaciado, indentación y convenciones
- **Patrones establecidos**: Seguimiento de patrones de diseño de React
- **Estructura predecible**: Organización lógica de archivos y directorios

### 3. Calidad
- **Separación de responsabilidades**: Cada módulo tiene una responsabilidad específica
- **Reutilización**: Componentes y utilidades reutilizables
- **Manejo de errores**: Estrategia robusta de error handling

---

## 🗂️ Estructura de Archivos

### Organización de Directorios
```
src/
├── components/         # Componentes React reutilizables
├── config/            # Configuración de la aplicación
├── services/          # Servicios para APIs externas
├── utils/             # Funciones utilitarias
├── App.js             # Componente principal
└── index.js           # Punto de entrada
```

### Convenciones de Nombres
- **Componentes**: PascalCase (ej: `ColmenaList.js`)
- **Utilidades**: camelCase (ej: `dateUtils.js`)
- **Constantes**: UPPER_SNAKE_CASE (ej: `API_CONFIG`)
- **Variables/Funciones**: camelCase (ej: `handleSubmit`)

---

## ⚛️ Estándares React

### 1. Componentes Funcionales
```javascript
/**
 * Documentación JSDoc del componente
 */
const ComponentName = ({ prop1, prop2 }) => {
  // Hooks al inicio
  const [state, setState] = useState(initialValue);
  
  // Funciones auxiliares
  const handleAction = () => {
    // Lógica del handler
  };
  
  // Render
  return (
    <div className="component-name">
      {/* JSX con comentarios cuando sea necesario */}
    </div>
  );
};

export default ComponentName;
```

### 2. Hooks y Estado
- **useState**: Para estado local del componente
- **useEffect**: Para efectos secundarios y ciclo de vida
- **Nombres descriptivos**: `const [loading, setLoading] = useState(false)`

### 3. Props y PropTypes
- **Destructuring**: Extraer props en el parámetro de función
- **Valores por defecto**: Usar defaultProps cuando sea apropiado
- **Validación**: Documentar tipos en JSDoc

---

## 📝 Documentación JSDoc

### 1. Archivos
```javascript
/**
 * Descripción breve del módulo
 * 
 * Descripción detallada de la funcionalidad,
 * propósito y uso del archivo.
 * 
 * @fileoverview Resumen del archivo
 * @author Wilmer Urda
 * @version 1.0.0
 * @since 2025-09-14
 */
```

### 2. Funciones
```javascript
/**
 * Descripción de lo que hace la función
 * 
 * @param {string} param1 - Descripción del parámetro
 * @param {Object} param2 - Descripción del objeto
 * @param {number} param2.id - ID del objeto
 * @returns {Promise<Object>} Descripción del retorno
 * 
 * @example
 * const result = await functionName('value', { id: 1 });
 */
const functionName = async (param1, param2) => {
  // Implementación
};
```

### 3. Componentes
```javascript
/**
 * Descripción del componente
 * 
 * @component
 * @param {Object} props - Props del componente
 * @param {string} props.title - Título a mostrar
 * @param {Function} props.onAction - Callback de acción
 * @returns {JSX.Element} Elemento React
 * 
 * @example
 * return (
 *   <ComponentName title="Test" onAction={handleAction} />
 * )
 */
```

---

## 🎨 Estándares CSS

### 1. Nomenclatura BEM-style
```css
/* Bloque */
.navbar { }

/* Elemento */
.navbar-brand { }
.navbar-nav { }

/* Modificador */
.nav-link { }
.nav-link.active { }
```

### 2. Organización
```css
/* 1. Reset y variables */
/* 2. Estilos base */
/* 3. Layout (navbar, footer) */
/* 4. Componentes */
/* 5. Utilidades */
/* 6. Responsive */
```

### 3. Buenas Prácticas
- **Mobile-first**: Diseño responsive desde dispositivos pequeños
- **Variables CSS**: Para colores y medidas repetidas
- **Flexbox/Grid**: Para layouts modernos
- **Transiciones**: Para mejorar UX

---

## 🔧 Manejo de Errores

### 1. Error Boundaries
```javascript
// Componente ErrorBoundary para atrapar errores de React
<ErrorBoundary>
  <Component />
</ErrorBoundary>
```

### 2. Manejo de APIs
```javascript
try {
  const response = await api.get('/endpoint');
  // Manejar respuesta exitosa
} catch (error) {
  // Usar error.userMessage del interceptor
  setError(error.userMessage || 'Error genérico');
}
```

### 3. Validación
```javascript
// Validación en tiempo real
const validation = validateField(value);
if (!validation.isValid) {
  setError(validation.message);
  return;
}
```

---

## 🧪 Testing y Calidad

### 1. ESLint
- **Configuración**: Extends de react-app
- **Reglas**: Estándares de React y JavaScript
- **Ejecución**: `npm run lint`

### 2. Validación
- **Formularios**: Validación client-side robusta
- **Tipos**: Documentación de tipos en JSDoc
- **Errores**: Manejo consistente de errores

### 3. Performance
- **React.memo**: Para componentes que no cambian frecuentemente
- **useCallback**: Para funciones que se pasan como props
- **Lazy loading**: Para componentes grandes

---

## 🔒 Seguridad

### 1. Validación de Datos
- **Sanitización**: Limpiar datos de entrada
- **Validación**: Tanto client-side como server-side
- **Escape**: Prevenir XSS en contenido dinámico

### 2. APIs
- **HTTPS**: Usar conexiones seguras
- **Headers**: Configurar headers de seguridad
- **Timeouts**: Configurar timeouts apropiados

---

## 📚 Recursos y Referencias

### Documentación Oficial
- [React Documentation](https://reactjs.org/docs)
- [JavaScript MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [CSS MDN](https://developer.mozilla.org/en-US/docs/Web/CSS)

### Herramientas
- **ESLint**: Linting de JavaScript/React
- **Prettier**: Formateo de código
- **JSDoc**: Documentación de código

### Estándares Seguidos
- **Airbnb JavaScript Style Guide**
- **React Best Practices**
- **Semantic HTML**
- **WCAG Accessibility Guidelines**

---

## ✅ Checklist de Calidad

Antes de hacer commit, verificar:

- [ ] **Código documentado** con JSDoc
- [ ] **Nombres descriptivos** en variables y funciones
- [ ] **Manejo de errores** implementado
- [ ] **Validación de datos** en formularios
- [ ] **Estilos responsive** aplicados
- [ ] **Console.log** removidos (excepto desarrollo)
- [ ] **ESLint** sin errores
- [ ] **Funcionalidad probada** manualmente

---

**Mantenido por**: Wilmer Urda  
**Proyecto**: GA7-220501096-AA4-EV03  
**Actualizado**: Septiembre 2025
