# 🚀 Instrucciones de Instalación y Ejecución - ApiMarket

## Evidencia GA7-220501096-AA4-EV03 - Frontend con React.js

### 📋 Requisitos Previos
- Node.js 14.0+ (Recomendado: 18.0+)
- npm 6.0+ o yarn 1.22+
- Backend API ejecutándose en `http://localhost:8080/apimarket`

### 🔧 Instalación Rápida

#### 1. Instalar dependencias del frontend
```bash
npm run install-deps
```

#### 2. O instalar manualmente
```bash
cd frontend-apimarket
npm install
```

#### 3. Configurar variables de entorno (opcional)
```bash
cd frontend-apimarket
# Copiar archivo de ejemplo
cp env.example .env

# Editar según su configuración
REACT_APP_API_URL=http://localhost:8080/apimarket
```

#### 4. Iniciar la aplicación
```bash
# Opción 1: Desde la raíz del proyecto
npm start

# Opción 2: Desde el directorio frontend
cd frontend-apimarket
npm start
```

### 🌐 Acceso a la Aplicación
- **Frontend**: http://localhost:3000
- **Backend requerido**: http://localhost:8080/apimarket

### 📚 Comandos Disponibles

#### Desarrollo
```bash
npm start          # Inicia servidor de desarrollo
npm run build      # Construye para producción
npm run dev        # Alias para desarrollo
npm test           # Ejecuta pruebas
```

#### Verificación de Código
```bash
cd frontend-apimarket
npm run lint       # Verificar estándares de código
```

### 🏗️ Estructura del Proyecto
```
WILMER_URDA_AA4_EV03/
├── frontend-apimarket/     # Aplicación React principal
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   ├── config/         # Configuración
│   │   ├── services/       # Servicios API
│   │   ├── utils/          # Utilidades
│   │   ├── App.js          # Componente principal
│   │   └── index.js        # Punto de entrada
│   ├── public/             # Archivos estáticos
│   ├── package.json        # Dependencias React
│   └── env.example         # Variables de entorno
├── package.json            # Configuración del proyecto
├── README.md               # Documentación principal
├── INSTRUCCIONES.md        # Guía de instalación
├── ESTANDARES_CODIFICACION.md # Estándares de código
└── .gitignore              # Archivos ignorados por Git
```

### 🎯 Funcionalidades Implementadas
- ✅ Gestión CRUD de colmenas
- ✅ Registro de inspecciones
- ✅ Validación de formularios
- ✅ Manejo robusto de errores
- ✅ Interfaz responsive
- ✅ Documentación JSDoc completa

### 🔧 Solución de Problemas

#### Error de conexión con el backend
```bash
# Verificar que el backend esté ejecutándose
curl http://localhost:8080/apimarket/colmenas?apiarioId=1
```

#### Problemas de dependencias
```bash
# Limpiar cache y reinstalar
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

#### Puerto ocupado
```bash
# Cambiar puerto en .env
echo "PORT=3001" >> .env
```

### 📞 Soporte
Para soporte técnico, revisar:
1. Console del navegador para errores
2. Logs del servidor de desarrollo
3. Documentación en README.md

---
**Desarrollado por**: Wilmer Urda  
**Proyecto**: GA7-220501096-AA4-EV03  
**SENA - Análisis y Desarrollo de Software**