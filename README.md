# 🐝 ApiMarket - Sistema de Gestión de Apiarios

## Evidencia GA7-220501096-AA4-EV03 - Componente Frontend del Proyecto Formativo

Sistema web para la gestión integral de apiarios, desarrollado como proyecto formativo utilizando React.js y tecnologías modernas de frontend.

---

## 📋 Tabla de Contenidos

- [📖 Descripción del Proyecto](#-descripción-del-proyecto)
- [🎯 Características Principales](#-características-principales)  
- [🛠️ Tecnologías Utilizadas](#️-tecnologías-utilizadas)
- [📋 Requisitos del Sistema](#-requisitos-del-sistema)
- [🚀 Instalación y Configuración](#-instalación-y-configuración)
- [▶️ Uso de la Aplicación](#️-uso-de-la-aplicación)
- [📁 Estructura del Proyecto](#-estructura-del-proyecto)
- [🧪 Pruebas](#-pruebas)
- [📊 Artefactos del Ciclo de Software](#-artefactos-del-ciclo-de-software)
- [👥 Autor](#-autor)
- [📄 Licencia](#-licencia)

---

## 📖 Descripción del Proyecto

**ApiMarket** es una aplicación web moderna para la gestión de apiarios que permite a los apicultores administrar sus colmenas e inspecciones de manera eficiente. El proyecto ha sido desarrollado siguiendo las mejores prácticas de desarrollo frontend con React.js.

### Funcionalidades Principales

- **Gestión de Colmenas**: CRUD completo para administrar colmenas
- **Registro de Inspecciones**: Sistema para documentar inspecciones rutinarias y especiales
- **Dashboard Intuitivo**: Interfaz amigable y responsive
- **Validación Robusta**: Validación de datos en tiempo real
- **Manejo de Errores**: Sistema robusto de manejo de errores
- **Documentación Completa**: Código documentado con JSDoc

---

## 🎯 Características Principales

### ✅ Módulo de Colmenas
- Crear, editar, eliminar y listar colmenas
- Estados de colmena (Activa, Inactiva, Observación)
- Información detallada (código, raza, fecha de alta, observaciones)
- Validación de datos en tiempo real

### ✅ Módulo de Apiarios
- Registro completo de apiarios con información geográfica
- Campos: nombre, ubicación, departamento, municipio, fecha de establecimiento
- Gestión visual con tarjetas informativas
- Validaciones robustas para datos obligatorios y opcionales

### ✅ Módulo de Producción
- Registro de producción de miel y otros productos
- Selección de apiario y colmena específica
- Cantidad de miel en kilogramos con validación numérica
- Estadísticas en tiempo real (total, promedio, registros)
- Filtros avanzados por apiario y rango de fechas

### ✅ Módulo de Inspecciones
- Registro de inspecciones por colmena
- Tipos de inspección (Rutinaria, Especial, Emergencia)
- Resultados de inspección (Satisfactoria, Requiere Atención, Crítica)
- Observaciones y recomendaciones detalladas

### ✅ Interfaz de Usuario
- Diseño responsive y moderno
- Navegación intuitiva
- Indicadores visuales de estado
- Mensajes de feedback para el usuario

---

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React.js 18.2.0** - Biblioteca principal de UI
- **React Router DOM 6.8.0** - Enrutamiento SPA
- **Axios 1.6.7** - Cliente HTTP para API
- **CSS3** - Estilos y diseño responsive

### Herramientas de Desarrollo
- **React Scripts 5.0.1** - Herramientas de construcción
- **ESLint** - Linting y estándares de código
- **JSDoc** - Documentación de código
- **Git** - Control de versiones

### Arquitectura
- **Componentes Funcionales** con React Hooks
- **Separación de responsabilidades** (componentes, servicios, utilidades)
- **Manejo centralizado de errores**
- **Configuración modular**

---

## 📋 Requisitos del Sistema

### Requisitos de Software
- **Node.js** 14.0+ (Recomendado: 18.0+)
- **npm** 6.0+ o **yarn** 1.22+
- **Git** 2.0+

### Navegadores Soportados
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Requisitos del Backend
- API REST en `http://localhost:8080/apimarket`
- Endpoints configurados para colmenas e inspecciones

---

## 🚀 Instalación y Configuración

### 1. Clonar el Repositorio
```bash
git clone [URL_DEL_REPOSITORIO]
cd WILMER_URDA_AA4_EV03
```

### 2. Instalar Dependencias del Proyecto
```bash
# Instalar dependencias principales
npm install

# Instalar dependencias del frontend
cd frontend-apimarket
npm install
```

### 3. Configurar Variables de Entorno
```bash
# Copiar el archivo de ejemplo
cp env.example .env

# Editar las variables según su configuración
REACT_APP_API_URL=http://localhost:8080/apimarket
```

### 4. Iniciar el Servidor de Desarrollo
```bash
npm start
```

La aplicación estará disponible en `http://localhost:3000`

---

## ▶️ Uso de la Aplicación

### Navegación Principal
1. **Página de Colmenas** (`/`) - Gestión de colmenas
2. **Página de Apiarios** (`/apiarios`) - Gestión de apiarios
3. **Página de Producción** (`/produccion`) - Registro de producción
4. **Página de Inspecciones** (`/inspecciones`) - Registro de inspecciones

### Gestión de Colmenas
1. **Crear Colmena**:
   - Clic en "Nueva Colmena"
   - Completar formulario con datos requeridos
   - Guardar cambios

2. **Editar Colmena**:
   - Clic en "Editar" en la tabla
   - Modificar campos necesarios
   - Confirmar cambios

3. **Eliminar Colmena**:
   - Clic en "Eliminar"
   - Confirmar acción en el diálogo

### Gestión de Apiarios
1. **Registrar Apiario**:
   - Navegar a "🏡 Apiarios"
   - Clic en "Nuevo Apiario"
   - Completar información geográfica
   - Guardar registro

2. **Ver Apiarios**:
   - Visualizar en formato de tarjetas
   - Información detallada de ubicación
   - Opciones de edición y eliminación

### Registro de Producción
1. **Nuevo Registro de Producción**:
   - Navegar a "🍯 Producción"
   - Clic en "Nuevo Registro"
   - Seleccionar apiario y colmena
   - Ingresar cantidad de miel y otros productos
   - Guardar registro

2. **Ver Estadísticas**:
   - Total de miel producida
   - Número de registros
   - Promedio por registro
   - Filtros por fecha y apiario

### Registro de Inspecciones
1. **Nueva Inspección**:
   - Seleccionar colmena
   - Especificar fecha y tipo
   - Agregar observaciones y recomendaciones
   - Guardar registro

---

## 📁 Estructura del Proyecto

```
WILMER_URDA_AA4_EV03/
├── frontend-apimarket/
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/          # Componentes de React
│   │   │   ├── ColmenaList.js
│   │   │   ├── ColmenaForm.js
│   │   │   ├── ColmenaEditForm.js
│   │   │   ├── ApiarioList.js
│   │   │   ├── ApiarioForm.js
│   │   │   ├── ProduccionList.js
│   │   │   ├── ProduccionForm.js
│   │   │   ├── InspeccionList.js
│   │   │   ├── ErrorBoundary.js
│   │   │   ├── Navbar.js
│   │   │   └── Footer.js
│   │   ├── config/              # Configuración
│   │   │   ├── constants.js
│   │   │   └── api.config.js
│   │   ├── services/            # Servicios API
│   │   │   └── api.js
│   │   ├── utils/               # Utilidades
│   │   │   ├── dateUtils.js
│   │   │   └── validationUtils.js
│   │   ├── App.js               # Componente principal
│   │   ├── index.js             # Punto de entrada
│   │   └── index.css            # Estilos globales
│   ├── package.json
│   └── env.example
├── .gitignore
├── README.md
├── INSTRUCCIONES.md
├── package.json
└── package-lock.json
```

---

## 🧪 Pruebas

### Ejecución de Pruebas
```bash
cd frontend-apimarket
npm test
```

### Construcción para Producción
```bash
npm run build
```

### Verificación de Código
```bash
npm run lint
```

---

## 📊 Artefactos del Ciclo de Software

Este proyecto ha sido desarrollado siguiendo el ciclo completo del desarrollo de software:

### ✅ Análisis y Diseño
- **Historias de Usuario**: Definición de requisitos funcionales
- **Casos de Uso**: Documentación de interacciones del usuario
- **Diagramas de Clases**: Modelado de entidades del dominio
- **Prototipos**: Diseño de interfaces de usuario

### ✅ Arquitectura
- **Arquitectura por Capas**: Separación de presentación, lógica y datos
- **Patrones de Diseño**: Component, Service, Factory
- **Principios SOLID**: Aplicados en la estructura del código

### ✅ Implementación
- **Estándares de Codificación**: ESLint, Prettier
- **Documentación**: JSDoc en todos los módulos
- **Control de Versiones**: Git con commits descriptivos
- **Modularización**: Separación clara de responsabilidades

### ✅ Calidad
- **Validación de Datos**: Frontend y consistencia con backend
- **Manejo de Errores**: Estrategia robusta de error handling
- **Experiencia de Usuario**: Diseño intuitivo y responsive
- **Rendimiento**: Optimización de componentes y API calls

---

## 👥 Autor

**Wilmer Urda**
- Proyecto: GA7-220501096-AA4-EV03
- Programa: Análisis y Desarrollo de Software
- Institución: SENA
- Fecha: Septiembre 2025

---

## 📄 Licencia

Este proyecto es desarrollado con fines educativos como parte del programa de formación del SENA.

---

## 📞 Soporte

Para soporte técnico o consultas sobre el proyecto:

1. Revisar la documentación en `/docs`
2. Verificar los logs de la aplicación
3. Consultar los issues en el repositorio

---

## 🔄 Historial de Versiones

### v1.0.0 (2025-09-14)
- ✅ Implementación inicial del sistema
- ✅ Módulos de colmenas e inspecciones
- ✅ Módulo de gestión de apiarios
- ✅ Módulo de registro de producción
- ✅ Estadísticas en tiempo real
- ✅ Filtros avanzados
- ✅ Documentación completa
- ✅ Configuración de desarrollo

---

*© 2025 ApiMarket - Proyecto Formativo SENA*
