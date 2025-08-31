# 🎨 Frontend Vue.js para Login y Registro

## 📋 Descripción

Frontend moderno y responsive construido con **Vue.js 3** que se conecta con tu API de Express para proporcionar:

- 🔐 **Sistema de Login** con validación
- 📝 **Formulario de Registro** con validaciones
- 🏠 **Dashboard** con información del usuario
- 🧪 **Pruebas de API** integradas
- 🎨 **UI/UX moderna** con gradientes y animaciones

---

## 🚀 Características

### **Tecnologías Utilizadas:**
- **Vue.js 3** - Framework progresivo de JavaScript
- **Vue Router 4** - Enrutamiento de la aplicación
- **Pinia** - Manejo de estado (alternativa moderna a Vuex)
- **Axios** - Cliente HTTP para llamadas a la API
- **Vite** - Build tool ultra rápido
- **Font Awesome** - Iconos vectoriales

### **Funcionalidades:**
- ✅ **Autenticación completa** (login/registro/logout)
- ✅ **Persistencia de sesión** con localStorage
- ✅ **Validación de formularios** en tiempo real
- ✅ **Manejo de errores** elegante
- ✅ **Responsive design** para móviles y desktop
- ✅ **Integración con tu API** de Express
- ✅ **Modo fallback** para cuando la API no esté disponible

---

## 🛠️ Instalación y Configuración

### **Prerrequisitos:**
1. **Node.js** (versión 16 o superior)
2. **Tu API de Express** corriendo en puerto 3000

### **Paso 1: Instalar dependencias**
```bash
cd frontend
npm install
```

### **Paso 2: Configurar la API**
El frontend está configurado para conectarse a tu API en `http://localhost:3000` a través del proxy de Vite.

### **Paso 3: Ejecutar en desarrollo**
```bash
npm run dev
```

Tu aplicación estará disponible en: `http://localhost:3001`

---

## 🏗️ Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/          # Componentes reutilizables
│   ├── views/               # Vistas principales
│   │   ├── Login.vue        # Página de login
│   │   ├── Register.vue     # Página de registro
│   │   └── Dashboard.vue    # Panel principal
│   ├── stores/              # Stores de Pinia
│   │   └── auth.js          # Store de autenticación
│   ├── services/            # Servicios de API
│   │   └── api.js           # Cliente HTTP y llamadas a API
│   ├── router/              # Configuración de rutas
│   │   └── index.js         # Definición de rutas
│   ├── App.vue              # Componente raíz
│   └── main.js              # Punto de entrada
├── public/                  # Archivos estáticos
├── index.html               # HTML principal
├── package.json             # Dependencias y scripts
├── vite.config.js           # Configuración de Vite
└── README.md                # Este archivo
```

---

## 🔐 Usuarios de Prueba

Para probar el sistema sin necesidad de crear cuentas, puedes usar estos usuarios predefinidos:

| Email | Contraseña |
|-------|------------|
| `juan@ejemplo.com` | `123456` |
| `maria@ejemplo.com` | `123456` |
| `carlos@ejemplo.com` | `123456` |

---

## 🌐 Rutas Disponibles

| Ruta | Descripción | Acceso |
|------|-------------|---------|
| `/` | Redirige a login | Público |
| `/login` | Formulario de login | Solo invitados |
| `/register` | Formulario de registro | Solo invitados |
| `/dashboard` | Panel del usuario | Solo autenticados |

---

## 🔌 Integración con la API

### **Endpoints Utilizados:**
- `POST /api/users` - Crear usuario (registro)
- `GET /api/users` - Obtener lista de usuarios
- `GET /api/health` - Verificar estado de la API

### **Proxy de Vite:**
El frontend usa un proxy para redirigir las llamadas `/api/*` a tu servidor Express en `localhost:3000`.

### **Manejo de Errores:**
- **API disponible**: Usa la API real
- **API no disponible**: Usa modo fallback con usuarios hardcodeados

---

## 🎨 Personalización

### **Colores y Estilos:**
Los estilos están en `index.html` y se pueden modificar fácilmente:

```css
/* Cambiar colores principales */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Cambiar colores de botones */
.btn {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### **Componentes:**
Cada vista es un componente Vue independiente que puedes modificar:
- `Login.vue` - Formulario de login
- `Register.vue` - Formulario de registro  
- `Dashboard.vue` - Panel principal

---

## 🚀 Scripts Disponibles

```bash
# Desarrollo con hot reload
npm run dev

# Construir para producción
npm run build

# Previsualizar build de producción
npm run preview

# Servir build de producción
npm run serve
```

---

## 🔧 Configuración Avanzada

### **Variables de Entorno:**
Puedes crear un archivo `.env` en la carpeta `frontend`:

```env
VITE_API_URL=http://localhost:3000
VITE_APP_TITLE=Mi App de Login
```

### **Proxy Personalizado:**
Modifica `vite.config.js` para cambiar la configuración del proxy:

```javascript
proxy: {
  '/api': {
    target: 'http://tu-api.com',
    changeOrigin: true
  }
}
```

---

## 🧪 Testing de la API

El dashboard incluye botones para probar tu API:

1. **Health Check** - Verifica que tu API esté funcionando
2. **Obtener Usuarios** - Lista todos los usuarios
3. **Crear Usuario** - Crea un usuario de prueba

Los resultados se muestran en formato JSON en la interfaz.

---

## 🐛 Solución de Problemas

### **Error: "Cannot connect to API"**
- Verifica que tu servidor Express esté corriendo en puerto 3000
- Revisa la consola del navegador para errores CORS
- El frontend tiene modo fallback para funcionar sin API

### **Error: "Module not found"**
- Ejecuta `npm install` en la carpeta `frontend`
- Verifica que todas las dependencias estén instaladas

### **Error: "Port already in use"**
- Cambia el puerto en `vite.config.js`
- O mata el proceso que esté usando el puerto 3001

---

## 📱 Responsive Design

La aplicación está optimizada para:
- 📱 **Móviles** - Diseño adaptativo
- 💻 **Tablets** - Layout intermedio
- 🖥️ **Desktop** - Vista completa

---

## 🎯 Próximos Pasos

1. **Conectar base de datos real** en tu API
2. **Implementar JWT** para autenticación real
3. **Agregar validación** en el backend
4. **Implementar recuperación de contraseña**
5. **Agregar perfiles de usuario**
6. **Implementar roles y permisos**

---

## 🔗 Recursos Útiles

- [Documentación oficial de Vue.js](https://vuejs.org/)
- [Documentación de Pinia](https://pinia.vuejs.org/)
- [Documentación de Vue Router](https://router.vuejs.org/)
- [Documentación de Vite](https://vitejs.dev/)

---

**¡Tu frontend está listo para conectar con tu API de Express! 🎉**
